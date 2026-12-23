import { INKS } from './art/inks'

/** Motif -> words that call for it. The first motif with a match wins. */
const MOTIFS: Array<[motif: string, words: RegExp]> = [
  ['dragon', /\b(dragon|drake|wyvern|roar|growl|monster|beast)/i],
  ['arrow', /\b(arrow|bow\b|crossbow|quiver|archer)/i],
  ['whip', /\b(whip|lash)/i],
  ['hound', /\b(dog|wolf|wolves|hound|bark|howl)/i],
  ['owl', /\b(owl|bird|crow|raven|hawk|hoot)/i],
  ['blade', /\b(sword|blade|dagger|knife|axe|steel|parry|slash|clash)/i],
  ['storm', /\b(thunder|lightning|storm|shock|electric)/i],
  ['flame', /\b(fire|flame|burn|torch|explosion|blaze)/i],
  ['water', /\b(water|rain|drip|splash|wave|river|sea|bubble)/i],
  ['door', /\b(door|gate|lock|chest|creak)/i],
  ['bell', /\b(bell|chime|gong|toll)/i],
  ['star', /\b(magic|spell|arcane|heal|teleport|portal|curse)/i],
]

const FALLBACK_MOTIF = 'note'

interface NamedSound {
  id: string
  name: string
  tags?: string[]
}

function motifOf(sound: NamedSound): string {
  const byName = MOTIFS.find(([, words]) => words.test(sound.name))
  if (byName) {
    return byName[0]
  }
  const tags = (sound.tags ?? []).join(' ')
  return MOTIFS.find(([, words]) => words.test(tags))?.[0] ?? FALLBACK_MOTIF
}

const VARIANTS = Object.keys(INKS).reduce<Record<string, string[]>>((groups, id) => {
  const motif = id.replace(/-\d+$/, '')
  ;(groups[motif] ??= []).push(id)
  return groups
}, {})

/**
 * Gives every sound a drawing. Sounds that share a motif take its variants in library order,
 * so a drawing stays with its sound when the board is rearranged.
 */
export function assignInks(library: readonly NamedSound[]): Map<string, string> {
  const used: Record<string, number> = {}
  const inks = new Map<string, string>()
  for (const sound of library) {
    const motif = motifOf(sound)
    const variants = VARIANTS[motif] ?? VARIANTS[FALLBACK_MOTIF]
    const turn = used[motif] ?? 0
    used[motif] = turn + 1
    inks.set(sound.id, variants[turn % variants.length])
  }
  return inks
}

export function inkForSound(sound: NamedSound): string {
  return (VARIANTS[motifOf(sound)] ?? VARIANTS[FALLBACK_MOTIF])[0]
}
