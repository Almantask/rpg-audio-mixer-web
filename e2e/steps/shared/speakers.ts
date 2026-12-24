import { expect, type Page } from '@playwright/test'

/**
 * Listens to what reaches the speakers, instead of what the app says it plays:
 * a track the app has lost track of still shows up here.
 */
interface SpeakerSample {
  at: number
  loudness: number
  soundscapes: number
  effects: number
}

interface Speakers {
  samples: SpeakerSample[]
  lastTapAt: number
}

declare global {
  interface Window {
    __SPEAKERS__?: Speakers
  }
}

const AUDIBLE = 0.0005
/** Soundscape tracks last minutes, effects a few seconds. */
const SOUNDSCAPE_MIN_SECONDS = 30

/** Has to run before the page loads, so it can hear every sound from the start. */
export async function listenToSpeakers(page: Page) {
  await page.addInitScript((soundscapeMinSeconds) => {
    const speakers: Speakers = { samples: [], lastTapAt: 0 }
    window.__SPEAKERS__ = speakers
    const playing = new Set<AudioBufferSourceNode>()
    const analysers: AnalyserNode[] = []

    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      playing.add(this)
      this.addEventListener('ended', () => playing.delete(this))
      return start.apply(this, args)
    }

    const connect = AudioNode.prototype.connect as (...args: unknown[]) => AudioNode
    AudioNode.prototype.connect = function (this: AudioNode, ...args: unknown[]) {
      if (args[0] instanceof AudioDestinationNode) {
        const analyser = new AnalyserNode(this.context, { fftSize: 2048 })
        analysers.push(analyser)
        connect.call(this, analyser)
      }
      return connect.apply(this, args)
    } as typeof AudioNode.prototype.connect

    document.addEventListener('click', () => (speakers.lastTapAt = performance.now()), true)

    const wave = new Float32Array(2048)
    setInterval(() => {
      let loudness = 0
      for (const analyser of analysers) {
        analyser.getFloatTimeDomainData(wave)
        loudness += Math.sqrt(wave.reduce((sum, value) => sum + value * value, 0) / wave.length)
      }
      const durations = [...playing].map((source) => source.buffer?.duration ?? 0)
      const soundscapes = durations.filter((seconds) => seconds >= soundscapeMinSeconds).length
      speakers.samples.push({
        at: performance.now(),
        loudness,
        soundscapes,
        effects: durations.length - soundscapes,
      })
    }, 50)
  }, SOUNDSCAPE_MIN_SECONDS)
}

/** Waits until exactly this many soundscape tracks have been heard for a while, with nothing coming or going. */
export async function expectSteadySoundscapes(page: Page, count: number) {
  const steadyMs = 1_500
  await expect
    .poll(
      () =>
        page.evaluate((windowMs) => {
          const { samples, lastTapAt } = window.__SPEAKERS__!
          const now = performance.now()
          const recent = samples.filter((sample) => sample.at > now - windowMs)
          const counts = [...new Set(recent.map((sample) => sample.soundscapes))]
          return now - lastTapAt > windowMs && counts.length === 1 ? counts[0] : `changing: ${counts}`
        }, steadyMs),
      { timeout: 12_000 },
    )
    .toBe(count)
}

export async function expectSpeakersSilent(page: Page) {
  await expectSteadySoundscapes(page, 0)
  const last = await page.evaluate(() => window.__SPEAKERS__!.samples.at(-1)!)
  expect(last).toMatchObject({ loudness: 0, soundscapes: 0, effects: 0 })
}

export async function expectEffectHeard(page: Page) {
  await expect
    .poll(() => page.evaluate(() => window.__SPEAKERS__!.samples.some((sample) => sample.effects > 0)))
    .toBe(true)
}

/** Waits for a second of sound, so there is something to compare a fade with. */
export async function expectSoundscapesHeard(page: Page) {
  await expect
    .poll(
      () =>
        page.evaluate(
          (audible) => {
            const lastSecond = window.__SPEAKERS__!.samples.slice(-20)
            return lastSecond.length === 20 && lastSecond.every((sample) => sample.loudness > audible)
          },
          AUDIBLE,
        ),
      { timeout: 10_000 },
    )
    .toBe(true)
}

/** The sound went on after the last tap, and got much quieter before it ended. */
export async function expectFadedOut(page: Page) {
  await expectSteadySoundscapes(page, 0)
  const { samples, lastTapAt } = await page.evaluate(() => window.__SPEAKERS__!)
  const average = (items: SpeakerSample[]) =>
    items.reduce((sum, sample) => sum + sample.loudness, 0) / items.length
  const before = samples.filter((sample) => sample.at < lastTapAt).slice(-20)
  const fading = samples.filter((sample) => sample.at >= lastTapAt && sample.loudness > 0)

  expect(fading.at(-1)!.at - lastTapAt).toBeGreaterThan(1_000)
  expect(average(fading.slice(-6))).toBeLessThan(average(before) / 2)
}
