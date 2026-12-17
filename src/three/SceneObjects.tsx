import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import type { Tier } from '../hooks/usePerformanceTier'
import { Core } from './Core'
import { Orbiters } from './Orbiters'
import type { Palette } from './palette'
import { rig } from './rig'
import { SkillRing } from './SkillRing'

interface Props {
  quality: Tier
  palette: Palette
  motion: number
  orbiterCount: number
  shadows: boolean
  isDark: boolean
}

/** Everything that travels together through the page: core, orbiters, skill ring, shadow catcher. */
export function SceneObjects({ quality, palette, motion, orbiterCount, shadows, isDark }: Props) {
  const group = useRef<Group>(null)

  useFrame(() => {
    const g = group.current
    if (!g) return
    g.position.set(rig.x, rig.y, 0)
    g.scale.setScalar(rig.scale)
    g.rotation.y = rig.spin * 0.35 + rig.mx * 0.35
    g.rotation.x = -rig.my * 0.15
  })

  return (
    <group ref={group}>
      <Core palette={palette} motion={motion} quality={quality} />
      <Orbiters palette={palette} motion={motion} count={orbiterCount} />
      <SkillRing palette={palette} motion={motion} />
      {shadows && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]} receiveShadow>
          <planeGeometry args={[30, 30]} />
          <shadowMaterial transparent opacity={isDark ? 0.5 : 0.25} />
        </mesh>
      )}
    </group>
  )
}
