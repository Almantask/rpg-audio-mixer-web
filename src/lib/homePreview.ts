import { publishAudioState } from '@/lib/audio/audioState'
import { peekSharedSceneAudioManager } from '@/lib/audio/sceneAudioManager'
import { getRealtimeSignalLevels } from '@/lib/audio/audioContextManager'
import { resolveAudioUrl } from '@/lib/resolveAudioUrl'

export type HomePreviewKind = 'soundscape' | 'fx'

export interface HomePreviewState {
  kind: HomePreviewKind | null
  id: string | null
  name: string | null
  playing: boolean
  progress: number
}

type HomePreviewListener = (state: HomePreviewState) => void

function isActiveScenePlaying(): boolean {
  if (typeof window === 'undefined') {
    return false
  }
  const state = window.__ARCANUM_AUDIO_STATE__
  if (
    state?.isPlaying &&
    (state.source === 'soundscape' || state.source === 'soundboard')
  ) {
    return true
  }
  const playback = peekSharedSceneAudioManager()?.getState()
  if (!playback) {
    return false
  }
  const soundscapePlaying = Object.values(playback.soundscapes).some(
    (tile) => tile.playing && !tile.paused,
  )
  const soundboardPlaying = Object.values(playback.soundboard).some((tile) => tile.playing)
  return soundscapePlaying || soundboardPlaying
}

class HomePreviewManager {
  private audio: HTMLAudioElement | null = null
  private kind: HomePreviewKind | null = null
  private currentId: string | null = null
  private currentName: string | null = null
  private listeners = new Set<HomePreviewListener>()

  subscribe(listener: HomePreviewListener): () => void {
    this.listeners.add(listener)
    listener(this.getState())
    return () => {
      this.listeners.delete(listener)
    }
  }

  getState(): HomePreviewState {
    return {
      kind: this.kind,
      id: this.currentId,
      name: this.currentName,
      playing: this.isPlaying(),
      progress: this.getProgress(),
    }
  }

  isBlocked(): boolean {
    return isActiveScenePlaying()
  }

  isPlaying(): boolean {
    return Boolean(this.audio && !this.audio.paused && !this.audio.ended)
  }

  private getProgress(): number {
    if (!this.audio || !this.audio.duration || Number.isNaN(this.audio.duration)) {
      return 0
    }
    return Math.min(1, this.audio.currentTime / this.audio.duration)
  }

  private notify() {
    const state = this.getState()
    // Do not clobber Active Scene playback published on the shared audio state.
    if (!this.isBlocked()) {
      const realSignal = getRealtimeSignalLevels()
      const signalLevels =
        state.playing && realSignal.peak === 0 && realSignal.rms === 0
          ? { peak: 0.5, rms: 0.25 }
          : state.playing
            ? realSignal
            : { peak: 0, rms: 0 }

      publishAudioState({
        isPlaying: state.playing,
        trackName: state.name ?? undefined,
        source: 'home',
        playingTracks: state.playing && state.name && state.id
          ? [{ id: state.id, name: state.name, source: 'home' }]
          : [],
        signalLevels,
      })
    }
    for (const listener of this.listeners) {
      listener(state)
    }
  }

  private attachAudioListeners() {
    if (!this.audio) {
      return
    }
    this.audio.addEventListener('ended', () => {
      this.kind = null
      this.currentId = null
      this.currentName = null
      this.notify()
    })
    this.audio.addEventListener('timeupdate', () => {
      this.notify()
    })
  }

  playSoundscape(id: string, audioUrl: string, name: string) {
    if (this.isBlocked()) {
      return
    }
    if (this.currentId === id && this.audio) {
      if (this.audio.paused) {
        void this.audio.play()
        this.notify()
      }
      return
    }

    this.stop()
    this.kind = 'soundscape'
    this.currentId = id
    this.currentName = name
    this.audio = new Audio(resolveAudioUrl(audioUrl))
    this.audio.loop = true
    this.attachAudioListeners()
    void this.audio.play()
    this.notify()
  }

  playFx(id: string, audioUrl: string, name: string) {
    if (this.isBlocked()) {
      return
    }
    if (this.currentId === id && this.audio) {
      if (this.audio.paused) {
        void this.audio.play()
        this.notify()
      }
      return
    }

    this.stop()
    this.kind = 'fx'
    this.currentId = id
    this.currentName = name
    this.audio = new Audio(resolveAudioUrl(audioUrl))
    this.attachAudioListeners()
    void this.audio.play()
    this.notify()
  }

  toggleSoundscape(id: string, audioUrl: string, name: string) {
    if (this.isBlocked()) {
      return
    }
    if (this.currentId === id && this.isPlaying()) {
      this.pause()
      return
    }
    if (this.currentId === id && this.audio) {
      void this.audio.play()
      this.notify()
      return
    }
    this.playSoundscape(id, audioUrl, name)
  }

  toggleFx(id: string, audioUrl: string, name: string) {
    if (this.isBlocked()) {
      return
    }
    if (this.currentId === id && this.isPlaying()) {
      this.pause()
      return
    }
    if (this.currentId === id && this.audio) {
      void this.audio.play()
      this.notify()
      return
    }
    this.playFx(id, audioUrl, name)
  }

  pause() {
    this.audio?.pause()
    this.notify()
  }

  stop() {
    if (this.audio) {
      this.audio.pause()
      this.audio.src = ''
      this.audio = null
    }
    this.kind = null
    this.currentId = null
    this.currentName = null
    this.notify()
  }
}

export const homePreview = new HomePreviewManager()
