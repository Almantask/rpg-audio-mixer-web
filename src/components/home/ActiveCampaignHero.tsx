import { Play } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import type { Campaign, Session } from '@/types/campaign'
import { Button } from '@/components/ui/button'
import { Frontispiece } from '@/components/grimoire/Landscape'
import { formatSessionContextLabel } from '@/lib/sessionTitle'

interface ActiveCampaignHeroProps {
  campaign?: Campaign
  session?: Session
  empty?: boolean
}

function sessionSubtitle(session: Session): string {
  if (session.description?.trim()) {
    return `Session ${session.number}: ${session.description.trim()}`
  }
  return formatSessionContextLabel(session)
}

/** The illustration on the left page: the campaign's cover art, or the party at the gate. */
function FrontPage({ coverArtUrl }: { coverArtUrl?: string }) {
  return (
    <>
      <div className="gm-front" aria-hidden="true">
        {coverArtUrl ? (
          <div
            data-hero-cover
            className="gm-front-cover"
            style={{ backgroundImage: `url(${coverArtUrl})` }}
          />
        ) : (
          <Frontispiece />
        )}
      </div>
      <div className="gm-gutter" aria-hidden="true" />
    </>
  )
}

export function ActiveCampaignHero({ campaign, session, empty = false }: ActiveCampaignHeroProps) {
  const navigate = useNavigate()

  if (empty || !campaign) {
    return (
      <section aria-label="Active Campaigns">
        <FrontPage />
        <h2 className="sr-only">Active Campaigns</h2>
        <div data-testid="active-campaign-hero" aria-label="Active campaign hero" className="gm-lede">
          <p className="gm-title font-serif text-5xl font-semibold leading-none text-[#e6fff9]">
            Create your first campaign
          </p>
          <Button asChild className="gm-resume mt-8 w-full min-h-11 sm:w-auto" data-hero-create-campaign>
            <Link to="/campaigns">Create your first campaign</Link>
          </Button>
        </div>
      </section>
    )
  }

  const handleResume = () => {
    const hero = document.querySelector('[data-testid="active-campaign-hero"]')
    hero?.setAttribute('data-hero-expanding', 'true')
    window.setTimeout(() => {
      navigate(`/campaigns/${campaign.id}/sessions`)
    }, 150)
  }

  return (
    <section aria-label="Active Campaigns">
      <FrontPage coverArtUrl={campaign.coverArtUrl} />
      <h2 className="sr-only">Active Campaigns</h2>
      <div
        data-testid="active-campaign-hero"
        data-hero-campaign={campaign.name}
        aria-label="Active campaign hero"
        className="gm-lede"
      >
        <p className="text-lg text-muted">Continue session</p>
        <h3 className="gm-title mt-1 break-words font-serif text-[clamp(2.75rem,5.6vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.018em] text-[#e6fff9]">
          {campaign.name}
        </h3>
        {session ? (
          <p className="mt-4 font-serif text-2xl font-semibold" data-hero-session-subtitle>
            {sessionSubtitle(session)}
          </p>
        ) : null}
        <Button
          type="button"
          data-hero-resume
          aria-label="Resume"
          className="gm-resume mt-6 min-h-11 w-full min-w-[7rem] sm:w-auto"
          onClick={handleResume}
        >
          <Play className="h-5 w-5 fill-current" aria-hidden="true" />
          Resume
        </Button>
      </div>
    </section>
  )
}
