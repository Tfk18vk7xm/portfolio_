import { profile } from '../../data/profile'
import { Section } from '../ui/Section'

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Background & professional direction"
      description="Cloud automation, reliable infrastructure and machine learning operations — built from fundamentals, shown through engineering labs."
    >
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-sm leading-relaxed text-fog-300 sm:text-base">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <aside className="rounded-xl border border-white/8 bg-ink-850/50 p-5 sm:p-6">
          <h3 className="font-mono text-[11px] tracking-wider text-accent-400 uppercase">
            Snapshot
          </h3>
          <ul className="mt-4 space-y-4 text-sm text-fog-300">
            <li>
              <span className="block font-mono text-[10px] text-fog-500 uppercase">
                Education
              </span>
              {profile.education.degree} — {profile.education.field}
              <span className="mt-1 block text-xs text-fog-500">
                {profile.education.institution} · {profile.education.period}
              </span>
            </li>
            <li>
              <span className="block font-mono text-[10px] text-fog-500 uppercase">
                Direction
              </span>
              Azure Cloud, DevOps, SRE, Platform Engineering, MLOps
            </li>
            <li>
              <span className="block font-mono text-[10px] text-fog-500 uppercase">
                Target market
              </span>
              Dubai & wider UAE technology employers
            </li>
            <li>
              <span className="block font-mono text-[10px] text-fog-500 uppercase">
                Positioning
              </span>
              Aspiring / early-career — not senior. Labs ≠ production ownership
              claims.
            </li>
          </ul>
        </aside>
      </div>
    </Section>
  )
}
