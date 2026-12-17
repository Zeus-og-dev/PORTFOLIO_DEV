import { Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import type { Palette } from './palette'
import { rig } from './rig'

type Shape = 'torus' | 'octa' | 'knot' | 'box' | 'tetra' | 'ico'

interface OrbiterSpec {
  shape: Shape
  radius: number
  speed: number
  phase: number
  y: number
  size: number
  /** parallax depth multiplier – larger moves more with the mouse */
  depth: number
  tone: 'accent' | 'accent2' | 'metal'
}

const SPECS: OrbiterSpec[] = [
  {
    shape: 'torus',
    radius: 3.1,
    speed: 0.22,
    phase: 0,
    y: 0.6,
    size: 0.42,
    depth: 1.2,
    tone: 'accent',
  },
  {
    shape: 'octa',
    radius: 3.7,
    speed: -0.17,
    phase: 2.1,
    y: -0.8,
    size: 0.34,
    depth: 1.8,
    tone: 'accent2',
  },
  {
    shape: 'knot',
    radius: 4.3,
    speed: 0.12,
    phase: 4.0,
    y: 1.3,
    size: 0.26,
    depth: 2.4,
    tone: 'metal',
  },
  {
    shape: 'box',
    radius: 2.7,
    speed: -0.26,
    phase: 1.0,
    y: -1.3,
    size: 0.3,
    depth: 0.8,
    tone: 'accent',
  },
  {
    shape: 'tetra',
    radius: 3.9,
    speed: 0.15,
    phase: 5.3,
    y: -0.2,
    size: 0.32,
    depth: 2.0,
    tone: 'accent2',
  },
  {
    shape: 'ico',
    radius: 4.6,
    speed: -0.1,
    phase: 3.2,
    y: 1.9,
    size: 0.28,
    depth: 2.8,
    tone: 'metal',
  },
]

function ShapeGeometry({ shape }: { shape: Shape }) {
  switch (shape) {
    case 'torus':
      return <torusGeometry args={[1, 0.38, 16, 40]} />
    case 'octa':
      return <octahedronGeometry args={[1]} />
    case 'knot':
      return <torusKnotGeometry args={[0.8, 0.26, 80, 12]} />
    case 'box':
      return <boxGeometry args={[1.3, 1.3, 1.3]} />
    case 'tetra':
      return <tetrahedronGeometry args={[1.1]} />
    case 'ico':
      return <icosahedronGeometry args={[1, 0]} />
  }
}

function Orbiter({
  spec,
  palette,
  motion,
}: {
  spec: OrbiterSpec
  palette: Palette
  motion: number
}) {
  const orbit = useRef<Group>(null)
  const inner = useRef<Group>(null)
  const color =
    spec.tone === 'accent'
      ? palette.accent
      : spec.tone === 'accent2'
        ? palette.accent2
        : palette.metal

  useFrame((state) => {
    const g = orbit.current
    const m = inner.current
    if (!g || !m) return
    const a = spec.phase + state.clock.elapsedTime * spec.speed * motion + rig.spin * 0.25
    g.position.set(Math.cos(a) * spec.radius, spec.y, Math.sin(a) * spec.radius * 0.7)
    // mouse parallax: nearer/larger objects shift more
    m.position.x = rig.mx * spec.depth * 0.35
    m.position.y = rig.my * spec.depth * 0.25
  })

  return (
    <group ref={orbit}>
      <group ref={inner}>
        <Float speed={motion * 1.5} rotationIntensity={motion * 1.2} floatIntensity={motion * 0.8}>
          <mesh castShadow scale={spec.size}>
            <ShapeGeometry shape={spec.shape} />
            <meshStandardMaterial
              color={color}
              metalness={spec.tone === 'metal' ? 0.9 : 0.5}
              roughness={spec.tone === 'metal' ? 0.25 : 0.3}
              emissive={spec.tone === 'metal' ? '#000000' : color}
              emissiveIntensity={spec.tone === 'metal' ? 0 : 0.35}
              flatShading
            />
          </mesh>
        </Float>
      </group>
    </group>
  )
}

export function Orbiters({
  palette,
  motion,
  count,
}: {
  palette: Palette
  motion: number
  count: number
}) {
  return (
    <>
      {SPECS.slice(0, count).map((spec, i) => (
        <Orbiter key={i} spec={spec} palette={palette} motion={motion} />
      ))}
    </>
  )
}
