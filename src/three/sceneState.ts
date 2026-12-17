/**
 * Tiny shared, mutable store that bridges the DOM world (scroll, mouse) and the
 * three.js render loop. Reading it inside useFrame avoids React re-renders.
 */
export const sceneState = {
  /** Continuous section index: 0 = hero … 4 = contact (e.g. 1.5 is halfway through about → projects). */
  stage: 0,
  /** Mouse position normalised to -1..1 (y is up). */
  mouseX: 0,
  mouseY: 0,
}

const listeners = new Set<() => void>()

export function subscribeScene(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

export function notifyScene() {
  listeners.forEach((fn) => fn())
}

export function setStage(stage: number) {
  if (stage === sceneState.stage) return
  sceneState.stage = stage
  notifyScene()
}

export function setMouse(x: number, y: number) {
  sceneState.mouseX = x
  sceneState.mouseY = y
  notifyScene()
}
