/**
 * Every illustration on one page, for looking them over by eye. Served by `npm run dev` only:
 *   /contact-sheet.html?fx=blades,guns       effect drawings of some families (or `all`)
 *   /contact-sheet.html?scenes=wilds,water   soundscape scenes of some families (or `all`)
 *   /contact-sheet.html?accents=wolf,sword   some drawings with every accent
 *   /contact-sheet.html?airs=forest,tavern   some scenes with every atmosphere
 * Add `&lit` for the playing state, `&level=III` for an intensity and `&size=90` for another size.
 */
import '../index.css'
import { SHARED_DEFS } from '@/components/grimoire/art/defs'
import type { Drawings } from '@/components/grimoire/art/kit'
import { GLOW, type Scenes } from '@/components/grimoire/art/sceneKit'
import { accentPlace, packPlaces } from '@/components/grimoire/placing'
import { lightOf } from '@/components/grimoire/lights'

const fxFamilies = import.meta.glob<{ default: Drawings }>('../components/grimoire/art/fx/*.ts', { eager: true })
const sceneFamilies = import.meta.glob<{ default: Scenes }>('../components/grimoire/art/scenes/*.ts', { eager: true })
const overlays = import.meta.glob<{ default: Scenes }>('../components/grimoire/art/overlays/*.ts', { eager: true })

const query = new URLSearchParams(location.search)
const sheet = document.getElementById('sheet')!
const lit = query.has('lit')
const list = (name: string) => query.get(name)?.split(',') ?? []

function entriesOf<T>(families: Record<string, { default: Record<string, T> }>, wanted: string[]): Array<[string, T]> {
  return Object.entries(families)
    .filter(([path]) => wanted.includes('all') || wanted.some((family) => path.endsWith(`/${family}.ts`)))
    .flatMap(([, module]) => Object.entries(module.default))
}
const only = <T>(entries: Array<[string, T]>, ids: string[]) => entries.filter(([id]) => ids.includes(id))
const overlay = (name: string) => Object.entries(overlays[`../components/grimoire/art/overlays/${name}.ts`]?.default ?? {})

const caption = (text: string) => `<figcaption style="font:600 12px/1.6 sans-serif;color:#dff3ec">${text}</figcaption>`

function fxCard(id: string, { viewBox, pool, draw }: Drawings[string], accent = '') {
  const art = id.endsWith('+swarm') ? packPlaces(viewBox).map((place) => `<g transform="${place}">${draw()}</g>`).join('') : draw()
  const size = Number(query.get('size') ?? 132)
  return `<figure class="${lit ? 'is-lit' : ''}" style="margin:0;width:${size + 28}px;text-align:center">
    <span class="gm-pic" style="height:${size}px;margin:0 14px"><span class="gm-pool" style="background-color:${pool}"></span>
    <svg class="gm-ink ${lit ? 'gm-ink-lit' : 'gm-ink-dry'}" viewBox="${viewBox}" preserveAspectRatio="xMidYMax meet">${art}<g transform="${accentPlace(viewBox)}">${accent}</g></svg></span>
    ${caption(id)}</figure>`
}

function sceneCard(id: string, draw: () => string, air = '') {
  const size = Number(query.get('size') ?? 330)
  const glow = `glow-${id.replace(/\W/g, '-')}`
  const defs = `<radialGradient id="${glow}"><stop offset="0" style="stop-color:var(--h0)"/><stop offset=".25" style="stop-color:var(--h1)" stop-opacity=".8"/><stop offset=".6" style="stop-color:var(--p3)" stop-opacity=".45"/><stop offset="1" style="stop-color:var(--p4)" stop-opacity="0"/></radialGradient>`
  return `<figure style="margin:0;width:${size}px;text-align:center">
    <div class="gm-chap" data-light="${lightOf(id)}" data-int="${query.get('level') ?? 'II'}" data-playing="${lit}" style="height:${size * 0.52}px">
    <div class="gm-scene"><svg viewBox="-34 -22 668 256" preserveAspectRatio="xMidYMax slice">${defs}${(draw() + air).replaceAll(GLOW, `url(#${glow})`)}</svg></div></div>
    ${caption(`${id} · ${lightOf(id)}`)}</figure>`
}

const cards = [
  ...entriesOf(fxFamilies, list('fx')).map(([id, art]) => fxCard(id, art)),
  ...only(entriesOf(fxFamilies, ['all']), list('accents')).flatMap(([id, art]) => [fxCard(`${id}+swarm`, art), ...overlay('accents').map(([name, draw]) => fxCard(`${id}+${name}`, art, draw()))]),
  ...entriesOf(sceneFamilies, list('scenes')).map(([id, draw]) => sceneCard(id, draw)),
  ...only(entriesOf(sceneFamilies, ['all']), list('airs')).flatMap(([id, draw]) => overlay('atmospheres').map(([name, air]) => sceneCard(`${id}+${name}`, draw, air()))),
]

document.body.style.cssText = 'background:#1d575c;padding:14px;height:auto;overflow:auto'
sheet.style.cssText = 'display:flex;flex-wrap:wrap;gap:14px 6px'
sheet.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs>${SHARED_DEFS}</defs></svg>${cards.join('')}`
