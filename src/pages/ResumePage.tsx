import { profile } from '../data/profile'
import { experience } from '../data/experience'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'
import { certifications } from '../data/certifications'
import { withBase } from '../lib/paths'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'

/**
 * ATS-friendly, print-optimized resume view.
 * Use browser Print → Save as PDF, or replace public/resume/*.pdf.
 */
export function ResumePage() {
  return (
    <div className="pb-16">
      <div className="border-b border-white/6 print:hidden">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-8">
          <div>
            <h1 className="text-2xl font-semibold text-fog-100">Resume</h1>
            <p className="mt-1 max-w-xl text-sm text-fog-400">
              ATS-oriented layout. Download the PDF placeholder or print this
              page to PDF after updating placeholders in{' '}
              <code className="text-accent-300">src/data/*</code>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button href={withBase(profile.resumePath)} download>
              Download PDF
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.print()}
            >
              Print / Save as PDF
            </Button>
          </div>
        </Container>
      </div>

      <Container className="mt-8">
        <article
          className="resume-sheet mx-auto max-w-3xl rounded-xl border border-white/10 bg-white px-8 py-10 text-slate-900 shadow-xl print:max-w-none print:rounded-none print:border-0 print:shadow-none"
        >
          <header className="border-b border-slate-200 pb-4">
            <h1 className="text-2xl font-bold tracking-tight">
              {profile.fullName}
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {profile.headline}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              {profile.contact.locationLabel} · {profile.contact.email} ·{' '}
              {profile.contact.linkedin} · {profile.contact.github}
            </p>
          </header>

          <section className="mt-5">
            <h2 className="text-xs font-bold tracking-widest text-slate-800 uppercase">
              Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {profile.summary}
            </p>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold tracking-widest text-slate-800 uppercase">
              Skills
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {skillGroups.map((g) => (
                <li key={g.id}>
                  <span className="font-semibold">{g.title}: </span>
                  {g.skills.map((s) => s.name).join(', ')}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold tracking-widest text-slate-800 uppercase">
              Experience
            </h2>
            <div className="mt-2 space-y-4">
              {experience
                .filter((e) => e.kind !== 'education')
                .map((item) => (
                  <div key={item.id}>
                    <p className="text-sm font-semibold">
                      {item.role} — {item.organization}
                    </p>
                    <p className="text-xs text-slate-600">
                      {item.location} | {item.period}
                    </p>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
                      {item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold tracking-widest text-slate-800 uppercase">
              Projects
            </h2>
            <div className="mt-2 space-y-3">
              {projects.map((p) => (
                <div key={p.slug}>
                  <p className="text-sm font-semibold">
                    {p.title}{' '}
                    <span className="font-normal text-slate-600">
                      ({p.statusLabel})
                    </span>
                  </p>
                  <p className="text-sm text-slate-700">{p.tagline}</p>
                  <p className="text-xs text-slate-600">
                    Tech: {p.stack.slice(0, 8).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold tracking-widest text-slate-800 uppercase">
              Education
            </h2>
            <p className="mt-2 text-sm font-semibold">
              {profile.education.degree} — {profile.education.institution}
            </p>
            <p className="text-xs text-slate-600">
              {profile.education.field} | {profile.education.period}
            </p>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold tracking-widest text-slate-800 uppercase">
              Certifications
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {certifications.map((c) => (
                <li key={c.id}>
                  {c.name} — {c.issuer} (
                  {c.status === 'earned' ? 'Earned' : 'In progress'})
                </li>
              ))}
            </ul>
          </section>
        </article>

        <p className="mt-6 text-center text-xs text-fog-500 print:hidden">
          Replace PDF: drop your file at{' '}
          <code className="text-accent-300">{profile.resumePath}</code>. See{' '}
          <code className="text-accent-300">public/resume/README.md</code>.
        </p>
      </Container>

      <style>{`
        @media print {
          body { background: white !important; }
          header, footer, .print\\:hidden { display: none !important; }
          .resume-sheet { padding: 0 !important; }
        }
      `}</style>
    </div>
  )
}
