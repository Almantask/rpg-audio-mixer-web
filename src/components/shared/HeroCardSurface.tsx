import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Landscape } from '@/components/grimoire/Landscape'
import type { Place } from '@/components/grimoire/placeFor'

export type HeroCardSurfaceSize = 'list' | 'hero'

interface HeroCardSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  coverArtUrl?: string
  /** Extra attributes on the cover layer (e.g. data-campaign-cover). */
  coverProps?: HTMLAttributes<HTMLDivElement> & Record<string, string | undefined>
  size?: HeroCardSurfaceSize
  /** The landscape drawn when there is no cover art. */
  place?: Place
  children: ReactNode
}

const sizeClasses: Record<HeroCardSurfaceSize, string> = {
  list: 'min-h-[9.5rem]',
  hero: 'min-h-[13.5rem] lg:min-h-[18rem] xl:min-h-[22rem]',
}

export function HeroCardSurface({
  coverArtUrl,
  coverProps,
  size = 'list',
  place,
  className,
  children,
  ...props
}: HeroCardSurfaceProps) {
  return (
    <div
      className={cn(
        'gm-row relative w-full overflow-hidden rounded-xl border border-gold/25',
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {coverArtUrl ? (
        <div
          aria-hidden="true"
          data-hero-cover
          {...coverProps}
          className={cn(
            'absolute inset-0 bg-cover bg-center opacity-40',
            coverProps?.className,
          )}
          style={{
            backgroundImage: `url(${coverArtUrl})`,
            ...coverProps?.style,
          }}
        >
          {/* Keep an img for E2E/src assertions; visual cover uses background-image. */}
          <img src={coverArtUrl} alt="" className="sr-only" />
        </div>
      ) : (
        <div
          aria-hidden="true"
          data-hero-fallback
          className="absolute inset-0 bg-gradient-to-br from-gold/15 via-transparent to-transparent"
        >
          {place ? (
            <div className="gm-chap gm-row-art" data-place={place} data-int="II">
              <Landscape place={place} viewBox="14 0 572 230" />
            </div>
          ) : null}
        </div>
      )}
      {coverArtUrl ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/55 to-charcoal/30"
        />
      ) : null}
      <div className="relative z-[1] flex h-full min-h-inherit w-full min-w-0 flex-col">
        {children}
      </div>
    </div>
  )
}
