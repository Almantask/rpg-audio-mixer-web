import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { loadAppData, resetAppData, saveAppData, saveAppDataSoon } from './campaignStorage'
import { EMPTY_APP_DATA, type AppData } from '@/types/campaign'

const STORAGE_KEY = 'arcanum-audio-data'

function withVolume(masterVolume: number): AppData {
  return {
    ...EMPTY_APP_DATA,
    sceneSoundscapeSettings: [{ sceneId: 's1', masterVolume, muted: false }],
  }
}

const storedVolume = () =>
  JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}').sceneSoundscapeSettings?.[0]?.masterVolume

describe('saveAppDataSoon', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    resetAppData()
  })

  afterEach(() => {
    resetAppData()
    vi.useRealTimers()
  })

  it('writes a burst of changes once, with the last value', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem')
    for (let volume = 0; volume <= 50; volume += 1) {
      saveAppDataSoon(withVolume(volume))
    }
    expect(setItem).not.toHaveBeenCalled()

    vi.runAllTimers()

    expect(setItem).toHaveBeenCalledTimes(1)
    expect(storedVolume()).toBe(50)
    setItem.mockRestore()
  })

  it('writes the pending change when the page is closed', () => {
    saveAppDataSoon(withVolume(30))
    window.dispatchEvent(new Event('pagehide'))
    expect(storedVolume()).toBe(30)
  })

  it('includes the pending change when data is loaded again', () => {
    saveAppDataSoon(withVolume(40))
    expect(loadAppData().sceneSoundscapeSettings[0].masterVolume).toBe(40)
  })

  it('never overwrites a newer immediate save or a reset', () => {
    saveAppDataSoon(withVolume(10))
    saveAppData(withVolume(90))
    vi.runAllTimers()
    expect(storedVolume()).toBe(90)

    saveAppDataSoon(withVolume(10))
    resetAppData()
    vi.runAllTimers()
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
  })
})
