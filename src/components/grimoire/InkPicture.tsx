import { INKS } from './art/inks'
import { SHARED_DEFS } from './art/defs'
import { PAGE_CLIP } from './bookShape'

const ALL_DEFS = SHARED_DEFS + PAGE_CLIP
const ALL_INKS = Object.entries(INKS)
  .map(([id, ink]) => `<g id="ink-${id}">${ink.draw()}</g>`)
  .join('')

/** Hidden sheet that holds every drawing once; pictures point at it with <use>. */
export function InkSheet() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs dangerouslySetInnerHTML={{ __html: ALL_DEFS }} />
      <g dangerouslySetInnerHTML={{ __html: ALL_INKS }} />
    </svg>
  )
}

const NOTES = [
  { note: 'n1', x: '-62px', drift: '-26px', delay: '0.05s' },
  { note: 'n2', x: '26px', drift: '30px', delay: '0.35s' },
  { note: 'n1', x: '-14px', drift: '8px', delay: '0.7s' },
]

/** One sound, drawn in ink. Inside an `.is-lit` parent the ink glows and lifts off the page. */
export function InkPicture({ ink }: { ink: string }) {
  const id = INKS[ink] ? ink : 'note-1'
  const { viewBox, pool } = INKS[id]

  return (
    <span className="gm-pic" aria-hidden="true">
      <span className="gm-pool" style={{ backgroundColor: pool }} />
      <span className="gm-beam" />
      <span className="gm-rings">
        <i />
        <i />
        <i />
      </span>
      {['gm-ink-dry', 'gm-ink-lit'].map((layer) => (
        <svg key={layer} className={`gm-ink ${layer}`} viewBox={viewBox} preserveAspectRatio="xMidYMax meet">
          <g className="gm-shake">
            <use href={`#ink-${id}`} />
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
