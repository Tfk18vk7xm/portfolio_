import { useState } from 'react'
import { projects } from '../../data/projects'
import { ArchitectureDiagram } from '../diagrams/ArchitectureDiagram'
import { Section } from '../ui/Section'

export function Architecture() {
  const [active, setActive] = useState(projects[0]?.slug ?? '')
  const project = projects.find((p) => p.slug === active) ?? projects[0]

  if (!project) return null

  return (
    <Section
      id="architecture"
      eyebrow="Architecture"
      title="Technical topology for the major projects"
      description="Conceptual diagrams you can walk through in interviews — problem boundaries, data/control flow and planned vs completed stages."
    >
      <div
        className="mb-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Project architecture"
      >
        {projects.map((p) => {
          const selected = p.slug === project.slug
          return (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors sm:text-sm ${
                selected
                  ? 'border-accent-400/40 bg-accent-500/10 text-accent-300'
                  : 'border-white/8 bg-ink-850/40 text-fog-300 hover:border-white/15'
              }`}
              onClick={() => setActive(p.slug)}
            >
              {p.title}
            </button>
          )
        })}
      </div>

      <ArchitectureDiagram project={project} />
    </Section>
  )
}
