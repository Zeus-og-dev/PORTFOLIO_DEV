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

export interface GpuInfo {
  supported: boolean
  /** True when WebGL is rendered on the CPU (SwiftShader, llvmpipe, …): continuous animation would be unusable. */
  software: boolean
}

export function probeGpu(): GpuInfo {
  try {
    const canvas = document.createElement('canvas')
    const gl = (canvas.getContext('webgl2') ??
      canvas.getContext('webgl')) as WebGLRenderingContext | null
    if (!gl) return { supported: false, software: false }
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    const software = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return { supported: true, software }
  } catch {
    return { supported: false, software: false }
  }
}
