import { useRef } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { profile } from '../data/profile'
import { skills } from '../data/skills'
import { useReveal } from '../hooks/useReveal'

const groups = ['Frontend', '3D & Motion', 'Tooling'] as const

export function About() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section
      id="about"
      ref={root}
      aria-labelledby="about-title"
      className="relative flex min-h-svh items-center py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-2">
        {/* Left column intentionally empty on desktop: the 3D core + skill ring live here */}
        <div className="hidden lg:block" aria-hidden="true" />
        <div>
          <SectionHeading
            id="about-title"
            eyebrow="About"
            title="Crafting the web in three dimensions"
          />
          <div className="glass rounded-3xl p-6 sm:p-8" data-reveal>
            {profile.bio.map((p) => (
              <p key={p} className="text-muted mb-4 text-lg leading-relaxed last:mb-0">
                {p}
              </p>
            ))}
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {profile.highlights.map((h) => (
                <div key={h.label}>
                  <dd className="font-display text-gradient order-first text-3xl font-bold sm:text-4xl">
                    {h.value}
                  </dd>
                  <dt className="text-muted mt-1 text-xs sm:text-sm">{h.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 space-y-5">
            {groups.map((group, gi) => (
              <div key={group} data-reveal data-delay={String(gi * 0.08)}>
                <h3 className="text-fg mb-3 text-sm font-semibold tracking-widest uppercase">
                  {group}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {skills
                    .filter((s) => s.group === group)
                    .map((s, i) => (
                      <li
                        key={s.name}
                        className="chip-float glass flex items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-sm font-medium"
                        style={{ animationDelay: `${(gi * 3 + i) * -0.7}s` }}
                      >
                        <span
                          aria-hidden="true"
                          className="from-accent to-accent-2 text-on-accent flex h-7 min-w-7 items-center justify-center rounded-full bg-gradient-to-br px-1 text-[0.65rem] font-bold"
                        >
                          {s.short}
                        </span>
                        {s.name}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
