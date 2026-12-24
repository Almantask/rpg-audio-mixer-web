import { C, G, L, P, star } from './primitives'

/**
 * The drawing kit for the effect illustrations. Light falls from the upper left, in four flat
 * tones: `a` lit, `b` body, `c` shade, `k` ink. Sound shows as short strokes, sparks and rings.
 * Everything here builds static, trusted markup.
 */
export interface InkDrawing {
  viewBox: string
  /** Colour of the wash behind the drawing. */
  pool: string
  draw: () => string
}
export type Drawings = Record<string, InkDrawing>
export type Tone = 'a' | 'b' | 'c' | 'k'

const POOLS = {
  teal: '#2f7f80', blue: '#276a86', rust: '#7a5a4e', moss: '#6b6a4a', jade: '#1f8f80', indigo: '#4a5aa0', violet: '#7a5f9c', sea: '#22707f', pine: '#2c7a68',
}

export const ink = (pool: keyof typeof POOLS, art: string, viewBox = '0 0 160 160'): InkDrawing => ({ viewBox, pool: POOLS[pool], draw: () => art })

/* ---------- flat shapes and strokes, one letter per tone ---------- */
export const a = (d: string) => P('ink-a', d)
export const b = (d: string) => P('ink-b', d)
export const c = (d: string) => P('ink-c', d)
export const k = (d: string) => P('ink-k', d)
export const la = (w: number, d: string) => L('ink-la', w, d)
export const lb = (w: number, d: string) => L('ink-lb', w, d)
export const lc = (w: number, d: string) => L('ink-lc', w, d)
export const lk = (w: number, d: string) => L('ink-lk', w, d)
export const dot = (tone: Tone, x: number, y: number, r: number) => C(`ink-${tone}`, x, y, r)
export const oval = (tone: Tone, x: number, y: number, rx: number, ry: number, turn = 0) =>
  `<ellipse class="ink-${tone}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${turn ? ` transform="rotate(${turn} ${x} ${y})"` : ''}/>`

/* ---------- outlines, to hand to `cut` or a tone ---------- */
export const box = (x: number, y: number, w: number, h: number, r = 0) =>
  r ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z` : `M${x} ${y}h${w}v${h}h${-w}Z`
export const egg = (x: number, y: number, rx: number, ry = rx) => `M${x - rx} ${y}a${rx} ${ry} 0 1 1 ${2 * rx} 0a${rx} ${ry} 0 1 1 ${-2 * rx} 0Z`

let serial = 0
/** A solid shape cut from paper: lit along its upper left edge, shaded along its lower right. */
export function cut(d: string, lit = 5, shade = 8): string {
  const id = `gm-cut-${++serial}`
  return (
    `<clipPath id="${id}"><path d="${d}"/></clipPath><clipPath id="${id}i"><path d="${d}" transform="translate(${lit} ${lit * 0.8})"/></clipPath>` +
    `<path class="ink-a" d="${d}"/><g clip-path="url(#${id})"><path class="ink-c" d="${d}" transform="translate(${lit} ${lit * 0.8})"/>` +
    `<g clip-path="url(#${id}i)"><path class="ink-b" d="${d}" transform="translate(${-shade} ${-shade * 0.7})"/></g></g>`
  )
}
/** Anything, kept inside an outline. */
export function inside(d: string, art: string): string {
  const id = `gm-cut-${++serial}`
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${art}</g>`
}

/* ---------- placing ---------- */
export const at = (x: number, y: number, art: string, turn = 0, size = 1, flip = false) =>
  G(`translate(${x} ${y})${turn ? ` rotate(${turn})` : ''}${size !== 1 || flip ? ` scale(${flip ? -size : size} ${size})` : ''}`, art)
/** Both halves of something symmetrical; draw the right half from x = 0. */
export const both = (x: number, art: string) => at(x - 0.3, 0, art) + at(x + 0.3, 0, art, 0, 1, true)
/** Something symmetrical seen head on, lit from the left; draw the right half from x = 0. */
export const split = (x: number, d: string, left: Tone = 'a', right: Tone = 'b') => at(x - 0.4, 0, P(`ink-${right}`, d)) + at(x + 0.4, 0, P(`ink-${left}`, d), 0, 1, true)
export const pair = (x: number, d: string, tone: Tone = 'k') => split(x, d, tone, tone)
export const times = (n: number, make: (i: number) => string) => Array.from({ length: n }, (_, i) => make(i)).join('')

/* ---------- sound and motion ---------- */
const polar = (x: number, y: number, r: number, deg: number) => {
  const t = (deg * Math.PI) / 180
  return `${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)}`
}
/** Rings spreading from a point towards an angle (0 is right, 90 is down). */
export const rings = (x: number, y: number, toward: number, from: number, count = 3, spread = 36, step = 13) =>
  times(count, (i) => {
    const r = from + i * step
    return L(`ink-l${'abcc'[i]}`, 4.4 - i * 0.7, `M${polar(x, y, r, toward - spread)} A${r} ${r} 0 0 1 ${polar(x, y, r, toward + spread)}`)
  })
/** Short strokes flying out from a point between two angles. */
export const rays = (x: number, y: number, r1: number, r2: number, from: number, to: number, count: number, tone: Tone = 'a', w = 3.4) =>
  L(`ink-l${tone}`, w, times(count, (i) => {
    const deg = count === 1 ? from : from + ((to - from) * i) / (count - 1)
    return `M${polar(x, y, r1, deg)} L${polar(x, y, r2 - (i % 2) * (r2 - r1) * 0.35, deg)} `
  }))
export const spark = (x: number, y: number, r: number, tone: Tone = 'a') => star(x, y, r, r * 0.22, 4, `ink-${tone}`)
export const burst = (x: number, y: number, r: number, points = 8) =>
  star(x, y, r * 1.22, r * 0.3, points, 'ink-k') + star(x, y, r, r * 0.24, points, 'ink-a') + dot('b', x, y, r * 0.22)
export const starry = star

/* ---------- parts that many drawings share; each stands on or hangs from the origin ---------- */
export type HiltShape = 'bar' | 'curve' | 'droop'
export function arrow(len: number, size = 1): string {
  const h = 26 * size, w = 11 * size, f = 14 * size
  return b(`M${-h * 0.7} ${-2.2 * size} H${-len} V0 H${-h * 0.7}Z`) + c(`M${-h * 0.7} ${2.2 * size} H${-len} V0 H${-h * 0.7}Z`)
    + a(`M0 0 L${-h} ${-w} Q${-h * 0.72} ${-w * 0.4} ${-h * 0.72} 0Z`) + b(`M0 0 L${-h} ${w} Q${-h * 0.72} ${w * 0.4} ${-h * 0.72} 0Z`)
    + a(`M${-len + 4 * size} ${-2 * size} L${-len - 9 * size} ${-f} H${-len + 20 * size} L${-len + 36 * size} ${-2 * size}Z`)
    + b(`M${-len + 4 * size} ${2 * size} L${-len - 9 * size} ${f} H${-len + 20 * size} L${-len + 36 * size} ${2 * size}Z`)
    + lk(1.6 * size, `M${-len + 4 * size} ${-f + 3 * size} l${8 * size} ${8 * size} M${-len + 13 * size} ${-f + 3 * size} l${8 * size} ${8 * size} M${-len + 4 * size} ${f - 3 * size} l${8 * size} ${-8 * size} M${-len + 13 * size} ${f - 3 * size} l${8 * size} ${-8 * size}`)
}
export function hilt(t: HiltShape, g: number, h: number): string {
  let s = ''
  if (t === 'curve') s += a(`M${-g} -13 C${-g * 0.75} 0 ${-g * 0.3} -2 0 -2 C${g * 0.3} -2 ${g * 0.75} 0 ${g} -13 C${g * 0.95} 7 ${g * 0.35} 9 0 9 C${-g * 0.35} 9 ${-g * 0.95} 7 ${-g} -13Z`) + c(`M0 9 C${g * 0.35} 9 ${g * 0.95} 7 ${g} -13 C${g * 0.7} 3 ${g * 0.3} 3 0 4Z`)
  else if (t === 'droop') s += a(`M${-g} 15 C${-g * 0.95} -4 ${-g * 0.4} -3 0 -3 C${g * 0.4} -3 ${g * 0.95} -4 ${g} 15 C${g * 0.7} 5 ${g * 0.4} 8 0 8 C${-g * 0.4} 8 ${-g * 0.7} 5 ${-g} 15Z`) + c(`M0 8 C${g * 0.4} 8 ${g * 0.7} 5 ${g} 15 C${g * 0.8} 1 ${g * 0.4} 3 0 3Z`)
  else s += a(`M${-g} -3 H${g} V3 H${-g}Z`) + c(`M${-g} 3 H${g} V7 H${-g}Z`) + dot('a', -g, 2, 5) + dot('b', g, 2, 5)
  s += c(`M-4 8 H4 V${8 + h} H-4Z`) + lb(2, Array.from({ length: Math.floor(h / 6) }, (_, i) => `M-4 ${13 + i * 6} L4 ${10 + i * 6}`).join(' ')) + dot('a', 0, 13 + h, 6.6) + c(`M0 ${19.6 + h} A6.6 6.6 0 0 0 6.6 ${13 + h} H0Z`)
  return s
}
export function sword({ len = 100, w = 8, g = 25, h = 22, t = 'bar' }: { len?: number; w?: number; g?: number; h?: number; t?: HiltShape }): string {
  return a(`M0 ${-len} C${-w * 0.5} ${-len + 8} ${-w} ${-len + 14} ${-w} ${-len + 24} L${-w * 0.9} 0 H0Z`)
    + b(`M0 ${-len} C${w * 0.5} ${-len + 8} ${w} ${-len + 14} ${w} ${-len + 24} L${w * 0.9} 0 H0Z`)
    + lk(1.7, `M0 ${-len * 0.74} V-6`) + hilt(t, g, h)
}
/** A straight pole from the origin up, with light on its left. */
export const pole = (len: number, w = 7, tone: Tone = 'c') => P(`ink-${tone}`, box(-w / 2, -len, w, len)) + b(box(-w / 2, -len, w * 0.45, len))
export const flame = (size = 1) =>
  at(0, 0, c('M0 0C-22 0 -32 -18 -25 -36C-20 -48 -12 -52 -11 -68C-2 -62 2 -56 3 -48C11 -58 10 -76 2 -92C24 -78 38 -56 34 -28C32 -10 20 0 0 0Z') + b('M0 0C-15 0 -22 -14 -16 -28C-12 -36 -6 -40 -5 -51C3 -46 5 -40 6 -33C13 -41 14 -52 13 -62C26 -46 28 -34 26 -22C23 -7 14 0 0 0Z') + a('M1 0C-10 0 -14 -10 -9 -20C-6 -26 -1 -29 0 -36C8 -30 16 -22 15 -12C14 -4 9 0 1 0Z'), 0, size)
export const drop = (r: number) =>
  cut(`M0 ${-2.4 * r}C${0.4 * r} ${-1.4 * r} ${r} ${-0.8 * r} ${r} 0A${r} ${r} 0 0 1 ${-r} 0C${-r} ${-0.8 * r} ${-0.4 * r} ${-1.4 * r} 0 ${-2.4 * r}Z`, r * 0.24, r * 0.4)
export const cloud = (w: number) => {
  const u = w / 100
  return cut(`M${-34 * u} ${20 * u}C${-56 * u} ${18 * u} ${-54 * u} ${-8 * u} ${-34 * u} ${-8 * u}C${-32 * u} ${-34 * u} ${2 * u} ${-40 * u} ${12 * u} ${-20 * u}C${30 * u} ${-28 * u} ${44 * u} ${-14 * u} ${38 * u} ${-2 * u}C${56 * u} 0 ${54 * u} ${20 * u} ${38 * u} ${20 * u}Z`, 5 * u, 9 * u)
}
export const moon = (r: number) => cut(`M${r * 0.3} ${-r}A${r} ${r} 0 1 0 ${r} ${r * 0.35}A${r * 0.86} ${r * 0.86} 0 0 1 ${r * 0.3} ${-r}Z`, r * 0.1, r * 0.16)
export const cog = (r: number, teeth: number, hole = r * 0.34) =>
  cut(Array.from({ length: teeth * 4 }, (_, i) => `${i ? 'L' : 'M'}${polar(0, 0, i % 4 === 1 || i % 4 === 2 ? r * 1.22 : r, ((i - 0.5) * 90) / teeth)}`).join('') + 'Z', r * 0.09, r * 0.14) + lk(2, egg(0, 0, r * 0.68)) + dot('k', 0, 0, hole) + dot('c', 0, 0, hole * 0.45)
export const wheel = (r: number, spokes = 8) =>
  dot('c', 0, 0, r) + dot('a', -r * 0.04, -r * 0.04, r * 0.94) + dot('b', 0, 0, r * 0.9) + dot('k', 0, 0, r * 0.76) + times(spokes, (i) => lb(r * 0.12, `M0 0L${polar(0, 0, r * 0.8, (i * 360) / spokes)}`)) + dot('a', 0, 0, r * 0.2) + dot('k', 0, 0, r * 0.07)
export const skull = (size = 1) =>
  at(0, 0, cut('M-34 -20C-36 -52 -16 -66 2 -66C24 -66 38 -48 36 -22C35 -10 28 -6 24 -2L24 14H-20L-21 -2C-28 -6 -33 -10 -34 -20Z', 5, 8) + k('M-23 -26C-22 -36 -6 -36 -5 -25C-5 -14 -22 -12 -23 -26ZM9 -25C10 -36 26 -36 27 -26C26 -12 9 -14 9 -25ZM2 -14L7 -4H-3Z') + lk(2.4, 'M-12 4V14M-4 4V14M4 4V14M12 4V14'), 0, size)
/** A boot seen from the side, toe to the right, sole on the ground. */
export const boot = () =>
  cut('M-26 0V-14C-22 -30 -24 -46 -26 -64H8C7 -48 8 -36 14 -28C26 -22 40 -20 44 -8V0Z') + k('M-28 0H45V6H12L10 3H-8L-10 7H-28Z') + c('M-28 -70H10V-58H-27Z') + a('M-28 -70H-4V-58H-27Z') + lk(2, 'M12 -30L2 -24M17 -26L8 -19M8 -36L-2 -31')
/** A clenched hand seen from the thumb side, wrist down. */
export const fist = () =>
  cut('M-22 34V8C-32 4 -34 -10 -30 -24C-28 -34 -16 -36 -12 -32C-8 -38 2 -38 5 -33C10 -37 19 -36 21 -30C28 -31 33 -25 33 -17C34 -2 30 6 22 11V34Z') + lk(2.4, 'M-11 -31V-15M5 -32V-14M21 -29V-13M-29 -12C-14 -6 2 -12 10 -8C16 -4 12 4 4 4H-8')
/** An open hand, palm forward, fingers up. */
export const palm = () =>
  cut('M-16 40L-18 14C-28 6 -36 -6 -40 -16C-40 -24 -31 -24 -28 -18L-18 -6L-20 -40C-19 -48 -10 -48 -9 -40L-6 -14L-4 -50C-3 -58 7 -58 7 -50V-14L13 -44C15 -52 24 -50 23 -42L20 -10L28 -28C32 -34 40 -30 37 -23L27 8L18 22V40Z', 4, 6) + lk(2, 'M-8 6C0 0 12 0 18 6M-6 16C2 20 8 20 14 17')
/** A head in profile, facing right, with its mouth `open` by some amount. */
export const profile = (open = 0, brow = 0) =>
  cut(`M-34 60C-32 40 -40 28 -42 6C-46 -34 -20 -56 8 -54C30 -52 40 -36 38 -20L48 2C49 6 46 8 40 8L41 14L${36 - open * 0.3} 17L${30 - open * 0.4} ${20 + open * 0.2}L${36 - open * 0.3} ${22 + open * 0.8}C${36 - open * 0.2} ${36 + open} ${26 - open * 0.2} ${40 + open} 12 ${38 + open * 0.8}C8 48 10 54 14 60Z`) + (open ? k(`M41 14L36 17L20 ${18 + open * 0.1}L${32 - open * 0.3} ${23 + open * 0.75}C36 ${22 + open * 0.5} 40 20 41 14Z`) : lk(2.4, 'M40 16L28 18')) + lk(3, `M20 ${-16 - brow}L34 ${-14 + brow}`) + oval('k', 27, -7, 3.4, 4.2)
export const hood = (face = 'k') =>
  cut('M-46 60C-50 20 -44 -50 4 -66C40 -50 50 14 48 60Z') + P(`ink-${face}`, 'M-24 40C-30 0 -18 -36 4 -42C26 -34 32 2 26 40C16 52 -12 52 -24 40Z')
export const book = () =>
  k('M-52 -26C-34 -36 -12 -34 0 -24C12 -34 34 -36 52 -26V28C34 20 12 22 0 32C-12 22 -34 20 -52 28Z') + a('M-47 -28C-32 -36 -12 -34 -1 -24V26C-12 18 -32 16 -47 22Z') + b('M47 -28C32 -36 12 -34 1 -24V26C12 18 32 16 47 22Z') + lc(2, 'M-39 -18C-28 -22 -16 -20 -9 -15M-39 -7C-28 -11 -16 -9 -9 -4M-39 4C-28 0 -16 2 -9 7') + lk(2, 'M39 -18C28 -22 16 -20 9 -15M39 -7C28 -11 16 -9 9 -4M39 4C28 0 16 2 9 7')
/** A round flask with its neck up, `fill` high. */
export const flask = (fill = 0.55) => {
  const body = 'M-9 -56H9V-30C26 -24 38 -8 38 8C38 28 20 42 0 42C-20 42 -38 28 -38 8C-38 -8 -26 -24 -9 -30Z'
  return cut(body, 5, 6) + inside(egg(0, 7, 31, 30), k(box(-40, 38 - 62 * fill, 80, 80)) + c(box(-40, 43 - 62 * fill, 80, 80)) + dot('b', -10, 22, 4) + dot('b', 8, 14, 3) + dot('b', 2, 28, 5)) + a('M-13 -64H13V-54H-13Z') + la(3.4, 'M-26 2C-24 -8 -18 -14 -12 -17')
}
export const coin = (r: number) => dot('c', r * 0.12, r * 0.12, r) + dot('a', 0, 0, r) + dot('b', r * 0.05, r * 0.05, r * 0.82) + lk(r * 0.14, `M${r * 0.2} ${-r * 0.42}C${-r * 0.5} ${-r * 0.5} ${-r * 0.5} ${r * 0.5} ${r * 0.2} ${r * 0.42}`)
export const gem = (size = 1) => at(0, 0, a('M-22 -16L-34 0L0 36Z') + b('M-22 -16H22L12 0H-12Z') + a('M-22 -16L-12 0H-34Z') + c('M22 -16L34 0L0 36L12 0Z') + b('M-12 0H12L0 36Z') + c('M22 -16L34 0H12Z'), 0, size)
export const bat = (size = 1) => at(0, 0, both(0, c('M0 -6C8 -10 10 -22 22 -30C30 -24 48 -22 62 -6C52 -8 46 -4 44 4C36 -4 28 -2 25 8C18 0 10 2 6 12L0 16Z') + a('M0 -6C8 -10 10 -22 22 -30C30 -24 48 -22 62 -6C48 -14 34 -18 24 -20C16 -14 12 -4 0 -1Z')) + b('M-7 -8L-6 -19L0 -13L6 -19L7 -8C8 4 5 12 0 18C-5 12 -8 4 -7 -8Z') + k('M-4 -5h3v3h-3ZM1 -5h3v3h-3Z'), 0, size)
export const note = (size = 1, tone: Tone = 'a') => at(0, 0, P(`ink-${tone}`, 'M-3.8 5.2V-7.8L9 -10V3.4c0 2-1.9 3.5-4 3.5-1.8 0-3.1-1-3.1-2.4 0-1.8 1.8-3.1 3.8-3.1.4 0 .8 0 1.1.2V-4.8l-8.4 1.5V7.1c0 2-1.9 3.5-4 3.5-1.8 0-3.1-1-3.1-2.4 0-1.8 1.8-3.1 3.8-3.1.4 0 .8 0 1.1.1Z'), 0, size)
/** Links of chain along a line of points. */
export const links = (points: Array<[number, number]>, size = 1) =>
  points.slice(1).map(([x, y], i) => {
    const [px, py] = points[i]
    const turn = (Math.atan2(y - py, x - px) * 180) / Math.PI
    const half = Math.hypot(x - px, y - py) / 2 + 3 * size
    return at((x + px) / 2, (y + py) / 2, i % 2 ? lc(5 * size, `M${-half} 0H${half}`) : lk(8 * size, egg(0, 0, half, 7 * size)) + lb(5 * size, egg(0, 0, half, 7 * size)) + la(1.6 * size, `M${-half * 0.6} ${-7.5 * size}H${half * 0.5}`), turn)
  }).join('')
export const barrel = () =>
  cut('M-34 -46C-46 -20 -46 20 -34 46H34C46 20 46 -20 34 -46Z') + lk(2, 'M-14 -46C-20 -16 -20 16 -14 46M14 -46C20 -16 20 16 14 46') + k('M-41 -24H41L42 -15H-42ZM-42 15H42L41 24H-41Z') + b('M-40 -22H20V-17H-41ZM-41 17H20V22H-40Z')
