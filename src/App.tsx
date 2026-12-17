import { lazy, Suspense, useEffect, useState } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { FallbackBackground } from './components/FallbackBackground'
import { Footer } from './components/Footer'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { detectTier, probeGpu } from './hooks/usePerformanceTier'
import { useMouseParallax } from './hooks/useMouseParallax'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useStageTracking } from './hooks/useStageTracking'
import { useTheme } from './hooks/useTheme'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { markReady, setProgress } from './three/loadState'

// The whole 3D bundle (three, fiber, drei, postprocessing) is a separate, lazily loaded chunk.
const Scene = lazy(() =>
  import('./three/Scene').then((m) => {
    setProgress(45)
    return m
  }),
)

// Capability checks run once, before the first render, so devices without a usable GPU
// skip the loading screen entirely.
const tier = detectTier()
const gpu = probeGpu()
// CPU-rendered WebGL (SwiftShader/llvmpipe) takes seconds just to compile shaders, so those
// devices get the lightweight CSS background instead. Add ?3d=1 to the URL to force the 3D scene.
const forced = new URLSearchParams(window.location.search).get('3d') === '1'
const use3d = gpu.supported && (!gpu.software || forced)
if (!use3d) markReady()

export default function App() {
  const reduced = useReducedMotion()
  const [theme] = useTheme()
  const [mountScene, setMountScene] = useState(false)
  // Users who prefer reduced motion get a static scene that only redraws on scroll.
  const staticScene = reduced

  useSmoothScroll(!reduced)
  useStageTracking()
  useMouseParallax(!staticScene && tier === 'high')

  useEffect(() => {
    setProgress(15)
    if (!use3d) return
    // Let the page paint first, then start fetching the 3D chunk.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 50))
    const handle = idle(() => setMountScene(true))
    // Failsafe: never trap visitors behind the loader.
    const failsafe = window.setTimeout(markReady, 12000)
    return () => {
      window.clearTimeout(failsafe)
      if (window.cancelIdleCallback) window.cancelIdleCallback(handle)
    }
  }, [])

  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Loader />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        {!use3d && <FallbackBackground />}
        {use3d && mountScene && (
          <ErrorBoundary onError={markReady} fallback={<FallbackBackground />}>
            <Suspense fallback={null}>
              <Scene tier={tier} reduced={staticScene} theme={theme} />
            </Suspense>
          </ErrorBoundary>
        )}
      </div>

      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
