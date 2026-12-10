import { Component, Suspense, lazy } from 'react'
import { useWebGLSupport } from '../../hooks/useWebGLSupport'
import StaticSunsetFallback from './StaticSunsetFallback'

/*
 * Originkit "Still Sunset Meadow" mount point.
 *
 * The component is installed with:
 *   bunx --bun originkit@latest add still-sunset-meadow
 * which writes it somewhere under src/components/. We locate it with a glob
 * so the build stays green before it is installed, and load it lazily so
 * Three.js is split out of the main bundle and never blocks first paint.
 *
 * TODO(originkit): once the component is in the repo, replace the glob with
 * an explicit import after inspecting its exports and props.
 */
const meadowModules = import.meta.glob([
  '/src/components/**/still-sunset-meadow*.{jsx,tsx,js,ts}',
  '/src/components/**/still-sunset-meadow/index.{jsx,tsx,js,ts}',
  '!/src/components/effects/**',
])

const meadowLoader = Object.values(meadowModules)[0]

const OriginkitMeadow = meadowLoader
  ? lazy(() =>
      meadowLoader().then((mod) => ({
        default: mod.default ?? Object.values(mod).find((v) => typeof v === 'function'),
      })),
    )
  : null

/** Falls back to the static backdrop if the WebGL scene throws at runtime. */
class MeadowErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error('[MeadowBackground] Originkit meadow failed; showing static fallback.', error)
  }

  render() {
    return this.state.failed ? <StaticSunsetFallback /> : this.props.children
  }
}

export default function MeadowBackground() {
  const webgl = useWebGLSupport()

  return (
    <div className="absolute inset-0 z-[var(--z-background)] overflow-hidden">
      {OriginkitMeadow && webgl ? (
        <MeadowErrorBoundary>
          <Suspense fallback={<StaticSunsetFallback />}>
            <div className="absolute inset-0 [&_canvas]:block [&_canvas]:h-full [&_canvas]:w-full">
              <OriginkitMeadow />
            </div>
          </Suspense>
        </MeadowErrorBoundary>
      ) : (
        <StaticSunsetFallback />
      )}

      {import.meta.env.DEV && !OriginkitMeadow && (
        <p className="pixel-label absolute bottom-3 left-3 hidden sm:block z-[var(--z-content)] bg-obsidian/80 px-2 py-1 text-[8px] text-gold">
          Dev: Originkit meadow not installed, static fallback shown
        </p>
      )}
    </div>
  )
}
