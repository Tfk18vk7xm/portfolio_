import type { ProjectStatus } from '../../data/projects'

const colors: Record<ProjectStatus, string> = {
  complete: 'bg-signal-ok',
  'in-progress': 'bg-signal-warn',
  planned: 'bg-signal-planned',
}

export function StatusDot({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-block size-1.5 rounded-full ${colors[status]}`}
      aria-hidden
    />
  )
}
