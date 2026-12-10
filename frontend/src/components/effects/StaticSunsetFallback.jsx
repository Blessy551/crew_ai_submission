/**
 * Static backdrop used only when WebGL is unavailable, the Originkit meadow
 * fails at runtime, or while its chunk is still loading. It is deliberately
 * plain (sky + stepped horizon); it is NOT a stand-in for the meadow.
 */
export default function StaticSunsetFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #2a2340 0%, #6b4a5e 38%, #c9845a 62%, #d8a74f 74%, #e8d9bd 82%)',
        }}
      />
      <svg
        className="absolute inset-x-0 bottom-0 h-[28%] w-full"
        viewBox="0 0 64 16"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
      >
        <path
          fill="#2f5a3a"
          d="M0 6h6v-1h5v2h7v-2h6v-1h8v2h6v-1h7v2h6v-2h7v1h6V16H0z"
        />
        <rect y="10" width="64" height="6" fill="#382a20" />
        <rect y="9" width="64" height="1" fill="#42b883" opacity=".6" />
      </svg>
    </div>
  )
}
