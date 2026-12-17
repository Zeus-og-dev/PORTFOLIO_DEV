import { lazy, Suspense, useEffect, useState } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Footer } from './components/Footer'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { hasWebGL, detectTier } from './hooks/usePerformanceTier'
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

export default function App() {
  const reduced = useReducedMotion()
  const [theme] = useTheme()
  const [tier] = useState(detectTier)
  const [webgl] = useState(hasWebGL)
  const [mountScene, setMountScene] = useState(false)

  useSmoothScroll(!reduced)
  useStageTracking()
  useMouseParallax(!reduced && tier === 'high')

  useEffect(() => {
    setProgress(15)
    if (!webgl) {
      markReady()
      return
    }
    // Let the page paint first, then start fetching the 3D chunk.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 50))
    const handle = idle(() => setMountScene(true))
    // Failsafe: never trap visitors behind the loader.
    const failsafe = window.setTimeout(markReady, 12000)
    return () => {
      window.clearTimeout(failsafe)
      if (window.cancelIdleCallback) window.cancelIdleCallback(handle)
    }
  }, [webgl])

  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Loader />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        {webgl && mountScene && (
          <ErrorBoundary onError={markReady}>
            <Suspense fallback={null}>
              <Scene tier={tier} reduced={reduced} theme={theme} />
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
