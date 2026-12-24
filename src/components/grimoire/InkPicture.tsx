import { SHARED_DEFS } from './art/defs'
import { PAGE_CLIP } from './bookShape'
import { readIllustration } from './catalogue/illustrations'
import { useInk, useSheet } from './drawingStore'
import { accentPlace, packPlaces } from './placing'

const ALL_DEFS = SHARED_DEFS + PAGE_CLIP

/** Hidden sheet that holds every drawing in use once; pictures point at it with <use>. */
export function InkSheet() {
  const sheet = useSheet()
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs dangerouslySetInnerHTML={{ __html: ALL_DEFS }} />
      {sheet.map(({ id, markup }) => (
        <g key={id} id={`ink-${id}`} dangerouslySetInnerHTML={{ __html: markup }} />
      ))}
    </svg>
  )
}

const NOTES = [
  { note: 'n1', x: '-62px', drift: '-26px', delay: '0.05s' },
  { note: 'n2', x: '26px', drift: '30px', delay: '0.35s' },
  { note: 'n1', x: '-14px', drift: '8px', delay: '0.7s' },
]

const EMPTY_WASH = '#2f7f80'
/** An accent colours the wash behind the drawing too. */
const ACCENT_WASH: Record<string, string> = {
  fire: '#a8552c', ice: '#3f8fb0', lightning: '#4f62c4', poison: '#6f9a35', holy: '#a8924a', shadow: '#3a3560',
  ghostly: '#5f86a0', arcane: '#7f5fc0', wet: '#22708f', bloody: '#8a3340', swarm: '#6b6a4a', broken: '#7a5a4e',
}

/** One sound, drawn in ink. Inside an `.is-lit` parent the ink glows and lifts off the page. */
export function InkPicture({ ink: illustrationId }: { ink: string }) {
  const ink = useInk(illustrationId)
  const accent = readIllustration(illustrationId).accent ?? ''

  return (
    <span className="gm-pic" aria-hidden="true" data-illustration={illustrationId}>
      <span className="gm-pool" style={{ backgroundColor: ACCENT_WASH[accent] ?? ink?.art.pool ?? EMPTY_WASH }} />
      <span className="gm-beam" />
      <span className="gm-rings">
        <i />
        <i />
        <i />
      </span>
      {ink &&
        ['gm-ink-dry', 'gm-ink-lit'].map((layer) => (
          <svg key={layer} className={`gm-ink ${layer}`} viewBox={ink.art.viewBox} preserveAspectRatio="xMidYMax meet">
            <g className="gm-shake">
              {(accent === 'swarm' ? packPlaces(ink.art.viewBox) : [undefined]).map((place) => (
                <use key={place ?? ''} href={`#ink-${ink.drawing}`} transform={place} />
              ))}
              {ink.accent && <use href={`#ink-${ink.accent}`} transform={accentPlace(ink.art.viewBox)} />}
            </g>
          </svg>
        ))}
      <span className="gm-notes">
        {NOTES.map(({ note, x, drift, delay }) => (
          <svg
            key={x}
            viewBox="0 0 24 24"
            style={{ '--x': x, '--dx': drift, '--d': delay } as React.CSSProperties}
          >
            <use href={`#gm-${note}`} />
          </svg>
        ))}
      </span>
    </span>
  )
}
