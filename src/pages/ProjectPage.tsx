import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { getProject } from '../data/projects'
import type { ProjectStatus } from '../data/projects'
import { ArchitectureDiagram } from '../components/diagrams/ArchitectureDiagram'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { StatusDot } from '../components/ui/StatusDot'
import { NotFoundPage } from './NotFoundPage'

const statusTone: Record<ProjectStatus, 'ok' | 'warn' | 'muted'> = {
  complete: 'ok',
  'in-progress': 'warn',
  planned: 'muted',
}

export function ProjectPage() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined

  if (!project) return <NotFoundPage />

  return (
    <div className="pb-20">
      <div className="border-b border-white/6 bg-ink-850/30">
        <Container className="py-10 sm:py-14">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-fog-400 hover:text-accent-300"
          >
            <ArrowLeft size={14} aria-hidden />
            All projects
          </Link>

          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone={statusTone[project.status]}>
              <span className="inline-flex items-center gap-1.5">
                <StatusDot status={project.status} />
                {project.statusLabel}
              </span>
            </Badge>
            <Badge tone="muted">
              {project.type === 'personal-lab' ? 'Personal lab' : 'Portfolio project'}
            </Badge>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-fog-100 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-fog-300">{project.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
            >
              View repository
              <ExternalLink size={14} aria-hidden />
            </Button>
          </div>
        </Container>
      </div>

      <Container className="mt-10 space-y-12">
        <section>
          <h2 className="text-lg font-semibold text-fog-100">Problem</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-fog-300">
            {project.problem}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-fog-100">Approach</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-fog-300">
            {project.approach}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-fog-100">Technology stack</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/8 bg-ink-850/50 px-2.5 py-1 font-mono text-xs text-fog-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-fog-100">
            Implementation status
          </h2>
          <ul className="mt-4 space-y-2">
            {project.features.map((f) => (
              <li
                key={f.text}
                className="flex items-start gap-3 rounded-lg border border-white/6 bg-ink-850/30 px-3 py-2 text-sm text-fog-300"
              >
                <StatusDot status={f.status} />
                <span className="flex-1">{f.text}</span>
                <Badge
                  tone={statusTone[f.status]}
                  className="shrink-0 normal-case tracking-normal"
                >
                  {f.status}
                </Badge>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-fog-100">Architecture</h2>
          <ArchitectureDiagram project={project} />
        </section>

        <div className="grid gap-8 md:grid-cols-3">
          <section>
            <h2 className="text-lg font-semibold text-fog-100">Implementation</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-fog-300">
              {project.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-fog-100">
              Engineering decisions
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-fog-300">
              {project.decisions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-fog-100">Challenges</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-fog-300">
              {project.challenges.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section>
          <h2 className="text-lg font-semibold text-fog-100">Outcomes</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-fog-300">
            {project.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-dashed border-white/15 bg-ink-850/20 p-5">
          <h2 className="text-sm font-semibold text-fog-100">
            Screenshots / visual evidence
          </h2>
          <p className="mt-2 text-sm text-fog-400">{project.screenshotNote}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="flex aspect-video items-center justify-center rounded-lg border border-white/8 bg-ink-900/60 font-mono text-[11px] text-fog-500"
              >
                Placeholder {n}
              </div>
            ))}
          </div>
        </section>

        <p className="font-mono text-xs text-fog-500">
          Role alignment: {project.roleFit.join(' · ')}
        </p>
      </Container>
    </div>
  )
}
