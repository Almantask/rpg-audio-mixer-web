import { beat, count, disc, drift, faint, figure, ground, hot, ii, iii, lamp, line, lit, mist, motes, put, rect, rim, ring, round, row, sky, stars, v0, v1, v2, type Scenes } from '../sceneKit'
import { fly, glow } from '../classicKit'
import { C, L, P } from '../primitives'

const sound = (y: number, size: number, waves: number) => { let d = `M-40 ${y}`; for (let i = 0; i < waves; i++) { const w = 680 / waves; const x = -40 + i * w; d += `C${x + w * 0.25} ${y - size} ${x + w * 0.25} ${y - size} ${x + w * 0.5} ${y}S${x + w * 0.75} ${y + size} ${x + w} ${y}` } return d }

export default {
  'unwritten': ()=>{const tree=(x:number,b:number,h:number,c:string,fl:number)=>`<g transform="translate(${x} ${b}) scale(${fl} 1)"><g class="sway" style="transform-origin:50% 100%">${L(c==='v0'?'rk':'r2',h*.05,`M0 0 V${-h}`)}${P(c,`M0 ${-h} C${h*.06} ${-h*.76} ${h*.42} ${-h*.74} ${h*.34} ${-h*.36} C${h*.3} ${-h*.56} ${h*.14} ${-h*.62} 0 ${-h*.62}Z`)}<ellipse class="${c}" cx="${-h*.09}" cy="-2" rx="${h*.13}" ry="${h*.09}" transform="rotate(-18)"/>${c==='v0'?L('r',1.9,`M2.6 ${-h*.6} V-6 M0 ${-h} C${h*.06} ${-h*.76} ${h*.42} ${-h*.74} ${h*.34} ${-h*.36}`):''}</g></g>`;
  return `<rect class="vs" x="-10" y="-10" width="620" height="250"/>${glow(330,96,330,190)}
  ${C('vh2',340,78,34,'opacity=".9"')}${P('v3','M340 44 A34 34 0 0 1 340 112 A44 44 0 0 0 340 44Z','opacity=".3"')}
  ${L('r',1.6,'M-20 96 C90 40 190 130 300 84 S 500 40 620 92 M-20 108 C90 52 190 142 300 96 S 500 52 620 104 M-20 120 C90 64 190 154 300 108 S 500 64 620 116','opacity=".45"')}
  ${P('v3','M-20 168 C70 124 170 134 250 154 C340 176 430 126 620 150 V240 H-20Z','opacity=".5"')}
  ${tree(214,166,82,'v2',1)}${tree(420,158,92,'v2',-1)}<g class="i2">${tree(262,170,62,'v2',1)}${tree(484,160,72,'v2',1)}${tree(60,170,86,'v2',1)}</g>
  ${P('v1','M-20 204 C80 164 200 176 300 196 C410 216 520 168 620 184 V240 H-20Z')}
  ${tree(130,206,150,'v0',1)}${tree(530,196,138,'v0',-1)}<g class="i3">${tree(330,206,96,'v0',1)}</g>
  ${P('v0','M-20 220 C100 196 230 210 330 214 C440 218 540 204 620 212 V244 H-20Z')}
  ${fly([[180,140,2.4],[260,120,2],[380,150,2.6],[450,110,2],[320,170,2],[88,96,2.2],[566,150,2.2]])}`},

'white-noise': () => `${sky(300, 110)}${stars(70, 5, 220)}${faint(0.6, drift(line('v3', count(40, (i) => `M${-20 + i * 16} ${60 + ((i * 53) % 110)}v${10 + ((i * 31) % 26)}`), 3)), drift(line('v2', count(40, (i) => `M${-12 + i * 16} ${30 + ((i * 71) % 150)}v${8 + ((i * 17) % 22)}`), 3), true))}${v1('M-40 250V168C40 156 80 180 150 170C230 158 280 180 360 168C440 156 520 178 640 164V250Z')}
    ${put(300, 162, v0('M-46 0V-46C-46 -56 46 -56 46 -46V0Z') + rim('M-46 0V-46C-46 -56 46 -56 46 -46V0M-32 -52L-44 -78', 2.2) + v2(round(-18, -24, 17)) + ring(-18, -24, 17, 2) + faint(0.8, line('v3', 'M12 -38H36M12 -30H36M12 -22H36', 2.4)) + lit(disc('vh2', 20, -10, 3.6)) + v0(round(-18, -24, 7)))}${ii(ring(282, 138, 40, 1.8), ring(282, 138, 58, 1.5))}${iii(ring(282, 138, 78, 1.3), ring(282, 138, 100, 1.1), motes(16, 4, 80, 20, 440, 150))}${motes(12, 9, 100, 30, 400, 140)}${faint(0.5, mist(186, 0.6))}${ground(214)}`,

  'deep-drone': () => `${sky(300, 120)}${stars(26, 6, 120)}${row([[118, 'v3', 0.4], [92, 'v2', 0.7], [64, 'v1', 0.9]] as Array<[number, 'v1' | 'v2' | 'v3', number]>, ([r, tone, o]) => faint(o, disc(tone, 300, 116, r)))}${ring(300, 116, 118, 1.4)}${ring(300, 116, 92, 1.8)}${ring(300, 116, 64, 2.4)}${disc('v0', 300, 116, 38)}${lit(ring(300, 116, 40, 4))}${beat(lit(hot(round(300, 116, 12))))}
    ${ii(faint(0.7, drift(rim(sound(116, 18, 3), 2.4))), ring(300, 116, 148, 1.2))}${iii(faint(0.8, drift(rim(sound(116, 34, 4), 2.6), true)), ring(300, 116, 184, 1))}${v1('M-40 206C100 190 220 206 300 200C400 192 520 208 640 196V250H-40Z')}${row([[70, 206, 96], [128, 208, 70], [470, 206, 78], [530, 204, 104]], ([x, y, h]) => v0(`M${x - h * 0.16} ${y}L${x - h * 0.12} ${y - h * 0.9}L${x + h * 0.04} ${y - h}L${x + h * 0.14} ${y - h * 0.86}L${x + h * 0.18} ${y}Z`) + rim(`M${x + h * 0.04} ${y - h}L${x + h * 0.14} ${y - h * 0.86}L${x + h * 0.18} ${y}`, 1.8))}${figure(300, 210, 40)}${ground(216)}${motes(6, 5, 140, 40, 320, 150)}`,

  pulse: () => `${sky(300, 110)}${v2('M-40 -40H640V250H-40Z').replace('/>', ' opacity=".4"/>')}${row([...Array(27).keys()], (i) => { const x = 14 + i * 22; const h = 26 + ((i * 47 + 13) % 78); return v1(rect(x, 118 - h, 13, h * 2)) + faint(0.8, lamp(rect(x, 118 - h * 0.6, 13, h * 1.2))) })}${ii(row([...Array(27).keys()], (i) => { const x = 14 + i * 22; const h = 52 + ((i * 61 + 7) % 60); return rim(`M${x} ${118 - h}h13M${x} ${118 + h}h13`, 2.6) }))}
    ${beat(disc('v0', 300, 118, 54) + ring(300, 118, 54, 3) + v2(round(300, 118, 40)) + lit(hot(round(300, 118, 18))) + ring(300, 118, 30, 1.8))}${ii(ring(300, 118, 70, 2))}${iii(ring(300, 118, 90, 1.8), ring(300, 118, 114, 1.4), motes(14, 6, 60, 20, 480, 190))}${v0('M-40 216H640V250H-40Z')}${rim('M-40 216H640', 2)}`,
} satisfies Scenes
