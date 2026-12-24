/** Turns names, file names and tags into plain words. */

/** Little words, dropped from names and from the catalogue alike. */
const FILLER = new Set(
  'the of a an and or in on at to for from with by into through via as is it its my your our their some very really just this that st nd rd th'.split(' '),
)

/**
 * File jargon and stock-library names. They can still complete a phrase ("game over",
 * "music box"), but on their own they only count when a name has nothing else.
 */
const JARGON = new Set(
  `sfx fx snd wav mp ogg flac aac aif aiff khz hz kbps kb bit bits stereo mono loop looped looping lp seamless final edit edited
  version ver take alt variation var mix master mastered raw free royalty copyright no nocopyright sample samples file audio audiofile
  track recording recorded download preview demo hq hd lq normalized trimmed asset assets pack bundle collection lib
  pixabay freesound freesounds zapsplat mixkit soundsnap epidemic artlist splice boomlibrary sonniss gdc soundbible orangefree uppbeat envato
  musicholder dragonstudio studio studios music sound sounds effect effects ambience ambient ambiance background bg bgm soundscape soundscapes
  short long big small large heavy light busy minute minutes min mins hour hours sec secs second seconds tabletop rpg dnd ttrpg
  dungeons dragons game games gaming one two three four five six seven eight nine ten bb cc ii iii iv vi vii viii`
    .split(/\s+/)
    .filter(Boolean),
)

const SHORTHAND: Record<string, string> = {
  wpn: 'weapon', weap: 'weapon', ftstp: 'footstep', fstep: 'footstep', footsteps: 'footstep', foostep: 'footstep', stp: 'step', expl: 'explosion', explo: 'explosion',
  mag: 'magic', mgc: 'magic', mnstr: 'monster', crtr: 'creature', imp: 'imp', impct: 'impact', whsh: 'whoosh', amb: 'ambience',
  notif: 'notification', btn: 'button', dmg: 'damage', atk: 'attack', hvy: 'heavy', lgt: 'light', vox: 'voice', veh: 'vehicle',
  scifi: 'sci fi', lightening: 'lightning', cemetary: 'cemetery', colour: 'colour', theatre: 'theatre', armor: 'armour', armored: 'armoured',
  harbor: 'harbour', gray: 'grey', tire: 'tyre', tires: 'tyre', airplane: 'aeroplane', plow: 'plough', doggo: 'dog', ghosts: 'ghost', nite: 'night',
}

const IRREGULAR: Record<string, string> = {
  wolves: 'wolf', knives: 'knife', hooves: 'hoof', leaves: 'leaf', thieves: 'thief', elves: 'elf', dwarves: 'dwarf', wives: 'wife', halves: 'half',
  mice: 'mouse', geese: 'goose', teeth: 'tooth', feet: 'foot', men: 'man', women: 'woman', children: 'child', oxen: 'ox', dice: 'dice', flies: 'fly',
  broke: 'break', broken: 'break', fell: 'fall', fallen: 'fall', ran: 'run', struck: 'strike', thrown: 'throw', threw: 'throw', blew: 'blow', blown: 'blow',
  torn: 'tear', tore: 'tear', drank: 'drink', drunk: 'drink', rang: 'ring', sang: 'sing', spun: 'spin', swung: 'swing', slid: 'slide', wept: 'weep',
  shook: 'shake', shaken: 'shake', drew: 'draw', drawn: 'draw', stole: 'steal', stolen: 'steal', froze: 'freeze', bitten: 'bite', eaten: 'eat', ate: 'eat',
  laid: 'lay', dug: 'dig', hung: 'hang', crept: 'creep', swept: 'sweep', burnt: 'burn', died: 'die', dying: 'die', clocks: 'clock',
}

export function splitWords(text: string): string[] {
  const words = text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\.(mp3|wav|ogg|m4a|aac|flac|webm)$/i, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/\bnat(ural)?[\s_-]*20\b/g, ' natural twenty ')
    .replace(/\bd20\b/g, ' dtwenty ')
    .replace(/\b\d*d(4|6|8|10|12|100)\b/g, ' dice ')
    .split(/[^a-z]+/)
    .filter((word) => word.length > 1 && !FILLER.has(word))
  return words.flatMap((word) => (SHORTHAND[word] ?? word).split(' '))
}

export const isJargon = (word: string) => JARGON.has(word)

/** Simpler forms a word could have: wolves -> wolf, slamming -> slam, sliding -> slide. */
export function simplerForms(word: string): string[] {
  const forms: string[] = []
  if (IRREGULAR[word]) {
    forms.push(IRREGULAR[word])
  }
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) {
    if (word.endsWith('ies')) forms.push(`${word.slice(0, -3)}y`)
    forms.push(word.slice(0, -1))
    if (word.endsWith('es')) forms.push(word.slice(0, -2))
  }
  for (const ending of ['ing', 'ed', 'y']) {
    if (!word.endsWith(ending)) continue
    const base = word.slice(0, -ending.length)
    if (base.length < 3 || !/[aeiouy]/.test(base) || (ending === 'ed' && base.endsWith('e'))) continue
    const doubled = base.at(-1) === base.at(-2)
    const clipped = /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(base)
    if (doubled && ending !== 'y') forms.push(base.slice(0, -1))
    // "sliding" comes from "slide", never from "slid"
    if (!clipped) forms.push(base)
    forms.push(`${base}e`)
  }
  return forms.filter((form) => form.length > 2 || form === 'ox')
}

/** Typing slips between two words: swaps, extra, missing and wrong letters. */
export function slips(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return limit + 1
  if (a.length === b.length && [...a].sort().join('') === [...b].sort().join('')) return 1
  let before: number[] = []
  let last = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1] ? 0 : 1
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + same)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j], before[j - 2] + 1)
      }
    }
    if (Math.min(...row) > limit) return limit + 1
    before = last
    last = row
  }
  return last[b.length]
}
