import { useEffect, useSyncExternalStore } from 'react'
import type { Drawings, InkDrawing } from './art/kit'
import type { Scenes } from './art/sceneKit'
import { readIllustration } from './catalogue/illustrations'
import { FALLBACK_FX, FALLBACK_PLACE, FX_LEXICON, PLACE_LEXICON } from './catalogue/pick'

/**
 * There are far too many drawings to ship at once, so they come one family at a time, the first
 * time something on the page needs one.
 */
type Files<T> = Record<string, () => Promise<{ default: T }>>
const FX_FILES = import.meta.glob<{ default: Drawings }>('./art/fx/*.ts')
const SCENE_FILES = import.meta.glob<{ default: Scenes }>('./art/scenes/*.ts')
const ACCENT_FILES = import.meta.glob<{ default: Scenes }>('./art/overlays/*.ts')

const loaded = new Map<string, unknown>()
const loading = new Set<string>()
const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
const announce = () => listeners.forEach((listener) => listener())

function load<T>(files: Files<T>, path: string) {
  if (loading.has(path) || !files[path]) return
  loading.add(path)
  files[path]()
    .then((module) => {
      loaded.set(path, module.default)
      announce()
    })
    // The page works without its pictures; the next one to need this family asks again.
    .catch(() => loading.delete(path))
}

function useFile<T>(files: Files<T>, path: string | undefined): T | undefined {
  const file = useSyncExternalStore(subscribe, () => (path ? (loaded.get(path) as T | undefined) : undefined))
  useEffect(() => {
    if (path && !file) load(files, path)
  }, [files, path, file])
  return file
}

/* ---------- effects ---------- */

export interface SheetEntry {
  id: string
  markup: string
}
let sheet: readonly SheetEntry[] = []
const onSheet = new Set<string>()

/** Puts a drawing on the shared sheet, once, where every picture of it can point. */
function addToSheet(id: string, markup: () => string) {
  if (onSheet.has(id)) return
  onSheet.add(id)
  sheet = [...sheet, { id, markup: markup() }]
  announce()
}
export const useSheet = () => useSyncExternalStore(subscribe, () => sheet)

export interface Ink {
  /** Ids on the shared sheet: the drawing, then what is added to it. */
  drawing: string
  accent?: string
  art: InkDrawing
}

export function useInk(illustrationId: string): Ink | undefined {
  const saved = readIllustration(illustrationId)
  const known = FX_LEXICON.familyOf.has(saved.subject)
  const subject = known ? saved.subject : FALLBACK_FX
  const family = useFile(FX_FILES, `./art/fx/${FX_LEXICON.familyOf.get(subject)}.ts`)
  const accents = useFile(ACCENT_FILES, saved.accent && './art/overlays/accents.ts')

  const name = known && family?.[saved.drawing] ? saved.drawing : subject
  const art = family?.[name]
  const accent = saved.accent && accents?.[saved.accent]
  useEffect(() => {
    if (art) addToSheet(name, art.draw)
    if (accent) addToSheet(`accent-${saved.accent}`, accent)
  }, [art, name, accent, saved.accent])

  return art && { drawing: name, accent: accent ? `accent-${saved.accent}` : undefined, art }
}

/* ---------- soundscapes ---------- */

const drawn = new Map<string, string>()

/** The markup of a scene with its weather, or nothing while it is still on its way. */
export function useScene(illustrationId: string): string | undefined {
  const saved = readIllustration(illustrationId)
  const place = PLACE_LEXICON.familyOf.has(saved.subject) ? saved.subject : FALLBACK_PLACE
  const family = useFile(SCENE_FILES, `./art/scenes/${PLACE_LEXICON.familyOf.get(place)}.ts`)
  const airs = useFile(ACCENT_FILES, saved.accent && './art/overlays/atmospheres.ts')
  if (!family?.[place] || (saved.accent && !airs)) return undefined

  if (!drawn.has(illustrationId)) {
    drawn.set(illustrationId, family[place]() + (saved.accent ? (airs?.[saved.accent]?.() ?? '') : ''))
  }
  return drawn.get(illustrationId)
}
