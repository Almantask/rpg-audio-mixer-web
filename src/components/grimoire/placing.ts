const boxOf = (viewBox: string) => viewBox.split(' ').map(Number)

/** Accents are drawn on a 160 x 160 field and scaled to the drawing they join. */
export function accentPlace(viewBox: string) {
  const [left, top, width, height] = boxOf(viewBox)
  const size = height / 160
  return `translate(${left + (width - 160 * size) / 2} ${top}) scale(${size})`
}

/** Where a pack or a horde stands: two behind, one in front. */
export function packPlaces(viewBox: string) {
  const [left, top, width, height] = boxOf(viewBox)
  const place = (x: number, base: number, size: number) =>
    `translate(${left + x * width - (left + width / 2) * size} ${top + base * height - (top + height) * size}) scale(${size})`
  return [place(0.24, 0.66, 0.56), place(0.76, 0.66, 0.56), place(0.5, 1, 0.74)]
}
