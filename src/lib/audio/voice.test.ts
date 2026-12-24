import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { YoutubeVoice } from './voice'

function fakeSession() {
  return {
    videoId: 'abc',
    stop: vi.fn(),
    setVolume: vi.fn(),
    getCurrentTime: () => 30,
    getDuration: () => 120,
  }
}

describe('YoutubeVoice', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('turns the player down step by step before stopping it', () => {
    const session = fakeSession()
    const voice = new YoutubeVoice(session, 80, 120)

    voice.fadeOut(2)
    vi.advanceTimersByTime(1_000)

    expect(session.setVolume).toHaveBeenLastCalledWith(40)
    expect(session.stop).not.toHaveBeenCalled()

    vi.advanceTimersByTime(1_000)
    expect(session.stop).toHaveBeenCalledTimes(1)
    expect(voice.ended).toBe(true)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('stops at once when it is silenced during a fade', () => {
    const session = fakeSession()
    const voice = new YoutubeVoice(session, 80, 120)
    voice.fadeOut(2)
    vi.advanceTimersByTime(500)

    voice.fadeOut()

    expect(session.stop).toHaveBeenCalledTimes(1)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('ignores volume changes while it fades out', () => {
    const session = fakeSession()
    const voice = new YoutubeVoice(session, 80, 120)
    voice.fadeOut(2)

    voice.setVolume(100)

    expect(session.setVolume).not.toHaveBeenCalledWith(100)
    voice.fadeOut()
  })
})
