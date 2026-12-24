import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import type { ReactNode } from 'react'
import { CampaignDataProvider, useCampaignData } from '@/context/CampaignDataContext'
import type { FxTrack, SoundscapeCategory, SoundscapeTrack } from '@/types/library'

const wrapper = ({ children }: { children: ReactNode }) => <CampaignDataProvider>{children}</CampaignDataProvider>
const open = () => renderHook(() => useCampaignData(), { wrapper }).result
const audio = (name: string) => new File(['x'], name, { type: 'audio/mpeg' })

const fx = (name: string): FxTrack => ({
  id: name, name, durationSeconds: 1, baseIntensity: 'II', type: 'OTHER', tags: [], audioUrl: '', defaultVolume: 80, createdAt: '2026-07-01T00:00:00.000Z',
})
const soundscape = (name: string): SoundscapeCategory => ({ id: name, name, trackCount: 0, createdAt: '2026-07-01T00:00:00.000Z', levels: { I: [], II: [], III: [] } })
const music = (name: string): SoundscapeTrack => ({
  id: name, name, durationSeconds: 60, format: 'MP3', channels: 'Stereo', audioUrl: '', createdAt: '2026-07-01T00:00:00.000Z', type: 'local',
})
const seed = (data: object) => window.localStorage.setItem('arcanum-audio-data', JSON.stringify(data))

describe('illustrations of the library', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.sessionStorage.clear()
    URL.createObjectURL ??= () => 'blob:test'
    URL.revokeObjectURL ??= () => undefined
  })

  it('draws an effect when it is imported', () => {
    const library = open()
    act(() => void library.current.importFx(audio('door_slam_03.mp3')))
    expect(library.current.data.fxTracks[0].illustrationId).toBe('door-slam')
  })

  it('tells two effects of one kind apart', () => {
    const library = open()
    act(() => void library.current.importFx(audio('sword_clang.mp3')))
    act(() => void library.current.importFx(audio('sword_swing.mp3')))
    const [first, second] = library.current.data.fxTracks.map((track) => track.illustrationId)
    expect(first).not.toBe(second)
  })

  it('draws an effect again when its new name means something else', () => {
    seed({ fxTracks: [fx('Door Slam')] })
    const library = open()
    act(() => void library.current.updateFx('Door Slam', { name: 'Wolf Howl', tags: [] }))
    expect(library.current.data.fxTracks[0].illustrationId).toBe('wolf')
  })

  it('draws a soundscape when it is created', () => {
    const library = open()
    act(() => void library.current.createSoundscapeCategory('Frozen Lake'))
    expect(library.current.data.soundscapeCategories[0].illustrationId).toBe('frozen-lake')
  })

  it('draws a soundscape again when its new name means somewhere else', () => {
    seed({ soundscapeCategories: [soundscape('Frozen Lake')] })
    const library = open()
    act(() => void library.current.updateSoundscapeCategory('Frozen Lake', { name: 'Busy Tavern' }))
    expect(library.current.data.soundscapeCategories[0].illustrationId).toBe('tavern')
  })

  it('looks at the tracks of a soundscape whose name says nothing', () => {
    const tracks = ['Harbour Waves', 'Ships at the Harbour']
    seed({ soundscapeCategories: [soundscape('Chapter Two')], soundscapeTracks: tracks.map(music) })
    const library = open()
    expect(library.current.data.soundscapeCategories[0].illustrationId).toBe('unwritten')
    act(() => void library.current.updateSoundscapeCategory('Chapter Two', { levels: { I: tracks, II: [], III: [] } }))
    expect(library.current.data.soundscapeCategories[0].illustrationId).toBe('harbour')
  })

  it('draws the sounds of a library saved before there were illustrations', () => {
    seed({ fxTracks: [fx('Church Bell')], soundscapeCategories: [soundscape('Desert Caravan')] })
    const { data } = open().current
    expect(data.fxTracks[0].illustrationId).toBeTruthy()
    expect(data.soundscapeCategories[0].illustrationId).toBeTruthy()
  })
})
