import { useEffect, useMemo, useState } from 'react'
import { ScreenLandmark } from '@/components/layout/AppShell'
import { ActiveCampaignHero } from '@/components/home/ActiveCampaignHero'
import { HomeErrorOverlay } from '@/components/home/HomeErrorOverlay'
import { HomeHeroSkeleton, HomeStatCardSkeleton } from '@/components/home/HomeSkeleton'
import {
  resolveTopSoundscapeTrack,
  TopSoundscapeCard,
  toggleTopSoundscapePreview,
} from '@/components/home/TopSoundscapeCard'
import { TopFxCard, toggleTopFxPreview } from '@/components/home/TopFxCard'
import { useCampaignData } from '@/context/CampaignDataContext'
import { homePreview, type HomePreviewState } from '@/lib/homePreview'
import { getTopFxTrack, getTopSoundscapeCategory } from '@/lib/playStats'
import { assignInks } from '@/components/grimoire/inkFor'

export function HomePage() {
  const { data, e2e, activeCampaigns } = useCampaignData()
  const [preview, setPreview] = useState<HomePreviewState>(() => homePreview.getState())

  useEffect(() => {
    return homePreview.subscribe((next) => {
      // Progress is not shown here, so ignore updates that only move it.
      setPreview((current) =>
        current.kind === next.kind && current.id === next.id && current.playing === next.playing
          ? current
          : next,
      )
    })
  }, [])

  const screenState = e2e.homeScreenState ?? 'ready'
  const hasCampaigns = activeCampaigns.length > 0
  const hasCachedData = e2e.homeHasCachedData ?? hasCampaigns

  const topCampaign = activeCampaigns[0]
  const lastSession = useMemo(() => {
    if (!topCampaign) {
      return undefined
    }
    const sessionId = data.lastActiveSessionByCampaign[topCampaign.id]
    if (!sessionId) {
      return undefined
    }
    return data.sessions.find((session) => session.id === sessionId && !session.deletedAt)
  }, [data.lastActiveSessionByCampaign, data.sessions, topCampaign])

  const topSoundscape = useMemo(
    () => getTopSoundscapeCategory(data.playStats, data.soundscapeCategories),
    [data.playStats, data.soundscapeCategories],
  )

  const topFx = useMemo(
    () => getTopFxTrack(data.playStats, data.fxTracks),
    [data.playStats, data.fxTracks],
  )

  const topFxInk = useMemo(
    () => (topFx ? assignInks(data.fxTracks).get(topFx.track.id) : undefined),
    [data.fxTracks, topFx],
  )

  const topSoundscapeTrack = useMemo(() => {
    if (!topSoundscape) {
      return undefined
    }
    return resolveTopSoundscapeTrack(topSoundscape.category, data.soundscapeTracks ?? [])
  }, [data.soundscapeTracks, topSoundscape])

  const [previewBlocked, setPreviewBlocked] = useState(() => homePreview.isBlocked())

  useEffect(() => {
    const syncBlocked = () => setPreviewBlocked(homePreview.isBlocked())
    syncBlocked()
    const intervalId = window.setInterval(syncBlocked, 200)
    return () => window.clearInterval(intervalId)
  }, [])
  const soundscapePreviewActive =
    preview.kind === 'soundscape' && preview.id === topSoundscape?.category.id
  const fxPreviewActive = preview.kind === 'fx' && preview.id === topFx?.track.id

  const showErrorOverlay = screenState === 'error'
  const hideContentOnError = showErrorOverlay && !hasCachedData
  const showOfflineIndicator = screenState === 'offline'

  if (screenState === 'loading') {
    return (
      <ScreenLandmark screenName="Home screen">
        <HomeHeroSkeleton />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <HomeStatCardSkeleton testId="soundscape" />
          <HomeStatCardSkeleton testId="fx" />
        </div>
      </ScreenLandmark>
    )
  }

  return (
    <ScreenLandmark
      screenName="Home screen"
      className={`gm-home${hideContentOnError ? ' min-h-[50vh]' : ''}`}
    >
      {showErrorOverlay ? <HomeErrorOverlay /> : null}
      {showOfflineIndicator ? (
        <p
          data-home-offline-indicator
          className="relative z-[1] mb-4 rounded-xl bg-gold/15 px-4 py-2 text-sm text-gold"
        >
          Offline — showing cached data
        </p>
      ) : null}

      {!hideContentOnError ? (
        <>
          <ActiveCampaignHero
            campaign={hasCampaigns ? topCampaign : undefined}
            session={lastSession}
            empty={!hasCampaigns}
          />

          {hasCampaigns ? (
            <div className="gm-tops relative mt-10 min-w-0">
              {topSoundscape ? (
                <TopSoundscapeCard
                  category={topSoundscape.category}
                  track={topSoundscapeTrack}
                  playCount={topSoundscape.count}
                  previewBlocked={previewBlocked}
                  previewPlaying={soundscapePreviewActive && preview.playing}
                  onPreviewToggle={() => {
                    if (topSoundscapeTrack) {
                      toggleTopSoundscapePreview(topSoundscape.category, topSoundscapeTrack)
                    }
                  }}
                />
              ) : (
                <TopSoundscapeCard empty />
              )}

              {topFx ? (
                <TopFxCard
                  track={topFx.track}
                  ink={topFxInk}
                  playCount={topFx.count}
                  previewBlocked={previewBlocked}
                  previewPlaying={fxPreviewActive && preview.playing}
                  onPreviewToggle={() => toggleTopFxPreview(topFx.track)}
                />
              ) : (
                <TopFxCard empty />
              )}
            </div>
          ) : null}
        </>
      ) : null}
    </ScreenLandmark>
  )
}
