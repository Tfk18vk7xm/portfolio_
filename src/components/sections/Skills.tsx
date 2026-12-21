import { proficiencyLegend, skillGroups } from '../../data/skills'
import type { Proficiency } from '../../data/skills'
import { Badge } from '../ui/Badge'
import { Section } from '../ui/Section'

const levelTone: Record<Proficiency, 'ok' | 'accent' | 'muted'> = {
  applied: 'ok',
  working: 'accent',
  foundational: 'muted',
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="Capabilities organized the way hiring managers scan"
      description="Proficiency is honest: applied in projects, working hands-on, or foundational via study and labs. Nothing here invents production years or expert claims."
    >
      <div className="mb-8 flex flex-wrap gap-3">
        {(Object.keys(proficiencyLegend) as Proficiency[]).map((key) => (
          <div
            key={key}
            className="rounded-lg border border-white/8 bg-ink-850/40 px-3 py-2 text-xs text-fog-300"
          >
            <Badge tone={levelTone[key]} className="mb-1">
              {proficiencyLegend[key].label}
            </Badge>
            <p className="max-w-[220px] text-fog-400">
              {proficiencyLegend[key].description}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            key={group.id}
            className="rounded-xl border border-white/8 bg-ink-850/40 p-5"
          >
            <h3 className="text-base font-semibold text-fog-100">{group.title}</h3>
            <p className="mt-1 text-xs text-fog-400">{group.description}</p>
            <ul className="mt-4 space-y-2.5">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-start justify-between gap-3 border-b border-white/5 pb-2 last:border-0"
                >
                  <div>
                    <p className="text-sm text-fog-200">{skill.name}</p>
                    {skill.note ? (
                      <p className="mt-0.5 text-[11px] text-fog-500">{skill.note}</p>
                    ) : null}
                  </div>
                  <Badge tone={levelTone[skill.level]}>
                    {proficiencyLegend[skill.level].label}
                  </Badge>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
