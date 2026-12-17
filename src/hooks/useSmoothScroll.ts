import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

let instance: Lenis | null = null

export function stopScroll() {
  instance?.stop()
}

export function startScroll() {
  instance?.start()
}

/** Smooth-scroll to a section id (falls back to native scrolling without Lenis). */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (instance) {
    instance.scrollTo(el, { offset: id === 'hero' ? 0 : -8, duration: 1.4 })
  } else {
    el.scrollIntoView({ behavior: 'smooth' })
  }
  history.replaceState(null, '', `#${id}`)
}

/** Lenis smooth scrolling wired into GSAP's ticker so ScrollTrigger stays in sync. */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    instance = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      instance = null
    }
  }, [enabled])
}
