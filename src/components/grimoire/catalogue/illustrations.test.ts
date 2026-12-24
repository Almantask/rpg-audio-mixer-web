import { describe, expect, it } from 'vitest'
import { createBundledFxTracks } from '@/lib/seedBundledFx'
import { createBundledSoundscapeLibrary } from '@/lib/seedBundledSoundscapes'
import { illustrateFx, illustrateLibrary, illustratePlace, readIllustration } from './illustrations'

describe('illustrating the library', () => {
  it('keeps the drawings the bundled effects have always had', () => {
    const { fxTracks } = illustrateLibrary({ fxTracks: createBundledFxTracks(), soundscapeCategories: [] })
    expect(fxTracks.map((track) => track.illustrationId)).toEqual([
      'arrow', 'arrow-2', 'arrow-3', 'dog', 'dragon', 'dragon-2', 'dragon-3', 'sword', 'owl', 'sword-2', 'sword-3', 'sword-4', 'sword-5', 'sword-6', 'whip',
    ])
  })

  it('keeps the scenes the bundled soundscapes have always had', () => {
    const { categories, tracks } = createBundledSoundscapeLibrary()
    const { soundscapeCategories } = illustrateLibrary({ fxTracks: [], soundscapeCategories: categories, soundscapeTracks: tracks })
    expect(Object.fromEntries(soundscapeCategories.map((c) => [c.name, c.illustrationId]))).toEqual({
      Forest: 'forest', Boss: 'throne-of-the-boss', Combat: 'battle', Mystery: 'arcane-gate', Bonfire: 'campfire', Rain: 'rainy-town',
    })
  })

  it('changes nothing when every sound has an illustration', () => {
    const data = illustrateLibrary({ fxTracks: createBundledFxTracks(), soundscapeCategories: [] })
    expect(illustrateLibrary(data)).toBe(data)
  })
})

describe('illustrating one effect', () => {
  it('takes the drawing that is used least', () => {
    const library = [{ name: 'a', illustrationId: 'sword' }, { name: 'b', illustrationId: 'sword-2+fire' }]
    expect(illustrateFx({ name: 'Sword' }, library)).toBe('sword-3')
  })

  it('keeps its drawing when a rename still means the same thing', () => {
    expect(illustrateFx({ id: 'x', name: 'Longsword', illustrationId: 'sword-4' }, [])).toBe('sword-4')
  })

  it('changes its drawing when a rename means something else', () => {
    expect(illustrateFx({ id: 'x', name: 'Church Bell', illustrationId: 'sword-4' }, [])).toBe('church-bell')
  })

  it('keeps its drawing when the new name says nothing', () => {
    expect(illustrateFx({ id: 'x', name: 'Zyxquor', illustrationId: 'sword-4+ice' }, [])).toBe('sword-4+ice')
  })

  it('writes and reads accents', () => {
    expect(illustrateFx({ name: 'Ice Dragon' })).toBe('dragon+ice')
    expect(illustratePlace('Snowy Forest')).toBe('forest+snow')
    expect(readIllustration('dragon-2+ice')).toEqual({ drawing: 'dragon-2', subject: 'dragon', accent: 'ice' })
  })
})
