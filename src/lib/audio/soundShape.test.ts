import { describe, expect, it } from 'vitest'
import { soundShape } from './soundShape'

const RATE = 22050
/** A made-up recording: `wave(t)` for the sound, `loudness(t)` from 0 to 1 over its length. */
function record(seconds: number, wave: (t: number) => number, loudness: (progress: number) => number = () => 1) {
  return Float32Array.from({ length: Math.round(seconds * RATE) }, (_, i) => wave(i / RATE) * loudness(i / (seconds * RATE)))
}
const tone = (hz: number) => (t: number) => Math.sin(2 * Math.PI * hz * t)
let state = 1
const noise = () => {
  state = (state * 16807) % 2147483647
  return (state / 2147483647) * 2 - 1
}
let last = 0
const lowNoise = () => (last = last * 0.985 + noise() * 0.12)
const fade = (p: number) => Math.exp(-6 * p)

describe('soundShape', () => {
  it.each([
    ['a click', record(0.05, noise, fade), 'tick'],
    ['a low blow', record(0.5, tone(70), fade), 'thud'],
    ['a long low blast', record(2.5, tone(50), (p) => Math.exp(-3.5 * p)), 'deep-boom'],
    ['a sharp blow', record(0.7, noise, fade), 'impact'],
    ['a pass through the air', record(0.8, noise, (p) => Math.sin(Math.PI * p) ** 2), 'whoosh'],
    ['a quick swing', record(0.25, noise, (p) => Math.sin(Math.PI * p) ** 2), 'swish'],
    ['a swell', record(3, noise, (p) => p ** 2), 'riser'],
    ['a steady deep note', record(5, tone(60)), 'low-drone'],
    ['a steady deep rush', record(5, lowNoise), 'rumble'],
    ['a steady rush of air', record(5, noise), 'hiss'],
    ['a steady clear note', record(4, tone(880)), 'pure-tone'],
    ['a struck note that rings on', record(2, tone(440), (p) => Math.exp(-3 * p)), 'pure-tone'],
    ['an even beat', record(4, tone(440), (p) => ((p * 8) % 1 < 0.3 ? 1 : 0.02)), 'pulse'],
  ])('hears %s', (_, samples, shape) => {
    expect(soundShape(samples, RATE)).toBe(shape)
  })

  it('says nothing about silence', () => {
    expect(soundShape(new Float32Array(RATE), RATE)).toBeUndefined()
    expect(soundShape(new Float32Array(0), RATE)).toBeUndefined()
  })
})
