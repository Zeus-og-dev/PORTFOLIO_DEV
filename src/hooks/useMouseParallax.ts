import { useEffect } from 'react'
import { setMouse } from '../three/sceneState'

/** Feeds normalised pointer coordinates to the 3D scene (window-level, since the canvas is behind the page). */
export function useMouseParallax(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const onMove = (e: PointerEvent) => {
      setMouse((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled])
}
