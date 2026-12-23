import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getRealtimeSignalLevels, resetAudioContextForTests } from './audioContextManager'
import { SceneAudioManager, peekSharedSceneAudioManager } from './sceneAudioManager'

const createdContexts = vi.fn()

function fakeParam() {
  return {
    value: 1,
    cancelScheduledValues: vi.fn(),
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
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
    return { gain: fakeParam(), connect: vi.fn(), disconnect: vi.fn() }
  }
  createAnalyser() {
    return { fftSize: 0, frequencyBinCount: 4, connect: vi.fn(), getFloatTimeDomainData: vi.fn() }
  }
  createBufferSource() {
    return { buffer: null, loop: false, onended: null, connect: vi.fn(), start: vi.fn(), stop: vi.fn() }
  }
  async decodeAudioData() {
    return { length: 4, numberOfChannels: 2 }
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

const audioResponse = () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) })

describe('SceneAudioManager playback', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    createdContexts.mockClear()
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
