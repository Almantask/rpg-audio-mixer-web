export type Place = 'forest' | 'boss' | 'combat' | 'mystery' | 'bonfire' | 'rain' | 'unwritten'

const PLACES: Array<[place: Place, words: RegExp]> = [
  ['forest', /\b(forest|wood|grove|jungle|swamp|nature|fey|garden)/i],
  ['bonfire', /\b(bonfire|fire|camp|tavern|inn\b|hearth|rest)/i],
  ['rain', /\b(rain|storm|weather|sea|ocean|water|river|harbou?r|town|city|village)/i],
  ['boss', /\b(boss|throne|king|queen|tyrant|villain|dragon)/i],
  ['combat', /\b(combat|battle|war|fight|siege|arena|skirmish)/i],
  ['mystery', /\b(mystery|magic|arcane|crypt|dungeon|ruin|temple|tomb|cave|portal|gate)/i],
]

/** The landscape for a name, or for the first hint that calls one up. Otherwise the grove of notes. */
export function placeFor(name: string, hints: readonly string[] = []): Place {
  for (const text of [name, ...hints]) {
    const match = PLACES.find(([, words]) => words.test(text))
    if (match) {
      return match[0]
    }
  }
  return 'unwritten'
}
