import { useEffect, useRef } from 'react'
import type { Project } from '../data/projects'
import { StatusBadge } from './StatusBadge'
import { startScroll, stopScroll } from '../hooks/useSmoothScroll'

interface Props {
  project: Project
  onClose: () => void
}

/** Native <dialog>: focus trap, Esc to close and focus restoration come for free. */
export function ProjectModal({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    stopScroll()
    return () => startScroll()
  }, [])

  const [c1, c2] = project.colors

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close()
      }}
      data-lenis-prevent
      className="project-dialog bg-surface text-fg border-line m-auto max-h-[90svh] w-[min(92vw,42rem)] overflow-y-auto rounded-3xl border p-0 shadow-2xl"
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="relative h-40 overflow-hidden sm:h-56"
          style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
        >
          {project.image && (
            <img
              src={project.image}
              alt=""
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </div>
        <StatusBadge status={project.status} />
      </div>
      <div className="p-6 sm:p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 id="project-title" className="text-3xl font-bold">
            {project.title}
          </h3>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close project details"
            className="border-line hover:border-accent hover:text-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <p className="text-muted mb-6 text-base leading-relaxed">{project.description}</p>
        <ul className="mb-8 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li key={t} className="border-line text-fg rounded-full border px-3 py-1 text-sm">
              {t}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-on-accent rounded-full px-6 py-3 font-semibold transition-transform hover:scale-105"
            >
              Live site<span className="sr-only"> (opens in a new tab)</span> ↗
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-line hover:border-accent hover:text-accent rounded-full border px-6 py-3 font-semibold transition-colors"
            >
              GitHub<span className="sr-only"> (opens in a new tab)</span> ↗
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}
