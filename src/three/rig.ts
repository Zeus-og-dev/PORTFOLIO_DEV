import { MathUtils } from 'three'
import { sceneState } from './sceneState'

/**
 * Scroll "choreography". One keyframe per section; the scene interpolates between them.
 * x / y are fractions of the visible half-width / half-height so the layout works at any aspect.
 */
interface Keyframe {
  x: number
  y: number
  scale: number
  camZ: number
  camY: number
  ring: number
  dim: number
  bloom: number
  spin: number
}

const keyframes: Keyframe[] = [
  // hero – shape sits to the right of the headline
  { x: 0.42, y: 0, scale: 1, camZ: 9, camY: 0, ring: 0, dim: 0, bloom: 0.9, spin: 0 },
  // about – shape moves left, skill orbit ring appears
  {
    x: -0.55,
    y: 0.02,
    scale: 1.0,
    camZ: 8.2,
    camY: 0.3,
    ring: 1,
    dim: 0.08,
    bloom: 1.1,
    spin: 1.3,
  },
  // projects – recedes and dims so cards stay readable
  { x: 0.72, y: 0.4, scale: 0.7, camZ: 10, camY: -0.2, ring: 0.2, dim: 0.5, bloom: 0.6, spin: 2.6 },
  // experience – camera tilts down alongside the timeline
  {
    x: -0.7,
    y: -0.1,
    scale: 0.8,
    camZ: 9.5,
    camY: -0.9,
    ring: 0.1,
    dim: 0.45,
    bloom: 0.6,
    spin: 3.9,
  },
  // contact – glows brighter, settles bottom-left beside the short info card
  {
    x: -0.74,
    y: -0.45,
    scale: 0.7,
    camZ: 8,
    camY: 0.2,
    ring: 0.6,
    dim: 0.25,
    bloom: 1.3,
    spin: 5.2,
  },
]

/** Smoothed, per-frame values read by every 3D object. */
export const rig = {
  x: 0,
  y: 0,
  scale: 1,
  camZ: 9,
  camY: 0,
  ring: 0,
  dim: 0,
  bloom: 0.9,
  spin: 0,
  mx: 0,
  my: 0,
}

const FOV = 45
const smooth = (t: number) => t * t * (3 - 2 * t)
const at = (i: number): Keyframe => keyframes[Math.min(Math.max(i, 0), keyframes.length - 1)]!

export function updateRig(delta: number, width: number, height: number, instant: boolean) {
  const s = MathUtils.clamp(sceneState.stage, 0, keyframes.length - 1)
  const i = Math.min(Math.floor(s), keyframes.length - 2)
  const t = smooth(s - i)
  const a = at(i)
  const b = at(i + 1)
  const mix = (k: keyof Keyframe) => MathUtils.lerp(a[k], b[k], t)

  const narrow = width < 1024 // matches the CSS single-column breakpoint
  const camZ = mix('camZ')
  const halfH = Math.tan(MathUtils.degToRad(FOV / 2)) * camZ
  const halfW = halfH * (width / height)

  const target = {
    x: narrow ? 0 : mix('x') * halfW,
    y: narrow ? halfH * 0.46 : mix('y') * halfH,
    scale: mix('scale') * (narrow ? 0.62 : 1),
    camZ,
    camY: mix('camY'),
    ring: mix('ring'),
    dim: narrow ? Math.max(mix('dim'), 0.4) : mix('dim'),
    bloom: mix('bloom'),
    spin: mix('spin'),
    mx: sceneState.mouseX,
    my: sceneState.mouseY,
  }

  const lambda = instant ? 1000 : 3.5
  ;(Object.keys(target) as (keyof typeof target)[]).forEach((k) => {
    rig[k] = MathUtils.damp(rig[k], target[k], k === 'mx' || k === 'my' ? 2.5 : lambda, delta)
  })
}
