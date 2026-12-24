import { Link } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import type { FxTrack } from '@/types/library'
import { homePreview } from '@/lib/homePreview'
import { Button } from '@/components/ui/button'
import { BrushRing } from '@/components/grimoire/icons'
import { InkPicture } from '@/components/grimoire/InkPicture'
import { illustrateFx } from '@/components/grimoire/catalogue/illustrations'
import { cn } from '@/lib/utils'

interface TopFxCardProps {
  track?: FxTrack
  /** The drawing this sound has on the soundboard. */
  playCount?: number
  previewBlocked?: boolean
  previewPlaying?: boolean
  onPreviewToggle?: () => void
  empty?: boolean
  hideHeading?: boolean
}

export function TopFxCard({
  track,
  playCount = 0,
  previewBlocked = false,
  previewPlaying = false,
  onPreviewToggle,
  empty = false,
  hideHeading = false,
}: TopFxCardProps) {
  if (empty) {
    return (
      <section aria-label="Top FX" className="gm-top min-w-0">
        {hideHeading ? null : <h2 className="sr-only">Top FX</h2>}
        <div data-top-fx-card>
          <p className="text-sm text-muted">Top FX</p>
          <p className="mt-1">No sound effects played yet</p>
          <Link
            to="/library?tab=sound-effects"
            className="mt-2 inline-block text-gold underline underline-offset-4"
            data-home-library-link="fx"
          >
            Library
          </Link>
        </div>
      </section>
    )
  }

  if (!track) {
    return null
  }

  const sudden = track.baseIntensity === 'III'

  return (
    <section aria-label="Top FX" className="gm-top min-w-0">
      {hideHeading ? null : <h2 className="sr-only">Top FX</h2>}
      <div data-top-fx-card data-top-fx-name={track.name}>
        <div className={cn('gm-chap', previewPlaying && 'is-lit')} data-light="unwritten" data-playing={previewPlaying}>
          <div className="gm-top-shot">
            <InkPicture ink={track.illustrationId ?? illustrateFx(track)} />
          </div>
          <div className="relative flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-muted">Top FX</p>
              <h3 className="line-clamp-2 break-words font-serif text-2xl font-semibold leading-tight" title={track.name}>
                {track.name}
              </h3>
              <p className="text-xs text-muted">
                <span data-home-play-count="fx">
                  {playCount} {playCount === 1 ? 'play' : 'plays'}
                </span>
                {sudden ? ', sudden' : null}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              className="gm-enso p-0"
              data-home-preview-fx
              data-home-preview
              aria-label={`Preview ${track.name}`}
              disabled={previewBlocked}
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

export function toggleTopFxPreview(track: FxTrack) {
  homePreview.toggleFx(track.id, track.audioUrl, track.name)
}
