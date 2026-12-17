import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Color, IcosahedronGeometry, type Group, type Mesh } from 'three'
import type { Tier } from '../hooks/usePerformanceTier'
import type { Palette } from './palette'

/** Central faceted shape: glossy icosahedron + glowing heart + wireframe shell. */
export function Core({
  palette,
  motion,
  quality,
}: {
  palette: Palette
  motion: number
  quality: Tier
}) {
  const shell = useRef<Mesh>(null)
  const body = useRef<Group>(null)
  const glow = useMemo(() => new Color(palette.accent).multiplyScalar(2.5), [palette.accent])
  const geometry = useMemo(() => new IcosahedronGeometry(1.35, 1), [])

  useFrame((_, delta) => {
    const b = body.current
    const s = shell.current
    if (!b || !s) return
    b.rotation.y += delta * 0.18 * motion
    b.rotation.x = Math.sin(performance.now() / 4000) * 0.15 * motion
    s.rotation.y -= delta * 0.12 * motion
    s.rotation.z += delta * 0.07 * motion
  })

  return (
    <group ref={body}>
      <mesh castShadow geometry={geometry}>
        {quality === 'high' ? (
          <meshPhysicalMaterial
            color={palette.metal}
            metalness={0.9}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.1}
            flatShading
            envMapIntensity={1.4}
          />
        ) : (
          // cheaper shader on low-power devices
          <meshStandardMaterial
            color={palette.metal}
            metalness={0.9}
            roughness={0.2}
            flatShading
            envMapIntensity={1.4}
          />
        )}
      </mesh>
      <lineSegments scale={1.003}>
        <edgesGeometry args={[geometry]} />
        <lineBasicMaterial color={glow} toneMapped={false} />
      </lineSegments>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.95, 2]} />
        <meshBasicMaterial
          color={palette.accent2}
          wireframe
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
