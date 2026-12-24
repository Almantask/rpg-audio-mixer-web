import { memo, useId } from 'react'
import { drawFrontispiece } from './art/frontispiece'
import { GLOW } from './art/sceneKit'
import { useScene } from './drawingStore'

/** The glow takes its colours from the light round it, so every scene carries its own. */
const glow = (id: string) =>
  `<radialGradient id="${id}"><stop offset="0" style="stop-color:var(--h0)"/><stop offset=".25" style="stop-color:var(--h1)" stop-opacity=".8"/>` +
  `<stop offset=".6" style="stop-color:var(--p3)" stop-opacity=".45"/><stop offset="1" style="stop-color:var(--p4)" stop-opacity="0"/></radialGradient>`

/**
 * A torn-edged view into a place. A `.gm-chap` parent supplies its colours through `data-light`,
 * and says whether it is playing and how intensely.
 */
export const Landscape = memo(function Landscape({
  illustration,
  viewBox = '-34 -22 668 256',
}: {
  illustration: string
  viewBox?: string
}) {
  const glowId = `gm-glow-${useId().replace(/\W/g, '')}`
  const scene = useScene(illustration)
  return (
    <div className="gm-scene" aria-hidden="true" data-illustration={illustration}>
      {scene && (
        <svg
          viewBox={viewBox}
          preserveAspectRatio="xMidYMax slice"
          dangerouslySetInnerHTML={{ __html: glow(glowId) + scene.replaceAll(GLOW, `url(#${glowId})`) }}
        />
      )}
    </div>
  )
})

/** The party at the gate, for the title spread. */
export const Frontispiece = memo(function Frontispiece() {
  return <div className="gm-front-art" dangerouslySetInnerHTML={{ __html: drawFrontispiece() }} />
})
