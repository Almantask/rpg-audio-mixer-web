import { blob, bolt, clouds, disc, drift, faint, fire, float, hot, ii, iii, lit, mist, motes, puff, put, rainfall, rim, ripples, row, runes, snowfall, stars, v0, v2, v3, type Scenes } from '../sceneKit'

/** Darkens a scene without hiding it. */
const veil = (opacity: number) => faint(opacity, v0('M-40 -30H640V250H-40Z'))
const spook = (x: number, y: number, size: number, delay: number) =>
  float(put(x, y, faint(0.78, hot('M-15 22C-17 -8 -13 -21 0 -21C13 -21 17 -8 15 22L8 15L3 22L-3 15L-8 22Z')) + v0('M-7 -6a3 4 0 1 0 6 0a3 4 0 1 0 -6 0ZM2 -6a3 4 0 1 0 6 0a3 4 0 1 0 -6 0ZM-2 5a2.6 3.6 0 1 0 5.2 0a2.6 3.6 0 1 0 -5.2 0Z'), size), delay)
const bat = (x: number, y: number, size: number) =>
  float(put(x, y, v0('M0 -4L3 -9L5 -3C12 -12 22 -12 30 -6C24 -6 22 -2 21 3C16 -1 11 1 8 5C5 3 2 5 0 9C-2 5 -5 3 -8 5C-11 1 -16 -1 -21 3C-22 -2 -24 -6 -30 -6C-22 -12 -12 -12 -5 -3L-3 -9Z') + rim('M5 -3C12 -12 22 -12 30 -6', 1.6), size), -(x % 4))
const glint = (x: number, y: number, r: number) =>
  float(hot(`M${x} ${y - r}L${x + r * 0.2} ${y - r * 0.2}L${x + r} ${y}L${x + r * 0.2} ${y + r * 0.2}L${x} ${y + r}L${x - r * 0.2} ${y + r * 0.2}L${x - r} ${y}L${x - r * 0.2} ${y - r * 0.2}Z`), -(x % 5))

/** Weather and mood laid over a whole scene: a village in the snow, a tavern in a storm. */
const atmospheres: Scenes = {
  rain: () => `${clouds(4, 'v2', false, 4)}${rainfall(22, 0.7)}${ripples(224, 6, 3)}${ii(rainfall(20, 0.6, -0.4))}${iii(clouds(12, 'v1', true, 6), rainfall(26, 0.75, -0.2))}`,

  snow: () => `${snowfall(46)}${hot('M-40 250V212C10 198 60 206 110 214C180 222 230 214 300 216C370 218 430 220 490 210C550 200 600 200 640 208V250Z')}${faint(0.6, v3('M-40 250V230C40 212 120 226 220 226C340 226 460 226 640 218V250Z'))}${ii(snowfall(44, 0.9, -3))}${iii(snowfall(60, 0.95, -5), drift(faint(0.7, rim('M-20 70C80 50 150 90 250 66M330 110C420 90 500 130 600 104', 2))))}`,

  storm: () => `${clouds(26, 'v1', false, 5)}${clouds(6, 'v0', true, 2)}${rainfall(24, 0.75)}${lit(hot('M128 28L112 70L124 67L104 112L118 107L96 158L138 90L124 94L140 56L126 59L142 28Z'))}${bolt(150, 24, 0.6, -1.6)}${ii(bolt(486, 20, 1, -2.4, true), rainfall(20, 0.65, -0.4), puff(470, 34, 130, 'v0', 0.9))}${iii(lit(hot('M452 32L466 66L456 64L474 100L462 97L482 138L444 84L457 87L443 58L455 60L441 32Z')), rainfall(28, 0.8, -0.2), clouds(34, 'v0', false, 9))}`,

  fog: () => `${mist(204, 0.7, 'vr')}${mist(172, 0.42, 'vr', true)}${mist(128, 0.24, 'vr')}${ii(mist(152, 0.34, 'vr', true), mist(96, 0.2, 'vr'))}${iii(mist(186, 0.5, 'vr'), mist(66, 0.2, 'vr', true), mist(112, 0.26, 'vr'))}`,

  night: () => `${veil(0.34)}${stars(46, 5, 96)}${motes(8, 7, 90, 120, 420, 80)}${ii(bat(182, 62, 0.62), motes(8, 4, 80, 110, 440, 90))}${iii(bat(410, 46, 0.72), bat(446, 72, 0.46), stars(30, 9, 120), rim('M70 26L140 50', 2))}`,

  fire: () => `${put(96, 0, drift(faint(0.6, v2('M-30 -30C-50 40 10 70 -14 130C30 100 50 60 40 -30Z'))))}${fire(92, 214, 0.86)}${fire(508, 214, 0.92, -0.5)}${motes(14, 3, 60, 40, 480, 160, 'vr')}${ii(fire(140, 218, 0.58, -0.8), fire(462, 218, 0.56, -0.2), fire(52, 212, 0.56, -0.3), fire(548, 212, 0.6, -0.7))}${iii(fire(180, 222, 0.44, -0.4), fire(420, 222, 0.44, -0.9), put(506, 0, drift(faint(0.6, v2('M-34 -30C-40 50 20 70 0 140C46 90 50 50 40 -30Z')), true)), motes(16, 6, 50, 20, 500, 180))}`,

  haunted: () => `${veil(0.18)}${mist(204, 0.6)}${spook(136, 96, 1.05, 0)}${ii(spook(470, 82, 0.86, -2), bat(220, 44, 0.6), mist(182, 0.5, 'v3', true))}${iii(spook(410, 128, 0.62, -1), spook(196, 140, 0.56, -3), bat(400, 34, 0.8), row([[70, 176], [96, 168], [528, 172]], ([x, y]) => lit(blob('vh2', x - 5, y, 2.6, 3.6), blob('vh2', x + 5, y, 2.6, 3.6))))}`,

  magic: () => `${row([[110, 62, 10], [188, 38, 7], [420, 44, 9], [500, 86, 11], [80, 130, 7]], ([x, y, r]) => glint(x, y, r))}${motes(12, 5, 60, 40, 480, 150)}${ii(faint(0.7, lit(runes(300, 112, 92, 12, 0.8))), glint(146, 108, 8), glint(462, 132, 8))}${iii(faint(0.5, drift(rim('M-20 150C90 100 170 190 280 140S470 90 620 150', 2.4))), row([[240, 26, 7], [356, 24, 6], [540, 40, 8], [52, 90, 8]], ([x, y, r]) => glint(x, y, r)), motes(14, 9, 60, 30, 480, 160), lit(disc('vh2', 300, 20, 4)))}`,
}
export default atmospheres
