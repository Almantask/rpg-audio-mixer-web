import { useEffect, useState } from 'react'
import { Pause, Pencil, Play, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { SoundscapeCategory } from '@/types/library'
import { useCampaignData } from '@/context/CampaignDataContext'
import { audioPreview } from '@/lib/audioPreview'
import { EMPTY_INTENSITY_LEVEL_HINT } from '@/lib/soundscapeStorage'
import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { Tooltip } from '@/components/ui/tooltip'
import { SwipeToDelete } from '@/components/shared/SwipeToDelete'
import { Landscape } from '@/components/grimoire/Landscape'
import { illustratePlace } from '@/components/grimoire/catalogue/illustrations'
import { lightOf } from '@/components/grimoire/lights'

const INTENSITY_LEVELS = ['I', 'II', 'III'] as const
type IntensityLevel = (typeof INTENSITY_LEVELS)[number]

interface SoundscapeCategoryCardProps {
  category: SoundscapeCategory
  onDelete: () => void
}

function firstTrackIdAtLevel(
  category: SoundscapeCategory,
  level: IntensityLevel,
): string | undefined {
  return category.levels?.[level]?.[0]
}

export function SoundscapeCategoryCard({ category, onDelete }: SoundscapeCategoryCardProps) {
  const navigate = useNavigate()
  const { data } = useCampaignData()
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null)

  const levels = category.levels ?? { I: [], II: [], III: [] }
  const countsText = `I: ${levels.I?.length ?? 0} · II: ${levels.II?.length ?? 0} · III: ${levels.III?.length ?? 0}`
  const legacyPreviewLevel =
    INTENSITY_LEVELS.find((level) => (levels[level]?.length ?? 0) > 0) ?? 'I'
  const levelTrackIdsKey = INTENSITY_LEVELS.map((level) => (levels[level] ?? []).join(',')).join('|')

  useEffect(() => {
    return audioPreview.subscribe((trackId, _trackName, isPlaying) => {
      const levelTrackIds = new Set(levelTrackIdsKey.split('|').flatMap((part) => (part ? part.split(',') : [])))
      if (trackId && levelTrackIds.has(trackId) && isPlaying) {
        setPlayingTrackId(trackId)
        return
      }
      setPlayingTrackId((current) => (current === null ? current : null))
    })
  }, [levelTrackIdsKey])

  const handleCardClick = () => {
    navigate(`/library/soundscapes/${category.id}/compose`)
  }

  const handlePreviewLevel = (event: React.MouseEvent, level: IntensityLevel) => {
    event.stopPropagation()
    const trackId = firstTrackIdAtLevel(category, level)
    if (!trackId) return
    const track = data.soundscapeTracks?.find((item) => item.id === trackId)
    if (!track) return

    if (playingTrackId === trackId) {
      audioPreview.pause()
      return
    }
    audioPreview.play(trackId, track.audioUrl, track.name)
  }

  const isPlaying = playingTrackId !== null
  const shownLevel =
    INTENSITY_LEVELS.find((level) => playingTrackId && firstTrackIdAtLevel(category, level) === playingTrackId) ?? 'I'
  const illustration = category.illustrationId ?? illustratePlace(category.name)

  return (
    <SwipeToDelete onSwipeDelete={onDelete}>
      <Card
        data-sc-card={category.name}
        className={cn(
          'gm-plain group relative z-0 cursor-pointer overflow-visible hover:z-20',
          isPlaying && 'z-10',
        )}
        onClick={handleCardClick}
      >
        <CardContent className="overflow-visible p-0">
          <div
            className="gm-chap gm-shot"
            data-light={lightOf(illustration)}
            data-int={shownLevel}
            data-playing={isPlaying}
            data-sc-card-thumb={category.name}
          >
            <div className="gm-spill" />
            <Landscape illustration={illustration} />

            <div
              data-sc-card-preview-state={category.name}
              data-state={isPlaying ? 'playing' : 'idle'}
              className="absolute inset-x-0 bottom-2 z-20 flex justify-center"
            >
              <div
                className="flex items-center justify-center gap-3"
                role="group"
                aria-label={`${category.name} intensity previews`}
              >
                {INTENSITY_LEVELS.map((level) => {
                  const trackId = firstTrackIdAtLevel(category, level)
                  const hasTracks = Boolean(trackId)
                  const levelPlaying = Boolean(trackId && playingTrackId === trackId)
                  const isLegacyPreviewTarget = level === legacyPreviewLevel
                  const emptyLevelHint = EMPTY_INTENSITY_LEVEL_HINT

                  const previewButton = (
                    <button
                      type="button"
                      data-sc-preview={isLegacyPreviewTarget ? category.name : undefined}
                      data-sc-preview-level={`${category.name}-${level}`}
                      disabled={!hasTracks}
                      onClick={(event) => handlePreviewLevel(event, level)}
                      className={cn(
                        'gm-listen',
                        !hasTracks && 'pointer-events-none cursor-not-allowed',
                      )}
                      aria-label={
                        !hasTracks
                          ? emptyLevelHint
                          : levelPlaying
                            ? `Pause ${category.name} level ${level}`
                            : `Preview ${category.name} level ${level}`
                      }
                      aria-pressed={levelPlaying}
                    >
                      {levelPlaying ? (
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                      ) : (
                        <span className="flex items-center gap-1">
                          {hasTracks ? <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" /> : null}
                          {level}
                        </span>
                      )}
                    </button>
                  )

                  if (hasTracks) {
                    return (
                      <div key={level}>
                        {previewButton}
                      </div>
                    )
                  }

                  return (
                    <Tooltip
                      key={level}
                      content={emptyLevelHint}
                      align={level === 'I' ? 'start' : level === 'III' ? 'end' : 'center'}
                      className="relative z-30"
                    >
                      {previewButton}
                    </Tooltip>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="px-2 pt-2" data-sc-card-body={category.name}>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3
                  data-sc-card-title={category.name}
                  className="truncate font-serif text-2xl font-semibold leading-tight text-parchment transition-colors group-hover:text-gold-bright"
                >
                  {category.name}
                </h3>
                <p className="text-sm text-muted" data-sc-card-meta>
                  {countsText}
                </p>
              </div>
              <div className="flex shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
                <button
                  type="button"
                  data-sc-edit={category.name}
                  onClick={(event) => {
                    event.stopPropagation()
                    navigate(`/library/soundscapes/${category.id}/compose`)
                  }}
                  className="gm-quiet grid h-10 w-10 place-items-center"
                  aria-label="Edit Composition"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  data-sc-delete={category.name}
                  onClick={(event) => {
                    event.stopPropagation()
                    onDelete()
                  }}
                  className="gm-quiet grid h-10 w-10 place-items-center hover:text-red-400"
                  aria-label="Delete Composition"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </SwipeToDelete>
  )
}
