import { describe, expect, it } from 'vitest'
import { accentPlace, packPlaces } from './placing'

/** Where a `translate(x y) scale(s)` puts a point. */
function moved(transform: string, x: number, y: number) {
  const [tx, ty, s] = transform.match(/-?[\d.]+/g)!.map(Number)
  return [tx + x * s, ty + y * s].map((n) => Math.round(n * 10) / 10)
}

describe('accentPlace', () => {
  it('leaves an accent alone on a drawing of its own size', () => {
    expect(moved(accentPlace('0 0 160 160'), 0, 0)).toEqual([0, 0])
    expect(moved(accentPlace('0 0 160 160'), 160, 160)).toEqual([160, 160])
  })

  it('centres it on a wide drawing', () => {
    expect(moved(accentPlace('0 0 260 160'), 80, 160)).toEqual([130, 160])
  })

  it('stands it on the ground of a drawing that starts somewhere else', () => {
    expect(moved(accentPlace('-4 22 214 168'), 80, 160)).toEqual([103, 190])
    expect(moved(accentPlace('-4 22 214 168'), 80, 0)).toEqual([103, 22])
  })
})

describe('packPlaces', () => {
  it('stands one in front, on the ground and in the middle, and two behind', () => {
    const places = packPlaces('-4 22 214 168')
    expect(places).toHaveLength(3)
    expect(moved(places[2], 103, 190)).toEqual([103, 190])
    const [left, right] = places.map((place) => moved(place, 103, 190))
    expect(left[0]).toBeLessThan(103)
    expect(right[0]).toBeGreaterThan(103)
    expect(left[1]).toBe(right[1])
    expect(left[1]).toBeLessThan(190)
  })
})
