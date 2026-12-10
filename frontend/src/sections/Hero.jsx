import { useLayoutEffect, useRef } from 'react'
import { animate, createTimeline, stagger } from 'animejs'
import { ArrowDown } from 'lucide-react'
import MeadowBackground from '../components/effects/MeadowBackground'
import Navbar from '../components/layout/Navbar'
import Hotbar from '../components/inventory/Hotbar'
import { prefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const HEADLINE = ['A little world.', 'A lot of intelligence.']

function scrollToInventory(event) {
  const target = document.getElementById('inventory')
  if (!target) return
  event.preventDefault()
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  // Move focus for keyboard and screen reader users without a second jump.
  target.focus({ preventScroll: true })
}

export default function Hero() {
  const rootRef = useRef(null)

  // Entrance: headline lines, then copy + CTA, then hotbar. ~1.3s total and
  // nothing is blocked while it runs. Skipped entirely for reduced motion.
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return undefined

    const q = (sel) => root.querySelectorAll(sel)
    const lines = q('[data-anim="headline-line"]')
    const copy = q('[data-anim="copy"]')
    const hotbarParts = q('[data-anim^="hotbar-"]:not([data-anim="hotbar-slot"])')
    const slots = q('[data-anim="hotbar-slot"]')

    const tl = createTimeline({ defaults: { ease: 'outQuart' } })
      .add(lines, { opacity: [0, 1], translateY: ['0.6em', 0], duration: 700, delay: stagger(140) }, 100)
      .add(copy, { opacity: [0, 1], translateY: [12, 0], duration: 600, delay: stagger(120) }, 450)
      .add(hotbarParts, { opacity: [0, 1], translateY: [16, 0], duration: 500 }, 650)
      .add(slots, { opacity: [0, 1], duration: 260, delay: stagger(35) }, 750)

    return () => {
      tl.pause()
      // Ensure nothing is left half-hidden if we unmount mid-animation (e.g. StrictMode).
      animate([...lines, ...copy, ...hotbarParts, ...slots], { opacity: 1, translateY: 0, duration: 0 })
    }
  }, [])

  return (
    <section
      id="top"
      ref={rootRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex h-[100svh] min-h-[560px] w-full flex-col overflow-hidden"
    >
      <MeadowBackground />

      {/* Readability scrim: top for the nav, bottom for the hotbar. Never blocks the meadow's pointer input. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[var(--z-overlay)]"
        style={{
          background:
            'linear-gradient(180deg, rgb(25 25 25 / 0.55) 0%, rgb(25 25 25 / 0) 28%, rgb(25 25 25 / 0) 62%, rgb(25 25 25 / 0.6) 100%)',
        }}
      />

      <div className="pointer-events-none relative z-[var(--z-content)] flex h-full flex-col">
        <Navbar />

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 sm:px-8">
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.25rem,7vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.02em] text-parchment uppercase [text-shadow:4px_4px_0_rgb(25_25_25/0.55)]"
          >
            {HEADLINE.map((line) => (
              <span key={line} data-anim="headline-line" className="block">
                {line}
              </span>
            ))}
          </h1>

          <p
            data-anim="copy"
            className="mt-6 max-w-[38ch] text-base leading-relaxed text-parchment/90 sm:text-lg [text-shadow:0_1px_12px_rgb(25_25_25/0.6)]"
          >
            Ten specialised AI workflows, built with CrewAI and brought together in one ecosystem.
          </p>

          <div data-anim="copy" className="mt-8">
            <a href="#inventory" onClick={scrollToInventory} className="pixel-button pointer-events-auto no-underline">
              Explore the inventory
              <ArrowDown aria-hidden="true" size={14} strokeWidth={3} />
            </a>
          </div>
        </div>

        <div className="flex justify-center px-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-8">
          <Hotbar />
        </div>
      </div>
    </section>
  )
}
