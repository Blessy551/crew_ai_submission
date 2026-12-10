import { useState } from 'react'

function detectWebGL() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) return false
    // Release the probe context so it doesn't count against the browser's context limit.
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

/** Detect WebGL once per mount. */
export function useWebGLSupport() {
  const [supported] = useState(detectWebGL)
  return supported
}
