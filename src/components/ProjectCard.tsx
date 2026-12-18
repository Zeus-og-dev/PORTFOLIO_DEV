import { useRef, type PointerEvent } from 'react'
import type { Project } from '../data/projects'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { StatusBadge } from './StatusBadge'

interface Props {
  project: Project
  index: number
  onOpen: (project: Project, trigger: HTMLElement) => void
}

/** Card with pointer-driven 3D tilt, layered depth and a moving glare. */
export function ProjectCard({ project, index, onOpen }: Props) {
  const ref = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = ref.current
    if (!el || reduced || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.classList.add('is-active')
    el.style.setProperty('--rx', `${((0.5 - py) * 12).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${((px - 0.5) * 14).toFixed(2)}deg`)
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
  }

  const reset = () => {
    const el = ref.current
    if (!el) return
    el.classList.remove('is-active')
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  const [c1, c2] = project.colors

  return (
    <button
      ref={ref}
      type="button"
      onClick={(e) => onOpen(project, e.currentTarget)}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onBlur={reset}
      aria-haspopup="dialog"
      aria-label={`${project.title}: ${project.summary} Open details.`}
      className="tilt glass group relative flex flex-col overflow-hidden rounded-3xl text-left"
    >
      {/* Cover art – project image if provided, otherwise generated; decorative */}
      <span className="relative block">
        <span
          aria-hidden="true"
          className="relative block h-48 overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
        >
          {project.image ? (
            <img
              src={project.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <>
              <span
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    'linear-gradient(rgb(255 255 255 / .35) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / .35) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <span
                className="tilt-layer absolute top-1/2 left-1/2 -mt-14 -ml-14 h-28 w-28 rotate-12 rounded-2xl border-2 border-white/70 bg-white/10"
                style={{ '--z': '50px' } as React.CSSProperties}
              />
              <span
                className="tilt-layer font-display absolute right-5 bottom-3 text-6xl font-bold text-white/85"
                style={{ '--z': '30px' } as React.CSSProperties}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
            </>
          )}
        </span>
        <StatusBadge status={project.status} />
      </span>

      <span
        className="tilt-layer flex flex-1 flex-col gap-3 p-6"
        style={{ '--z': '24px' } as React.CSSProperties}
      >
        <span className="font-display text-fg group-hover:text-accent text-2xl font-bold transition-colors">
          {project.title}
        </span>
        <span className="text-muted text-base leading-relaxed">{project.summary}</span>
        <span className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="border-line text-muted rounded-full border px-3 py-1 text-xs font-medium"
            >
              {t}
            </span>
          ))}
        </span>
      </span>
      <span aria-hidden="true" className="tilt-glare pointer-events-none absolute inset-0" />
    </button>
  )
}
