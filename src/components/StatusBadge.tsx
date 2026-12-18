import type { Project } from '../data/projects'

const STATUS: Record<NonNullable<Project['status']>, { label: string; dot: string }> = {
  'in-progress': { label: 'In progress', dot: 'bg-amber-400' },
  paused: { label: 'Paused', dot: 'bg-slate-400' },
  completed: { label: 'Completed', dot: 'bg-emerald-400' },
}

/** Small pill showing a project's status; sits readably on top of cover images. */
export function StatusBadge({ status }: { status?: Project['status'] }) {
  if (!status) return null
  const { label, dot } = STATUS[status]
  return (
    <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-2 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dot}`} />
      {label}
    </span>
  )
}
