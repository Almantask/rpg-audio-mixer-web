import type { YoutubePlaybackSession } from './youtubePlayer'

const FADE_STEPS = 20
const YOUTUBE_FADE_INTERVAL_MS = 50

/**
 * One sounding track. Each voice owns its volume and its ending, so fading one out
 * can never stop or silence a track that was started after it.
 */
export interface Voice {
  /** True once it makes no more sound. */
  readonly ended: boolean
  start(fadeInSeconds?: number): void
  /** Ends the voice, at once by default. */
  fadeOut(seconds?: number): void
  /** Position in the track, 0 to 1. */
  getProgress(): number
}

export class BufferVoice implements Voice {
  ended = false
  private readonly source: AudioBufferSourceNode
  private readonly fade: GainNode
  private startedAtMs: number | undefined

  constructor(
    private readonly ctx: AudioContext,
    buffer: AudioBuffer,
    output: AudioNode,
    private readonly durationSeconds: number,
    onEnded: () => void,
  ) {
    this.fade = ctx.createGain()
    this.fade.connect(output)
    this.source = ctx.createBufferSource()
    this.source.buffer = buffer
    this.source.connect(this.fade)
    this.source.onended = () => {
      this.ended = true
      onEnded()
    }
  }

  start(fadeInSeconds = 0): void {
    this.startedAtMs = Date.now()
    if (fadeInSeconds > 0) {
      this.scheduleFade((progress) => Math.sin((progress * Math.PI) / 2), fadeInSeconds)
    }
    this.source.start(0)
  }

  fadeOut(seconds = 0): void {
    if (this.startedAtMs === undefined) {
      return
    }
    if (seconds > 0) {
      const from = this.fade.gain.value
      this.scheduleFade((progress) => from * Math.cos((progress * Math.PI) / 2), seconds)
    }
    this.source.stop(this.ctx.currentTime + seconds)
  }

  getProgress(): number {
    const elapsedSeconds = (Date.now() - (this.startedAtMs ?? Date.now())) / 1000
    return Math.min(1, elapsedSeconds / Math.max(this.durationSeconds, 0.001))
  }

  /** The sine and cosine levels of two crossfading voices add up to a steady loudness. */
  private scheduleFade(levelAt: (progress: number) => number, seconds: number): void {
    const { gain } = this.fade
    const now = this.ctx.currentTime
    gain.cancelScheduledValues(now)
    gain.value = levelAt(0)
    gain.setValueAtTime(levelAt(0), now)
    for (let step = 1; step <= FADE_STEPS; step += 1) {
      const progress = step / FADE_STEPS
      gain.linearRampToValueAtTime(levelAt(progress), now + progress * seconds)
    }
  }
}

/** YouTube plays outside Web Audio, so its fade steps the player's own volume. */
export class YoutubeVoice implements Voice {
  ended = false
  private fadeTimer: ReturnType<typeof setInterval> | undefined

  constructor(
    private readonly session: YoutubePlaybackSession,
    private volume: number,
    private readonly durationSeconds: number,
  ) {}

  start(): void {
    // The session is already playing by the time it is handed over.
  }

  setVolume(volume: number): void {
    if (this.fadeTimer !== undefined) {
      return
    }
    this.volume = volume
    this.session.setVolume(volume)
  }

  fadeOut(seconds = 0): void {
    clearInterval(this.fadeTimer)
    if (this.ended) {
      return
    }
    if (seconds <= 0) {
      this.end()
      return
    }
    const from = this.volume
    const startedAtMs = Date.now()
    this.fadeTimer = setInterval(() => {
      const progress = (Date.now() - startedAtMs) / (seconds * 1000)
      if (progress >= 1) {
        clearInterval(this.fadeTimer)
        this.end()
        return
      }
      this.volume = from * (1 - progress)
      this.session.setVolume(Math.round(this.volume))
    }, YOUTUBE_FADE_INTERVAL_MS)
  }

  getProgress(): number {
    const duration = Math.max(this.session.getDuration() || this.durationSeconds, 0.001)
    return Math.min(1, this.session.getCurrentTime() / duration)
  }

  private end(): void {
    this.ended = true
    this.session.stop()
  }
}
