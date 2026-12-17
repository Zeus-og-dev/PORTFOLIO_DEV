import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'
import { setStage } from '../three/sceneState'

gsap.registerPlugin(ScrollTrigger)

export const SECTION_IDS = ['hero', 'about', 'projects', 'experience', 'contact'] as const

/**
 * Converts scroll position into a continuous "stage" number (0…4) that drives the
 * persistent 3D scene. Stage i is reached when section i is centred (short sections) or at the top (tall ones).
 */
export function useStageTracking() {
  useEffect(() => {
    let anchors: number[] = []

    const measure = () => {
      const vh = window.innerHeight
      const max = Math.max(0, document.documentElement.scrollHeight - vh)
      anchors = SECTION_IDS.map((id, i) => {
        const el = document.getElementById(id)
        if (!el || i === 0) return 0
        const rect = el.getBoundingClientRect()
        const top = rect.top + window.scrollY
        // Short sections count as "reached" when centred; tall ones when their top hits the viewport top.
        const anchor = top + Math.min(0, (rect.height - vh) / 2)
        return Math.min(Math.max(0, anchor), max)
      })
    }

    const compute = () => {
      const y = window.scrollY
      let stage = SECTION_IDS.length - 1
      for (let i = 0; i < anchors.length - 1; i++) {
        const a = anchors[i] ?? 0
        const b = anchors[i + 1] ?? a
        if (y < b) {
          stage = i + (b > a ? Math.max(0, (y - a) / (b - a)) : 0)
          break
        }
      }
      setStage(stage)
    }

    measure()
    compute()
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: compute,
      onRefresh: () => {
        measure()
        compute()
      },
    })

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    void document.fonts?.ready.then(refresh)

    return () => {
      window.removeEventListener('load', refresh)
      trigger.kill()
    }
  }, [])
}
