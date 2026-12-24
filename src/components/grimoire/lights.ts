import { readIllustration } from './catalogue/illustrations'

/** The light each place is seen in. The palettes are in grimoire.css under `data-light`. */
const PLACES_BY_LIGHT = {
  forest: 'forest enchanted-grove jungle meadow rolling-hills forest-shrine farmland elven-city spider-nest investigation suburb',
  unwritten: 'unwritten peace river waterfall military-base laboratory hospital starship-bridge white-noise office pulse',
  sea: 'lake beach open-sea harbour underwater sunken-city island ship-deck naval-battle bathhouse',
  ice: 'snowfield blizzard ice-cave frozen-lake northern-lights mountain-pass crystal-cave heaven',
  sand: 'desert oasis savannah badlands wasteland pyramid-tomb caravan canyon frontier-town arena riding',
  lava: 'volcano lava-field hell dragon-lair siege forge ruined-future',
  bonfire: 'campfire tavern inn-room kitchen library alchemist workshop shop village market festival dwarven-hall cafe pirate-cove train monastery autumn-wood',
  gold: 'castle noble-quarter ballroom theatre temple heroic triumph epic comedy circus casino clockwork-plane open-road airship',
  combat: 'battle war-camp duel chase ambush tension dusk robot-factory factory',
  blood: 'ritual-circle',
  boss: 'throne-of-the-boss thunderstorm stormy-sea elemental-chaos high-wind',
  rain: 'rainy-town old-city-street sorrow noir-street city-by-day subway highway sewer school airport',
  night: 'starry-night stealth manor deep-space space-station farewell deep-drone deep-dark',
  mystery: 'arcane-gate wizards-study fey-court astral-void dream shadow-realm wonder cathedral alien-planet',
  rose: 'dawn romance temple-garden-in-blossom',
  neon: 'neon-city night-club',
  swamp: 'swamp dark-forest',
  stone: 'cave mine dungeon ruins silent-battlefield slums prison',
  haunted: 'fog graveyard haunted-house catacombs dread',
} as const

export type Light = keyof typeof PLACES_BY_LIGHT

const LIGHT_OF = new Map(Object.entries(PLACES_BY_LIGHT).flatMap(([light, places]) => places.split(' ').map((place) => [place, light as Light] as const)))

/** Weather colours everything it falls on. */
const LIGHT_OF_WEATHER: Partial<Record<string, Light>> = {
  rain: 'rain', snow: 'ice', storm: 'boss', fog: 'stone', night: 'night', fire: 'lava', haunted: 'haunted', magic: 'mystery',
}

export function lightOf(illustrationId: string): Light {
  const { subject, accent = '' } = readIllustration(illustrationId)
  return LIGHT_OF_WEATHER[accent] ?? LIGHT_OF.get(subject) ?? 'unwritten'
}
