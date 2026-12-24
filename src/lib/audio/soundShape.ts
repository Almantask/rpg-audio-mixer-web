/**
 * What a recording sounds like when nothing else is known about it: how long it is, how it starts,
 * how high it is and how steady. The answers are the subjects of the `shapes` illustrations.
 */
const WINDOWS = 48
const AUDIBLE = 0.05
/** Longer files are music or ambience; decoding them just to choose a drawing is not worth it. */
const MAX_BYTES = 8_000_000
const DECODE_RATE = 22050

function loudnessOver(samples: Float32Array): number[] {
  const size = Math.max(1, Math.floor(samples.length / WINDOWS))
  return Array.from({ length: Math.min(WINDOWS, samples.length) }, (_, w) => {
    let sum = 0
    for (let i = w * size; i < (w + 1) * size; i++) sum += samples[i] ** 2
    return Math.sqrt(sum / size)
  })
}

const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length
/** How much values differ, as a share of their mean. */
function spread(values: number[]): number {
  const middle = mean(values)
  return Math.sqrt(mean(values.map((value) => (value - middle) ** 2))) / middle
}

/** Where most of the sound sits, and whether it holds like a note or wanders like noise. */
function pitchOf(samples: Float32Array, rate: number): { low: boolean; clear: boolean } {
  let change = 0
  let energy = 0
  const gaps: number[] = []
  let from = -1
  for (let i = 1; i < samples.length; i++) {
    change += (samples[i] - samples[i - 1]) ** 2
    energy += samples[i] ** 2
    if (samples[i - 1] < 0 && samples[i] >= 0) {
      if (from >= 0) gaps.push(i - from)
      from = i
    }
  }
  // For a single note this is its frequency; noise always lies higher than it seems to.
  const hz = (rate / (2 * Math.PI)) * Math.sqrt(change / energy)
  const clear = gaps.length > 2 && spread(gaps) < 0.25
  return { low: hz < (clear ? 220 : 900), clear }
}

/** The places where the sound jumps up again after a lull. */
function beatsIn(levels: number[], peak: number): number[] {
  let lull = true
  return levels.flatMap((level, i) => {
    if (level < peak * 0.2) lull = true
    if (!lull || level < peak * 0.4) return []
    lull = false
    return i
  })
}

export function soundShape(recording: Float32Array, rate: number): string | undefined {
  let peakSample = 0
  for (const sample of recording) peakSample = Math.max(peakSample, Math.abs(sample))
  if (peakSample < 0.002) return undefined
  const start = recording.findIndex((sample) => Math.abs(sample) > peakSample * AUDIBLE)
  let end = recording.length
  while (Math.abs(recording[end - 1]) <= peakSample * AUDIBLE) end--
  const samples = recording.subarray(start, end)

  const seconds = samples.length / rate
  const levels = loudnessOver(samples)
  const peak = Math.max(...levels)
  const peakAt = levels.indexOf(peak) / levels.length
  const { low, clear } = pitchOf(samples, rate)

  if (seconds < 0.08) return 'tick'

  const beats = beatsIn(levels, peak)
  if (beats.length >= 4) {
    const gaps = beats.slice(1).map((beat, i) => beat - beats[i])
    return spread(gaps) < 0.3 ? 'pulse' : 'rattle'
  }
  if (seconds > 1.5 && spread(levels) < 0.35) {
    if (low) return clear ? 'low-drone' : 'rumble'
    return clear ? 'pure-tone' : 'hiss'
  }
  if (peakAt > 0.7) return seconds > 1 ? 'riser' : 'reversed'
  if (peakAt > 0.2) return seconds > 0.4 ? 'whoosh' : 'swish'
  if (low) return seconds > 1 ? 'deep-boom' : 'thud'
  return clear && seconds > 0.5 ? 'pure-tone' : 'impact'
}

/** Listens to an imported file. Resolves to nothing if it cannot be decoded here. */
export async function readSoundShape(file: File): Promise<string | undefined> {
  if (typeof OfflineAudioContext === 'undefined' || file.size > MAX_BYTES) return undefined
  try {
    const decoder = new OfflineAudioContext(1, 1, DECODE_RATE)
    const audio = await decoder.decodeAudioData(await file.arrayBuffer())
    return soundShape(audio.getChannelData(0), audio.sampleRate)
  } catch {
    return undefined
  }
}
