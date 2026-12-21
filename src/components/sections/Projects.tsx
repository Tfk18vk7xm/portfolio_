import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects'
import type { ProjectStatus } from '../../data/projects'
import { Badge } from '../ui/Badge'
import { Section } from '../ui/Section'
import { StatusDot } from '../ui/StatusDot'

const statusTone: Record<ProjectStatus, 'ok' | 'warn' | 'muted'> = {
  complete: 'ok',
  'in-progress': 'warn',
  planned: 'muted',
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Engineering work you can interrogate"
      description="Each project is a lab or portfolio system with problem, stack, decisions and honest completion status — designed to map to UAE DevOps, Azure, SRE, Platform, DevSecOps and MLOps roles."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col rounded-xl border border-white/8 bg-ink-850/40 p-5 transition-colors hover:border-accent-400/25 sm:p-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={statusTone[project.status]}>
                <span className="mr-1.5 inline-flex items-center gap-1.5">
                  <StatusDot status={project.status} />
                  {project.statusLabel}
                </span>
              </Badge>
              <Badge tone="muted">
                {project.type === 'personal-lab' ? 'Personal lab' : 'Portfolio project'}
              </Badge>
            </div>

            <h3 className="mt-4 text-xl font-semibold text-fog-100 group-hover:text-accent-300">
              {project.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-fog-300">
              {project.tagline}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-white/8 px-2 py-0.5 font-mono text-[10px] text-fog-400"
                >
                  {tech}
                </span>
              ))}
              {project.stack.length > 6 ? (
                <span className="font-mono text-[10px] text-fog-500">
                  +{project.stack.length - 6}
                </span>
              ) : null}
            </div>

            <p className="mt-4 font-mono text-[10px] tracking-wide text-fog-500 uppercase">
              Role fit · {project.roleFit.join(' · ')}
            </p>

            <Link
              to={`/projects/${project.slug}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-300 hover:text-accent-400"
            >
              Open case study
              <ArrowUpRight size={16} aria-hidden />
            </Link>
          </article>
        ))}
      </div>
    </Section>
  )
}
