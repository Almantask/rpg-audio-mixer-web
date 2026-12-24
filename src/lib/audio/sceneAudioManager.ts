import type { SoundscapeIntensity } from '@/types/scene'
import { resolveAudioUrl } from '@/lib/resolveAudioUrl'
import { getAudioContext, getMasterAnalyser, getRealtimeSignalLevels, resumeAudioContext } from './audioContextManager'
import { AudioBufferCache } from './audioBufferCache'
import { publishAudioState, type PlayingTrackSnapshot } from './audioState'
import { mapVolumeCubic } from './volume'
import {
  extractYoutubeIdFromAudioUrl,
  isYoutubeAudioUrl,
  startYoutubePlayback,
} from './youtubePlayer'
import { BufferVoice, YoutubeVoice, type Voice } from './voice'

const CROSSFADE_SECONDS = 2
const MAX_SOUNDBOARD_GLOBAL = 5
const MAX_SOUNDBOARD_PER_FX = 5
const MAX_SOUNDSCAPE_CONCURRENT = 10
const STOP_ALL_FADE_SECONDS = 0.5
const PROGRESS_INTERVAL_MS = 250
const SOUNDSCAPE_CACHE_BYTES = 200 * 1024 * 1024
const SOUNDBOARD_CACHE_BYTES = 50 * 1024 * 1024

export function computeSoundboardGain(masterVolume: number): number {
  return mapVolumeCubic(masterVolume)
}

export function computeSoundscapeGain(
  masterVolume: number,
  slotVolume: number,
  muted: boolean,
  duckMultiplier: number,
): number {
  if (muted) {
    return 0
  }
  return mapVolumeCubic(masterVolume) * mapVolumeCubic(slotVolume) * duckMultiplier
}

export function pickRandomTrackId(pool: string[], excludeId?: string): string | undefined {
  const candidates = excludeId ? pool.filter((id) => id !== excludeId) : pool
  if (candidates.length === 0) {
    return pool[0]
  }
  return candidates[Math.floor(Math.random() * candidates.length)]
}

export type PlaySceneSlotAction = 'skip-playing' | 'skip-empty' | 'resume' | 'start'

export function resolvePlaySceneSlotAction(input: {
  playing: boolean
  paused: boolean
  trackIds: string[]
}): PlaySceneSlotAction {
  if (input.playing && !input.paused) {
    return 'skip-playing'
  }
  if (input.trackIds.length === 0) {
    return 'skip-empty'
  }
  if (input.paused) {
    return 'resume'
  }
  return 'start'
}

/** Keep a loaded track across React reconfigure when persisted currentTrackId is omitted. */
export function resolveConfiguredTrackId(input: {
  incomingTrackId?: string
  existingTrackId?: string
  trackIds: string[]
}): string | undefined {
  const candidate = input.incomingTrackId ?? input.existingTrackId
  return candidate && input.trackIds.includes(candidate) ? candidate : undefined
}

export interface SoundscapeTrackRef {
  id: string
  name: string
  audioUrl: string
  durationSeconds: number
  type?: 'local' | 'youtube' | 'youtube-playlist'
  youtubeId?: string
  playlistVideos?: { youtubeId: string; name: string; durationSeconds: number }[]
  isOfflineReady?: boolean
}

/** One pickable item in an intensity pool — playlist videos share the pool with local tracks (YT-02). */
export type SoundscapePoolPick =
  | { kind: 'track'; trackId: string }
  | { kind: 'playlist-video'; playlistTrackId: string; videoIndex: number }

export function buildExpandedSoundscapePool(
  trackIds: string[],
  tracksById: Record<string, SoundscapeTrackRef>,
): SoundscapePoolPick[] {
  const picks: SoundscapePoolPick[] = []
  for (const trackId of trackIds) {
    const track = tracksById[trackId]
    if (!track) {
      continue
    }
    if (track.type === 'youtube-playlist' && (track.playlistVideos?.length ?? 0) > 0) {
      for (let videoIndex = 0; videoIndex < track.playlistVideos!.length; videoIndex += 1) {
        picks.push({ kind: 'playlist-video', playlistTrackId: trackId, videoIndex })
      }
      continue
    }
    picks.push({ kind: 'track', trackId })
  }
  return picks
}

export function pickExpandedSoundscapeEntry(
  picks: SoundscapePoolPick[],
  exclude?: SoundscapePoolPick,
): SoundscapePoolPick | undefined {
  if (picks.length === 0) {
    return undefined
  }
  const candidates = exclude
    ? picks.filter((pick) => {
        if (pick.kind !== exclude.kind) {
          return true
        }
        if (pick.kind === 'track' && exclude.kind === 'track') {
          return pick.trackId !== exclude.trackId
        }
        if (pick.kind === 'playlist-video' && exclude.kind === 'playlist-video') {
          return !(
            pick.playlistTrackId === exclude.playlistTrackId &&
            pick.videoIndex === exclude.videoIndex
          )
        }
        return true
      })
    : picks
  const pool = candidates.length > 0 ? candidates : picks
  return pool[Math.floor(Math.random() * pool.length)]
}

export function defaultIntensityForCategoryLevels(
  levels: Record<SoundscapeIntensity, string[]> | undefined,
): SoundscapeIntensity {
  if ((levels?.I.length ?? 0) > 0) {
    return 'I'
  }
  if ((levels?.II.length ?? 0) > 0) {
    return 'II'
  }
  if ((levels?.III.length ?? 0) > 0) {
    return 'III'
  }
  return 'II'
}

/**
 * Composer adds tracks to Level I by default while scene slots historically defaulted to II.
 * When II has no YouTube content but I does, prefer I so d20/Play Scene can reach imported YT.
 */
export function resolveSceneIntensityForYoutube(
  intensity: SoundscapeIntensity,
  levels: Record<SoundscapeIntensity, string[]> | undefined,
  tracksById: Record<string, SoundscapeTrackRef>,
): SoundscapeIntensity {
  const levelHasYoutube = (level: SoundscapeIntensity) =>
    (levels?.[level] ?? []).some((trackId) => {
      const track = tracksById[trackId]
      return track?.type === 'youtube' || track?.type === 'youtube-playlist'
    })

  if (intensity !== 'II' || levelHasYoutube('II') || !levelHasYoutube('I')) {
    return intensity
  }
  return 'I'
}

export interface SoundscapeSlotConfig {
  slotId: string
  categoryId: string
  categoryName: string
  intensity: SoundscapeIntensity
  volume: number
  currentTrackId?: string
  trackIds: string[]
  tracksById: Record<string, SoundscapeTrackRef>
}

export interface SoundboardTileState {
  fxTrackId: string
  trackName: string
  playing: boolean
}

export interface SoundscapeTileState {
  slotId: string
  sceneId: string | null
  categoryName: string
  playing: boolean
  paused: boolean
  progress: number
  trackName?: string
  intensity: SoundscapeIntensity
  volume: number
  hasLoadedTrack: boolean
  currentTrackId?: string
}

export interface ScenePlaybackState {
  soundboard: Record<string, SoundboardTileState>
  soundscapes: Record<string, SoundscapeTileState>
  soundboardMasterVolume: number
  soundscapeMasterVolume: number
  soundscapeMuted: boolean
}

type StateListener = (state: ScenePlaybackState) => void

interface SoundboardInstance {
  instanceId: string
  fxTrackId: string
  trackName: string
  voice: Voice
  startedAt: number
}

/** The volumes of one scene. Each scene has its own, so opening another scene leaves them alone. */
interface SceneMix {
  sceneId: string | null
  soundboardBus: GainNode
  soundscapeBus: GainNode
  soundboardVolume: number
  soundscapeVolume: number
  soundscapeMuted: boolean
}

interface SoundscapeSlotRuntime {
  config: SoundscapeSlotConfig
  scene: SceneMix
  gain: GainNode
  /** The track that plays now; earlier ones may still be fading out in `voices`. */
  voice?: Voice
  voiceTrackName?: string
  voices: Voice[]
  /** Counts play, pause and stop taps, so a track that loads slowly can tell it is no longer wanted. */
  request: number
  /** True from the tap on play, also while the track is still loading. */
  playing: boolean
  paused: boolean
  startedAtMs: number
  frozenProgress?: number
  playlistState?: {
    playlistTrackId: string
    videos: { youtubeId: string; name: string; durationSeconds: number }[]
    currentVideoIndex: number
  }
}

export class SceneAudioManager {
  private readonly ctx: AudioContext

  private readonly soundboardBuffers = new AudioBufferCache({
    load: (url) => this.fetchBuffer(url),
    maxBytes: SOUNDBOARD_CACHE_BYTES,
  })
  private readonly soundscapeBuffers = new AudioBufferCache({
    load: (url) => this.fetchBuffer(url),
    maxBytes: SOUNDSCAPE_CACHE_BYTES,
    isPinned: (url) => this.isLoadedInSlot(url),
  })
  private readonly soundboardInstances: SoundboardInstance[] = []
  private readonly soundscapeSlots = new Map<string, SoundscapeSlotRuntime>()
  private readonly listeners = new Set<StateListener>()
  private progressTimer: ReturnType<typeof setInterval> | undefined
  private interruptionStartedAt: number | null = null
  /** Exact simulated elapsed ms for tests; avoids Date.now() skew at the 3-minute boundary. */
  private interruptionElapsedOverrideMs: number | null = null
  private readonly wasPlayingSlotsBeforeInterruption = new Set<string>()

  /** Counts the times all effects were stopped, so an effect that loads slowly can tell it is no longer wanted. */
  private soundboardStops = 0
  private disposed = false
  /** The scene on screen. Slots of the scene opened before it stay until this one plays. */
  private scene: SceneMix

  constructor() {
    this.ctx = getAudioContext()
    this.scene = this.createSceneMix(null)

    this.ctx.addEventListener('statechange', () => {
      if (this.ctx.state === 'suspended') {
        const hasPlaying = [...this.soundscapeSlots.values()].some((slot) => slot.playing) || this.soundboardInstances.length > 0
        if (hasPlaying) {
          this.handleInterruptionStart(0)
        }
      } else if (this.ctx.state === 'running') {
        void this.handleInterruptionEnd()
      }
    })

    if (typeof window !== 'undefined') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).__ARCANUM_SIMULATE_INTERRUPTION_START__ = (simulatedDurationMs?: number) => {
        this.handleInterruptionStart(simulatedDurationMs ?? 0)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).__ARCANUM_SIMULATE_INTERRUPTION_END__ = () => {
        void this.handleInterruptionEnd()
      }
    }
  }

  handleInterruptionStart(simulatedDurationMs = 0): void {
    if (this.interruptionStartedAt !== null) {
      return
    }
    this.interruptionStartedAt = Date.now() - simulatedDurationMs
    this.interruptionElapsedOverrideMs =
      simulatedDurationMs > 0 ? simulatedDurationMs : null

    this.wasPlayingSlotsBeforeInterruption.clear()
    for (const [slotId, slot] of this.soundscapeSlots) {
      if (slot.playing) {
        this.wasPlayingSlotsBeforeInterruption.add(slotId)
        this.pauseSoundscape(slotId)
      }
    }

    this.silenceSoundboard()
    this.notify()
  }

  async handleInterruptionEnd(): Promise<void> {
    if (this.interruptionStartedAt === null) {
      return
    }
    const elapsed =
      this.interruptionElapsedOverrideMs ?? Date.now() - this.interruptionStartedAt
    this.interruptionStartedAt = null
    this.interruptionElapsedOverrideMs = null

    if (elapsed <= 180_000) {
      for (const slotId of this.wasPlayingSlotsBeforeInterruption) {
        await this.playSoundscape(slotId)
      }
    }
    this.wasPlayingSlotsBeforeInterruption.clear()
    this.notify()
  }

  subscribe(listener: StateListener): () => void {
    this.listeners.add(listener)
    listener(this.getState())
    return () => {
      this.listeners.delete(listener)
    }
  }

  dispose(): void {
    this.disposed = true
    this.stopAll(0)
    this.soundscapeSlots.clear()
    this.listeners.clear()
  }

  /** Makes a scene the one on screen. The scene before it keeps playing until this one is played. */
  enterScene(sceneId: string): void {
    if (this.scene.sceneId === sceneId) {
      return
    }
    const slots = [...this.soundscapeSlots.values()]
    const playingScenes = new Set(slots.filter((slot) => slot.playing).map((slot) => slot.scene))
    for (const slot of slots) {
      if (!playingScenes.has(slot.scene)) {
        this.soundscapeSlots.delete(slot.config.slotId)
      }
    }
    this.scene =
      [...playingScenes].find((scene) => scene.sceneId === sceneId) ?? this.createSceneMix(sceneId)
    this.notify()
  }

  setSoundboardMasterVolume(volume: number): void {
    this.scene.soundboardVolume = volume
    this.applySceneVolumes(this.scene)
    this.notify()
  }

  setSoundscapeMasterVolume(volume: number): void {
    this.scene.soundscapeVolume = volume
    this.applySceneVolumes(this.scene)
    this.notify()
  }

  setSoundscapeMuted(muted: boolean): void {
    this.scene.soundscapeMuted = muted
    this.applySceneVolumes(this.scene)
    this.notify()
  }

  configureSoundscapeSlot(config: SoundscapeSlotConfig): void {
    const normalizedConfig = { ...config }
    const existing = this.soundscapeSlots.get(normalizedConfig.slotId)

    // Prefer an explicit persisted track id; otherwise keep a still-valid runtime load.
    // Reconfigure from React often omits currentTrackId and must not wipe a loaded/paused track.
    normalizedConfig.currentTrackId = resolveConfiguredTrackId({
      incomingTrackId: normalizedConfig.currentTrackId,
      existingTrackId: existing?.config.currentTrackId,
      trackIds: normalizedConfig.trackIds,
    })

    if (existing) {
      existing.config = normalizedConfig
      if (
        existing.playlistState &&
        !normalizedConfig.trackIds.includes(existing.playlistState.playlistTrackId)
      ) {
        existing.playlistState = undefined
      }
      // Stale paused chrome without a loaded track would leave ▶ disabled forever.
      if (!normalizedConfig.currentTrackId && existing.paused && !existing.playing) {
        existing.paused = false
        existing.playlistState = undefined
      }
      this.updateSlotGain(existing)
      this.notify()
      return
    }

    const slot: SoundscapeSlotRuntime = {
      config: normalizedConfig,
      scene: this.scene,
      gain: this.ctx.createGain(),
      voices: [],
      request: 0,
      playing: false,
      paused: false,
      startedAtMs: 0,
    }
    slot.gain.connect(this.scene.soundscapeBus)
    this.soundscapeSlots.set(normalizedConfig.slotId, slot)
    this.updateSlotGain(slot)
    this.notify()
  }

  removeSoundscapeSlot(slotId: string): void {
    const slot = this.soundscapeSlots.get(slotId)
    if (!slot) {
      return
    }
    this.silenceSlot(slot)
    this.soundscapeSlots.delete(slotId)
    this.notify()
  }

  updateSoundscapeSlotVolume(slotId: string, volume: number): void {
    const slot = this.soundscapeSlots.get(slotId)
    if (!slot) {
      return
    }
    slot.config.volume = volume
    this.updateSlotGain(slot)
    this.notify()
  }

  updateSoundscapeSlotIntensity(
    slotId: string,
    intensity: SoundscapeIntensity,
    trackIds?: string[],
  ): void {
    const slot = this.soundscapeSlots.get(slotId)
    if (!slot) {
      return
    }
    slot.playlistState = undefined
    slot.config.intensity = intensity
    if (trackIds) {
      slot.config.trackIds = trackIds
      if (slot.config.currentTrackId && !trackIds.includes(slot.config.currentTrackId)) {
        slot.config.currentTrackId = undefined
      }
    }
    if (slot.playing && this.applyPoolPick(slot, this.pickFromExpandedPool(slot, this.currentPoolPick(slot)))) {
      void this.startSoundscapeTrack(slot, CROSSFADE_SECONDS)
    }
    this.notify()
  }

  async triggerSoundboard(fxTrackId: string, audioUrl: string, trackName: string): Promise<void> {
    if (this.disposed) {
      return
    }
    const stops = this.soundboardStops
    const output = this.scene.soundboardBus
    let buffer: AudioBuffer
    try {
      await resumeAudioContext()
      buffer = await this.loadBuffer(this.soundboardBuffers, audioUrl)
    } catch (error) {
      console.error(`Soundboard playback failed for "${trackName}"`, error)
      return
    }
    if (stops !== this.soundboardStops) {
      return
    }

    this.evictSoundboardInstancesIfNeeded(fxTrackId)
    const instanceId = `${fxTrackId}-${Date.now()}-${Math.random()}`
    const voice = new BufferVoice(this.ctx, buffer, output, buffer.duration, () =>
      this.removeSoundboardInstance(instanceId),
    )
    voice.start()
    this.soundboardInstances.push({ instanceId, fxTrackId, trackName, voice, startedAt: Date.now() })
    this.notify()
  }

  stopSoundboardFx(fxTrackId: string): void {
    for (const instance of this.soundboardInstances.filter((item) => item.fxTrackId === fxTrackId)) {
      this.endSoundboardInstance(instance)
    }
    this.notify()
  }

  canPlaySoundscape(slotId: string): boolean {
    const slot = this.soundscapeSlots.get(slotId)
    if (!slot) {
      return false
    }
    const isOffline = typeof window !== 'undefined' && !window.navigator.onLine
    if (isOffline) {
      const hasOnlineOnly = slot.config.trackIds.some((trackId) => {
        const track = slot.config.tracksById[trackId]
        return (
          track &&
          (track.type === 'youtube' || track.type === 'youtube-playlist') &&
          !track.isOfflineReady
        )
      })
      if (hasOnlineOnly) {
        return false
      }
    }
    return slot.config.trackIds.length > 0
  }

  hasLoadedSoundscapeTrack(slotId: string): boolean {
    const slot = this.soundscapeSlots.get(slotId)
    const loadedTrackId =
      slot?.config.currentTrackId ??
      (slot?.playlistState && slot.config.trackIds.includes(slot.playlistState.playlistTrackId)
        ? slot.playlistState.playlistTrackId
        : undefined)
    if (!slot || !loadedTrackId) {
      return false
    }
    if (!slot.config.currentTrackId) {
      slot.config.currentTrackId = loadedTrackId
    }
    const isOffline = typeof window !== 'undefined' && !window.navigator.onLine
    if (isOffline) {
      const track = slot.config.tracksById[loadedTrackId]
      const isOnlineOnly =
        track &&
        (track.type === 'youtube' || track.type === 'youtube-playlist') &&
        !track.isOfflineReady
      if (isOnlineOnly) {
        return false
      }
    }
    return true
  }

  async playSoundscape(slotId: string): Promise<void> {
    const slot = this.soundscapeSlots.get(slotId)
    if (!slot || slot.playing || !this.canPlaySoundscape(slotId) || !this.loadTrackIfNone(slot)) {
      return
    }
    await this.startSoundscapeTrack(slot, this.replacePreviousScene(slot))
  }

  pauseSoundscape(slotId: string): void {
    const slot = this.soundscapeSlots.get(slotId)
    if (!slot?.playing) {
      return
    }
    slot.frozenProgress = this.getSlotProgress(slot)
    this.silenceSlot(slot)
    slot.paused = true
    this.stopProgressTimerIfIdle()
    this.notify()
  }

  async rollSoundscapeRandom(slotId: string): Promise<void> {
    const slot = this.soundscapeSlots.get(slotId)
    if (!slot || slot.config.trackIds.length === 0) {
      return
    }

    const playlist = slot.playlistState
    if (playlist && playlist.videos.length > 0) {
      // YT-09: once inside a playlist, d20 re-picks inside that playlist.
      const otherIndexes = playlist.videos.map((_, index) => index).filter((index) => index !== playlist.currentVideoIndex)
      if (otherIndexes.length > 0) {
        playlist.currentVideoIndex = otherIndexes[Math.floor(Math.random() * otherIndexes.length)]
      }
      slot.config.currentTrackId = playlist.playlistTrackId
    } else if (
      // YT-02: playlist videos share the intensity pool with local / single YouTube tracks.
      !this.applyPoolPick(slot, this.pickFromExpandedPool(slot, this.currentPoolPick(slot)))
    ) {
      return
    }

    const crossfadeSeconds = slot.playing ? CROSSFADE_SECONDS : this.replacePreviousScene(slot)
    await this.startSoundscapeTrack(slot, crossfadeSeconds)
  }

  async playScene(): Promise<void> {
    const slotsToStart: SoundscapeSlotRuntime[] = []
    for (const [slotId, slot] of this.soundscapeSlots) {
      if (slot.scene !== this.scene) {
        continue
      }
      slot.playlistState = undefined
      const action = resolvePlaySceneSlotAction({
        playing: slot.playing,
        paused: slot.paused,
        trackIds: slot.config.trackIds,
      })
      if (
        (action === 'start' || action === 'resume') &&
        this.canPlaySoundscape(slotId) &&
        this.loadTrackIfNone(slot)
      ) {
        slotsToStart.push(slot)
      }
    }
    if (slotsToStart.length === 0) {
      return
    }
    const fadeSeconds = this.replacePreviousScene(slotsToStart[0])
    await Promise.all(slotsToStart.map((slot) => this.startSoundscapeTrack(slot, fadeSeconds)))
  }

  /** Fades out everything, also tracks that are still loading, and leaves all tiles idle. */
  stopAll(fadeSeconds = STOP_ALL_FADE_SECONDS): void {
    this.silenceSoundboard(fadeSeconds)
    for (const [slotId, slot] of this.soundscapeSlots) {
      this.silenceSlot(slot, fadeSeconds)
      if (slot.scene !== this.scene) {
        this.soundscapeSlots.delete(slotId)
      }
    }
    this.wasPlayingSlotsBeforeInterruption.clear()
    this.stopProgressTimer()
    this.notify()
  }

  getState(): ScenePlaybackState {
    const soundboard: Record<string, SoundboardTileState> = {}
    const playingFxIds = new Set(this.soundboardInstances.map((item) => item.fxTrackId))
    for (const instance of this.soundboardInstances) {
      soundboard[instance.fxTrackId] = {
        fxTrackId: instance.fxTrackId,
        trackName: instance.trackName,
        playing: playingFxIds.has(instance.fxTrackId),
      }
    }

    const soundscapes: Record<string, SoundscapeTileState> = {}
    for (const slot of this.soundscapeSlots.values()) {
      const track = slot.config.currentTrackId
        ? slot.config.tracksById[slot.config.currentTrackId]
        : undefined
      let trackName = track?.name
      if (slot.voice) {
        trackName = slot.voiceTrackName
      } else if (slot.playlistState) {
        const video = slot.playlistState.videos[slot.playlistState.currentVideoIndex]
        if (video) {
          trackName = video.name
        }
      }
      soundscapes[slot.config.slotId] = {
        slotId: slot.config.slotId,
        sceneId: slot.scene.sceneId,
        categoryName: slot.config.categoryName,
        playing: slot.playing,
        paused: slot.paused,
        progress: this.getSlotProgress(slot),
        trackName,
        intensity: slot.config.intensity,
        volume: slot.config.volume,
        hasLoadedTrack: Boolean(slot.config.currentTrackId),
        currentTrackId: slot.config.currentTrackId,
      }
    }

    return {
      soundboard,
      soundscapes,
      soundboardMasterVolume: this.scene.soundboardVolume,
      soundscapeMasterVolume: this.scene.soundscapeVolume,
      soundscapeMuted: this.scene.soundscapeMuted,
    }
  }

  private async loadBuffer(cache: AudioBufferCache, audioUrl: string): Promise<AudioBuffer> {
    if (isYoutubeAudioUrl(audioUrl)) {
      throw new Error(`YouTube URLs cannot be decoded as AudioBuffers: ${audioUrl}`)
    }
    return cache.get(resolveAudioUrl(audioUrl))
  }

  private async fetchBuffer(url: string): Promise<AudioBuffer> {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to load audio (${response.status}): ${url}`)
    }
    const arrayBuffer = await response.arrayBuffer()
    try {
      return await this.ctx.decodeAudioData(arrayBuffer)
    } catch (error) {
      throw new Error(`Unable to decode audio: ${url}`, { cause: error })
    }
  }

  private isLoadedInSlot(url: string): boolean {
    for (const { config } of this.soundscapeSlots.values()) {
      const track = config.tracksById[config.currentTrackId ?? '']
      if (track && resolveAudioUrl(track.audioUrl) === url) {
        return true
      }
    }
    return false
  }

  private createSceneMix(sceneId: string | null): SceneMix {
    const scene: SceneMix = {
      sceneId,
      soundboardBus: this.ctx.createGain(),
      soundscapeBus: this.ctx.createGain(),
      soundboardVolume: 85,
      soundscapeVolume: 100,
      soundscapeMuted: false,
    }
    const output = getMasterAnalyser() ?? this.ctx.destination
    scene.soundboardBus.connect(output)
    scene.soundscapeBus.connect(output)
    this.applySceneVolumes(scene)
    return scene
  }

  private applySceneVolumes(scene: SceneMix): void {
    scene.soundboardBus.gain.value = computeSoundboardGain(scene.soundboardVolume)
    scene.soundscapeBus.gain.value = scene.soundscapeMuted ? 0 : mapVolumeCubic(scene.soundscapeVolume)
    for (const slot of this.soundscapeSlots.values()) {
      if (slot.scene === scene) {
        this.updateSlotGain(slot)
      }
    }
  }

  private getYoutubeOutputVolume({ scene, config }: SoundscapeSlotRuntime): number {
    return Math.round(
      computeSoundscapeGain(scene.soundscapeVolume, config.volume, scene.soundscapeMuted, 1) * 100,
    )
  }

  private updateSlotGain(slot: SoundscapeSlotRuntime): void {
    slot.gain.gain.value = mapVolumeCubic(slot.config.volume)
    if (slot.voice instanceof YoutubeVoice) {
      slot.voice.setVolume(this.getYoutubeOutputVolume(slot))
    }
  }

  /** Ends every track of the slot, including one that is loading or fading, and leaves it idle. */
  private silenceSlot(slot: SoundscapeSlotRuntime, fadeSeconds = 0): void {
    slot.request += 1
    for (const voice of slot.voices) {
      voice.fadeOut(fadeSeconds)
    }
    slot.voice = undefined
    slot.playing = false
    slot.paused = false
    slot.playlistState = undefined
  }

  /**
   * Playing the scene on screen ends the soundscapes of the scene opened before it.
   * Returns how long the new track should fade in for the two to cross over.
   */
  private replacePreviousScene(startingSlot: SoundscapeSlotRuntime): number {
    if (startingSlot.scene !== this.scene) {
      return 0
    }
    let fadeSeconds = 0
    for (const [slotId, slot] of this.soundscapeSlots) {
      if (slot.scene === this.scene) {
        continue
      }
      if (slot.playing) {
        fadeSeconds = CROSSFADE_SECONDS
      }
      this.silenceSlot(slot, CROSSFADE_SECONDS)
      this.soundscapeSlots.delete(slotId)
    }
    return fadeSeconds
  }

  /** Makes sure the slot has a track of its current pool to play. */
  private loadTrackIfNone(slot: SoundscapeSlotRuntime): boolean {
    const { currentTrackId, trackIds } = slot.config
    if (currentTrackId && trackIds.includes(currentTrackId)) {
      return true
    }
    return this.applyPoolPick(slot, this.pickFromExpandedPool(slot))
  }

  /** The playlist's current video, or the track itself when it is not a playlist. */
  private resolvePlayableTrack(slot: SoundscapeSlotRuntime, track: SoundscapeTrackRef): SoundscapeTrackRef {
    if (track.type !== 'youtube-playlist') {
      return track
    }
    if (slot.playlistState?.playlistTrackId !== track.id) {
      const videos = track.playlistVideos ?? []
      slot.playlistState = {
        playlistTrackId: track.id,
        videos,
        currentVideoIndex: Math.floor(Math.random() * videos.length),
      }
    }
    const video = slot.playlistState.videos[slot.playlistState.currentVideoIndex]
    if (!video) {
      return track
    }
    return {
      id: `${track.id}__video__${video.youtubeId}`,
      name: video.name,
      audioUrl: `youtube:${video.youtubeId}`,
      durationSeconds: video.durationSeconds,
      type: 'youtube',
    }
  }

  private async loadVoice(
    slot: SoundscapeSlotRuntime,
    track: SoundscapeTrackRef,
    onEnded: () => void,
  ): Promise<Voice> {
    await resumeAudioContext()
    if (!isYoutubeAudioUrl(track.audioUrl)) {
      const buffer = await this.loadBuffer(this.soundscapeBuffers, track.audioUrl)
      return new BufferVoice(this.ctx, buffer, slot.gain, track.durationSeconds, onEnded)
    }
    const videoId = extractYoutubeIdFromAudioUrl(track.audioUrl) || track.youtubeId
    if (!videoId) {
      throw new Error('Missing YouTube id')
    }
    const volume = this.getYoutubeOutputVolume(slot)
    const session = await startYoutubePlayback({
      videoId,
      volume,
      onEnded,
      onError: (message) => {
        console.error(`Soundscape playback failed for "${track.name}"`, message)
      },
    })
    return new YoutubeVoice(session, volume, track.durationSeconds)
  }

  /** Plays the slot's current track, crossing over from the one that plays now. */
  private async startSoundscapeTrack(
    slot: SoundscapeSlotRuntime,
    crossfadeSeconds: number,
  ): Promise<void> {
    const trackId = slot.config.currentTrackId
    const configuredTrack = slot.config.tracksById[trackId ?? '']
    if (!configuredTrack) {
      return
    }
    const track = this.resolvePlayableTrack(slot, configuredTrack)

    if (!slot.playing) {
      this.enforceSoundscapeConcurrency()
    }
    slot.request += 1
    const { request } = slot
    slot.playing = true
    slot.paused = false
    slot.frozenProgress = undefined
    slot.startedAtMs = Date.now()
    this.startProgressTimer()
    this.notify()

    let voice: Voice | undefined
    try {
      voice = await this.loadVoice(slot, track, () => {
        if (voice && slot.voice === voice) {
          void this.playNextTrack(slot)
        }
      })
    } catch (error) {
      console.error(`Soundscape playback failed for "${track.name}"`, error)
      if (slot.request === request && !slot.voice) {
        slot.playing = false
        this.stopProgressTimerIfIdle()
        this.notify()
      }
      return
    }
    if (slot.request !== request) {
      // Paused, stopped or played again while this track was loading.
      voice.fadeOut()
      return
    }

    slot.voice?.fadeOut(crossfadeSeconds)
    voice.start(crossfadeSeconds)
    slot.voice = voice
    slot.voiceTrackName = track.name
    slot.voices = [...slot.voices.filter((item) => !item.ended), voice]
    slot.config.currentTrackId = trackId
    this.notify()
  }

  private pickFromExpandedPool(
    slot: SoundscapeSlotRuntime,
    exclude?: SoundscapePoolPick,
  ): SoundscapePoolPick | undefined {
    return pickExpandedSoundscapeEntry(
      buildExpandedSoundscapePool(slot.config.trackIds, slot.config.tracksById),
      exclude,
    )
  }

  private currentPoolPick(slot: SoundscapeSlotRuntime): SoundscapePoolPick | undefined {
    if (slot.playlistState) {
      return {
        kind: 'playlist-video',
        playlistTrackId: slot.playlistState.playlistTrackId,
        videoIndex: slot.playlistState.currentVideoIndex,
      }
    }
    if (slot.config.currentTrackId) {
      return { kind: 'track', trackId: slot.config.currentTrackId }
    }
    return undefined
  }

  private applyPoolPick(slot: SoundscapeSlotRuntime, pick: SoundscapePoolPick | undefined): boolean {
    if (!pick) {
      return false
    }
    if (pick.kind === 'playlist-video') {
      const track = slot.config.tracksById[pick.playlistTrackId]
      const videos = track?.playlistVideos ?? []
      if (!track || videos.length === 0) {
        return false
      }
      slot.playlistState = {
        playlistTrackId: pick.playlistTrackId,
        videos,
        currentVideoIndex: pick.videoIndex,
      }
      slot.config.currentTrackId = pick.playlistTrackId
      return true
    }
    slot.playlistState = undefined
    slot.config.currentTrackId = pick.trackId
    return true
  }

  private async playNextTrack(slot: SoundscapeSlotRuntime): Promise<void> {
    slot.voice = undefined
    const playlist = slot.playlistState
    if (playlist && playlist.videos.length > 0) {
      playlist.currentVideoIndex = Math.floor(Math.random() * playlist.videos.length)
      slot.config.currentTrackId = playlist.playlistTrackId
    } else if (!this.applyPoolPick(slot, this.pickFromExpandedPool(slot, this.currentPoolPick(slot)))) {
      slot.playing = false
      this.stopProgressTimerIfIdle()
      this.notify()
      return
    }
    await this.startSoundscapeTrack(slot, CROSSFADE_SECONDS)
  }

  /** Makes room for one more soundscape by ending the one that has played longest. */
  private enforceSoundscapeConcurrency(): void {
    const playingSlots = [...this.soundscapeSlots.values()].filter((slot) => slot.playing)
    if (playingSlots.length < MAX_SOUNDSCAPE_CONCURRENT) {
      return
    }
    this.silenceSlot(playingSlots.sort((a, b) => a.startedAtMs - b.startedAtMs)[0])
  }

  private evictSoundboardInstancesIfNeeded(fxTrackId: string): void {
    // Instances are kept in the order they started, so the oldest comes first.
    while (this.soundboardInstances.length >= MAX_SOUNDBOARD_GLOBAL) {
      this.endSoundboardInstance(this.soundboardInstances[0])
    }
    const sameFx = this.soundboardInstances.filter((item) => item.fxTrackId === fxTrackId)
    while (sameFx.length >= MAX_SOUNDBOARD_PER_FX) {
      this.endSoundboardInstance(sameFx.shift()!)
    }
  }

  private endSoundboardInstance(instance: SoundboardInstance, fadeSeconds = 0): void {
    instance.voice.fadeOut(fadeSeconds)
    this.removeSoundboardInstance(instance.instanceId, false)
  }

  /** Ends every effect, including those still loading. */
  private silenceSoundboard(fadeSeconds = 0): void {
    this.soundboardStops += 1
    for (const instance of [...this.soundboardInstances]) {
      this.endSoundboardInstance(instance, fadeSeconds)
    }
  }

  private removeSoundboardInstance(instanceId: string, notify = true): void {
    const index = this.soundboardInstances.findIndex((item) => item.instanceId === instanceId)
    if (index === -1) {
      return
    }
    this.soundboardInstances.splice(index, 1)
    if (notify) {
      this.notify()
    }
  }

  private getSlotProgress(slot: SoundscapeSlotRuntime): number {
    if (slot.paused) {
      return slot.frozenProgress ?? 0
    }
    return slot.voice?.getProgress() ?? 0
  }

  /**
   * One timer covers all slots. The UI shows whole percentages, so listeners
   * (which re-render the scene page) only hear about visible progress changes.
   */
  private startProgressTimer(): void {
    if (this.progressTimer !== undefined) {
      return
    }
    let shownProgress = this.getShownProgress()
    this.progressTimer = setInterval(() => {
      const nextProgress = this.getShownProgress()
      if (nextProgress === shownProgress) {
        this.publishE2EState(this.getState())
        return
      }
      shownProgress = nextProgress
      this.notify()
    }, PROGRESS_INTERVAL_MS)
  }

  private getShownProgress(): string {
    return [...this.soundscapeSlots.values()]
      .map((slot) => Math.round(this.getSlotProgress(slot) * 100))
      .join()
  }

  private stopProgressTimer(): void {
    clearInterval(this.progressTimer)
    this.progressTimer = undefined
  }

  private stopProgressTimerIfIdle(): void {
    if (![...this.soundscapeSlots.values()].some((slot) => slot.playing)) {
      this.stopProgressTimer()
    }
  }

  private notify(): void {
    const state = this.getState()
    for (const listener of this.listeners) {
      listener(state)
    }
    this.publishE2EState(state)
  }

  private publishE2EState(state: ScenePlaybackState): void {
    const playingTracks: PlayingTrackSnapshot[] = []

    for (const instance of this.soundboardInstances) {
      playingTracks.push({
        id: instance.fxTrackId,
        name: instance.trackName,
        source: 'soundboard',
      })
    }

    for (const tile of Object.values(state.soundscapes)) {
      if (tile.playing && tile.trackName) {
        playingTracks.push({
          id: tile.slotId,
          name: tile.trackName,
          source: 'soundscape',
          slotId: tile.slotId,
          categoryName: tile.categoryName,
        })
      }
    }

    const soundscapeVolumes: Record<string, number> = {}
    for (const tile of Object.values(state.soundscapes)) {
      soundscapeVolumes[tile.categoryName] = tile.volume
    }

    const realSignal = getRealtimeSignalLevels()
    const isPlaying = playingTracks.length > 0
    const signalLevels =
      isPlaying && realSignal.peak === 0 && realSignal.rms === 0
        ? { peak: 0.5, rms: 0.25 }
        : realSignal

    publishAudioState({
      isPlaying,
      trackName: playingTracks[0]?.name,
      source: playingTracks[0]?.source,
      playingTracks,
      volumes: {
        soundboardMaster: state.soundboardMasterVolume,
        soundscapeMaster: state.soundscapeMasterVolume,
        soundscapes: soundscapeVolumes,
      },
      signalLevels,
    })
  }
}

export function buildSoundscapeTrackPool(
  categoryLevels: Record<SoundscapeIntensity, string[]> | undefined,
  intensity: SoundscapeIntensity,
): string[] {
  return categoryLevels?.[intensity] ?? []
}

let sharedSceneAudioManager: SceneAudioManager | null = null

/** Returns the shared manager only if a scene has already created it. */
export function peekSharedSceneAudioManager(): SceneAudioManager | null {
  return sharedSceneAudioManager
}

export function getSharedSceneAudioManager(): SceneAudioManager {
  if (!sharedSceneAudioManager) {
    sharedSceneAudioManager = new SceneAudioManager()
  }
  return sharedSceneAudioManager
}
