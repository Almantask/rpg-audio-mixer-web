import { Link } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import type { SoundscapeCategory, SoundscapeTrack } from '@/types/library'
import { homePreview } from '@/lib/homePreview'
import { resolveCategoryPreviewTrackId } from '@/lib/playStats'
import { Button } from '@/components/ui/button'
import { BrushRing } from '@/components/grimoire/icons'
import { Landscape } from '@/components/grimoire/Landscape'
import { illustratePlace } from '@/components/grimoire/catalogue/illustrations'
import { lightOf } from '@/components/grimoire/lights'

interface TopSoundscapeCardProps {
  category?: SoundscapeCategory
  track?: SoundscapeTrack
  playCount?: number
  previewBlocked?: boolean
  previewPlaying?: boolean
  onPreviewToggle?: () => void
  empty?: boolean
  hideHeading?: boolean
}

export function TopSoundscapeCard({
  category,
  track,
  playCount = 0,
  previewBlocked = false,
  previewPlaying = false,
  onPreviewToggle,
  empty = false,
  hideHeading = false,
}: TopSoundscapeCardProps) {
  if (empty) {
    return (
      <section aria-label="Top Soundscape" className="gm-top min-w-0">
        {hideHeading ? null : <h2 className="sr-only">Top Soundscape</h2>}
        <div data-top-soundscape-card>
          <p className="text-sm text-muted">Top soundscape</p>
          <p className="mt-1">No soundscapes played yet</p>
          <Link
            to="/library?tab=soundscapes"
            className="mt-2 inline-block text-gold underline underline-offset-4"
            data-home-library-link="soundscape"
          >
            Library
          </Link>
        </div>
      </section>
    )
  }

  if (!category) {
    return null
  }

  const previewName = track?.name ?? category.name
  const illustration = category.illustrationId ?? illustratePlace(category.name)

  return (
    <section aria-label="Top Soundscape" className="gm-top min-w-0">
      {hideHeading ? null : <h2 className="sr-only">Top Soundscape</h2>}
      <div data-top-soundscape-card data-top-soundscape-name={category.name}>
        <div
          className="gm-chap"
          data-light={lightOf(illustration)}
          data-int="II"
          data-playing={previewPlaying}
        >
          <div className="gm-top-shot">
            <div className="gm-spill" />
            <Landscape illustration={illustration} viewBox="60 0 440 230" />
          </div>
          <div className="relative flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-muted">Top soundscape</p>
              <h3 className="break-words font-serif text-2xl font-semibold leading-tight">{category.name}</h3>
              <p className="text-xs text-muted" data-home-play-count="soundscape">
                {playCount} {playCount === 1 ? 'play' : 'plays'}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              className="gm-enso p-0"
              data-home-preview-soundscape
              data-home-preview
              aria-label={`Preview ${previewName}`}
              disabled={previewBlocked || !track}
              onClick={onPreviewToggle}
            >
              <span className="gm-halo" />
              <BrushRing />
              {previewPlaying ? <Pause /> : <Play />}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function toggleTopSoundscapePreview(
  category: SoundscapeCategory,
  track: SoundscapeTrack | undefined,
) {
  if (!track) {
    return
  }
  homePreview.toggleSoundscape(category.id, track.audioUrl, track.name)
}

export function resolveTopSoundscapeTrack(
  category: SoundscapeCategory,
  tracks: SoundscapeTrack[],
): SoundscapeTrack | undefined {
  const trackId = resolveCategoryPreviewTrackId(category)
  if (!trackId) {
    return undefined
  }
  return tracks.find((item) => item.id === trackId)
}
