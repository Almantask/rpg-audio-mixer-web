/** Outline of the left page on a 1000 x 1000 field; `depth` steps outwards for the sheets below it. */
export function pageOutline(depth: number): string {
  const x = 14 - depth * 2.3
  const y = depth * 3.1
  return `M500 ${27 + y * 0.2} C480 9 424 4 334 6 C220 8 90 12 ${x} ${16 + y * 0.3} L${x} ${968 + y} C120 ${961 + y} 250 ${953 + y} 350 ${956 + y} C436 ${959 + y} 482 ${968 + y} 500 ${982 + y * 0.25}Z`
}

/** Clips the title illustration to the two open pages. */
export const PAGE_CLIP = `<clipPath id="gm-pageclip" clipPathUnits="objectBoundingBox"><path transform="scale(.001)" d="${pageOutline(0)}"/><path transform="translate(1 0) scale(-.001 .001)" d="${pageOutline(0)}"/></clipPath>`
