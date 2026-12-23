import type { SVGProps } from 'react'

export function D20Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M22 2.5 39 12v20L22 41.5 5 32V12Z" />
      <path d="M22 11 34 30H10ZM22 2.5V11M39 12 22 11 5 12M39 12 34 30M5 12l5 18M39 32l-5-2M5 32l5-2M22 41.5 34 30M22 41.5 10 30" />
      <text x="22" y="27.5" textAnchor="middle" fill="currentColor" stroke="none" fontSize="12.5" fontWeight="700">
        20
      </text>
    </svg>
  )
}

/** Brush ring behind a play button. */
export function BrushRing() {
  return (
    <svg className="gm-ring" viewBox="0 0 70 70" aria-hidden="true">
      <circle className="gm-ring-disc" cx="35" cy="35" r="27" />
      <path className="gm-ring-stroke" d="M50 8.5C36 1.5 18 5 9.5 19 1 34 6 53 21 61c15 7 33 2 41-13 4-9 4-19 0-27" />
    </svg>
  )
}

const ORBIT_RADII = [92, 97.5, 103, 108.5, 114]
const ORBIT_NOTES = [
  [28, 103],
  [122, 106],
  [196, 98],
  [262, 108],
  [322, 99],
]

/** The turning stave drawn around the middle of the left page. */
export function StaveOrbit() {
  return (
    <svg className="gm-orbit gm-spin" viewBox="0 0 236 236" aria-hidden="true">
      <g>
        {ORBIT_RADII.map((r, i) => (
          <circle
            key={r}
            cx="118"
            cy="118"
            r={r}
            strokeDasharray={`${r * 1.9} ${r * 0.13} ${r * 2.7} ${r * 0.2}`}
            strokeDashoffset={i * 9}
          />
        ))}
        {ORBIT_NOTES.map(([angle, r], i) => {
          const turn = (angle * Math.PI) / 180
          return (
            <use
              key={angle}
              href={`#gm-n${(i % 2) + 1}`}
              x={118 + r * Math.cos(turn) - 10}
              y={118 + r * Math.sin(turn) - 14}
              width="20"
              height="20"
            />
          )
        })}
      </g>
    </svg>
  )
}
