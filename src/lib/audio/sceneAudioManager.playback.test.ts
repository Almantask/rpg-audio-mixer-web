import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getRealtimeSignalLevels, resetAudioContextForTests } from './audioContextManager'
import { SceneAudioManager, peekSharedSceneAudioManager } from './sceneAudioManager'

const createdContexts = vi.fn()

/** Every track that was started; `stopsAt` is when its sound ends, if it was told to. */
let started: FakeSource[] = []

/** Tracks that keep sounding; a track that is fading out no longer counts. */
const sounding = () => started.filter((item) => item.stopsAt === undefined).map((item) => item.url)
const volumeOf = (url: string) => started.find((item) => item.url === url)!.volume()

function fakeParam() {
  return {
    value: 1,
    cancelScheduledValues: vi.fn(),
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
  }
}

class FakeNode {
  output?: FakeNode
  constructor(readonly gain = fakeParam()) {}
  connect(output: FakeNode) {
    this.output = output
  }
  disconnect() {}
  volume(): number {
    return this.gain.value * (this.output?.volume?.() ?? 1)
  }
}

class FakeSource extends FakeNode {
  buffer: { url: string } | null = null
  onended: (() => void) | null = null
  stopsAt?: number
  get url() {
    return this.buffer?.url ?? ''
  }
  start() {
    started.push(this)
  }
  stop(when = 0) {
    this.stopsAt = when
  }
}

class FakeAudioContext {
  state = 'running'
  currentTime = 0
  destination = {}
  constructor() {
    createdContexts()
  }
  addEventListener() {}
  async resume() {}
  createGain() {
    return new FakeNode(fakeParam())
  }
  createAnalyser() {
    return { fftSize: 0, frequencyBinCount: 4, connect: vi.fn(), getFloatTimeDomainData: vi.fn() }
  }
  createBufferSource() {
    return new FakeSource()
  }
  async decodeAudioData(data: { url: string }) {
    return { length: 4, numberOfChannels: 2, url: data.url }
  }
}

function configureSlot(manager: SceneAudioManager, id: string) {
  manager.configureSoundscapeSlot({
    slotId: id,
    categoryId: id,
    categoryName: id,
    intensity: 'I',
    volume: 100,
    trackIds: [`${id}-track`],
    tracksById: {
      [`${id}-track`]: {
        id: `${id}-track`,
        name: `${id} track`,
        audioUrl: `/${id}.ogg`,
        durationSeconds: 100,
      },
    },
  })
}

const audioResponse = (url = '') => ({ ok: true, arrayBuffer: async () => ({ url }) })

/** Audio that only finishes loading when the test says so. */
function stubSlowAudio() {
  const waiting: Array<() => void> = []
  vi.stubGlobal(
    'fetch',
    vi.fn((url: string) => new Promise((resolve) => waiting.push(() => resolve(audioResponse(url))))),
  )
  return async () => {
    waiting.splice(0).forEach((resolve) => resolve())
    await vi.advanceTimersByTimeAsync(0)
  }
}

function stubAudio() {
  vi.stubGlobal('fetch', vi.fn(async (url: string) => audioResponse(url)))
}

describe('SceneAudioManager playback', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    createdContexts.mockClear()
    started = []
    resetAudioContextForTests()
    vi.stubGlobal('AudioContext', FakeAudioContext)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    resetAudioContextForTests()
  })

  it('does not start the audio engine just to read signal levels or look for a manager', () => {
    expect(getRealtimeSignalLevels()).toEqual({ peak: 0, rms: 0 })
    expect(peekSharedSceneAudioManager()).toBeNull()
    expect(createdContexts).not.toHaveBeenCalled()
  })

  it('notifies once per whole percent of progress while tracks play', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => audioResponse()))
    const manager = new SceneAudioManager()
    configureSlot(manager, 'forest')
    configureSlot(manager, 'rain')
    await manager.playScene()
    const listener = vi.fn()
    manager.subscribe(listener)
    listener.mockClear()

    await vi.advanceTimersByTimeAsync(10_000)

    // Both 100 s tracks move from 0% to 10% together.
    expect(listener).toHaveBeenCalledTimes(10)
    const lastState = listener.mock.lastCall?.[0]
    expect(Math.round(lastState.soundscapes.forest.progress * 100)).toBe(10)
    manager.dispose()
  })

  it('stops tracking progress when nothing is playing', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => audioResponse()))
    const manager = new SceneAudioManager()
    configureSlot(manager, 'forest')
    await manager.playSoundscape('forest')
    expect(vi.getTimerCount()).toBe(1)

    manager.pauseSoundscape('forest')

    expect(vi.getTimerCount()).toBe(0)
  })

  it('loads every soundscape of a scene at the same time', async () => {
    const release: Array<() => void> = []
    const fetchMock = vi.fn(
      () => new Promise((resolve) => release.push(() => resolve(audioResponse()))),
    )
    vi.stubGlobal('fetch', fetchMock)
    const manager = new SceneAudioManager()
    configureSlot(manager, 'forest')
    configureSlot(manager, 'rain')

    const started = manager.playScene()
    await vi.advanceTimersByTimeAsync(0)

    expect(fetchMock).toHaveBeenCalledTimes(2)
    release.forEach((resolve) => resolve())
    await started
    expect(fetchMock).toHaveBeenCalledTimes(2)
    const { soundscapes } = manager.getState()
    expect(soundscapes.forest.playing && soundscapes.rain.playing).toBe(true)
    manager.dispose()
  })
})

describe('SceneAudioManager last tap wins', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    started = []
    resetAudioContextForTests()
    vi.stubGlobal('AudioContext', FakeAudioContext)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    resetAudioContextForTests()
  })

  it('shows a soundscape as playing as soon as play is tapped', () => {
    stubSlowAudio()
    const manager = new SceneAudioManager()
    configureSlot(manager, 'forest')

    void manager.playSoundscape('forest')

    expect(manager.getState().soundscapes.forest.playing).toBe(true)
  })

  it('stays silent when paused before the track has loaded', async () => {
    const finishLoading = stubSlowAudio()
    const manager = new SceneAudioManager()
    configureSlot(manager, 'forest')

    void manager.playSoundscape('forest')
    await vi.advanceTimersByTimeAsync(0)
    manager.pauseSoundscape('forest')
    await finishLoading()

    expect(started).toHaveLength(0)
    expect(manager.getState().soundscapes.forest).toMatchObject({ playing: false, paused: true })
  })

  it('starts one track however often play and pause are tapped while it loads', async () => {
    const finishLoading = stubSlowAudio()
    const manager = new SceneAudioManager()
    configureSlot(manager, 'forest')

    for (let tap = 0; tap < 5; tap += 1) {
      void manager.playSoundscape('forest')
      await vi.advanceTimersByTimeAsync(0)
      manager.pauseSoundscape('forest')
    }
    void manager.playSoundscape('forest')
    await vi.advanceTimersByTimeAsync(0)
    await finishLoading()

    expect(started).toHaveLength(1)
    expect(sounding()).toHaveLength(1)
  })

  it('pausing during a crossfade silences the old and the new track', async () => {
    stubAudio()
    const manager = new SceneAudioManager()
    configureSlot(manager, 'forest')
    await manager.playSoundscape('forest')
    await manager.rollSoundscapeRandom('forest')
    expect(started).toHaveLength(2)

    manager.pauseSoundscape('forest')

    expect(started.map((source) => source.stopsAt)).toEqual([0, 0])
    await vi.advanceTimersByTimeAsync(5_000)
    expect(started).toHaveLength(2)
  })

  it('keeps a scene playing when it is played again straight after stopping', async () => {
    stubAudio()
    const manager = new SceneAudioManager()
    configureSlot(manager, 'forest')
    await manager.playScene()

    manager.stopAll()
    expect(manager.getState().soundscapes.forest.playing).toBe(false)
    await manager.playScene()
    await vi.advanceTimersByTimeAsync(5_000)

    expect(sounding()).toHaveLength(1)
    expect(manager.getState().soundscapes.forest.playing).toBe(true)
    manager.dispose()
  })

  it('stays silent when everything is stopped while soundscapes and effects load', async () => {
    const finishLoading = stubSlowAudio()
    const manager = new SceneAudioManager()
    configureSlot(manager, 'forest')

    void manager.playScene()
    void manager.triggerSoundboard('howl', '/howl.ogg', 'Wolf Howl')
    await vi.advanceTimersByTimeAsync(0)
    manager.stopAll()
    await finishLoading()

    expect(started).toHaveLength(0)
  })

  it('goes back to idle when the track cannot be loaded', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 404 })))
    const manager = new SceneAudioManager()
    configureSlot(manager, 'forest')

    await manager.playSoundscape('forest')

    expect(manager.getState().soundscapes.forest.playing).toBe(false)
    expect(vi.getTimerCount()).toBe(0)
  })
})

describe('SceneAudioManager switching scenes', () => {
  async function playTavernThenOpenForest() {
    const manager = new SceneAudioManager()
    manager.enterScene('tavern')
    configureSlot(manager, 'weather')
    await manager.playScene()
    manager.enterScene('forest')
    configureSlot(manager, 'birdsong')
    return manager
  }

  beforeEach(() => {
    vi.useFakeTimers()
    started = []
    resetAudioContextForTests()
    vi.stubGlobal('AudioContext', FakeAudioContext)
    stubAudio()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    resetAudioContextForTests()
  })

  it('keeps the previous scene playing at its own volume when another scene opens', async () => {
    const manager = await playTavernThenOpenForest()
    const before = volumeOf('/weather.ogg')

    manager.setSoundscapeMasterVolume(10)
    manager.setSoundscapeMuted(true)
    await vi.advanceTimersByTimeAsync(5_000)

    expect(sounding()).toEqual(['/weather.ogg'])
    expect(volumeOf('/weather.ogg')).toBe(before)
    manager.dispose()
  })

  it.each([
    ['the scene', (manager: SceneAudioManager) => manager.playScene()],
    ['one of its soundscapes', (manager: SceneAudioManager) => manager.playSoundscape('birdsong')],
    ['a random track', (manager: SceneAudioManager) => manager.rollSoundscapeRandom('birdsong')],
  ])('fades out the previous scene when playing %s', async (_what, play) => {
    const manager = await playTavernThenOpenForest()

    await play(manager)

    expect(sounding()).toEqual(['/birdsong.ogg'])
    expect(started[0].stopsAt).toBeGreaterThan(0)
    expect(Object.keys(manager.getState().soundscapes)).toEqual(['birdsong'])
    manager.dispose()
  })

  it('keeps the previous soundscapes playing when an effect is played', async () => {
    const manager = await playTavernThenOpenForest()

    await manager.triggerSoundboard('howl', '/howl.ogg', 'Wolf Howl')

    expect(sounding()).toEqual(['/weather.ogg', '/howl.ogg'])
    manager.dispose()
  })

  it('leaves the open scene alone when the previous scene moves on to its next track', async () => {
    const manager = await playTavernThenOpenForest()

    started[0].stopsAt = 0
    started[0].onended?.()
    await vi.advanceTimersByTimeAsync(0)

    expect(sounding()).toEqual(['/weather.ogg'])
    expect(Object.keys(manager.getState().soundscapes)).toEqual(['weather', 'birdsong'])
    manager.dispose()
  })

  it('gives back the controls when returning to the scene that still plays', async () => {
    const manager = await playTavernThenOpenForest()

    manager.enterScene('tavern')
    expect(manager.getState().soundscapes).toMatchObject({ weather: { playing: true } })
    manager.pauseSoundscape('weather')

    expect(sounding()).toEqual([])
    manager.dispose()
  })

  it('fades everything out over the given time when the campaign is left', async () => {
    const manager = await playTavernThenOpenForest()
    await manager.triggerSoundboard('howl', '/howl.ogg', 'Wolf Howl')

    manager.stopAll(2)

    expect(started.map((source) => source.stopsAt)).toEqual([2, 2])
    expect(manager.getState().soundboard).toEqual({})
  })
})
