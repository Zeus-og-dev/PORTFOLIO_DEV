import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, type RefObject } from 'react'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/** Fades/slides up every `[data-reveal]` descendant when it scrolls into view. */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion()
  useLayoutEffect(() => {
    if (reduced || !scope.current) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })
    }, scope)
    return () => ctx.revert()
  }, [reduced, scope])
}
