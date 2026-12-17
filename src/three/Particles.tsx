import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { AdditiveBlending, BufferAttribute, BufferGeometry, type Points } from 'three'
import { sceneState } from './sceneState'
import { rig } from './rig'

/** Small deterministic PRNG so the layout is stable between renders. */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Drifting dust that gives the scene depth. Count is reduced on low-power devices. */
export function Particles({
  count,
  color,
  motion,
}: {
  count: number
  color: string
  motion: number
}) {
  const ref = useRef<Points>(null)

  const geometry = useMemo(() => {
    const rand = mulberry32(1337)
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 30
      positions[i * 3 + 1] = (rand() - 0.5) * 22
      positions[i * 3 + 2] = -10 + rand() * 14
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(positions, 3))
    return g
  }, [count])

  useFrame((_, delta) => {
    const p = ref.current
    if (!p) return
    p.rotation.y += delta * 0.012 * motion
    p.position.x = -rig.mx * 0.8
    p.position.y = sceneState.stage * 0.9 - rig.my * 0.5
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.04}
        sizeAttenuation
        color={color}
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  )
}
