import { GitBranch } from 'lucide-react'
import { site } from '../../data/site'

function BlockMark() {
  // Tiny grass block, drawn on a 8x8 grid.
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 8 8"
      shapeRendering="crispEdges"
      className="flex-none"
    >
      <rect width="8" height="8" fill="#49372A" />
      <rect width="8" height="3" fill="#42B883" />
      <rect y="3" width="2" height="1" fill="#42B883" />
      <rect x="5" y="3" width="1" height="1" fill="#42B883" />
      <rect x="3" y="5" width="1" height="1" fill="#382A20" />
      <rect x="6" y="6" width="1" height="1" fill="#382A20" />
      <rect x="1" y="6" width="1" height="1" fill="#382A20" />
    </svg>
  )
}

export default function Navbar() {
  return (
    <header className="pointer-events-none relative z-[var(--z-nav)] w-full">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-start justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7"
      >
        <a
          href="#top"
          className="pointer-events-auto flex flex-col gap-2 text-parchment no-underline"
        >
          <span className="flex items-center gap-3">
            <BlockMark />
            <span className="pixel-label whitespace-nowrap text-[10px] sm:text-[11px]">{site.name}</span>
          </span>
          <span className="pixel-label whitespace-nowrap pl-8 text-[8px] text-sand">{site.tagline}</span>
        </a>

        <a
          href={site.githubUrl}
          className="pointer-events-auto pixel-label flex flex-none items-center gap-2 bg-obsidian/70 px-3 py-2 text-[9px] text-parchment no-underline transition-colors duration-[var(--duration-fast)] hover:text-gold"
          {...(site.githubUrl.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          <GitBranch aria-hidden="true" size={14} strokeWidth={2.5} />
          <span className="sr-only sm:not-sr-only">GitHub</span>
        </a>
      </nav>
    </header>
  )
}
