import {
  certifications,
  certStatusLabel,
  learningFocus,
} from '../../data/certifications'
import type { CertStatus } from '../../data/certifications'
import { Badge } from '../ui/Badge'
import { Section } from '../ui/Section'

const tone: Record<CertStatus, 'ok' | 'warn' | 'muted'> = {
  earned: 'ok',
  'in-progress': 'warn',
  planned: 'muted',
}

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications & learning"
      title="Credentials in progress — stated accurately"
      description="AZ-900 is earned. AZ-104 is preparation only until the exam is passed. Never list unearned certifications on applications."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {certifications.map((cert) => (
          <article
            key={cert.id}
            className="rounded-xl border border-white/8 bg-ink-850/40 p-5 sm:p-6"
          >
            <Badge tone={tone[cert.status]}>
              {certStatusLabel[cert.status]}
            </Badge>
            <h3 className="mt-3 text-lg font-semibold text-fog-100">
              {cert.name}
            </h3>
            <p className="text-sm text-fog-400">{cert.issuer}</p>
            {cert.status === 'earned' ? (
              <p className="mt-2 font-mono text-[11px] text-fog-500">
                Earned: {cert.earnedOn} · ID: {cert.credentialId}
              </p>
            ) : null}
            <p className="mt-3 text-sm leading-relaxed text-fog-300">
              {cert.notes}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-white/8 bg-ink-850/30 p-5 sm:p-6">
        <h3 className="font-mono text-[11px] tracking-wider text-accent-400 uppercase">
          Current learning focus
        </h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {learningFocus.map((item) => (
            <li key={item.title}>
              <p className="text-sm font-medium text-fog-100">{item.title}</p>
              <p className="mt-1 text-xs text-fog-400">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
