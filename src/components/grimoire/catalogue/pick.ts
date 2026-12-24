import type { FxType } from '@/types/library'
import { FX_WORDS } from './fxWords'
import { PLACE_WORDS } from './placeWords'
import { buildLexicons, matchText, readText, type Lexicon, type Match } from './matcher'

const lexicons = buildLexicons({ fx: FX_WORDS, places: PLACE_WORDS })
export const FX_LEXICON = lexicons.fx
export const PLACE_LEXICON = lexicons.places
const VOCABULARY = FX_LEXICON.vocabulary

/** How many drawings a subject has, where it has more than one. */
export const VARIANTS: Record<string, number> = { sword: 6, dragon: 4, arrow: 3, note: 3 }

export const FALLBACK_FX = 'note'
export const FALLBACK_PLACE = 'unwritten'

/** Creatures come before the things they do; bare actions and sound shapes come last. */
const FX_SALIENCE: Record<string, number> = {
  beasts: 1.3, birds: 1.3, critters: 1.25, monsters: 1.35, undead: 1.3,
  hits: 0.95, elements: 0.95, spells: 0.9, voices: 0.95, movement: 0.85, weather: 0.85, nature: 0.8, dread: 0.85, shapes: 0.6,
}
const PLACE_SALIENCE: Record<string, number> = { conflict: 1.1, moods: 0.85, hours: 0.7, beds: 0.6 }

/** Subjects so general that any more telling word should win. */
const GENERAL: Record<string, number> = { 'spell-cast': 0.6, impact: 0.5, 'creature-growl': 0.8, speech: 0.75 }

const fxSalience = (subject: string, family: string) => GENERAL[subject] ?? FX_SALIENCE[family] ?? 1
const placeSalience = (_subject: string, family: string) => PLACE_SALIENCE[family] ?? 1

/** What to show when only the kind of effect is known. */
const FX_BY_TYPE: Partial<Record<FxType, string>> = {
  IMPACT: 'impact', COMBAT: 'parry', CREATURE: 'creature-growl', UI: 'click', MAGIC: 'spell-cast', AMBIENT: 'low-drone',
}

/** A soundscape named after a sound belongs where that sound lives. */
const PLACE_BY_FX_FAMILY: Record<string, string> = {
  blades: 'battle', ranged: 'battle', guns: 'battle', hits: 'battle', elements: 'elemental-chaos', spells: 'arcane-gate', beasts: 'forest',
  birds: 'forest', critters: 'jungle', monsters: 'dragon-lair', undead: 'graveyard', voices: 'tavern', movement: 'open-road', doors: 'dungeon',
  home: 'tavern', treasure: 'dragon-lair', craft: 'workshop', weather: 'thunderstorm', nature: 'river', travel: 'open-road',
  instruments: 'theatre', signals: 'castle', crowds: 'festival', table: 'unwritten', dread: 'dread', modern: 'city-by-day',
  scifi: 'deep-space', comic: 'comedy', shapes: 'unwritten',
}

const ACCENT_WORDS = {
  fire: 'fire flame burning burn fiery blazing blaze infernal',
  ice: 'ice frost frozen icy snow snowy freeze frosty cold',
  lightning: 'lightning electric thunder shock storm electricity',
  poison: 'poison toxic venom acid venomous poisonous',
  holy: 'holy divine sacred blessed radiant celestial',
  shadow: 'dark shadow evil cursed curse darkness void',
  ghostly: 'ghost ghostly spectral spirit haunted phantom undead',
  arcane: 'magic magical arcane enchanted enchant mystic rune',
  wet: 'water wet underwater rain sea',
  bloody: 'blood bloody gore',
  swarm: 'swarm pack horde flock group herd army',
  broken: 'broken break cracked shattered shatter crack',
}
const ATMOSPHERE_WORDS = {
  rain: 'rain rainy drizzle wet rainfall downpour',
  snow: 'snow snowy winter frozen icy frost ice',
  storm: 'storm stormy thunder thunderstorm lightning tempest',
  fog: 'fog mist misty foggy haze',
  night: 'night midnight evening moonlit moon starry nocturnal',
  fire: 'fire burning burn flame blaze',
  haunted: 'haunted spooky ghost cursed creepy ghostly eerie evil undead',
  magic: 'magic magical enchanted arcane mystic fey',
}
export type Accent = keyof typeof ACCENT_WORDS
export type Atmosphere = keyof typeof ATMOSPHERE_WORDS
export const ACCENTS = Object.keys(ACCENT_WORDS) as Accent[]
export const ATMOSPHERES = Object.keys(ATMOSPHERE_WORDS) as Atmosphere[]

/** Families that already are an element or a mood, and take no accent. */
const NO_ACCENT = new Set(['elements', 'nature', 'weather', 'spells', 'dread', 'shapes', 'table', 'scifi', 'instruments', 'hits'])

function wordSets<T extends string>(groups: Record<T, string>): Array<[T, Set<string>]> {
  return (Object.entries(groups) as Array<[T, string]>).map(([name, words]) => [
    name,
    new Set(words.split(' ').flatMap((word) => readText(word, VOCABULARY))),
  ])
}
const ACCENT_SETS = wordSets(ACCENT_WORDS)
const ATMOSPHERE_SETS = wordSets(ATMOSPHERE_WORDS)

/** A word left over from the match that calls for an accent the subject does not already carry. */
function leftoverAccent<T extends string>(words: readonly string[], match: Match, lexicon: Lexicon, sets: Array<[T, Set<string>]>): T | undefined {
  const speaksFor = (word: string) => lexicon.terms.get(word)?.some((term) => term.subject === match.subject && term.words.length === 1)
  return sets.find(([, accentWords]) => {
    const own = [...accentWords].some(speaksFor)
    return !own && words.some((word) => accentWords.has(word) && !match.words.has(word))
  })?.[0]
}

export interface SoundToIllustrate {
  name: string
  tags?: readonly string[]
  type?: FxType
}

export interface Pick<T extends string = string> {
  subject: string
  accent?: T
  /** False when nothing in the name or its context pointed anywhere. */
  certain: boolean
}

const ENOUGH = 0.3

/** The subject whose drawing fits an effect. */
export function pickFx({ name, tags = [], type }: SoundToIllustrate): Pick<Accent> {
  const words = readText(name, VOCABULARY)
  const context = matchText(readText(tags.join(' , '), VOCABULARY), FX_LEXICON, fxSalience)
  const byName = matchText(words, FX_LEXICON, fxSalience)
    // Tags settle a close call, they do not overrule the name.
    .map((match) => ({ ...match, score: match.score + 0.15 * Math.min(1, context.find((c) => c.subject === match.subject)?.score ?? 0) }))
    .sort((a, b) => b.score - a.score)
  const best = byName[0] ?? context[0]
  if (best && best.score >= ENOUGH) {
    const plain = NO_ACCENT.has(FX_LEXICON.familyOf.get(best.subject)!)
    const accent = plain ? undefined : leftoverAccent([...words, ...readText(tags.join(' '), VOCABULARY)], best, FX_LEXICON, ACCENT_SETS)
    return { subject: best.subject, accent, certain: true }
  }
  const byType = type && FX_BY_TYPE[type]
  return { subject: byType ?? FALLBACK_FX, certain: Boolean(byType) }
}

/** The place whose scene fits a name, or the first hint that calls one up. */
export function pickPlace(name: string, hints: readonly string[] = []): Pick<Atmosphere> {
  const words = readText(name, VOCABULARY)
  const byName = matchText(words, PLACE_LEXICON, placeSalience)[0]
  if (byName && byName.score >= ENOUGH) {
    return { subject: byName.subject, accent: leftoverAccent(words, byName, PLACE_LEXICON, ATMOSPHERE_SETS), certain: true }
  }

  // The hints vote together, so ten forest tracks outweigh one about a door.
  const votes = new Map<string, number>()
  for (const hint of hints) {
    const match = matchText(readText(hint, VOCABULARY), PLACE_LEXICON, placeSalience)[0]
    if (match && match.score >= ENOUGH) {
      votes.set(match.subject, (votes.get(match.subject) ?? 0) + Math.min(match.score, 2))
    }
  }
  const voted = [...votes].sort((a, b) => b[1] - a[1])[0]
  if (voted) return { subject: voted[0], certain: true }

  const sound = matchText(words, FX_LEXICON, fxSalience)[0]
  if (sound && sound.score >= ENOUGH) {
    const place = PLACE_BY_FX_FAMILY[FX_LEXICON.familyOf.get(sound.subject)!]
    if (place !== FALLBACK_PLACE) return { subject: place, certain: true }
  }
  return { subject: FALLBACK_PLACE, certain: false }
}
