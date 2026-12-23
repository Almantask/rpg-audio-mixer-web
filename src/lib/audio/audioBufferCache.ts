interface AudioBufferCacheOptions {
  load: (url: string) => Promise<AudioBuffer>
  maxBytes: number
  /** Pinned buffers (for example, tracks loaded in a scene slot) are never dropped. */
  isPinned?: (url: string) => boolean
}

function sizeInBytes(buffer: AudioBuffer): number {
  return buffer.length * buffer.numberOfChannels * Float32Array.BYTES_PER_ELEMENT
}

/**
 * Keeps recently used decoded audio. Decoded stereo audio takes about 22 MB per
 * minute at 48 kHz, so an unlimited cache grows to gigabytes over a long session.
 */
export class AudioBufferCache {
  /** Ordered from least to most recently used. */
  private readonly buffers = new Map<string, AudioBuffer>()
  private readonly pending = new Map<string, Promise<AudioBuffer>>()
  private readonly options: AudioBufferCacheOptions
  private totalBytes = 0

  constructor(options: AudioBufferCacheOptions) {
    this.options = options
  }

  has(url: string): boolean {
    return this.buffers.has(url)
  }

  async get(url: string): Promise<AudioBuffer> {
    const cached = this.buffers.get(url)
    if (cached) {
      this.buffers.delete(url)
      this.buffers.set(url, cached)
      return cached
    }

    const inFlight = this.pending.get(url)
    if (inFlight) {
      return inFlight
    }

    const request = this.options
      .load(url)
      .then((buffer) => {
        this.buffers.set(url, buffer)
        this.totalBytes += sizeInBytes(buffer)
        this.evict(url)
        return buffer
      })
      .finally(() => {
        this.pending.delete(url)
      })
    this.pending.set(url, request)
    return request
  }

  private evict(newestUrl: string): void {
    for (const [url, buffer] of this.buffers) {
      if (this.totalBytes <= this.options.maxBytes) {
        return
      }
      if (url === newestUrl || this.options.isPinned?.(url)) {
        continue
      }
      this.buffers.delete(url)
      this.totalBytes -= sizeInBytes(buffer)
    }
  }
}
