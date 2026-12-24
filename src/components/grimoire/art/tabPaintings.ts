import type { SidebarItem } from '@/lib/constants'

/**
 * The little paintings at the end of each menu tab, on a 76 x 54 field. The subject sits in the
 * left two thirds, because the right side fades into the tab. Static, trusted markup.
 * Each painting carries its own gradients, so it needs nothing from the shared sheet.
 */
const fill = (d: string, color: string, extra = '') => `<path d="${d}" fill="${color}" ${extra}/>`
const line = (d: string, color: string, width: number) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
const disc = (x: number, y: number, r: number, color: string, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${extra}/>`
const oval = (x: number, y: number, rx: number, ry: number, color: string, opacity = 1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" opacity="${opacity}"/>`
const place = (transform: string, art: string) => `<g transform="${transform}">${art}</g>`

type Stops = Array<[offset: number, color: string, opacity?: number]>
const stops = (list: Stops) => list.map(([offset, color, opacity = 1]) => `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')
const LAMPLIGHT: Stops = [[0, '#ffe9b0', 0.95], [0.35, '#ffb04e', 0.5], [1, '#ff8a3d', 0]]
const MOONLIGHT: Stops = [[0, '#e6fff8', 0.9], [0.4, '#8ff3e2', 0.45], [1, '#62f3dd', 0]]

/** A backdrop that runs from top to bottom, and the painting's one source of light. */
function painting(id: string, backdrop: Stops, light: Stops, art: (glow: string) => string): string {
  return (
    `<defs><linearGradient id="gm-tab-${id}" x1="0" y1="0" x2="0" y2="1">${stops(backdrop)}</linearGradient><radialGradient id="gm-tab-${id}-light">${stops(light)}</radialGradient></defs>` +
    fill('M0 0H76V54H0Z', `url(#gm-tab-${id})`) + art(`url(#gm-tab-${id}-light)`)
  )
}

const starlight = (list: Array<[x: number, y: number, r: number]>) => list.map(([x, y, r], i) => disc(x, y, r, '#eafffa', i % 2 ? 'class="wink"' : '')).join('')
const pine = (x: number, y: number, h: number, color: string) =>
  place(`translate(${x} ${y}) scale(${h})`, fill('M0 -1L.2 -.62H.1L.28 -.3H.14L.36 0H-.36L-.14 -.3H-.28L-.1 -.62H-.2Z', color))
const books = (y: number, shelf: Array<[x: number, width: number, height: number, color: string]>) =>
  shelf.map(([x, w, h, color]) => place(`translate(${x} ${y - h})`,
    fill(`M0 0H${w}V${h}H0Z`, color) + fill(`M0 0H1V${h}H0Z`, '#fff', 'opacity=".28"') + fill(`M0 ${h * 0.2}H${w}v1.3H0ZM0 ${h * 0.76}H${w}v1.3H0Z`, '#ffe0a0', 'opacity=".8"'))).join('')

const castle = painting('home', [[0, '#0a3540'], [1, '#46b9aa']], MOONLIGHT, (glow) =>
  disc(34, 21, 26, glow) + disc(34, 20, 13.5, '#e4fff7') + oval(38, 16, 3, 2, '#bfeee2') + oval(30, 24, 2, 1.4, '#bfeee2') + starlight([[8, 8, 0.7], [16, 17, 0.5], [55, 8, 0.7], [6, 26, 0.5]])
  + fill('M0 46C14 38 22 42 36 40S62 40 76 46V54H0Z', '#1f7a77')
  + fill('M14 45V25H11.5L17.5 14L23.5 25H21V29H24.5V18H22L30 4L38 18H35.5V29H39V24H36.5L42 14L47.5 24H45V45Z', '#04222a')
  + line('M30 4V.5', '#04222a', 1) + fill('M30 .5H36L34 2.5L36 4.5H30Z', '#ff8b6a')
  + fill('M28.3 19.5h3.4v5h-3.4ZM16.2 28.5h2.6v4h-2.6ZM40.6 28h2.6v4h-2.6ZM26.5 45V38a3.5 3.5 0 0 1 7 0V45Z', '#ffd27a')
  + fill('M0 50C16 41 30 46 42 45S64 45 76 51V54H0Z', '#063038') + pine(6, 51, 15, '#04222a') + pine(53, 50, 13, '#04222a'))

const road = painting('campaigns', [[0, '#28477c'], [0.45, '#c0698a'], [0.7, '#ffb46b']], LAMPLIGHT, (glow) =>
  disc(42, 27, 20, glow) + disc(42, 27, 8, '#fff0c4')
  + fill('M0 34L14 20L22 28L32 24L42 34L52 22L64 31L76 24V54H0Z', '#7a5686') + fill('M0 42L16 32L30 39L44 32L60 40L76 35V54H0Z', '#2f4371')
  + fill('M0 54V45C18 38 30 42 44 39S66 40 76 42V54Z', '#172a49') + fill('M18 54C32 50 46 48 38 44.5C32 42 37 40.5 41 39H43C42 41 38 42 44 44.5C54 49 46 52 38 54Z', '#ffd9a0')
  + place('translate(4 0)', line('M8 54V4', '#0c1a30', 2.4) + line('M7.4 54V4', '#ffcf9a', 0.7) + disc(8, 3.5, 2, '#ffd27a')
  + fill('M9 6C16 3 21 9 30 6L25.5 13.5L30 21C21 24 16 18 9 21Z', '#e0503c') + fill('M9 6C16 3 21 9 30 6L29 8C21 11 16 5.5 9 8.5Z', '#ff8d6d') + fill('M14 10L18.5 14L14 18L11.5 14Z', '#ffe0a0')))

const campfire = painting('scenes', [[0, '#062029'], [1, '#1c6a66']], LAMPLIGHT, (glow) =>
  starlight([[24, 6, 0.7], [38, 10, 0.5], [33, 3, 0.5], [18, 13, 0.5]])
  + pine(16, 44, 30, '#0f4a4c') + pine(56, 44, 34, '#0f4a4c') + pine(44, 43, 20, '#124f50') + disc(33, 38, 26, glow) + pine(4, 50, 46, '#041a20') + pine(66, 50, 46, '#041a20')
  + fill('M0 48C20 43 48 43 76 48V54H0Z', '#041a20') + oval(33, 47.5, 17, 3, '#b8602e', 0.75)
  + place('translate(33 46)', `<g class="flame">${
    fill('M0 0C-9 0 -12 -7 -9 -13C-7 -17 -5 -18 -4.5 -24C-1 -22 1 -19 1.5 -16C4 -19 4 -25 2 -30C10 -25 14 -17 12 -9C11 -3 7 0 0 0Z', '#ff7a3a')
    + fill('M0 0C-6 0 -8 -5 -6 -9C-4 -12 -2 -13 -2 -17C2 -14 3 -12 3.5 -10C6 -12 6 -15 6 -18C10 -12 10 -8 9 -5C7 -1 4 0 0 0Z', '#ffc04f')
    + fill('M0 0C-3 0 -4.5 -3 -3 -6C-1 -8 0 -9 0 -11C4 -8 5 -5 4 -2.5C3 -.5 2 0 0 0Z', '#fff3c4')}</g>`)
  + line('M24.5 48.5L41 44.5M41.5 48.5L25 44.5', '#6e3b1e', 3.2) + line('M25 47.8L33 46M41 47.8L33.5 46', '#ffb366', 0.8))

const shelf = painting('library', [[0, '#1a1733'], [1, '#393263']], MOONLIGHT, (glow) =>
  books(10, [[2, 6, 14, '#d2694c'], [9, 5, 14, '#3f8f86'], [15, 7, 14, '#e0b25a'], [30, 6, 14, '#6d86d6'], [37, 5, 14, '#a85a9c'], [43, 7, 14, '#3f8f86']])
  + fill('M0 10H76V14H0Z', '#8a5a3a') + fill('M0 10H76V11.2H0Z', '#d49a64') + fill('M0 14H76V17H0Z', '#0c0a1c', 'opacity=".5"')
  + books(47, [[2, 7, 27, '#e0b25a'], [10, 5, 23, '#c9503f'], [16, 7, 25, '#4f77cf'], [47, 6, 26, '#3f8f86'], [54, 6, 22, '#c9503f'], [61, 7, 26, '#a85a9c']])
  + disc(35, 38, 17, glow)
  + fill('M32 24H38V31C43.5 33 45 37 45 40C45 45 41 47 35 47S25 45 25 40C25 37 26.5 33 32 31Z', '#d8fff5', 'opacity=".32"')
  + fill('M26 38C29 36 32 40 35 38S41 36 44 38C45.5 43 43 46 35 46S24.5 43 26 38Z', '#3ff0c8') + disc(32, 42, 1.3, '#eafffa') + disc(38, 40.5, 1, '#eafffa')
  + line('M28.5 36C29.5 34 31 33 32.5 32.3', '#fff', 1.2) + fill('M32.3 20.5H37.7V25H32.3Z', '#c4935a')
  + fill('M0 47H76V51.5H0Z', '#8a5a3a') + fill('M0 47H76V48.3H0Z', '#d49a64') + fill('M0 51.5H76V54H0Z', '#0c0a1c'))

const desk = painting('credits', [[0, '#5a3f72'], [1, '#6e4668']], LAMPLIGHT, (glow) =>
  disc(15, 14, 30, glow) + fill('M0 45H76V54H0Z', '#4a2c22') + fill('M0 45H76V46.3H0Z', '#c98a56')
  + place('translate(1 0)', fill('M9 24H19V45H9Z', '#fff0d0') + fill('M15 24H19V45H15Z', '#d9ae86') + fill('M9 24C11 27 10 31 11.5 32S13 27 14.5 28S16 34 17 33S17 26 19 24Z', '#ffe0ad')
    + fill('M5 45C5 42 23 42 23 45L21 48H7Z', '#c4935a') + line('M14 24V20', '#3a2210', 1.2)
    + place('translate(14 21.5)', `<g class="flame">${fill('M0 0C-5 -1 -5 -7 0 -15C5 -7 5 -1 0 0Z', '#ffb04e') + fill('M0 0C-2.5 -1 -2.5 -4 0 -8.5C2.5 -4 2.5 -1 0 0Z', '#fff6d6')}</g>`))
  + place('translate(-6 0)', fill('M37 39C33 23 42 8 58 1C62 14 57 30 42 36Z', '#f3e6ff') + fill('M58 1C62 14 57 30 42 36L39 39C42 25 48 12 58 1Z', '#b995d6') + line('M35.5 44C39 27 46 13 56 4', '#4a2d66', 1.2)
    + fill('M46 11L44 7.5L49 7ZM54 25L58 22L52 29Z', '#5a3f7a') + fill('M29 38H42V41H29Z', '#1a1230') + fill('M27 41H44C47 44 46 48 44 50H27C25 48 24 44 27 41Z', '#231840') + line('M28 42.5C26.5 45 27 47 28 48.5', '#ffc98a', 1.3)))

const graveyard = painting('trash', [[0, '#0c272d'], [1, '#5f9a86']], MOONLIGHT, (glow) =>
  disc(50, 11, 16, glow, 'opacity=".6"') + fill('M50 4A7.5 7.5 0 1 0 57 14A6 6 0 0 1 50 4Z', '#e4fff7') + fill('M0 42C16 37 40 38 76 43V54H0Z', '#2c5a55')
  + line('M66 48C65 36 67 28 63 18M65 34C61 30 57 29 53 30M65.5 28C69 24 70 20 74 19M63.5 22C61 18 60 16 60 12', '#0a2026', 2.4)
  + place('rotate(-5 19 48)', fill('M9 49V24A10.5 10.5 0 0 1 30 24V49Z', '#5c7f7b') + fill('M9 49V24A10.5 10.5 0 0 1 26.5 16C18 15 12.5 19 12.5 26V49Z', '#d3e8e0')
    + fill('M12.5 49V26C12.5 20 17 16.8 21 16.8S27 20 27 25V49Z', '#9dbdb5') + fill('M18.3 22h3v3.5h3.5v3h-3.5v8h-3v-8h-3.5v-3h3.5Z', '#2c4a4a') + line('M28 28L24.5 32L26.5 35L23.5 39', '#2c4a4a', 1.1))
  + place('rotate(8 43 49)', fill('M37 50V36A6.5 6.5 0 0 1 50 36V50Z', '#48696a') + fill('M37 50V36A6.5 6.5 0 0 1 47.5 31C43 31 39.5 33 39.5 38V50Z', '#a9c6bd'))
  + fill('M0 48C12 44 22 49 34 47S60 45 76 49V54H0Z', '#0d2b2e') + oval(26, 47, 28, 2.6, '#c8fff0', 0.3) + oval(56, 44, 20, 2, '#c8fff0', 0.25))

export const TAB_PAINTINGS: Record<SidebarItem, string> = {
  Home: castle,
  Campaigns: road,
  Scenes: campfire,
  Library: shelf,
  Credits: desk,
  Trash: graveyard,
}
