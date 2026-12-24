import { C, L, P } from './primitives'

/**
 * The drawing kit for the soundscape scenes, on a 600 x 230 field. Tones run from near to far:
 * `v0` darkest and closest, `v1`, `v2`, `v3` palest and furthest; `r` is the rim of light and
 * `vh2` the light itself. The colours come from CSS. Keep what matters above y = 150: on library
 * cards the intensity buttons sit over the lower middle.
 */
export type Scenes = Record<string, () => string>
export type Depth = 'v0' | 'v1' | 'v2' | 'v3'

/** Stands for the glow of whichever light the scene is shown in. */
export const GLOW = '@glow'
const strokeOf = { v0: 'rk', v1: 'r1', v2: 'r2', v3: 'r3' } as const

/* ---------- layers and motion ---------- */
export const ii = (...art: string[]) => `<g class="i2">${art.join('')}</g>`
export const iii = (...art: string[]) => `<g class="i3">${art.join('')}</g>`
export const lit = (...art: string[]) => `<g class="lt">${art.join('')}</g>`
export const drift = (art: string, back = false) => `<g class="drift${back ? ' rev' : ''}">${art}</g>`
export const sway = (art: string, x = 50, y = 100) => `<g class="sway" style="transform-origin:${x}% ${y}%">${art}</g>`
export const float = (art: string, delay = 0) => `<g class="float" style="animation-delay:${delay}s">${art}</g>`
export const beat = (art: string) => `<g class="beat">${art}</g>`
export const wave = (art: string, x = 0) => `<g class="flag" style="transform-origin:${x}% 50%">${art}</g>`
export const faint = (opacity: number, ...art: string[]) => `<g opacity="${opacity}">${art.join('')}</g>`
export const put = (x: number, y: number, art: string, size = 1, turn = 0, flip = false) =>
  `<g transform="translate(${x} ${y})${turn ? ` rotate(${turn})` : ''}${size !== 1 || flip ? ` scale(${flip ? -size : size} ${size})` : ''}">${art}</g>`
export const row = <T>(items: readonly T[], draw: (item: T, i: number) => string) => items.map(draw).join('')
export const count = (n: number, draw: (i: number) => string) => Array.from({ length: n }, (_, i) => draw(i)).join('')
/** Steady "random" numbers, so a scene looks the same every time. */
const wobble = (seed: number, i: number, range: number) => ((seed * 37 + i * i * 13 + i * 61 + seed * i * 7) % range + range) % range

/* ---------- fills and lines ---------- */
export const v0 = (d: string) => P('v0', d)
export const v1 = (d: string) => P('v1', d)
export const v2 = (d: string) => P('v2', d)
export const v3 = (d: string) => P('v3', d)
export const vr = (d: string) => P('vr', d)
export const hot = (d: string) => P('vh2', d)
/** A light that is out while the soundscape is silent. */
export const lamp = (d: string) => P('vh2 lt', d) + P('v3 dim', d)
export const rim = (d: string, w = 2) => L('r', w, d)
export const dark = (d: string, w = 3) => L('rk', w, d)
export const line = (tone: Depth, d: string, w = 3) => L(strokeOf[tone], w, d)
export const disc = (cls: string, x: number, y: number, r: number) => C(cls, x, y, r)
export const blob = (cls: string, x: number, y: number, rx: number, ry: number, turn = 0) =>
  `<ellipse class="${cls}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${turn ? ` transform="rotate(${turn} ${x} ${y})"` : ''}/>`
export const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`
export const round = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`

/* ---------- sky ---------- */
export const sky = (x = 300, y = 110, rx = 330, ry = 190) =>
  `<rect class="vs" x="-40" y="-30" width="680" height="280"/><ellipse class="lt" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${GLOW}"/>`
export const orb = (x: number, y: number, r: number) =>
  C('vh2', x, y, r, 'opacity=".92"') + P('v3', `M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${r * 1.28} ${r * 1.28} 0 0 0 ${x} ${y - r}Z`, 'opacity=".3"')
export const crescent = (x: number, y: number, r: number) =>
  hot(`M${x + r * 0.3} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * 0.35}A${r * 0.86} ${r * 0.86} 0 0 1 ${x + r * 0.3} ${y - r}Z`)
export const stars = (n: number, seed = 3, depth = 110) =>
  faint(0.85, count(n, (i) => C('vh2', 8 + wobble(seed, i, 584), 4 + wobble(seed + 5, i, depth), 1.1 + (i % 3) * 0.5)))
export function clouds(y: number, tone: Depth = 'v2', back = false, seed = 3): string {
  let d = `M-70 -40H670V${y}`
  let x = 670
  for (let i = 0; x > -70; i++) {
    const w = 44 + wobble(seed, i, 46)
    d += `C${x - w * 0.2} ${y + 22 + wobble(seed, i, 16)} ${x - w * 0.8} ${y + 20 + wobble(seed + 2, i, 14)} ${x - w} ${y + wobble(seed + 4, i, 14) - 6}`
    x -= w
  }
  return drift(P(tone, d + 'Z'), back)
}
/** One cloud on its own, `w` wide. */
export const puff = (x: number, y: number, w: number, tone: Depth = 'v3', opacity = 1) =>
  P(tone, `M${x - w * 0.5} ${y}C${x - w * 0.56} ${y - w * 0.16} ${x - w * 0.36} ${y - w * 0.24} ${x - w * 0.26} ${y - w * 0.16}C${x - w * 0.2} ${y - w * 0.38} ${x + w * 0.1} ${y - w * 0.4} ${x + w * 0.14} ${y - w * 0.2}C${x + w * 0.26} ${y - w * 0.32} ${x + w * 0.42} ${y - w * 0.2} ${x + w * 0.38} ${y - w * 0.08}C${x + w * 0.54} ${y - w * 0.1} ${x + w * 0.54} ${y} ${x + w * 0.46} ${y}Z`, `opacity="${opacity}"`)
export const bolt = (x: number, y: number, size = 1, delay = 0, flip = false) =>
  put(x, y, `<path class="vr bolt" style="--d:${delay}s" d="M2 0L-15 46L-3 43L-22 92L-9 87L-30 148L12 76L-2 80L14 38L0 41L16 0Z"/>`, size, 0, flip)
export const birds = (spots: number[][]) =>
  row(spots, ([x, y, w = 9]) => `<g class="float" style="animation-delay:${-(x % 5)}s">${rim(`M${x - w} ${y - w * 0.3}C${x - w * 0.6} ${y - w * 0.7} ${x - w * 0.2} ${y - w * 0.4} ${x} ${y}C${x + w * 0.2} ${y - w * 0.4} ${x + w * 0.6} ${y - w * 0.7} ${x + w} ${y - w * 0.3}`, 1.9)}</g>`)
export const rays = (x: number, y: number, spread: number, n = 5, len = 240) =>
  faint(0.22, lit(count(n, (i) => { const t = (i - (n - 1) / 2) / n; return hot(`M${x + t * 26} ${y}L${x + t * spread * 2 - 11} ${y + len}h22Z`) })))

/* ---------- weather and air ---------- */
export const motes = (n: number, seed = 2, x = 70, y = 50, w = 460, h = 140, cls = 'vh2') =>
  count(n, (i) => `<circle class="${cls} fly" style="--d:${-(i * 0.7).toFixed(1)}s" cx="${x + wobble(seed, i, w)}" cy="${y + wobble(seed + 3, i, h)}" r="${1.7 + (i % 4) * 0.3}"/>`)
export const mist = (y: number, opacity = 0.45, tone: Depth | 'vr' = 'v3', back = false) =>
  drift(P(tone, `M-70 ${y}C50 ${y - 18} 150 ${y + 8} 270 ${y - 6}C390 ${y - 20} 490 ${y + 6} 670 ${y - 8}V${y + 26}H-70Z`, `opacity="${opacity}"`), back)
export const rainfall = (n: number, opacity = 0.6, delay = 0) =>
  `<g class="rainfall" style="--d:${delay}s" opacity="${opacity}">${rim(count(n, (i) => { const x = -40 + (i * 660) / n + wobble(7, i, 17); const y = wobble(3, i, 190) - 20; const h = 20 + wobble(5, i, 20); return `M${x} ${y}l${-h * 0.3} ${h}M${x + 69} ${y - 230}l${-h * 0.3} ${h}` }), 1.7)}</g>`
export const snowfall = (n: number, opacity = 0.9, delay = 0) =>
  `<g class="rainfall" style="--d:${delay}s;animation-duration:9s" opacity="${opacity}">${count(n, (i) => { const x = -30 + wobble(11, i, 650); const y = wobble(5, i, 230); return C('vh2', x, y, 1.4 + (i % 3) * 0.6) + C('vh2', x + 69, y - 230, 1.4 + (i % 3) * 0.6) })}</g>`

/* ---------- land ---------- */
export function hills(y: number, tone: Depth, seed = 1, height = 26, opacity = 1): string {
  const step = 124
  let d = `M-40 ${y + wobble(seed, 0, height)}`
  for (let i = 1; i < 7; i++) {
    const x = -40 + i * step
    const top = y - height * 0.5 + wobble(seed, i, height)
    d += `S${x - step * 0.45} ${top} ${x} ${top + (i % 2 ? -4 : 5)}`
  }
  return P(tone, `${d}V250H-40Z`, `opacity="${opacity}"`)
}
export function peaks(y: number, tone: Depth, seed = 1, height = 80, opacity = 1, edge = false): string {
  let d = `M-40 ${y}`
  let light = ''
  for (let i = 0, x = -40; x < 640; i++) {
    const w = 74 + wobble(seed, i, 60)
    const h = height * (0.5 + wobble(seed + 2, i, 50) / 100)
    const top = `${x + w * 0.5} ${y - h}`
    d += `L${x + w * 0.28} ${y - h * 0.46}L${x + w * 0.34} ${y - h * 0.5}L${top}L${x + w * 0.7} ${y - h * 0.52}L${x + w * 0.78} ${y - h * 0.5}L${x + w} ${y - h * 0.08}`
    light += `M${x + w * 0.34} ${y - h * 0.5}L${top}L${x + w * 0.62} ${y - h * 0.68}`
    x += w
  }
  return P(tone, `${d}V250H-40Z`, `opacity="${opacity}"`) + (edge ? rim(light, 1.7) : '')
}
export const ground = (y = 214, tone: Depth = 'v0') => P(tone, `M-40 ${y + 6}C90 ${y - 8} 210 ${y + 6} 330 ${y}C440 ${y - 6} 540 ${y + 4} 640 ${y - 4}V250H-40Z`)
export const floor = (y = 206, tone: Depth = 'v0') => P(tone, `M-40 ${y}H640V250H-40Z`)
export const sea = (y: number, tone: Depth = 'v1') =>
  P(tone, `M-40 ${y}C20 ${y - 7} 60 ${y + 6} 120 ${y}S240 ${y - 7} 300 ${y}S420 ${y + 7} 480 ${y}S600 ${y - 6} 640 ${y}V250H-40Z`)
export const ripples = (y: number, n = 6, seed = 1) =>
  drift(rim(count(n, (i) => { const x = 10 + wobble(seed, i, 520); const line = y + i * (Math.max(20, 226 - y) / n); return `M${x} ${line}c14 -6 26 6 40 0s26 -6 40 0` }), 1.6))
export function rock(x: number, base: number, w: number, h: number, tone: Depth = 'v1', edge = true): string {
  return (
    P(tone, `M${x} ${base}L${x + w * 0.08} ${base - h * 0.52}L${x + w * 0.26} ${base - h * 0.7}L${x + w * 0.4} ${base - h}L${x + w * 0.64} ${base - h * 0.84}L${x + w * 0.74} ${base - h * 0.5}L${x + w * 0.94} ${base - h * 0.32}L${x + w} ${base}Z`) +
    (edge ? rim(`M${x + w * 0.08} ${base - h * 0.52}L${x + w * 0.26} ${base - h * 0.7}L${x + w * 0.4} ${base - h}L${x + w * 0.64} ${base - h * 0.84}`, 1.8) : '')
  )
}
/** Teeth of rock hanging from above, or standing up from below. */
export const teeth = (spots: number[][], tone: Depth = 'v1', up = false) =>
  row(spots, ([x, w, h]) => {
    const [root, tip] = up ? [250, 250 - h] : [-40, h]
    return P(tone, `M${x - w / 2} ${root}C${x - w * 0.24} ${root + (tip - root) * 0.5} ${x - w * 0.1} ${root + (tip - root) * 0.8} ${x} ${tip}C${x + w * 0.1} ${root + (tip - root) * 0.8} ${x + w * 0.24} ${root + (tip - root) * 0.5} ${x + w / 2} ${root}Z`) + rim(`M${x} ${tip}C${x + w * 0.1} ${root + (tip - root) * 0.8} ${x + w * 0.2} ${root + (tip - root) * 0.58} ${x + w * 0.27} ${root + (tip - root) * 0.42}`, 1.4)
  })
/** The mouth of a cave, seen from inside. */
export const caveMouth = (tone: Depth = 'v0') =>
  P(tone, 'M-40 -40H640V250H560C540 210 556 170 530 140C520 100 540 70 500 50C460 24 420 34 380 18C330 6 270 10 220 24C170 30 130 40 104 66C80 92 92 120 70 150C52 180 66 214 44 250H-40Z') +
  rim('M560 236C540 206 556 170 530 140C520 100 540 70 500 50C460 24 420 34 380 18C330 6 270 10 220 24C170 30 130 40 104 66C80 92 92 120 70 150C52 180 62 208 46 236', 2)
export const crystal = (x: number, base: number, h: number, turn = 0, tone: Depth = 'v2') =>
  put(x, base, P(tone, `M0 ${-h}L${-h * 0.15} ${-h * 0.76}L${-h * 0.12} 0H${h * 0.12}L${h * 0.15} ${-h * 0.72}Z`) + P('vh2 lt', `M0 ${-h}L${-h * 0.15} ${-h * 0.76}L${-h * 0.12} 0H${-h * 0.02}Z`, 'opacity=".75"') + rim(`M0 ${-h}L${h * 0.15} ${-h * 0.72}L${h * 0.12} 0`, 1.6), 1, turn)

/* ---------- plants ---------- */
export const pine = (x: number, base: number, h: number, tone: Depth = 'v1') =>
  P(tone, `M${x} ${base - h}L${x + h * 0.1} ${base - h * 0.7}L${x + h * 0.05} ${base - h * 0.71}L${x + h * 0.17} ${base - h * 0.42}L${x + h * 0.09} ${base - h * 0.44}L${x + h * 0.25} ${base - h * 0.1}H${x + h * 0.03}V${base}H${x - h * 0.03}V${base - h * 0.1}H${x - h * 0.25}L${x - h * 0.09} ${base - h * 0.44}L${x - h * 0.17} ${base - h * 0.42}L${x - h * 0.05} ${base - h * 0.71}L${x - h * 0.1} ${base - h * 0.7}Z`)
export const pines = (spots: number[][], base: number, tone: Depth = 'v1') => row(spots, ([x, h]) => pine(x, base, h, tone))
export const tree = (x: number, base: number, h: number, tone: Depth = 'v1', edge = false) =>
  P(tone, `M${x - h * 0.05} ${base}C${x - h * 0.02} ${base - h * 0.2} ${x - h * 0.03} ${base - h * 0.3} ${x - h * 0.05} ${base - h * 0.42}C${x - h * 0.34} ${base - h * 0.36} ${x - h * 0.4} ${base - h * 0.62} ${x - h * 0.27} ${base - h * 0.7}C${x - h * 0.28} ${base - h * 0.92} ${x - h * 0.06} ${base - h * 1.02} ${x + h * 0.03} ${base - h * 0.94}C${x + h * 0.2} ${base - h} ${x + h * 0.34} ${base - h * 0.84} ${x + h * 0.28} ${base - h * 0.7}C${x + h * 0.42} ${base - h * 0.58} ${x + h * 0.3} ${base - h * 0.36} ${x + h * 0.05} ${base - h * 0.42}C${x + h * 0.03} ${base - h * 0.3} ${x + h * 0.03} ${base - h * 0.2} ${x + h * 0.07} ${base}Z`) +
  (edge ? rim(`M${x + h * 0.03} ${base - h * 0.94}C${x + h * 0.2} ${base - h} ${x + h * 0.34} ${base - h * 0.84} ${x + h * 0.28} ${base - h * 0.7}C${x + h * 0.38} ${base - h * 0.62} ${x + h * 0.34} ${base - h * 0.5} ${x + h * 0.26} ${base - h * 0.44}`, 1.8) : '')
export const bareTree = (x: number, base: number, h: number, tone: Depth = 'v1', flip = false) =>
  put(x, base, line(tone, `M0 0C-2 ${-h * 0.2} 3 ${-h * 0.34} 0 ${-h * 0.5}`, h * 0.075) + line(tone, `M0 ${-h * 0.42}C${-h * 0.04} ${-h * 0.6} ${-h * 0.2} ${-h * 0.62} ${-h * 0.28} ${-h * 0.86}M0 ${-h * 0.48}C${h * 0.03} ${-h * 0.7} ${h * 0.12} ${-h * 0.76} ${h * 0.12} ${-h}`, h * 0.042) + line(tone, `M${-h * 0.13} ${-h * 0.62}L${-h * 0.34} ${-h * 0.64}M${-h * 0.22} ${-h * 0.72}L${-h * 0.18} ${-h * 0.94}M${h * 0.08} ${-h * 0.74}L${h * 0.3} ${-h * 0.86}M0 ${-h * 0.36}L${h * 0.24} ${-h * 0.54}L${h * 0.26} ${-h * 0.7}M${h * 0.14} ${-h * 0.47}L${h * 0.36} ${-h * 0.48}`, h * 0.022), 1, 0, flip)
export const palmTree = (x: number, base: number, h: number, tone: Depth = 'v1', flip = false) =>
  put(x, base, line(tone, `M0 0C${h * 0.02} ${-h * 0.4} ${h * 0.08} ${-h * 0.6} ${h * 0.2} ${-h * 0.8}`, h * 0.05) + sway(row([-168, -138, -100, -62, -26, 8], (turn) => put(h * 0.2, -h * 0.8, P(tone, `M0 0C${h * 0.14} ${-h * 0.12} ${h * 0.34} ${-h * 0.1} ${h * 0.44} ${h * 0.08}C${h * 0.3} 0 ${h * 0.14} 0 0 0Z`), 1, turn)), 40, 100), 1, 0, flip)
export const reeds = (x: number, y: number, n = 6, h = 60, tone: Depth = 'v0') =>
  sway(line(tone, count(n, (i) => `M${x + i * 7} ${y}C${x + i * 7} ${y - h * 0.5} ${x + i * 7 + 3} ${y - h * 0.7} ${x + i * 7 + 5 - (i % 3) * 4} ${y - h + wobble(3, i, 20)}`), 2.4) + count(n, (i) => (i % 2 ? '' : blob(tone, x + i * 7 + 5 - (i % 3) * 4, y - h + wobble(3, i, 20) - 5, 2.8, 9))))
export const grass = (y: number, n = 40, h = 18, tone: Depth = 'v0') =>
  P(tone, count(n, (i) => { const x = -30 + (i * 660) / n; const t = h * (0.6 + wobble(5, i, 50) / 100); return `M${x} ${y + 6}L${x + 5 + wobble(2, i, 7) - 3} ${y - t}L${x + 9} ${y + 6}Z` }))
/** Leaves that hang into the picture from above. */
export function canopy(base: number, tone: Depth, seed = 3, size = 1): string {
  let d = `M-40 -40H640V${base}`
  let x = 640
  for (let i = 0; x > -40; i++) {
    const w = (26 + wobble(seed, i, 30)) * size
    const y = base - 18 + wobble(seed + 2, i, 26)
    d += `C${x} ${base + 20 + wobble(seed, i, 22)} ${x - w} ${y + 22 + wobble(seed, i, 14)} ${x - w} ${y}`
    x -= w
  }
  return P(tone, d + 'Z')
}
export function trunk(x: number, w: number, tone: Depth, lean = 0, edge = 0): string {
  const l = lean
  return (
    P(tone, `M${x - w * 1.2} 230C${x - w * 0.6} 212 ${x - w * 0.5} 186 ${x - w * 0.42 + l * 0.3} 120C${x - w * 0.4 + l * 0.7} 70 ${x - w * 0.38 + l} 30 ${x - w * 0.5 + l} -30H${x + w * 0.5 + l}C${x + w * 0.36 + l} 30 ${x + w * 0.4 + l * 0.7} 70 ${x + w * 0.42 + l * 0.3} 120C${x + w * 0.5} 186 ${x + w * 0.7} 212 ${x + w * 1.4} 230Z`) +
    (edge ? rim(`M${x + edge * w * 0.36 + l} -20C${x + edge * w * 0.34 + l} 36 ${x + edge * w * 0.38 + l * 0.7} 74 ${x + edge * w * 0.4 + l * 0.3} 120C${x + edge * w * 0.47} 180 ${x + edge * w * 0.62} 206 ${x + edge * w * 1.1} 222`, Math.max(1.4, w * 0.09)) : '')
  )
}

/* ---------- buildings ---------- */
export const house = (x: number, base: number, w: number, h: number, tone: Depth = 'v1', open = true) =>
  P(tone, `M${x} ${base}V${base - h}L${x - 7} ${base - h + 2}L${x + w * 0.5} ${base - h - w * 0.42}L${x + w + 7} ${base - h + 2}L${x + w} ${base - h}V${base}ZM${x + w * 0.68} ${base - h - 6}V${base - h - w * 0.52}h8V${base - h + 4}Z`) +
  rim(`M${x - 7} ${base - h + 2}L${x + w * 0.5} ${base - h - w * 0.42}L${x + w + 7} ${base - h + 2}`, 1.7) +
  (open ? lamp(`${rect(x + w * 0.24, base - h + 9, w * 0.17, 13)}${rect(x + w * 0.58, base - h + 9, w * 0.17, 13)}`) : '')
/** A tower with battlements, or with a pointed roof. */
export const tower = (x: number, base: number, w: number, h: number, tone: Depth = 'v1', roof = false) =>
  (roof
    ? P(tone, `M${x} ${base}V${base - h}H${x - 6}L${x + w / 2} ${base - h - w * 1.5}L${x + w + 6} ${base - h}H${x + w}V${base}Z`) + rim(`M${x - 6} ${base - h}L${x + w / 2} ${base - h - w * 1.5}L${x + w + 6} ${base - h}`, 1.7)
    : P(tone, `M${x} ${base}V${base - h}H${x - 5}V${base - h - 14}H${x + w * 0.16}v7H${x + w * 0.36}v-7H${x + w * 0.64}v7H${x + w * 0.84}v-7H${x + w + 5}V${base - h}H${x + w}V${base}Z`) + rim(`M${x - 5} ${base - h - 14}H${x + w * 0.16}M${x + w * 0.36} ${base - h - 14}H${x + w * 0.64}M${x + w * 0.84} ${base - h - 14}H${x + w + 5}V${base - h}`, 1.7)) +
  lamp(`M${x + w * 0.4} ${base - h + 28}v-8a${w * 0.1} ${w * 0.1} 0 0 1 ${w * 0.2} 0v8Z`)
export const battlements = (x: number, y: number, w: number, base: number, tone: Depth = 'v1') => {
  const n = Math.round(w / 22)
  const s = w / n
  return P(tone, `M${x} ${base}V${y}${count(n, (i) => `H${x + i * s}V${y - 9}H${x + i * s + s * 0.55}V${y}`)}H${x + w}V${base}Z`) + rim(count(n, (i) => `M${x + i * s} ${y - 9}h${s * 0.55}`), 1.6)
}
/** A tall building; about half its windows are lit. */
export const block = (x: number, base: number, w: number, h: number, tone: Depth = 'v2', seed = 1) => {
  const cols = Math.max(2, Math.floor(w / 11))
  const rows = Math.floor(h / 15)
  let panes = ''
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) if ((c * 7 + r * 5 + seed * 3 + c * r) % 3) panes += rect(x + 5 + (c * (w - 6)) / cols, base - h + 8 + r * 15, 4.4, 7)
  return P(tone, `M${x} ${base}V${base - h}h${w}V${base}Z`) + rim(`M${x} ${base - h}h${w}V${base - h * 0.4}`, 1.5) + faint(0.8, lamp(panes))
}
export const column = (x: number, top: number, base: number, w: number, tone: Depth = 'v1') =>
  P(tone, `M${x - w * 0.8} ${top}h${w * 1.6}v${w * 0.36}h${-w * 0.3}V${base - w * 0.4}h${w * 0.3}V${base}h${-w * 1.6}v${-w * 0.4}h${w * 0.3}V${top + w * 0.36}h${-w * 0.3}Z`) + rim(`M${x + w * 0.5} ${top + w * 0.4}V${base - w * 0.4}`, 1.8) + line(tone === 'v0' ? 'v1' : 'v0', `M${x - w * 0.2} ${top + w * 0.6}V${base - w * 0.6}M${x + w * 0.12} ${top + w * 0.6}V${base - w * 0.6}`, 1.2)
/** The outline of an arched opening. */
export const arch = (x: number, base: number, w: number, h: number) => `M${x - w / 2} ${base}V${base - h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${base}Z`
/** The same with a point at the top. */
export const lancet = (x: number, base: number, w: number, h: number) => `M${x - w / 2} ${base}V${base - h + w * 0.8}C${x - w / 2} ${base - h + w * 0.4} ${x - w * 0.2} ${base - h + w * 0.12} ${x} ${base - h}C${x + w * 0.2} ${base - h + w * 0.12} ${x + w / 2} ${base - h + w * 0.4} ${x + w / 2} ${base - h + w * 0.8}V${base}Z`
export const flag = (x: number, base: number, h: number, w = 40, flip = false) =>
  put(x, base, dark(`M0 0V${-h}`, 3.4) + wave(P('v2', `M0 ${-h}C${w * 0.3} ${-h - 8} ${w * 0.6} ${-h + 6} ${w} ${-h - 3}L${w * 0.8} ${-h + 11}L${w} ${-h + 24}C${w * 0.6} ${-h + 30} ${w * 0.3} ${-h + 16} 0 ${-h + 24}Z`) + rim(`M0 ${-h}C${w * 0.3} ${-h - 8} ${w * 0.6} ${-h + 6} ${w} ${-h - 3}`, 1.6)), 1, 0, flip)
export const banner = (x: number, y: number, w: number, h: number, tone: Depth = 'v2') =>
  P(tone, `M${x - w / 2} ${y}h${w}V${y + h}L${x} ${y + h - w * 0.36}L${x - w / 2} ${y + h}Z`) + rim(`M${x - w / 2 - 4} ${y}h${w + 8}`, 2.2) + faint(0.8, vr(`M${x} ${y + h * 0.24}l${w * 0.2} ${h * 0.18}l${-w * 0.2} ${h * 0.18}l${-w * 0.2} ${-h * 0.18}Z`))
export const tent = (x: number, base: number, w: number, h: number, tone: Depth = 'v1') =>
  P(tone, `M${x - w / 2} ${base}L${x} ${base - h}L${x + w / 2} ${base}Z`) + v0(`M${x - w * 0.14} ${base}L${x} ${base - h * 0.76}L${x + w * 0.14} ${base}Z`) + rim(`M${x - w / 2} ${base - 1}L${x} ${base - h}L${x + w / 2} ${base - 1}M${x} ${base - h}l-5 -9M${x} ${base - h}l6 -9`, 1.8)

/* ---------- rooms ---------- */
export const room = (tone: Depth = 'v2', horizon = 176) =>
  P(tone, `M-40 -40H640V${horizon}H-40Z`, 'opacity=".55"') + P('v1', `M-40 ${horizon}H640V250H-40Z`) + rim(`M-40 ${horizon}H640`, 1.4)
export const beams = (y = 18, tone: Depth = 'v0') =>
  P(tone, `M-40 ${y - 14}H640V${y}H-40Z`) + rim(`M-40 ${y}H640`, 1.4)
/** Shelves with bottles, books or jars on them. */
export function shelves(x: number, y: number, w: number, rows = 3, kind: 'books' | 'bottles' = 'books', gap = 34, tone: Depth = 'v1'): string {
  return (
    P(tone, `M${x - 5} ${y - gap + 4}h${w + 10}V${y + (rows - 1) * gap + 6}h${-w - 10}Z`, 'opacity=".75"') +
    count(rows, (r) => {
      const base = y + r * gap
      const n = Math.floor(w / (kind === 'books' ? 7 : 13))
      return (
        count(n, (i) => {
          const at = x + (i * w) / n
          const h = kind === 'books' ? gap * (0.5 + wobble(r + 2, i, 26) / 100) : gap * (0.42 + wobble(r + 1, i, 22) / 100)
          const cls = ['v2', 'v3', 'v0', 'v2'][wobble(r + 1, i, 4)]
          return kind === 'books' ? P(cls, `M${at} ${base}v${-h}h5.6v${h}Z`) : P(cls, `M${at} ${base}v${-h * 0.6}l3 -3v${-h * 0.34}h4v${h * 0.34}l3 3v${h * 0.6}Z`)
        }) + P('v0', `M${x - 5} ${base}h${w + 10}v4h${-w - 10}Z`) + rim(`M${x - 5} ${base}h${w + 10}`, 1.2)
      )
    })
  )
}
export const table = (x: number, y: number, w: number, h = 40, tone: Depth = 'v0') =>
  P(tone, `M${x - w / 2} ${y}h${w}v7h${-w}ZM${x - w * 0.42} ${y + 7}h7v${h}h-7ZM${x + w * 0.42 - 7} ${y + 7}h7v${h}h-7Z`) + rim(`M${x - w / 2} ${y}h${w}`, 1.8)
export const candle = (x: number, y: number, h = 14) => vr(rect(x - 2.4, y - h, 4.8, h)) + lit(hot(`M${x} ${y - h - 13}C${x + 5} ${y - h - 6} ${x + 4} ${y - h} ${x} ${y - h}C${x - 4} ${y - h} ${x - 5} ${y - h - 6} ${x} ${y - h - 13}Z`))
export const chandelier = (x: number, y: number, w = 90) =>
  dark(`M${x} -40V${y}`, 2.4) + sway(dark(`M${x - w / 2} ${y}C${x - w * 0.3} ${y + 14} ${x + w * 0.3} ${y + 14} ${x + w / 2} ${y}M${x} ${y - 16}L${x - w / 2} ${y}M${x} ${y - 16}L${x + w / 2} ${y}`, 2.6) + row([-0.5, -0.25, 0, 0.25, 0.5], (t) => candle(x + t * w, y + (1 - Math.abs(t) * 2) * 10, 9)), 50, 0)
export const tongue = (x: number, base: number, size = 1, delay = 0, tone = 'v3') =>
  put(x, base, `<g class="flame" style="--d:${delay}s;transform-origin:50% 100%">${P(tone, 'M0 0C-22 0 -30 -18 -22 -36C-18 -46 -10 -50 -8 -66C2 -60 4 -52 6 -44C14 -54 14 -72 6 -90C26 -76 34 -48 28 -26C24 -8 14 0 0 0Z')}</g>`, size)
/** A whole fire: outer flame, inner flame and heart. */
export const fire = (x: number, base: number, size = 1, delay = 0) =>
  lit(tongue(x, base, size, delay), tongue(x + 1, base, size * 0.68, delay - 0.3, 'vr'), tongue(x, base, size * 0.38, delay - 0.7, 'vh2')) + `<g class="dim">${line('v3', `M${x - 4} ${base - 12}C${x - 14} ${base - 32} ${x + 10} ${base - 42} ${x} ${base - 68}`, 3)}</g>`
export const torch = (x: number, y: number, size = 0.4, delay = 0) => dark(`M${x} ${y + 30}V${y}`, 4) + v0(`M${x - 6} ${y - 2}h12l-2 9h-8Z`) + fire(x, y, size, delay)
export const hearth = (x: number, base: number, w = 100, h = 84) =>
  v1(`M${x - w / 2 - 12} ${base}V${base - h}H${x + w / 2 + 12}V${base}ZM${x - w / 2 + 6} ${base - h}L${x - w * 0.3} -40H${x + w * 0.3}L${x + w / 2 - 6} ${base - h}Z`) + v0(arch(x, base, w * 0.76, h * 0.76)) + rim(`M${x - w / 2 - 18} ${base - h}H${x + w / 2 + 18}`, 3) + fire(x, base - 3, w / 116, -0.3) + dark(`M${x - w * 0.26} ${base - 3}L${x + w * 0.26} ${base - 9}M${x + w * 0.26} ${base - 3}L${x - w * 0.26} ${base - 9}`, 6)
export const pane = (x: number, y: number, w: number, h: number) =>
  lamp(rect(x, y, w, h)) + dark(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}M${x} ${y}h${w}v${h}h${-w}Z`, 3)

/* ---------- people and things ---------- */
/** Somebody in a cloak, `h` tall. */
export const figure = (x: number, base: number, h: number, tone: Depth = 'v0', edge = true) =>
  put(x, base, P(tone, 'M0 -100C-9 -100 -13 -92 -12 -84C-11 -79 -9 -76 -7 -74C-20 -70 -24 -56 -24 -36L-28 0H28L24 -36C24 -56 20 -70 7 -74C9 -76 11 -79 12 -84C13 -92 9 -100 0 -100Z') + (edge ? rim('M0 -100C9 -100 13 -92 12 -84C11 -79 9 -76 7 -74C20 -70 24 -56 24 -36L28 0', 2.6) : ''), h / 100)
/** Somebody striding, arms out; `flip` faces them left. */
export const strider = (x: number, base: number, h: number, flip = false, tone: Depth = 'v0') =>
  put(x, base, line(tone, 'M0 -44L18 -22L14 0M0 -44L-14 -24L-30 -8M2 -72L22 -58L34 -66M2 -72L-16 -58L-26 -44', 10) + line(tone, 'M2 -74L0 -44', 18) + C(tone, 5, -90, 10) + rim('M9 -99A10 10 0 0 1 14 -86M10 -74L24 -60L35 -68', 2.4), h / 100, 0, flip)
export const sitter = (x: number, base: number, size = 1, flip = false) =>
  put(x, base, v0('M-30 0C-34 -22 -26 -40 -14 -47C-19 -60 -13 -73 0 -74C11 -75 18 -66 15 -53L20 -50L14 -45C22 -40 26 -32 27 -24L46 -22C52 -21 53 -14 51 0Z') + rim('M0 -74C11 -75 18 -66 15 -53L20 -50L14 -45C22 -40 26 -32 27 -24L46 -22C52 -21 53 -14 51 -2', 2.2), size, 0, flip)
export const rider = (x: number, base: number, size = 1, flip = false) =>
  put(x, base, line('v0', 'M22 -28L34 -14L30 0M14 -26L20 -10L12 0M-26 -28L-34 -12L-28 0M-20 -28L-14 -12L-22 0', 6) + v0('M-32 -34C-30 -46 -10 -46 8 -46C18 -52 24 -62 30 -70L32 -80L38 -72C46 -68 50 -60 54 -56C54 -50 50 -48 46 -50L38 -52C36 -42 32 -30 22 -26C0 -20 -24 -20 -30 -26C-34 -28 -34 -32 -32 -34ZM-6 -42C-10 -62 -6 -72 0 -74C-6 -82 -4 -94 4 -94C14 -94 16 -82 10 -74C18 -70 18 -56 16 -42Z') + line('v0', 'M-32 -36C-42 -36 -44 -24 -44 -16', 4) + rim('M32 -80L38 -72C46 -68 50 -60 54 -56M4 -94C14 -94 16 -82 10 -74C17 -70 18 -58 16 -48', 2), size, 0, flip)
/** A row of heads and shoulders. */
export const crowd = (y: number, tone: Depth = 'v0', from = -20, to = 620, step = 34, seed = 1) => {
  const n = Math.floor((to - from) / step)
  return P(tone, count(n, (i) => { const x = from + i * step + wobble(seed, i, 12); const top = y - wobble(seed + 1, i, 12); return `M${x - 17} 250V${top + 30}C${x - 17} ${top + 20} ${x - 9} ${top + 17} ${x - 5} ${top + 16}C${x - 12} ${top + 8} ${x - 9} ${top - 4} ${x} ${top - 4}C${x + 9} ${top - 4} ${x + 12} ${top + 8} ${x + 5} ${top + 16}C${x + 9} ${top + 17} ${x + 17} ${top + 20} ${x + 17} ${top + 30}V250Z` }))
}
export const spears = (xs: number[], top: number, tone: Depth = 'v0', lean = 4) =>
  row(xs, (x, i) => { const l = i % 2 ? lean : -lean; const y = top + wobble(4, i, 26); return line(tone, `M${x} 240L${x + l} ${y + 12}`, 2.6) + P(tone, `M${x + l} ${y - 12}l6 17l-6 7l-6 -7Z`) })
export const ship = (x: number, y: number, size = 1, tone: Depth = 'v0', flip = false) =>
  put(x, y, P(tone, 'M-74 -16C-66 8 -50 16 -40 18H46C62 12 74 -4 80 -26L58 -22H-52Z') + line(tone, 'M-24 -20V-122M26 -20V-108M58 -22L98 -46', 4) + P('v2', 'M-52 -110C-30 -100 -12 -100 0 -112C6 -92 6 -72 0 -56C-14 -46 -34 -46 -54 -56C-46 -74 -46 -92 -52 -110ZM8 -96C24 -88 38 -88 48 -98C54 -80 54 -66 48 -52C36 -44 22 -44 8 -52C14 -68 14 -82 8 -96Z') + rim('M-52 -110C-30 -100 -12 -100 0 -112C6 -92 6 -72 0 -56M8 -96C24 -88 38 -88 48 -98C54 -80 54 -66 48 -52M-74 -16L-52 -22H58L80 -26', 2) + P(tone, 'M-24 -122l-22 6l22 6ZM26 -108l-20 5l20 6Z'), size, 0, flip)
export const grave = (x: number, base: number, h: number, kind = 0, tone: Depth = 'v1') =>
  kind % 3 === 1
    ? P(tone, `M${x - h * 0.09} ${base}V${base - h * 0.6}H${x - h * 0.28}v${-h * 0.17}h${h * 0.19}V${base - h}h${h * 0.18}v${h * 0.23}h${h * 0.19}v${h * 0.17}h${-h * 0.19}V${base}Z`) + rim(`M${x + h * 0.09} ${base - h}v${h * 0.23}h${h * 0.19}v${h * 0.17}h${-h * 0.19}V${base}`, 1.6)
    : P(tone, `M${x - h * 0.34} ${base}V${base - h * 0.62}${kind % 3 ? `L${x - h * 0.2} ${base - h}H${x + h * 0.2}L${x + h * 0.34} ${base - h * 0.62}` : `a${h * 0.34} ${h * 0.36} 0 0 1 ${h * 0.68} 0`}V${base}Z`) + rim(kind % 3 ? `M${x + h * 0.2} ${base - h}L${x + h * 0.34} ${base - h * 0.62}V${base}` : `M${x} ${base - h * 0.98}A${h * 0.34} ${h * 0.36} 0 0 1 ${x + h * 0.34} ${base - h * 0.62}V${base}`, 1.6)
/** A gear, slowly shifting back and forth. */
export const gear = (x: number, y: number, r: number, tone: Depth = 'v1', teethCount = 12) =>
  sway(P(tone, `${count(teethCount, (i) => { const at = (deg: number, q: number) => `${(x + q * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(y + q * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`; const s = 360 / teethCount; const t = i * s; return `${i ? 'L' : 'M'}${at(t, r)}L${at(t + s * 0.1, r * 1.14)}L${at(t + s * 0.4, r * 1.14)}L${at(t + s * 0.5, r)}` })}Z${round(x, y, r * 0.62)}`).replace('<path ', '<path fill-rule="evenodd" ') + line(tone, `M${x - r * 0.7} ${y}H${x + r * 0.7}M${x} ${y - r * 0.7}V${y + r * 0.7}`, r * 0.16) + C(tone, x, y, r * 0.24) + L('r', 1.6, `M${x - r * 0.62} ${y}a${r * 0.62} ${r * 0.62} 0 0 1 ${r * 1.24} 0`), 50, 50)
export const web = (x: number, y: number, r: number, from = 0, to = 90) => {
  const spokes = 5
  const point = (deg: number, q: number) => `${(x + q * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(y + q * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`
  const angle = (i: number) => from + (i * (to - from)) / (spokes - 1)
  return rim(count(spokes, (i) => `M${x} ${y}L${point(angle(i), r)}`) + [0.35, 0.6, 0.85].map((t) => count(spokes - 1, (i) => `M${point(angle(i), r * t)}Q${point((angle(i) + angle(i + 1)) / 2, r * t * 0.86)} ${point(angle(i + 1), r * t)}`)).join(''), 1.3)
}
export const ring = (x: number, y: number, r: number, w = 2, cls = 'r') => L(cls, w, round(x, y, r))
/** Signs nobody can read, set round a circle. */
export const runes = (x: number, y: number, r: number, n = 8, size = 0.6) => {
  const signs = ['M0 -9V9M0 -9L7 -3L0 2', 'M-5 -9V9M5 -9V9M-5 -2L5 4', 'M0 -9V9M-6 -4L0 -9L6 -4', 'M-5 9L0 -9L5 9', 'M-4 -9V9M-4 -9L5 -4L-4 1L5 9', 'M-5 -8L5 8M5 -8L-5 8']
  return count(n, (i) => `<g transform="translate(${x} ${y}) rotate(${(i * 360) / n}) translate(0 ${-r}) scale(${size})">${L('r', 3.6, signs[i % 6])}</g>`)
}
