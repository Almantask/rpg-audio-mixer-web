import { describe, expect, it } from 'vitest'
import { lightOf } from './lights'

describe('lightOf', () => {
  it('shows a place in its own light', () => {
    expect(lightOf('tavern')).toBe('bonfire')
    expect(lightOf('graveyard')).toBe('haunted')
  })

  it('lets weather change the light of a place', () => {
    expect(lightOf('village+snow')).toBe('ice')
    expect(lightOf('village+fire')).toBe('lava')
    expect(lightOf('forest+fog')).toBe('stone')
    expect(lightOf('tavern+haunted')).toBe('haunted')
  })

  it('keeps the light of the place when it does not know the weather', () => {
    expect(lightOf('forest+pollen')).toBe('forest')
  })

  it('falls back to a plain light for a place it does not know', () => {
    expect(lightOf('somewhere-else')).toBe('unwritten')
  })
})
