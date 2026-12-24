import { isJargon, simplerForms, slips, splitWords } from './readWords'

interface Term {
  subject: string
  words: string[]
  weight: number
}

export interface Match {
  subject: string
  score: number
  /** The words of the name that spoke for this subject. */
  words: Set<string>
}

/** Everyday words that sit one typing slip away from a catalogue word. */
const EVERYDAY = new Set(
  `about above after again along always angle around august bench black blink blue board bottom bound bread break bring brown build cable
  carry cause chain chair cheap check chief clean clear close cloud coach corner could cover daily dance danger drama dream dress early
  empty enemy enter every extra faint field fight final first floor force found frame fresh front fully funny grade grand grass green
  group guide happy heavy hello hotel house human image index inner issue large later laugh layer learn level light limit little local
  lower lucky major maybe metal might model month mouth moved movie music named never night north novel other outer owner party phase
  piece place plain player point press price quick quite radio raise range reach ready right river rough round route royal scale scene
  scope score sense serve seven shape share sharp shelf short sight since skill sleep small smart smile solid south space speed spend
  sport stack staff stage stand start state still stock store story study style super sweet table taken taste thank their theme there
  these thick thing think third those three tight title today total touch tough tower trade trail treat trend trust truth twice under
  union until upper usual value visit voice waste watch wheel where which while white whole woman world worse worst would young summer
  winter hidden outdoor indoor outside inside single double triple simple gentle middle bigger mother father sister brother person people`
    .split(/\s+/)
    .filter(Boolean),
)

const HINT = 0.45
/** Jargon helps to complete a phrase, but says little by itself. */
const JARGON_SHARE = 0.4

function phraseWeight(words: readonly string[]): number {
  const said = words.reduce((sum, word) => sum + (isJargon(word) ? JARGON_SHARE : 1), 0)
  return said <= 1 ? 1 : 1 + 1.15 * (said - 1)
}

/** `a|b c` -> [a c], [b c] */
function spellOut(term: string): string[][] {
  return term
    .split(/\s+/)
    .map((slot) => slot.split('|'))
    .reduce<string[][]>((phrases, options) => phrases.flatMap((phrase) => options.map((option) => [...phrase, option])), [[]])
}

export type WordCatalogue = Record<string, string>

export interface Lexicon {
  subjects: string[]
  familyOf: Map<string, string>
  terms: Map<string, Term[]>
  vocabulary: Set<string>
}

/**
 * Reads catalogues into terms that can be looked up by their first word. They share one
 * vocabulary, so a word is reduced to the same plain form whichever catalogue reads it.
 */
export function buildLexicons<K extends string>(catalogues: Record<K, WordCatalogue>): Record<K, Lexicon> {
  const spelled = new Set<string>()
  const drafts = (Object.entries(catalogues) as Array<[K, WordCatalogue]>).map(([name, catalogue]) => [name, draftTerms(catalogue, spelled)] as const)
  const vocabulary = new Set([...spelled].map((word) => simplest(word, spelled)))
  return Object.fromEntries(drafts.map(([name, draft]) => [name, finishLexicon(draft, spelled, vocabulary)])) as Record<K, Lexicon>
}

interface Draft {
  familyOf: Map<string, string>
  terms: Array<{ subject: string; words: string[]; hint: boolean }>
}

function draftTerms(catalogue: WordCatalogue, spelled: Set<string>): Draft {
  const familyOf = new Map<string, string>()
  const drafts: Draft['terms'] = []

  for (const [family, lines] of Object.entries(catalogue)) {
    for (const line of lines.trim().split('\n')) {
      const colon = line.indexOf(':')
      const subject = line.slice(0, colon).trim()
      familyOf.set(subject, family)
      for (const raw of line.slice(colon + 1).split(',')) {
        const hint = raw.trim().endsWith('~')
        for (const phrase of spellOut(raw.trim().replace(/~$/, ''))) {
          const words = splitWords(phrase.join(' '))
          if (words.length === 0) continue
          words.forEach((word) => spelled.add(word))
          drafts.push({ subject, words, hint })
        }
      }
    }
  }

  return { familyOf, terms: drafts }
}

/** A subject's own name says a little more than the things found there: harbour waves are in a harbour. */
const NAMESAKE = 1.08

function finishLexicon({ familyOf, terms: drafts }: Draft, spelled: ReadonlySet<string>, vocabulary: Set<string>): Lexicon {
  const terms = new Map<string, Term[]>()
  for (const { subject, words: spelledWords, hint } of drafts) {
    const words = spelledWords.map((word) => simplest(word, spelled))
    const weight = phraseWeight(spelledWords) * (hint ? HINT : 1) * (spelledWords.join('-') === subject ? NAMESAKE : 1)
    const list = terms.get(words[0]) ?? []
    list.push({ subject, words, weight })
    terms.set(words[0], list)
  }
  return { subjects: [...familyOf.keys()], familyOf, terms, vocabulary }
}

/** The plainest form of a word that the catalogue also uses. */
function simplest(word: string, known: ReadonlySet<string>): string {
  const next = simplerForms(word).find((form) => form !== word && known.has(form))
  return next ? simplest(next, known) : word
}

function splitJoined(word: string, known: ReadonlySet<string>): string[] | null {
  let best: string[] | null = null
  for (let at = 3; at <= word.length - 3; at++) {
    const parts = [word.slice(0, at), word.slice(at)].map((part) => simplest(part, known))
    if (parts.every((part) => known.has(part)) && (!best || Math.min(...parts.map((p) => p.length)) > Math.min(...best.map((p) => p.length)))) {
      best = parts
    }
  }
  return best
}

function correct(word: string, known: ReadonlySet<string>): string | null {
  if (word.length < 5) return null
  const limit = word.length >= 8 ? 2 : 1
  let best: { word: string; distance: number } | null = null
  for (const candidate of known) {
    if (candidate.length < 5 || candidate[0] !== word[0]) continue
    const distance = slips(word, candidate, limit)
    if (distance <= limit && (!best || distance < best.distance)) best = { word: candidate, distance }
  }
  return best?.word ?? null
}

/** The words of a text as the catalogue spells them, with joined words split and slips corrected. */
export function readText(text: string, vocabulary: ReadonlySet<string>): string[] {
  return splitWords(text).flatMap((word) => {
    const plain = simplest(word, vocabulary)
    if (vocabulary.has(plain) || isJargon(word) || EVERYDAY.has(plain)) return [plain]
    const parts = splitJoined(word, vocabulary)
    if (parts) return parts
    return [correct(word, vocabulary) ?? plain]
  })
}

function findTerm(term: Term, words: readonly string[]): { score: number; at: number[] } | null {
  const at: number[] = []
  for (const wanted of term.words) {
    const index = words.findIndex((word, i) => word === wanted && !at.includes(i))
    if (index < 0) return null
    at.push(index)
  }
  const inOrder = at.every((index, i) => i === 0 || index > at[i - 1])
  const spread = Math.max(...at) - Math.min(...at) - (at.length - 1)
  return { score: term.weight * (inOrder ? 1 : 0.95) * (spread > 2 ? 0.75 : spread > 0 ? 0.92 : 1), at }
}

/** Every subject a text speaks for, best first. */
export function matchText(words: readonly string[], lexicon: Lexicon, salience: (subject: string, family: string) => number): Match[] {
  const onlyJargon = words.every(isJargon)
  const found = new Map<string, Array<{ score: number; at: number[] }>>()
  for (const word of new Set(words)) {
    for (const term of lexicon.terms.get(word) ?? []) {
      if (term.words.length === 1 && isJargon(word) && !onlyJargon) continue
      const hit = findTerm(term, words)
      if (!hit) continue
      const hits = found.get(term.subject) ?? []
      hits.push(hit)
      found.set(term.subject, hits)
    }
  }

  const lastWord = words.length - 1
  return [...found]
    .map(([subject, hits]) => {
      const taken = new Set<number>()
      let score = 0
      // Each word speaks once, for the longest phrase it is part of.
      for (const hit of hits.sort((a, b) => b.score - a.score)) {
        if (hit.at.some((index) => taken.has(index))) continue
        hit.at.forEach((index) => taken.add(index))
        score += hit.score
      }
      // English names end on the thing itself: a "horse cart" is a cart.
      if (taken.has(lastWord)) score *= 1.06
      return {
        subject,
        score: score * salience(subject, lexicon.familyOf.get(subject)!),
        words: new Set([...taken].map((index) => words[index])),
      }
    })
    .sort((a, b) => b.score - a.score)
}
