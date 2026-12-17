import { useRef, useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { SectionHeading } from '../components/SectionHeading'
import { projects, type Project } from '../data/projects'
import { useReveal } from '../hooks/useReveal'

export function Projects() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState<Project | null>(null)
  useReveal(root)

  return (
    <section id="projects" ref={root} aria-labelledby="projects-title" className="relative py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionHeading id="projects-title" eyebrow="Selected work" title="Projects" />
        <ul className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <li
              key={project.id}
              className="flex [&>button]:w-full"
              data-reveal
              data-delay={String((i % 2) * 0.12)}
            >
              <ProjectCard project={project} index={i} onOpen={(p) => setActive(p)} />
            </li>
          ))}
        </ul>
      </div>
      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}
