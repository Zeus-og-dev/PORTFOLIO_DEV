export type Tier = 'high' | 'low'

interface NavigatorExtras extends Navigator {
  deviceMemory?: number
  connection?: { saveData?: boolean }
}

/**
 * Cheap, synchronous device heuristic. "low" = touch devices, small screens,
 * weak CPUs / little memory, or data-saver mode → lighter 3D scene.
 */
export function detectTier(): Tier {
  const nav = navigator as NavigatorExtras
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const small = window.innerWidth < 768
  const weakCpu = (nav.hardwareConcurrency ?? 8) <= 2
  const lowMemory = (nav.deviceMemory ?? 8) <= 2
  const saveData = nav.connection?.saveData === true
  return coarse || small || weakCpu || lowMemory || saveData ? 'low' : 'high'
}

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}
