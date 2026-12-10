import { useEffect } from 'react'

/*
 * Pixel arrow, drawn on a grid. o = outline, f = fill, . = transparent.
 * Rendered as an SVG data URI and applied with CSS `cursor`, so the browser
 * moves it natively: no JS on pointermove, no layout work, no lag.
 */
const ARROW = [
  'o',
  'oo',
  'ofo',
  'offo',
  'offfo',
  'offffo',
  'offfffo',
  'offffffo',
  'offfffffo',
  'offfffoooo',
  'offofo',
  'ofo.ofo',
  'oo..ofo',
  '.....ofo',
  '......o',
]

const SCALE = 2 // each grid cell becomes 2x2 CSS px

function arrowSvg(fill, outline) {
  const cols = Math.max(...ARROW.map((r) => r.length))
  const rects = []
  ARROW.forEach((row, y) => {
    ;[...row].forEach((cell, x) => {
      if (cell === '.') return
      rects.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${cell === 'o' ? outline : fill}"/>`)
    })
  })
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${cols * SCALE}" height="${ARROW.length * SCALE}" ` +
    `viewBox="0 0 ${cols} ${ARROW.length}" shape-rendering="crispEdges">${rects.join('')}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 0 0`
}

const FINE_POINTER = '(hover: hover) and (pointer: fine)'

/**
 * Enables the pixel cursor on desktop (fine pointer) only. Touch devices
 * never get the class, so they keep the platform default. Text fields keep
 * the I-beam (see globals.css). Renders nothing.
 */
export default function CustomCursor() {
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--cursor-default', arrowSvg('#E8D9BD', '#191919'))
    // Hover state: same silhouette, sunset-gold fill. Subtle, not a glow.
    root.style.setProperty('--cursor-pointer', arrowSvg('#D8A74F', '#191919'))

    const mql = window.matchMedia(FINE_POINTER)
    const apply = () => root.classList.toggle('has-pixel-cursor', mql.matches)
    apply()
    mql.addEventListener('change', apply)
    return () => {
      mql.removeEventListener('change', apply)
      root.classList.remove('has-pixel-cursor')
    }
  }, [])

  return null
}
