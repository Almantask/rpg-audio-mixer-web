import type { ReactNode } from 'react'
import {
  BookOpen,
  Castle,
  Frame,
  Music,
  Pause,
  Play,
  ScrollText,
  Trash2,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { SIDEBAR_ITEMS, SIDEBAR_ROUTES, type SidebarItem } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { useSidebarHighlight } from '@/hooks/useSidebarHighlight'
import { useStillMotion } from '@/components/grimoire/useStillMotion'

const ICONS: Record<SidebarItem, ReactNode> = {
  Home: <Castle className="h-5 w-5 shrink-0" aria-hidden="true" />,
  Campaigns: <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />,
  Scenes: <Frame className="h-5 w-5 shrink-0" aria-hidden="true" />,
  Library: <Music className="h-5 w-5 shrink-0" aria-hidden="true" />,
  Credits: <ScrollText className="h-5 w-5 shrink-0" aria-hidden="true" />,
  Trash: <Trash2 className="h-5 w-5 shrink-0" aria-hidden="true" />,
}

/** Tab colours, left to right. */
const TAB_COLORS: Record<SidebarItem, [string, string]> = {
  Home: ['#2a7f80', '#1b5c60'],
  Campaigns: ['#28698a', '#1b4b63'],
  Scenes: ['#2a7f80', '#1b5c60'],
  Library: ['#4a5a94', '#323f6d'],
  Credits: ['#6b5a8c', '#483d63'],
  Trash: ['#4a6468', '#30464a'],
}

interface SidebarProps {
  open: boolean
  onNavigate?: () => void
  onClose?: () => void
}

export function Sidebar({ open, onNavigate, onClose }: SidebarProps) {
  const activeItem = useSidebarHighlight()
  const { still, toggleStill } = useStillMotion()

  return (
    <aside
      aria-label="Primary"
      data-testid="sidebar"
      data-sidebar-open={open ? 'true' : 'false'}
      className={cn(
        'gm-desk flex h-full w-64 shrink-0 flex-col bg-[#06191d] pr-0 transition-transform duration-200',
        'fixed inset-y-0 left-0 z-50 max-lg:transition-transform',
        open ? 'max-lg:translate-x-0' : 'max-lg:-translate-x-full',
        'lg:translate-x-0',
      )}
    >
      <div className="flex items-start gap-3 px-4 pb-2 pt-5 lg:flex-col lg:gap-1 lg:px-0 lg:pl-4 lg:pt-0 min-[1240px]:lg:pl-5">
        <img
          src={`${import.meta.env.BASE_URL}logo3.png`}
          alt=""
          width={84}
          height={77}
          className="h-14 w-auto shrink-0 mix-blend-lighten contrast-[1.55] lg:-ml-2 lg:h-[84px]"
          data-brand-logo
        />
        <div className="min-w-0 flex-1">
          <h1 className="font-serif text-xl font-semibold leading-[1.02] text-parchment lg:max-w-[6em]">
            Arcanum Audio
          </h1>
          <p className="mt-1 text-xs text-muted lg:sr-only">Session desk</p>
        </div>
        {open ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Close menu"
            className="shrink-0 lg:hidden"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>
        ) : null}
      </div>

      <nav className="flex flex-1 flex-col items-end gap-[7px] pt-6" aria-label="Main navigation">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = activeItem === item

          return (
            <Link
              key={item}
              to={SIDEBAR_ROUTES[item]}
              onClick={onNavigate}
              aria-current={isActive ? 'page' : undefined}
              data-sidebar-item={item}
              data-active={isActive ? 'true' : 'false'}
              className="gm-tab max-lg:w-[88%]"
              style={
                {
                  '--t1': TAB_COLORS[item][0],
                  '--t2': TAB_COLORS[item][1],
                } as React.CSSProperties
              }
            >
              {ICONS[item]}
              <span>{item}</span>
            </Link>
          )
        })}
      </nav>

      <button
        type="button"
        data-motion-toggle
        className="flex min-h-11 items-center gap-2 px-4 pb-3 text-left text-xs leading-none text-muted hover:text-parchment lg:pb-0 min-[1240px]:lg:pl-5"
        onClick={toggleStill}
      >
        {still ? (
          <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        {still ? 'Play motion' : 'Pause motion'}
      </button>
    </aside>
  )
}
