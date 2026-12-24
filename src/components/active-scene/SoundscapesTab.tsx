import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent,
} from 'react'
import { GripVertical, Pause, Play, Plus, Square, Volume2, VolumeX, X } from 'lucide-react'
import type { SceneSoundscapeSlot, SoundscapeIntensity } from '@/types/scene'
import type { SoundscapeCategory } from '@/types/library'
import { useCampaignData } from '@/context/CampaignDataContext'
import { useSceneAudio } from '@/context/SceneAudioContext'
import { reorderIdsForDragOver } from '@/lib/liveDragReorder'
import { EMPTY_INTENSITY_LEVEL_HINT } from '@/lib/soundscapeStorage'
import { cn } from '@/lib/utils'
import { useFlipReorderAnimation } from '@/hooks/useFlipReorderAnimation'
import { useHtml5CardDragPreview } from '@/hooks/useHtml5CardDragPreview'
import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'
import { BrushRing, D20Icon } from '@/components/grimoire/icons'
import { Landscape } from '@/components/grimoire/Landscape'
import { illustratePlace } from '@/components/grimoire/catalogue/illustrations'
import { lightOf } from '@/components/grimoire/lights'

function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(() => typeof window !== 'undefined' ? window.navigator.onLine : true)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return isOnline
}

interface SoundscapesTabProps {
  sceneId: string
  slots: Array<SceneSoundscapeSlot & { category?: SoundscapeCategory }>
  onRemoveSlot: (slotId: string) => void
  onAddSoundscape: () => void
  locked?: boolean
}

const INTENSITIES: SoundscapeIntensity[] = ['I', 'II', 'III']

interface SoundscapeCategoryCardProps {
  slot: SceneSoundscapeSlot & { category?: SoundscapeCategory }
  locked: boolean
  dragging: boolean
  onRemove: () => void
  onDragStart: (event: DragEvent<HTMLDivElement>) => void
  onDrag: (event: DragEvent<HTMLDivElement>) => void
  onDragEnd: () => void
  onDragOver: (event: DragEvent<HTMLDivElement>) => void
  onDrop: (event: DragEvent<HTMLDivElement>) => void
}

function SoundscapeMasterControls({
  slotIds,
}: {
  slotIds: string[]
}) {
  const {
    playback,
    setSoundscapeMasterVolume,
    setSoundscapeMuted,
    playScene,
    stopAll,
    canPlaySoundscape,
  } = useSceneAudio()

  const hasIdleStartable = slotIds.some((slotId) => {
    const tile = playback.soundscapes[slotId]
    if (tile?.playing || tile?.paused) {
      return false
    }
    return canPlaySoundscape(slotId)
  })
  const anyPlaying = slotIds.some((slotId) => playback.soundscapes[slotId]?.playing)
  const showStopScene = anyPlaying && !hasIdleStartable

  return (
    <div className="gm-master">
      <div className="gm-master-buttons">
        {showStopScene ? (
          <Button
            type="button"
            aria-label="Stop Scene"
            data-stop-scene
            className="gm-scene-btn"
            onClick={() => {
              stopAll()
            }}
          >
            <Square className="h-3.5 w-3.5 fill-current" />
            Stop Scene
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            aria-label="Play Scene"
            data-play-scene
            className="gm-scene-btn"
            onClick={() => {
              void playScene()
            }}
          >
            <Play className="h-4 w-4 fill-current" />
            Play Scene
          </Button>
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={playback.soundscapeMuted ? 'Unmute soundscapes' : 'Mute soundscapes'}
          data-soundscape-mute
          onClick={() => setSoundscapeMuted(!playback.soundscapeMuted)}
        >
          {playback.soundscapeMuted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
        </Button>
      </div>
      <span className="gm-master-label">Master Volume</span>
      <input
        type="range"
        min={0}
        max={100}
        value={playback.soundscapeMasterVolume}
        className="gm-nib"
        style={{ '--p': playback.soundscapeMasterVolume / 100 } as CSSProperties}
        data-soundscape-master-slider
        aria-label="Soundscape master volume"
        onChange={(event) => setSoundscapeMasterVolume(Number(event.target.value))}
      />
      <span className="gm-master-value">{playback.soundscapeMasterVolume}%</span>
    </div>
  )
}

function SoundscapeCategoryCard({
  slot,
  locked,
  dragging,
  onRemove,
  onDragStart,
  onDrag,
  onDragEnd,
  onDragOver,
  onDrop,
}: SoundscapeCategoryCardProps) {
  const categoryName = slot.category?.name ?? slot.categoryId
  const illustration = slot.category?.illustrationId ?? illustratePlace(categoryName)
  const { data } = useCampaignData()
  const isOnline = useOnlineStatus()
  const isOffline = !isOnline
  const {
    getSoundscapeTileState,
    playSoundscape,
    pauseSoundscape,
    rollSoundscapeRandom,
    updateSlotVolume,
    updateSlotIntensity,
    canPlaySoundscape,
    hasLoadedSoundscapeTrack,
    setFocusedSoundscapeSlot,
  } = useSceneAudio()

  const tile = getSoundscapeTileState(slot.id)
  const playing = tile?.playing ?? false
  const paused = tile?.paused ?? false
  const progress = playing ? (tile?.progress ?? 0) : 0
  const trackName = tile?.trackName
  const intensity = slot.intensity ?? 'II'
  const volume = slot.volume ?? 100

  // Play requires a loaded (or paused) track; d20 rolls from the intensity pool.
  const playDisabled = !hasLoadedSoundscapeTrack(slot.id)
  const d20Disabled = !canPlaySoundscape(slot.id)

  return (
    <div
      data-soundscape-category={categoryName}
      data-flip-id={slot.id}
      data-light={lightOf(illustration)}
      data-int={intensity}
      data-playing={playing}
      className={cn('gm-chap min-w-0', playing && !dragging && 'border-gold/60', dragging && 'opacity-0')}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div className="gm-vig">
        <div className="gm-spill" />
        <Landscape illustration={illustration} />
      </div>
      <Tooltip content="Drag to reorder" className="gm-mini absolute left-0">
        <div
          draggable={!locked}
          onDragStart={onDragStart}
          onDrag={onDrag}
          onDragEnd={onDragEnd}
          aria-label="Drag to reorder"
          data-drag-handle
          className={cn(
            'gm-handle cursor-grab active:cursor-grabbing',
            locked && 'cursor-not-allowed opacity-40',
          )}
        >
          <GripVertical className="h-5 w-5" />
        </div>
      </Tooltip>
      <Tooltip content={`Remove ${categoryName}`} className="gm-mini absolute right-0">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Remove ${categoryName}`}
          data-soundscape-delete={categoryName}
          disabled={locked}
          onClick={onRemove}
        >
          <X className="h-5 w-5" />
        </Button>
      </Tooltip>

      <div className="gm-chap-title">
        {playing ? (
          <Tooltip content={`Pause ${categoryName}`}>
            <Button
              type="button"
              variant="ghost"
              aria-label={`Pause ${categoryName}`}
              data-soundscape-pause={categoryName}
              className="gm-enso p-0"
              onClick={() => pauseSoundscape(slot.id)}
            >
              <span className="gm-halo" />
              <BrushRing />
              <Pause />
            </Button>
          </Tooltip>
        ) : (
          <Tooltip content={`Play ${categoryName}`}>
            <Button
              type="button"
              variant="ghost"
              aria-label={`Play ${categoryName}`}
              data-soundscape-play={categoryName}
              disabled={playDisabled}
              className="gm-enso p-0"
              onClick={() => {
                setFocusedSoundscapeSlot(slot.id)
                void playSoundscape(slot.id)
              }}
            >
              <span className="gm-halo" />
              <BrushRing />
              <Play />
            </Button>
          </Tooltip>
        )}
        <div className="gm-who">
          <p className="gm-who-name">
            <span title={categoryName}>{categoryName}</span>{' '}
            <small>
              {slot.category?.trackCount ?? 0} {slot.category?.trackCount === 1 ? 'track' : 'tracks'}
            </small>
          </p>
          <p className="gm-who-track">
            <span data-soundscape-track-title={categoryName}>{trackName ?? 'No track loaded'}</span>
            <span
              className={cn('text-muted', playing || paused ? 'ml-3' : 'sr-only')}
              data-soundscape-playback-state={categoryName}
              data-state={playing ? 'playing' : paused ? 'paused' : 'idle'}
            >
              {playing ? 'Playing' : paused ? 'Paused' : 'Idle'}
            </span>
          </p>
        </div>
        <Tooltip content={`Roll random track for ${categoryName}`}>
          <Button
            type="button"
            variant="ghost"
            aria-label={`Roll random track for ${categoryName}`}
            data-soundscape-d20={categoryName}
            disabled={d20Disabled}
            className="gm-die p-0"
            onClick={() => {
              setFocusedSoundscapeSlot(slot.id)
              void rollSoundscapeRandom(slot.id)
            }}
          >
            <D20Icon />
          </Button>
        </Tooltip>
      </div>

      <div className="gm-progress" data-soundscape-progress={categoryName} aria-hidden="true">
        <div style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>

      <div className="gm-chap-controls">
          <span className="sr-only">Intensity</span>
          <div className="-ml-2 flex" data-soundscape-intensity={categoryName} data-state={intensity}>
            {INTENSITIES.map((level) => {
              const trackIds = slot.category?.levels?.[level] ?? []
              const trackCount = trackIds.length

              const onlineOnlyTracks = trackIds
                .map((trackId) => data.soundscapeTracks?.find((t) => t.id === trackId))
                .filter(
                  (t) =>
                    t &&
                    (t.type === 'youtube' || t.type === 'youtube-playlist') &&
                    !t.isOfflineReady,
                )
              const hasOnlineOnly = onlineOnlyTracks.length > 0 && isOffline
              const enabled = trackCount > 0 && !hasOnlineOnly

              const levelHint = trackCount > 0
                ? hasOnlineOnly
                  ? 'Offline playback required. Make YouTube tracks offline-ready in Category Composer.'
                  : trackCount === 1
                    ? '1 track'
                    : `${trackCount} tracks`
                : EMPTY_INTENSITY_LEVEL_HINT
              return (
                <Tooltip
                  key={level}
                  content={levelHint}
                  align={level === 'I' ? 'start' : level === 'III' ? 'end' : 'center'}
                >
                  <button
                    type="button"
                    aria-pressed={intensity === level}
                    aria-label={enabled ? `Intensity ${level}, ${levelHint}` : levelHint}
                    disabled={!enabled}
                    data-soundscape-intensity-level={`${categoryName}-${level}`}
                    className={cn('gm-int', !enabled && 'pointer-events-none')}
                    onClick={() => updateSlotIntensity(slot.id, level)}
                  >
                    {level}
                  </button>
                </Tooltip>
              )
            })}
          </div>

        <div className="gm-volume">
          <Volume2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="sr-only">Volume</span>
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            style={{ '--p': volume / 100 } as CSSProperties}
            aria-label={`${categoryName} volume`}
            onChange={(event) => updateSlotVolume(slot.id, Number(event.target.value))}
          />
          <span data-soundscape-volume={categoryName}>{volume}%</span>
        </div>
      </div>
    </div>
  )
}

export function SoundscapesTab({
  sceneId,
  slots,
  onRemoveSlot,
  onAddSoundscape,
  locked = false,
}: SoundscapesTabProps) {
  const { reorderSoundscapeSlots } = useCampaignData()
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const draggingIdRef = useRef<string | null>(null)
  const { beginCardDragPreview, moveCardDragPreview, endCardDragPreview } =
    useHtml5CardDragPreview()

  const sortedSlots = useMemo(() => [...slots].sort((a, b) => a.order - b.order), [slots])
  const sortedIds = useMemo(() => sortedSlots.map((slot) => slot.id), [sortedSlots])
  const sortedIdsRef = useRef(sortedIds)
  sortedIdsRef.current = sortedIds

  const clearDragging = useCallback(() => {
    draggingIdRef.current = null
    setDraggingId(null)
    endCardDragPreview()
  }, [endCardDragPreview])

  const tryLiveReorder = useCallback(
    (sourceId: string, overId: string, event: DragEvent<HTMLDivElement>) => {
      const card = event.currentTarget
      const next = reorderIdsForDragOver(
        sortedIdsRef.current,
        sourceId,
        overId,
        { x: event.clientX, y: event.clientY },
        card.getBoundingClientRect(),
        'xy',
      )
      if (!next) {
        return
      }
      reorderSoundscapeSlots(sceneId, next)
    },
    [reorderSoundscapeSlots, sceneId],
  )

  const listRef = useRef<HTMLDivElement | null>(null)
  useFlipReorderAnimation(listRef, [sortedIds.join('|')], {
    durationMs: 180,
    skipIds: draggingId,
  })

  return (
    <div data-soundscapes-tab className="gm-mixer-tab">
      <SoundscapeMasterControls slotIds={sortedIds} />

      <div className="gm-spread">
        {sortedSlots.length === 0 ? (
          <p className="mb-4 text-muted" data-soundscape-empty>
            No soundscape categories yet. Add one to begin layering ambience.
          </p>
        ) : null}
        <div
          ref={listRef}
          className="gm-chapters grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
          style={{ '--rows': Math.max(1, Math.ceil(sortedSlots.length / 2)) } as CSSProperties}
          data-soundscape-category-list
        >
          {sortedSlots.map((slot) => (
            <SoundscapeCategoryCard
              key={slot.id}
              slot={slot}
              locked={locked}
              dragging={draggingId === slot.id}
              onRemove={() => onRemoveSlot(slot.id)}
              onDragStart={(event) => {
                if (locked) {
                  event.preventDefault()
                  return
                }
                draggingIdRef.current = slot.id
                setDraggingId(slot.id)
                event.dataTransfer.effectAllowed = 'move'
                event.dataTransfer.setData('text/plain', slot.id)
                const card = event.currentTarget.closest('[data-flip-id]')
                if (card instanceof HTMLElement) {
                  beginCardDragPreview(event, card)
                }
              }}
              onDrag={moveCardDragPreview}
              onDragEnd={clearDragging}
              onDragOver={(event) => {
                if (locked) {
                  return
                }
                event.preventDefault()
                event.dataTransfer.dropEffect = 'move'
                const sourceId = draggingIdRef.current || event.dataTransfer.getData('text/plain')
                if (!sourceId || sourceId === slot.id) {
                  return
                }
                tryLiveReorder(sourceId, slot.id, event)
              }}
              onDrop={(event) => {
                if (locked) {
                  return
                }
                event.preventDefault()
                clearDragging()
              }}
            />
          ))}
          <button
            type="button"
            aria-label="Add Soundscape"
            data-soundscape-add
            disabled={locked}
            className={cn('gm-blank', locked && 'cursor-not-allowed opacity-40')}
            onClick={onAddSoundscape}
          >
            <Plus className="h-6 w-6" />
            Add Soundscape
          </button>
        </div>
      </div>
    </div>
  )
}
