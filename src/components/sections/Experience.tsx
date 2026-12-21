import { experience, experienceKindLabel } from '../../data/experience'
import { Badge } from '../ui/Badge'
import { Section } from '../ui/Section'

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Professional path — verified details only"
      description="Achievement-oriented language based on real exposure. Bracketed placeholders must be replaced with your official employer names and dates before sharing with recruiters."
    >
      <ol className="relative space-y-6 border-l border-white/10 pl-6 md:pl-8">
        {experience.map((item) => (
          <li key={item.id} className="relative">
            <span
              className="absolute top-1.5 -left-[1.9rem] size-2.5 rounded-full border border-accent-400/50 bg-ink-900 md:-left-[2.4rem]"
              aria-hidden
            />
            <article className="rounded-xl border border-white/8 bg-ink-850/40 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="accent">{experienceKindLabel[item.kind]}</Badge>
                <span className="font-mono text-[11px] text-fog-500">
                  {item.period}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-fog-100">
                {item.role}
              </h3>
              <p className="text-sm text-fog-300">
                {item.organization} · {item.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-fog-300">
                {item.summary}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-fog-300">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/8 bg-ink-900/60 px-2 py-0.5 font-mono text-[11px] text-fog-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {item.disclaimer ? (
                <p className="mt-4 rounded-md border border-signal-warn/20 bg-signal-warn/5 px-3 py-2 text-xs text-signal-warn">
                  {item.disclaimer}
                </p>
              ) : null}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
