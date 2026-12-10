import { useLayoutEffect } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Run GSAP / ScrollTrigger setup scoped to a section, and clean it up on
 * unmount. `setup` receives { reducedMotion } so sections can choose a
 * static layout instead of scroll-scrubbed motion.
 *
 * Usage (future sections):
 *   const ref = useRef(null)
 *   useGsapContext(ref, ({ reducedMotion }) => {
 *     if (reducedMotion) return
 *     gsap.from('.item', { scrollTrigger: { trigger: ref.current, scrub: true }, y: 40 })
 *   })
 */
export function useGsapContext(scopeRef, setup, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined
    const ctx = gsap.context(() => setup({ reducedMotion: prefersReducedMotion() }), scopeRef)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
