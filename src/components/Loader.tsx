import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { useLoadState } from '../three/loadState'

/** Full-screen loading screen with a progress bar; fades out once the 3D scene has rendered. */
export function Loader() {
  const { progress, ready } = useLoadState()
  const [shown, setShown] = useState(0)
  const [gone, setGone] = useState(ready) // already ready at mount (no 3D) → never show the loader
  const value = useRef({ v: 0 })

  useEffect(() => {
    const tween = gsap.to(value.current, {
      v: progress,
      duration: 0.5,
      ease: 'power2.out',
      onUpdate: () => setShown(Math.round(value.current.v)),
    })
    return () => {
      tween.kill()
    }
  }, [progress])

  useEffect(() => {
    if (!ready) return
    const id = window.setTimeout(() => setGone(true), 700)
    return () => window.clearTimeout(id)
  }, [ready])

  if (gone) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={ready ? 'Loaded' : `Loading ${shown} percent`}
      className={`bg-bg fixed inset-0 z-[60] flex flex-col items-center justify-center gap-6 transition-opacity duration-700 ${
        ready ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <p className="font-display text-fg text-2xl font-bold tracking-tight">{profile.name}</p>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={shown}
        aria-label="Loading progress"
        className="bg-surface-2 h-1 w-56 overflow-hidden rounded-full"
      >
        <div
          className="from-accent to-accent-2 h-full rounded-full bg-gradient-to-r"
          style={{ width: `${shown}%` }}
        />
      </div>
      <p className="text-muted font-mono text-sm tabular-nums">{shown}%</p>
    </div>
  )
}
