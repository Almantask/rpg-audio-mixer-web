import { memo } from 'react'
import { drawFrontispiece } from './art/frontispiece'
import { LANDSCAPES } from './art/landscapes'
import type { Place } from './placeFor'

/** A torn-edged view into a place. A `.gm-chap` parent supplies its colours, light and intensity. */
export const Landscape = memo(function Landscape({
  place,
  viewBox = '-34 -22 668 256',
}: {
  place: Place
  viewBox?: string
}) {
  return (
    <div className="gm-scene" aria-hidden="true">
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMax slice"
        dangerouslySetInnerHTML={{ __html: LANDSCAPES[place]() }}
      />
    </div>
  )
})

/** The party at the gate, for the title spread. */
export const Frontispiece = memo(function Frontispiece() {
  return <div className="gm-front-art" dangerouslySetInnerHTML={{ __html: drawFrontispiece() }} />
})
