import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { withBase } from '../../lib/paths'
import { Button } from '../ui/Button'
import { Section } from '../ui/Section'

export function Contact() {
  const { contact } = profile

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s talk about Cloud, DevOps & MLOps roles"
      description="Replace placeholder email, LinkedIn and GitHub before publishing. Prefer professional outreach for Dubai / UAE opportunities."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-xl border border-white/8 bg-ink-850/40 p-6">
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 text-accent-400" size={18} aria-hidden />
              <div>
                <p className="font-mono text-[10px] tracking-wider text-fog-500 uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm text-fog-100 hover:text-accent-300"
                >
                  {contact.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Linkedin className="mt-0.5 text-accent-400" size={18} aria-hidden />
              <div>
                <p className="font-mono text-[10px] tracking-wider text-fog-500 uppercase">
                  LinkedIn
                </p>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-sm text-fog-100 hover:text-accent-300"
                >
                  {contact.linkedin}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Github className="mt-0.5 text-accent-400" size={18} aria-hidden />
              <div>
                <p className="font-mono text-[10px] tracking-wider text-fog-500 uppercase">
                  GitHub
                </p>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-sm text-fog-100 hover:text-accent-300"
                >
                  {contact.github}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 text-accent-400" size={18} aria-hidden />
              <div>
                <p className="font-mono text-[10px] tracking-wider text-fog-500 uppercase">
                  Location
                </p>
                <p className="text-sm text-fog-100">{contact.locationLabel}</p>
              </div>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={`mailto:${contact.email}`}>Email me</Button>
            <Button
              href={withBase(profile.resumePath)}
              download
              variant="secondary"
            >
              Download resume PDF
            </Button>
          </div>
        </div>

        <aside className="rounded-xl border border-dashed border-accent-400/25 bg-accent-500/5 p-6 text-sm text-fog-300">
          <h3 className="font-semibold text-fog-100">Before you publish</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-fog-400">
            <li>Update contact URLs in <code className="text-accent-300">src/data/profile.ts</code></li>
            <li>Replace the PDF in <code className="text-accent-300">public/resume/</code></li>
            <li>Fill employer/education placeholders in experience data</li>
            <li>Point project repo links to your real GitHub repositories</li>
          </ul>
          <p className="mt-4 text-xs text-fog-500">
            Full checklist: <code>docs/MISSING_INFORMATION.md</code>
          </p>
        </aside>
      </div>
    </Section>
  )
}
