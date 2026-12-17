import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { experience } from '../data/experience'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useReveal } from '../hooks/useReveal'

gsap.registerPlugin(ScrollTrigger)

export function Experience() {
  const root = useRef<HTMLElement>(null)
  const line = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  useReveal(root)

  // The timeline spine draws itself as you scroll through the list.
  useLayoutEffect(() => {
    if (reduced || !line.current || !list.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: list.current,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true,
          },
        },
      )
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      id="experience"
      ref={root}
      aria-labelledby="experience-title"
      className="relative py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="lg:ml-[42%]">
          <SectionHeading id="experience-title" eyebrow="Career" title="Experience" />
          <div className="relative">
            <div aria-hidden="true" className="bg-line absolute top-2 bottom-2 left-[7px] w-0.5" />
            <div
              ref={line}
              aria-hidden="true"
              className="from-accent to-accent-2 absolute top-2 bottom-2 left-[7px] w-0.5 bg-gradient-to-b"
            />
            <ol ref={list} className="space-y-10">
              {experience.map((job, i) => (
                <li
                  key={job.company}
                  className="relative pl-10"
                  data-reveal
                  data-delay={String(i * 0.05)}
                >
                  <span
                    aria-hidden="true"
                    className="bg-bg border-accent absolute top-2 left-0 h-4 w-4 rounded-full border-2 shadow-[0_0_14px_var(--accent)]"
                  />
                  <div className="glass rounded-2xl p-6">
                    <p className="text-accent mb-1 text-sm font-semibold tracking-wide">
                      {job.period}
                    </p>
                    <h3 className="text-fg text-xl font-bold">
                      {job.role} <span className="text-muted font-medium">· {job.company}</span>
                    </h3>
                    <p className="text-muted mt-2 leading-relaxed">{job.impact}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
