import { pageOutline } from './bookShape'

const SHEETS = [6, 5, 4, 3, 2, 1]
const CORNERS = ['tl', 'tr', 'bl', 'br']
const MOTES = Array.from({ length: 14 }, (_, i) => ({
  left: `${38 + ((i * 29) % 26)}%`,
  top: `${40 + ((i * 17) % 50)}%`,
  size: 4 + ((i * 7) % 7),
  drift: `${((i * 31) % 90) - 45}px`,
  time: `${9 + ((i * 5) % 8)}s`,
  delay: `${-(i * 1.7).toFixed(1)}s`,
}))

function HalfSpread({ fill }: { fill: string }) {
  return (
    <>
      {SHEETS.map((depth) => (
        <path
          key={depth}
          d={pageOutline(depth)}
          fill={depth % 2 ? '#2e6c6f' : '#0f3a3f'}
          stroke="#04171b"
          strokeWidth=".8"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path d={pageOutline(0)} fill={`url(#gm-${fill})`} />
      <path d={pageOutline(0)} fill="url(#gm-fall)" />
    </>
  )
}

/** The physical book behind every screen: an open spread, or one page beside the spine. */
export function BookFrame({ spread }: { spread: boolean }) {
  return (
    <div className="gm-frame" aria-hidden="true">
      <div className="gm-cover">
        {CORNERS.map((corner) => (
          <svg key={corner} className={`gm-corner gm-corner-${corner}`}>
            <use href="#gm-fit" />
          </svg>
        ))}
      </div>
      {spread ? (
        <svg className="gm-sheets" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <HalfSpread fill="pgL" />
          <g transform="translate(1000 0) scale(-1 1)">
            <HalfSpread fill="pgRm" />
          </g>
        </svg>
      ) : null}
      <div className="gm-onepage" />
      <div className="gm-vellum" />
      <div className="gm-aura" />
      {spread ? (
        <div className="gm-motes">
          {MOTES.map((mote) => (
            <span
              key={mote.delay}
              style={
                {
                  left: mote.left,
                  top: mote.top,
                  width: mote.size,
                  height: mote.size,
                  '--dx': mote.drift,
                  '--t': mote.time,
                  '--d': mote.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}
