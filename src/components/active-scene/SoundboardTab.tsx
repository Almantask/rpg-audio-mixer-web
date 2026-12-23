import { useCallback, useMemo, useRef, useState, type CSSProperties, type DragEvent } from 'react'
import { GripVertical, Plus, Square, X } from 'lucide-react'
import type { FxTrack } from '@/types/library'
import type { SceneSoundboardEntry } from '@/types/scene'
import { useCampaignData } from '@/context/CampaignDataContext'
import { useSceneAudio } from '@/context/SceneAudioContext'
import { reorderIdsForDragOver } from '@/lib/liveDragReorder'
import { getHotkeyLabel } from '@/lib/sceneStorage'
import { cn } from '@/lib/utils'
import { useFlipReorderAnimation } from '@/hooks/useFlipReorderAnimation'
import { useHtml5CardDragPreview } from '@/hooks/useHtml5CardDragPreview'
import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'
import { StaveOrbit } from '@/components/grimoire/icons'
import { InkPicture } from '@/components/grimoire/InkPicture'
import { assignInks, inkForSound } from '@/components/grimoire/inkFor'

const MAX_TILES = 24
const PAGE_COLUMNS = 3

/**
 * Where a tile sits on the open spread: the left page fills first, then the right one.
 * Column 4 is the gutter between the pages.
 */
function spreadCell(index: number, rows: number): CSSProperties {
  const perPage = rows * PAGE_COLUMNS
  const onRight = index >= perPage
  const place = onRight ? index - perPage : index
  const row = Math.floor(place / PAGE_COLUMNS) + 1
  const column = (place % PAGE_COLUMNS) + 1 + (onRight ? PAGE_COLUMNS + 1 : 0)
  return { '--cell': `${row} / ${column}` } as CSSProperties
}

interface SoundboardTabProps {
  sceneId: string
  entries: Array<SceneSoundboardEntry & { track: FxTrack }>
  onRemove: (entryId: string) => void
  onAddSound: () => void
  locked?: boolean
}

interface SoundboardTileProps {
  entry: SceneSoundboardEntry & { track: FxTrack }
  hotkey?: string
  ink: string
  cell: CSSProperties
  playing: boolean
  locked: boolean
  dragging: boolean
  onPlay: () => void
  onRemove: () => void
  onDragStart: (event: DragEvent<HTMLDivElement>) => void
  onDrag: (event: DragEvent<HTMLDivElement>) => void
  onDragEnd: () => void
  onDragOver: (event: DragEvent<HTMLDivElement>) => void
  onDrop: (event: DragEvent<HTMLDivElement>) => void
}

function SoundboardTile({
  entry,
  hotkey,
  ink,
  cell,
  playing,
  locked,
  dragging,
  onPlay,
  onRemove,
  onDragStart,
  onDrag,
  onDragEnd,
  onDragOver,
  onDrop,
}: SoundboardTileProps) {
  return (
    <div
      data-soundboard-tile={entry.track.name}
      data-flip-id={entry.id}
      data-soundboard-tile-state={entry.track.name}
      data-state={playing ? 'playing' : 'idle'}
      style={cell}
      className={cn('gm-spell', playing && !dragging && 'is-lit', dragging && 'opacity-0')}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <button
        type="button"
        className="gm-cast"
        aria-label={`Play ${entry.track.name}`}
        onClick={onPlay}
      >
        <InkPicture ink={ink} />
        <span className="gm-spell-name" title={entry.track.name}>
          {hotkey ? (
            <kbd data-soundboard-hotkey={entry.track.name}>
              <span className="sr-only">Num </span>
              {hotkey.replace(/^Num /, '')}
            </kbd>
          ) : null}
          <span>{entry.track.name}</span>
        </span>
      </button>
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
      <Tooltip content={`Remove ${entry.track.name}`} className="gm-mini absolute right-0">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Remove ${entry.track.name}`}
          data-soundboard-delete={entry.track.name}
          disabled={locked}
          onClick={onRemove}
        >
          <X className="h-5 w-5" />
        </Button>
      </Tooltip>
    </div>
  )
}

export function SoundboardTab({ sceneId, entries, onRemove, onAddSound, locked = false }: SoundboardTabProps) {
  const { data, reorderSoundboardEntries } = useCampaignData()
  const {
    playback,
    triggerSoundboard,
    setSoundboardMasterVolume,
    isSoundboardPlaying,
    stopAll,
  } = useSceneAudio()
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const draggingIdRef = useRef<string | null>(null)
  const entryIdsRef = useRef(entries.map((entry) => entry.id))
  entryIdsRef.current = entries.map((entry) => entry.id)
  const { beginCardDragPreview, moveCardDragPreview, endCardDragPreview } =
    useHtml5CardDragPreview()
  const gridRef = useRef<HTMLDivElement | null>(null)
  useFlipReorderAnimation(gridRef, [entries.map((entry) => entry.id).join('|')], {
    durationMs: 180,
    skipIds: draggingId,
  })

  const atCap = entries.length >= MAX_TILES
  const isEmpty = entries.length === 0
  const anyPlaying = entries.some((entry) => isSoundboardPlaying(entry.fxTrackId))
  const rows = Math.max(1, Math.ceil((entries.length + (atCap ? 0 : 1)) / (PAGE_COLUMNS * 2)))

  const library = data?.fxTracks
  const inks = useMemo(() => assignInks(library ?? []), [library])

  const clearDragging = useCallback(() => {
    draggingIdRef.current = null
    setDraggingId(null)
    endCardDragPreview()
  }, [endCardDragPreview])

  const tryLiveReorder = useCallback(
    (sourceId: string, overId: string, event: DragEvent<HTMLDivElement>) => {
      const next = reorderIdsForDragOver(
        entryIdsRef.current,
        sourceId,
        overId,
        { x: event.clientX, y: event.clientY },
        event.currentTarget.getBoundingClientRect(),
        'xy',
      )
      if (!next) {
        return
      }
      reorderSoundboardEntries(sceneId, next)
    },
    [reorderSoundboardEntries, sceneId],
  )

  return (
    <div data-soundboard-tab className="gm-mixer-tab">
      <div className="gm-master">
        <p className="gm-master-label">Soundboard Master</p>
        <div className="gm-master-row">
          <div className="gm-master-row">
            <Button
              type="button"
              variant={anyPlaying ? 'default' : 'outline'}
              data-stop-all
              aria-label="Stop All"
              className="gm-scene-btn gm-master-buttons"
              onClick={stopAll}
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Stop All
            </Button>
            <input
              type="range"
              min={0}
              max={100}
              value={playback.soundboardMasterVolume}
              className="gm-nib"
              style={{ '--p': playback.soundboardMasterVolume / 100 } as CSSProperties}
              data-soundboard-master-slider
              aria-label="Soundboard Master volume"
              onChange={(event) => setSoundboardMasterVolume(Number(event.target.value))}
            />
            <span className="gm-master-value">{playback.soundboardMasterVolume}%</span>
          </div>
        </div>
      </div>

      <div className="gm-spread">
      <h3 className="sr-only">Soundboard</h3>

      {atCap ? (
        <p className="mb-2 text-sm text-muted" data-soundboard-full-message>
          Board full — remove an effect to add more.
        </p>
      ) : null}

      {isEmpty ? (
        <p className="mb-4 text-muted" data-soundboard-empty>
          No effects on the soundboard yet.
        </p>
      ) : null}

      <div
        ref={gridRef}
        className="gm-board min-w-0 grid-cols-2 md:grid-cols-3"
        style={{ '--rows': rows } as CSSProperties}
        data-soundboard-grid
      >
        {rows === 3 ? <StaveOrbit /> : null}
        {entries.map((entry, index) => {
          const hotkey = getHotkeyLabel(index)
          const playing = isSoundboardPlaying(entry.fxTrackId)
          return (
            <SoundboardTile
              key={entry.id}
              entry={entry}
              hotkey={hotkey}
              ink={inks.get(entry.fxTrackId) ?? inkForSound(entry.track)}
              cell={spreadCell(index, rows)}
              playing={playing}
              locked={locked}
              dragging={draggingId === entry.id}
              onPlay={() => {
                void triggerSoundboard(entry)
              }}
              onRemove={() => onRemove(entry.id)}
              onDragStart={(event) => {
                if (locked) {
                  event.preventDefault()
                  return
                }
                draggingIdRef.current = entry.id
                setDraggingId(entry.id)
                event.dataTransfer.effectAllowed = 'move'
                event.dataTransfer.setData('text/plain', entry.id)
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
                if (!sourceId || sourceId === entry.id) {
                  return
                }
                tryLiveReorder(sourceId, entry.id, event)
              }}
              onDrop={(event) => {
                if (locked) {
                  return
                }
                event.preventDefault()
                clearDragging()
              }}
            />
          )
        })}

        {!atCap ? (
          <button
            type="button"
            aria-label="Add Sound"
            data-soundboard-add="true"
            disabled={locked}
            style={spreadCell(entries.length, rows)}
            className={cn('gm-blank min-h-[120px] p-4', locked && 'cursor-not-allowed opacity-40')}
            onClick={onAddSound}
          >
            <Plus className="h-7 w-7" />
            Add Sound
          </button>
        ) : null}
      </div>
      </div>
    </div>
  )
}
