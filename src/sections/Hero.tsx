import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'
import { profile } from '../data/profile'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToId } from '../hooks/useSmoothScroll'
import { useLoadState } from '../three/loadState'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const { ready } = useLoadState()
  const reduced = useReducedMotion()

  // Hide the intro elements until the loader is gone, then animate them in.
  useLayoutEffect(() => {
    if (reduced || !root.current) return
    const ctx = gsap.context(() => {
      if (!ready) {
        gsap.set('[data-intro]', { opacity: 0, y: 40 })
        return
      }
      gsap.to('[data-intro]', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        delay: 0.15,
      })
    }, root)
    return () => ctx.revert()
  }, [ready, reduced])

  return (
    <section
      id="hero"
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex min-h-svh items-end pt-24 pb-28 lg:items-center lg:pb-0"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <p
            data-intro
            className="font-display text-accent mb-4 text-sm font-medium tracking-[0.3em] uppercase"
          >
            {profile.role}
          </p>
          <h1
            id="hero-title"
            data-intro
            className="mb-6 text-5xl leading-[1.05] font-bold sm:text-7xl lg:text-8xl"
          >
            Hi, I’m <span className="text-gradient">{profile.name}</span>
          </h1>
          <p data-intro className="text-muted mb-10 max-w-xl text-lg leading-relaxed sm:text-xl">
            {profile.tagline}
          </p>
          <div data-intro className="flex flex-wrap gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('projects')
              }}
              className="bg-accent text-on-accent rounded-full px-8 py-4 font-semibold shadow-[0_0_30px_-5px_var(--accent)] transition-transform hover:scale-105"
            >
              View my work
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('contact')
              }}
              className="border-line text-fg hover:border-accent hover:text-accent rounded-full border px-8 py-4 font-semibold transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-muted text-xs tracking-[0.3em] uppercase">Scroll</span>
        <span className="bg-line relative block h-10 w-px overflow-hidden">
          <span
            className="bg-accent absolute inset-x-0 top-0 block h-full"
            style={{ animation: 'scroll-cue 1.8s ease-in-out infinite' }}
          />
        </span>
      </div>
    </section>
  )
}
