import { describe, expect, it, vi } from 'vitest'
import { AudioBufferCache } from './audioBufferCache'

const MB = 1024 * 1024

function fakeBuffer(megabytes: number): AudioBuffer {
  // 32-bit float samples, mono
  return { length: (megabytes * MB) / 4, numberOfChannels: 1 } as AudioBuffer
}

describe('AudioBufferCache', () => {
  it('shares one load between simultaneous requests for the same file', async () => {
    const load = vi.fn(async () => fakeBuffer(1))
    const cache = new AudioBufferCache({ load, maxBytes: 10 * MB })

    const [first, second] = await Promise.all([cache.get('/a.ogg'), cache.get('/a.ogg')])

    expect(load).toHaveBeenCalledTimes(1)
    expect(second).toBe(first)
    expect(await cache.get('/a.ogg')).toBe(first)
    expect(load).toHaveBeenCalledTimes(1)
  })

  it('drops the least recently used buffers once over the size limit', async () => {
    const load = vi.fn(async () => fakeBuffer(4))
    const cache = new AudioBufferCache({ load, maxBytes: 10 * MB })
    await cache.get('/a.ogg')
    await cache.get('/b.ogg')
    await cache.get('/a.ogg')

    await cache.get('/c.ogg')

    expect(cache.has('/a.ogg')).toBe(true)
    expect(cache.has('/b.ogg')).toBe(false)
    expect(cache.has('/c.ogg')).toBe(true)
  })

  it('keeps pinned buffers and the newest buffer even when they exceed the limit', async () => {
    const cache = new AudioBufferCache({
      load: async () => fakeBuffer(8),
      maxBytes: 10 * MB,
      isPinned: (url) => url === '/playing.ogg',
    })
    await cache.get('/playing.ogg')
    await cache.get('/old.ogg')
    await cache.get('/new.ogg')

    expect(cache.has('/playing.ogg')).toBe(true)
    expect(cache.has('/old.ogg')).toBe(false)
    expect(cache.has('/new.ogg')).toBe(true)
  })

  it('retries after a failed load', async () => {
    const load = vi
      .fn<(url: string) => Promise<AudioBuffer>>()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce(fakeBuffer(1))
    const cache = new AudioBufferCache({ load, maxBytes: 10 * MB })

    await expect(cache.get('/a.ogg')).rejects.toThrow('offline')
    await expect(cache.get('/a.ogg')).resolves.toBeDefined()
  })
})
