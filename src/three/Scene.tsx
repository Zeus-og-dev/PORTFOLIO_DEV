import { Environment, Lightformer, PerformanceMonitor, useProgress } from '@react-three/drei'
import { Canvas, invalidate, useFrame } from '@react-three/fiber'
import { PCFShadowMap } from 'three'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { Tier } from '../hooks/usePerformanceTier'
import type { Theme } from '../hooks/useTheme'
import { markReady, setProgress } from './loadState'
import { palettes } from './palette'
import { Particles } from './Particles'
import { SceneDriver } from './SceneDriver'
import { SceneObjects } from './SceneObjects'
import { subscribeScene } from './sceneState'

// Post-processing is only needed on capable devices – keep it out of the low-tier download.
const Effects = lazy(() => import('./Effects').then((m) => ({ default: m.Effects })))

interface SceneProps {
  tier: Tier
  reduced: boolean
  theme: Theme
}

/** Reports real asset progress (drei loaders) into the loading screen. */
function ProgressBridge() {
  const { progress } = useProgress()
  useEffect(() => {
    setProgress(70 + progress * 0.25)
  }, [progress])
  return null
}

/** Signals "ready" after the first frame has been rendered (shaders compiled). */
function ReadySignal() {
  const frames = useRef(0)
  useFrame(() => {
    frames.current += 1
    if (frames.current === 2) markReady()
  })
  return null
}

/** With frameloop="demand" (reduced motion) scroll/mouse changes must request a frame. */
function DemandInvalidator() {
  useEffect(() => subscribeScene(() => invalidate()), [])
  return null
}

function Lights({
  accent,
  accent2,
  isDark,
  shadows,
}: {
  accent: string
  accent2: string
  isDark: boolean
  shadows: boolean
}) {
  return (
    <>
      <ambientLight intensity={isDark ? 0.35 : 0.9} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={isDark ? 2.2 : 2.8}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-radius={6}
        shadow-bias={-0.0004}
      />
      <pointLight position={[-5, 2, 3]} intensity={isDark ? 90 : 40} color={accent} />
      <pointLight position={[5, -3, 2]} intensity={isDark ? 70 : 30} color={accent2} />
    </>
  )
}

function Rendered({ tier, reduced, theme }: SceneProps) {
  const high = tier === 'high'
  const isDark = theme === 'dark'
  const palette = palettes[theme]
  const motion = reduced ? 0 : 1

  return (
    <>
      <color attach="background" args={[palette.bg]} />
      <fog attach="fog" args={[palette.bg, 14, 34]} />
      <SceneDriver reduced={reduced} />
      <Lights
        accent={palette.accent}
        accent2={palette.accent2}
        isDark={isDark}
        shadows={high && !reduced}
      />
      <Environment resolution={128} frames={1} environmentIntensity={isDark ? 0.9 : 1.1}>
        <Lightformer
          form="ring"
          intensity={3}
          color={palette.accent}
          position={[0, 5, -6]}
          scale={8}
        />
        <Lightformer
          form="rect"
          intensity={2.5}
          color="#ffffff"
          position={[-6, 3, 4]}
          scale={[8, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2}
          color={palette.accent2}
          position={[6, -2, 3]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="circle"
          intensity={1.5}
          color="#ffffff"
          position={[0, -6, 0]}
          scale={10}
        />
      </Environment>
      <SceneObjects
        palette={palette}
        quality={tier}
        motion={motion}
        orbiterCount={high ? 6 : 4}
        shadows={high && !reduced}
        isDark={isDark}
      />
      <Particles count={high ? 450 : 110} color={palette.particle} motion={motion} />
      {high && isDark && !reduced && (
        <Suspense fallback={null}>
          <Effects />
        </Suspense>
      )}
      <ProgressBridge />
      <ReadySignal />
      {reduced && <DemandInvalidator />}
    </>
  )
}

export default function Scene(props: SceneProps) {
  const { tier, reduced } = props
  const maxDpr = tier === 'high' ? Math.min(window.devicePixelRatio, 1.5) : 1
  const [dpr, setDpr] = useState(maxDpr)

  return (
    <Canvas
      dpr={dpr}
      shadows={tier === 'high' && !reduced}
      frameloop={reduced ? 'demand' : 'always'}
      camera={{ position: [0, 0, 9], fov: 45, near: 0.1, far: 60 }}
      gl={{ antialias: tier === 'high', powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        // fiber v8 defaults to PCFSoftShadowMap, which three has removed (it warns every frame).
        gl.shadowMap.type = PCFShadowMap
        setProgress(70)
      }}
    >
      <PerformanceMonitor
        onChange={({ factor }) =>
          setDpr(Math.max(0.75, Math.min(maxDpr, 0.75 + factor * (maxDpr - 0.75))))
        }
      />
      <Suspense fallback={null}>
        <Rendered {...props} />
      </Suspense>
    </Canvas>
  )
}
