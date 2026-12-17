import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import { skills } from '../data/skills'
import type { Palette } from './palette'
import { rig } from './rig'

const RADIUS = 2.9

/** A tilted ring of glowing nodes (one per skill) that fades in around the About section. */
export function SkillRing({ palette, motion }: { palette: Palette; motion: number }) {
  const ring = useRef<Group>(null)

  useFrame((_, delta) => {
    const g = ring.current
    if (!g) return
    g.rotation.y += delta * 0.35 * motion
    g.scale.setScalar(Math.max(0.0001, rig.ring))
    g.visible = rig.ring > 0.02
  })

  return (
    <group rotation={[0.5, 0, -0.25]}>
      <group ref={ring}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[RADIUS, 0.012, 8, 120]} />
          <meshBasicMaterial color={palette.accent} transparent opacity={0.55} />
        </mesh>
        {skills.map((skill, i) => {
          const a = (i / skills.length) * Math.PI * 2
          return (
            <mesh key={skill.name} position={[Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS]}>
              <sphereGeometry args={[i % 3 === 0 ? 0.11 : 0.07, 16, 16]} />
              <meshStandardMaterial
                color={i % 2 ? palette.accent2 : palette.accent}
                emissive={i % 2 ? palette.accent2 : palette.accent}
                emissiveIntensity={1.6}
                toneMapped={false}
              />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}
