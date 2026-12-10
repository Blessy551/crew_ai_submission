/**
 * Single place to register GSAP plugins. Import gsap / ScrollTrigger from
 * here (not from 'gsap' directly) so plugins are registered exactly once.
 *
 * Phase 1 doesn't use scroll-driven animation yet. Future sections should
 * create their ScrollTriggers inside a gsap.context() scoped to the section
 * ref and revert it on unmount (see useGsapContext in hooks/).
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }
