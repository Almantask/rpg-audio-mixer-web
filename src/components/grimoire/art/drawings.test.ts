import { beforeAll, describe, expect, it, vi } from 'vitest'
import { ACCENTS, ATMOSPHERES, FX_LEXICON, PLACE_LEXICON, VARIANTS } from '../catalogue/pick'
import { lightOf } from '../lights'
import type { Drawings } from './kit'
import type { Scenes } from './sceneKit'

const fxFiles = import.meta.glob<{ default: Drawings }>('./fx/*.ts')
const sceneFiles = import.meta.glob<{ default: Scenes }>('./scenes/*.ts')
const overlayFiles = import.meta.glob<{ default: Scenes }>('./overlays/*.ts')

/** Every drawing with the family file it is in. */
async function readFamilies<T>(files: Record<string, () => Promise<{ default: Record<string, T> }>>) {
  const families = await Promise.all(
    Object.entries(files).map(async ([path, load]) => [path.replace(/^.*\/|\.ts$/g, ''), (await load()).default] as const),
  )
  return new Map(families)
}

let fx: Map<string, Drawings>
let scenes: Map<string, Scenes>
let overlays: Map<string, Scenes>
let fxMarkup: Array<[string, string]>
let sceneMarkup: Array<[string, string]>
let overlayMarkup: Array<[string, string]>

beforeAll(async () => {
  ;[fx, scenes, overlays] = await Promise.all([readFamilies(fxFiles), readFamilies(sceneFiles), readFamilies(overlayFiles)])
  fxMarkup = [...fx.values()].flatMap((family) => Object.entries(family).map(([id, { draw }]): [string, string] => [id, draw()]))
  sceneMarkup = [...scenes.values()].flatMap((family) => Object.entries(family).map(([id, draw]): [string, string] => [id, draw()]))
  overlayMarkup = [...overlays.values()].flatMap((family) => Object.entries(family).map(([id, draw]): [string, string] => [id, draw()]))
  // The first run reads and compiles every drawing.
}, 90_000)

const missing = (lexicon: Map<string, string>, families: Map<string, object>) =>
  [...lexicon].filter(([subject, family]) => !families.get(family) || !(subject in families.get(family)!)).map(([subject]) => subject)

/** Reads all of them in one go, and one by one only to find out which is broken. */
const malformed = (drawings: Array<[string, string]>) =>
  isWellFormed(drawings.map(([, markup]) => `<g>${markup}</g>`).join('')) ? [] : failing(drawings, isWellFormed)

const failing = (drawings: Array<[string, string]>, ok: (markup: string, id: string) => boolean) =>
  drawings.filter(([id, markup]) => !ok(markup, id)).map(([id]) => id)

const classesIn = (markup: string) => [...markup.matchAll(/class="([^"]*)"/g)].flatMap(([, names]) => names.split(/\s+/).filter(Boolean))

function isWellFormed(markup: string) {
  const parsed = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml')
  return !parsed.querySelector('parsererror')
}
const NOT_A_NUMBER = /NaN|undefined|Infinity|\[object/

// Reading this much SVG takes a second or two, and longer on a busy machine.
vi.setConfig({ testTimeout: 30_000 })

describe('effect drawings', () => {
  it('has one for every subject, in the family it is listed under', () => {
    expect(missing(FX_LEXICON.familyOf, fx)).toEqual([])
  })

  it('has every variant the catalogue promises, and no drawing it does not know', () => {
    const promised = [...FX_LEXICON.familyOf.keys()].flatMap((subject) =>
      Array.from({ length: VARIANTS[subject] ?? 1 }, (_, i) => (i === 0 ? subject : `${subject}-${i + 1}`)),
    )
    expect(fxMarkup.map(([id]) => id).sort()).toEqual(promised.sort())
  })

  it('draws only in the four ink tones', () => {
    const TONES = /^ink-l?[abck]$/
    expect(failing(fxMarkup, (markup) => classesIn(markup).every((name) => TONES.test(name)))).toEqual([])
  })

  it('is well formed', () => {
    expect(malformed(fxMarkup)).toEqual([])
    expect(failing(fxMarkup, (markup) => !NOT_A_NUMBER.test(markup))).toEqual([])
  })

  it('stays small', () => {
    expect(failing(fxMarkup, (markup) => markup.length < 16_000)).toEqual([])
  })

  it('never repeats a drawing', () => {
    const plain = fxMarkup.map(([, markup]) => markup.replace(/gm-cut-\d+/g, ''))
    expect(new Set(plain).size).toBe(plain.length)
  })
})

describe('soundscape scenes', () => {
  it('has one for every place, in the family it is listed under', () => {
    expect(missing(PLACE_LEXICON.familyOf, scenes)).toEqual([])
    expect(sceneMarkup).toHaveLength(PLACE_LEXICON.familyOf.size)
  })

  it('uses only the classes the lights and motions know', () => {
    const KNOWN = /^(v[0-3s]|vr|vh2|r|rk|r[1-3]|i2|i3|lt|dim|sway|drift|rev|float|fly|bolt|beat|flame|rainfall|flag)$/
    const weather = Object.entries(overlays.get('atmospheres')!).map(([id, draw]): [string, string] => [id, draw()])
    const unknown = [...sceneMarkup, ...weather].flatMap(([id, markup]) => classesIn(markup).filter((name) => !KNOWN.test(name)).map((name) => `${id}: ${name}`))
    expect(unknown).toEqual([])
  })

  it('grows with the intensity', () => {
    const grows = (markup: string) => ['i2', 'i3'].every((level) => classesIn(markup).includes(level))
    // The forest is one of the first drawings, and says all it has to say at level II.
    expect(failing(sceneMarkup, grows)).toEqual(['forest'])
  })

  it('is well formed', () => {
    expect(malformed(sceneMarkup)).toEqual([])
    expect(failing(sceneMarkup, (markup) => !NOT_A_NUMBER.test(markup))).toEqual([])
  })

  it('stays small', () => {
    expect(failing(sceneMarkup, (markup) => markup.length < 60_000)).toEqual([])
  })

  it('never repeats a scene', () => {
    expect(new Set(sceneMarkup.map(([, markup]) => markup)).size).toBe(sceneMarkup.length)
  })

  it('gives every place but the plain ones a light of its own choosing', () => {
    const plain = [...PLACE_LEXICON.familyOf.keys()].filter((place) => lightOf(place) === 'unwritten')
    expect(plain.sort()).toEqual(
      ['hospital', 'laboratory', 'military-base', 'office', 'peace', 'pulse', 'river', 'starship-bridge', 'unwritten', 'waterfall', 'white-noise'].sort(),
    )
  })
})

describe('overlays', () => {
  it('has a drawing for every accent, except the pack, which repeats its subject', () => {
    expect(Object.keys(overlays.get('accents')!).sort()).toEqual(ACCENTS.filter((accent) => accent !== 'swarm').sort())
  })

  it('has weather for every atmosphere', () => {
    expect(Object.keys(overlays.get('atmospheres')!).sort()).toEqual([...ATMOSPHERES].sort())
  })

  it('is well formed', () => {
    expect(malformed(overlayMarkup)).toEqual([])
    expect(failing(overlayMarkup, (markup) => !NOT_A_NUMBER.test(markup))).toEqual([])
  })
})
