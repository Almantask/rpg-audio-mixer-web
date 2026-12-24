import type { FxTrack, SoundscapeCategory, SoundscapeTrack } from '@/types/library'
import { FALLBACK_FX, FALLBACK_PLACE, pickFx, pickPlace, VARIANTS, type Pick, type SoundToIllustrate } from './pick'

/**
 * An illustration is saved as `subject`, `subject-2` for a second drawing of the same subject,
 * and `subject+accent` when something is added to it: `dragon-2+ice`.
 */
export interface Illustration {
  drawing: string
  subject: string
  accent?: string
}

export function readIllustration(id: string): Illustration {
  const [drawing, accent] = id.split('+')
  return { drawing, subject: drawing.replace(/-\d+$/, ''), accent }
}

const write = (drawing: string, accent?: string) => (accent ? `${drawing}+${accent}` : drawing)

/** The least used drawing of a subject, so that sounds of one kind stay easy to tell apart. */
function leastUsed(subject: string, inUse: readonly string[]): string {
  const drawings = Array.from({ length: VARIANTS[subject] ?? 1 }, (_, i) => (i === 0 ? subject : `${subject}-${i + 1}`))
  const uses = (drawing: string) => inUse.filter((id) => readIllustration(id).drawing === drawing).length
  return drawings.reduce((best, drawing) => (uses(drawing) < uses(best) ? drawing : best))
}

type IllustratedFx = SoundToIllustrate & { id?: string; illustrationId?: string }

/**
 * The illustration for an effect. It keeps the drawing it has for as long as that still shows the
 * right subject.
 */
export function illustrateFx(sound: IllustratedFx, library: readonly IllustratedFx[] = [], pick: Pick = pickFx(sound)): string {
  const current = sound.illustrationId && readIllustration(sound.illustrationId)
  if (current && (current.subject === pick.subject || !pick.certain)) {
    return write(current.drawing, pick.certain ? pick.accent : current.accent)
  }
  const others = library.filter((other) => other.id !== sound.id || !sound.id).flatMap((other) => other.illustrationId ?? [])
  return write(leastUsed(pick.subject, others), pick.accent)
}

export function illustratePlace(name: string, hints: readonly string[] = []): string {
  const { subject, accent } = pickPlace(name, hints)
  return write(subject, accent)
}

/** The scene for a soundscape, from its name or else from the tracks in it. */
export function illustrateSoundscape(category: SoundscapeCategory, tracks: readonly SoundscapeTrack[] = []): string {
  const inside = new Set(Object.values(category.levels ?? {}).flat())
  return illustratePlace(
    category.name,
    tracks.filter((track) => inside.has(track.id)).map((track) => track.name),
  )
}

/** Gives an illustration to every sound that has none yet. Returns the same arrays if none needed one. */
export function illustrateLibrary<T extends { fxTracks: FxTrack[]; soundscapeCategories: SoundscapeCategory[]; soundscapeTracks?: SoundscapeTrack[] }>(
  data: T,
): T {
  const missingFx = data.fxTracks.some((track) => !track.illustrationId)
  const missingPlaces = data.soundscapeCategories.some((category) => !category.illustrationId)
  if (!missingFx && !missingPlaces) return data

  const fxTracks = [...data.fxTracks]
  fxTracks.forEach((track, i) => {
    if (!track.illustrationId) fxTracks[i] = { ...track, illustrationId: illustrateFx(track, fxTracks) }
  })
  const soundscapeCategories = data.soundscapeCategories.map((category) =>
    category.illustrationId ? category : { ...category, illustrationId: illustrateSoundscape(category, data.soundscapeTracks) },
  )
  return { ...data, fxTracks, soundscapeCategories }
}

export const NO_ILLUSTRATION = { fx: FALLBACK_FX, place: FALLBACK_PLACE }
