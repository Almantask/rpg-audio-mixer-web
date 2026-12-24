import { ImagePlus, Pencil, Plus, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { Session } from '@/types/campaign'
import { formatSessionDate } from '@/lib/dateFormat'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { HeroCardSurface } from '@/components/shared/HeroCardSurface'
import { illustratePlace } from '@/components/grimoire/catalogue/illustrations'
import { SwipeToDelete } from '@/components/shared/SwipeToDelete'

interface SessionCardProps {
  session: Session
  campaignId: string
  showLastActive: boolean
  onEdit: () => void
  onDelete: () => void
  onOpen: () => void
}

export function SessionCard({
  session,
  campaignId,
  showLastActive,
  onEdit,
  onDelete,
  onOpen,
}: SessionCardProps) {
  const navigate = useNavigate()
  const sessionLabel = `Session ${session.number}`

  const handleOpen = () => {
    onOpen()
    navigate(`/campaigns/${campaignId}/sessions/${session.id}/scenes`)
  }

  return (
    <SwipeToDelete onSwipeDelete={onDelete}>
      <HeroCardSurface
        data-session-card={sessionLabel}
        coverArtUrl={session.coverArtUrl}
        illustration={illustratePlace(session.description ?? '')}
        coverProps={{ 'data-session-cover': sessionLabel }}
      >
        <div className="flex h-full min-h-[9.5rem] w-full min-w-0 flex-col justify-end gap-4 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
          <button
            type="button"
            className="min-w-0 flex-1 text-left"
            data-session-body={sessionLabel}
            onClick={handleOpen}
          >
            <div className="flex flex-wrap items-center gap-2">
              <p
                className="text-sm text-muted"
                data-session-number={sessionLabel}
              >
                {sessionLabel}
              </p>
              {showLastActive ? (
                <Badge data-last-active={sessionLabel}>Last Active</Badge>
              ) : null}
            </div>
            <h3
              className="mt-1 break-words font-serif text-3xl font-semibold leading-tight text-gold"
              data-session-name={sessionLabel}
            >
              {session.name}
            </h3>
            <p
              className="mt-2 text-sm text-muted sm:text-base"
              data-session-metadata={sessionLabel}
            >
              {formatSessionDate(session.date)} · {session.sceneCount} Scenes
            </p>
            {session.description ? (
              <p
                className="mt-2 line-clamp-2 text-sm italic text-muted"
                data-session-description={sessionLabel}
              >
                {session.description}
              </p>
            ) : null}
          </button>

          <div className="flex w-full shrink-0 items-center gap-1 sm:w-auto sm:justify-end">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Edit ${sessionLabel}`}
              data-edit-session={sessionLabel}
              onClick={(event) => {
                event.stopPropagation()
                onEdit()
              }}
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Delete ${sessionLabel}`}
              data-delete-session={sessionLabel}
              onClick={(event) => {
                event.stopPropagation()
                onDelete()
              }}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </HeroCardSurface>
    </SwipeToDelete>
  )
}

export function AddNewSessionCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label="Add New Session"
      data-testid="add-new-session-card"
      className="gm-blank w-full p-6 text-center"
      onClick={onClick}
    >
      <Plus className="h-6 w-6" aria-hidden="true" />
      <span>Add New Session</span>
    </button>
  )
}

export function SessionsEmptyState() {
  return (
    <div className="col-span-full mb-4 text-center" data-testid="sessions-empty-state">
      <p className="text-muted">No sessions yet — add your first play night.</p>
    </div>
  )
}

export function SessionCardSkeleton() {
  return (
    <Card
      aria-label="Loading session"
      data-testid="session-skeleton"
      className="min-h-[9.5rem] overflow-hidden border-gold/25 "
    >
      <CardContent className="flex min-h-[9.5rem] flex-col justify-end space-y-3 p-5">
        <div className="h-3 w-24 animate-pulse rounded bg-white/10" />
        <div className="h-7 w-1/2 animate-pulse rounded bg-white/10" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-white/10" />
      </CardContent>
    </Card>
  )
}

export function CampaignHeroBanner({
  coverArtUrl,
  campaignName,
  description,
  onEdit,
}: {
  coverArtUrl?: string
  campaignName: string
  description?: string
  onEdit: () => void
}) {
  return (
    <div
      aria-label="Campaign hero banner"
      data-testid="campaign-hero-banner"
      className="mb-8 space-y-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          {description?.trim() ? (
            <p className="text-sm text-muted" data-campaign-sessions-description>
              {description}
            </p>
          ) : (
            <button
              type="button"
              className="text-left text-sm text-muted/80 underline-offset-2 hover:text-parchment hover:underline"
              onClick={onEdit}
              data-campaign-sessions-add-description
            >
              Add a description
            </button>
          )}
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Edit ${campaignName}`}
          data-edit-campaign-sessions={campaignName}
          onClick={onEdit}
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      {coverArtUrl ? (
        <button
          type="button"
          aria-label={`Change cover art for ${campaignName}`}
          data-campaign-cover-art={campaignName}
          className="gm-cover-art block w-full overflow-hidden"
          onClick={onEdit}
        >
          <img
            src={coverArtUrl}
            alt={`${campaignName} cover art`}
            className="h-56 w-full object-cover"
          />
        </button>
      ) : (
        <button
          type="button"
          aria-label="Add cover art"
          data-add-campaign-cover-art
          className="gm-blank h-28 w-full"
          onClick={onEdit}
        >
          <ImagePlus className="h-7 w-7" aria-hidden="true" />
          <span>Add cover art</span>
        </button>
      )}
    </div>
  )
}
