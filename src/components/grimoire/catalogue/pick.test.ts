import { describe, expect, it } from 'vitest'
import { CLEAN_FX, CLEAN_PLACES, FRESH_FX, FRESH_PLACES, LATER_FX, LATER_PLACES, MESSY_FX, MESSY_PLACES } from './labelledNames'
import { pickFx, pickPlace } from './pick'

function misses(labels: Record<string, string>, pick: (name: string) => string) {
  return Object.entries(labels)
    .filter(([name, wanted]) => !wanted.split('|').includes(pick(name)))
    .map(([name, wanted]) => `${name}: wanted ${wanted}, got ${pick(name)}`)
}
const fx = (name: string) => pickFx({ name }).subject
const place = (name: string) => pickPlace(name).subject

describe('picking a drawing by name', () => {
  it.each([
    ['clean effect names', CLEAN_FX, fx, 0.95],
    ['messy effect file names', MESSY_FX, fx, 0.9],
    ['clean soundscape names', CLEAN_PLACES, place, 0.95],
    ['messy soundscape names', MESSY_PLACES, place, 0.9],
    ['a second round of effect names', LATER_FX, fx, 0.9],
    ['a second round of soundscape names', LATER_PLACES, place, 0.9],
    ['a third round of effect names', FRESH_FX, fx, 0.95],
    ['a third round of soundscape names', FRESH_PLACES, place, 0.95],
  ] as const)('gets %s right', (_label, labels, pick, share) => {
    const wrong = misses(labels, pick)
    const total = Object.keys(labels).length
    expect((total - wrong.length) / total, wrong.join('\n')).toBeGreaterThanOrEqual(share)
  })
})

describe('reading a name', () => {
  it.each([
    ['Crowd Cheer', 'crow'],
    ['Seagulls', 'wave'],
    ['Rainbow', 'rain'],
    ['House Party', 'horse-neigh'],
  ])('does not mistake part of a word for the word: %s', (name, wrong) => {
    expect(fx(name)).not.toBe(wrong)
  })

  it('keeps places whole too', () => {
    expect(place('Warehouse')).not.toBe('battle')
    expect(place('Restaurant')).not.toBe('campfire')
  })

  it('falls back to tags, then type, then the note', () => {
    expect(pickFx({ name: 'Zyxquor', tags: ['Night', 'Owl'] }).subject).toBe('owl')
    expect(pickFx({ name: 'Zyxquor', type: 'MAGIC' }).subject).toBe('spell-cast')
    expect(pickFx({ name: 'Zyxquor', type: 'OTHER' })).toEqual({ subject: 'note', certain: false })
  })

  it('lets the name overrule the tags', () => {
    expect(pickFx({ name: 'Wolf Howl', tags: ['Sword', 'Combat'] }).subject).toBe('wolf')
  })

  it('reads a soundscape from its tracks when its name says nothing', () => {
    expect(pickPlace('Chapter Zyx', ['Heavy Rain 1', 'Relaxing light rain', 'Old Gate']).subject).toBe('rainy-town')
    expect(pickPlace('Zyxquor')).toEqual({ subject: 'unwritten', certain: false })
  })

  it('places a soundscape named after a creature where the creature lives', () => {
    expect(place('Griffin')).toBe('dragon-lair')
  })
})

describe('accents', () => {
  it.each([
    ['Ice Dragon Roar', 'dragon', 'ice'],
    ['Ghostly Wolf', 'wolf', 'ghostly'],
    ['Poisoned Dagger', 'dagger', 'poison'],
    ['Rat Swarm in the Dark', 'rat', 'shadow'],
  ])('adds what the subject does not say itself: %s', (name, subject, accent) => {
    expect(pickFx({ name })).toMatchObject({ subject, accent })
  })

  it('leaves out an accent the subject already carries', () => {
    expect(pickFx({ name: 'Fireball' }).accent).toBeUndefined()
    expect(pickFx({ name: 'Thunder Storm' }).accent).toBeUndefined()
    expect(pickPlace('Starry Night').accent).toBeUndefined()
  })

  it('gives places their weather', () => {
    expect(pickPlace('Snowy Forest')).toMatchObject({ subject: 'forest', accent: 'snow' })
    expect(pickPlace('Castle in a Storm')).toMatchObject({ subject: 'castle', accent: 'storm' })
    expect(pickPlace('Forest at Night')).toMatchObject({ subject: 'forest', accent: 'night' })
  })
})
