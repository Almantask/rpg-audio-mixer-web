import { useState, type ReactNode, useEffect, useRef } from 'react'
import { Menu } from 'lucide-react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { BookFrame } from '@/components/grimoire/BookFrame'
import { InkSheet } from '@/components/grimoire/InkPicture'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { homePreview } from '@/lib/homePreview'
import { audioPreview } from '@/lib/audioPreview'
import { peekSharedSceneAudioManager } from '@/lib/audio/sceneAudioManager'
import { getPlaybackScope } from '@/lib/navigation'

const LEAVE_FADE_SECONDS = 2

/** Screens laid out across both open pages; every other screen is a single page. */
function isSpread(pathname: string): boolean {
  return pathname === '/' || /\/scenes\/[^/]+\/active$/.test(pathname)
}

export function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (location.pathname !== '/') {
      homePreview.stop()
    }
    if (!location.pathname.startsWith('/library')) {
      audioPreview.stop()
    }
  }, [location.pathname])

  const playbackScope = getPlaybackScope(location.pathname)
  useEffect(() => {
    return () => {
      peekSharedSceneAudioManager()?.stopAll(LEAVE_FADE_SECONDS)
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'none'
      }
    }
  }, [playbackScope])

  // Counts page turns, so the leaf only swings over when the screen changes.
  const [pageTurns, setPageTurns] = useState(0)
  const shownPath = useRef(location.pathname)

  useEffect(() => {
    if (shownPath.current !== location.pathname) {
      shownPath.current = location.pathname
      setPageTurns((turns) => turns + 1)
    }
  }, [location.pathname])

  const handleNavigate = () => {
    homePreview.stop()
    setSidebarOpen(false)
  }

  return (
    <div className="gm-app flex min-h-screen w-full">
      <InkSheet />
      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-40 bg-[#020c0f]/70 max-lg:block lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <Sidebar
        open={sidebarOpen}
        onNavigate={handleNavigate}
        onClose={() => setSidebarOpen(false)}
      />

      {!sidebarOpen ? (
        <div
          data-mobile-top-bar
          className="fixed inset-x-0 top-0 z-[60] flex h-14 items-center gap-1 bg-[#041418]/95 px-3 lg:hidden"
        >
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Open menu"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </Button>
          <span className="font-serif text-lg font-semibold" aria-hidden="true">
            Arcanum Audio
          </span>
        </div>
      ) : null}

      <div className="gm-book max-lg:mx-2 max-lg:mb-4 max-lg:mt-16" data-spread={isSpread(location.pathname)}>
        <BookFrame spread={isSpread(location.pathname)} />
        <main
          key={location.pathname}
          className="gm-page min-w-0 flex-1 overflow-x-hidden overflow-y-auto aa-screen-enter px-4 pb-4 pt-14 sm:px-6 sm:pb-6 lg:p-6"
        >
          <Outlet />
        </main>
        {pageTurns > 0 ? <div key={pageTurns} className="gm-turning-leaf" aria-hidden="true" /> : null}
      </div>
    </div>
  )
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
}) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h2 className="gm-title break-words font-serif text-[clamp(2.4rem,4.2vw,4.25rem)] font-semibold leading-none tracking-[-0.012em] text-[#e6fff9]">
          {title}
        </h2>
        {subtitle ? <p className="mt-3 text-muted">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  )
}

export function ScreenLandmark({
  screenName,
  children,
  className,
  ...props
}: {
  screenName: string
  children: ReactNode
  className?: string
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      aria-label={screenName}
      data-screen={screenName}
      className={cn('w-full max-w-none', className)}
      {...props}
    >
      {children}
    </section>
  )
}
