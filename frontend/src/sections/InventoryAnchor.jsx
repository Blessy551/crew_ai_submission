/**
 * Scroll target for the hero CTA. The full inventory (scroll-driven, GSAP
 * ScrollTrigger) is built in Phase 2; this only reserves the anchor.
 */
export default function InventoryAnchor() {
  return (
    <section
      id="inventory"
      tabIndex={-1}
      aria-labelledby="inventory-heading"
      className="relative flex min-h-[60svh] items-center justify-center bg-oak-deep px-5 py-24 outline-none"
    >
      <div className="text-center">
        <h2 id="inventory-heading" className="pixel-label text-[11px] text-gold">
          The inventory
        </h2>
        <p className="mt-4 text-sand">Phase 2 builds this section.</p>
      </div>
    </section>
  )
}
