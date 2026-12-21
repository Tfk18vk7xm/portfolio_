import { interviewPrepIntro, interviewQuestions } from '../data/interview'
import { horizonLabel, roadmap, roadmapIntro } from '../data/roadmap'
import { Badge } from '../components/ui/Badge'
import { Container } from '../components/ui/Container'
import { Link } from 'react-router-dom'

const horizonTone = {
  now: 'ok' as const,
  next: 'accent' as const,
  later: 'muted' as const,
}

export function CareerPage() {
  return (
    <div className="pb-20">
      <div className="border-b border-white/6 bg-ink-850/30">
        <Container className="py-12 sm:py-16">
          <p className="font-mono text-xs tracking-[0.2em] text-accent-400 uppercase">
            Career toolkit
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fog-100 sm:text-4xl">
            Roadmap & interview preparation
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fog-300 sm:text-base">
            Practical next skills for UAE Cloud/DevOps hiring, plus Q&A you can
            rehearse from your actual projects — without inventing seniority.
          </p>
          <p className="mt-4 text-sm text-fog-400">
            Also see{' '}
            <Link to="/resume" className="text-accent-300 hover:underline">
              printable ATS resume
            </Link>{' '}
            and docs in the repository.
          </p>
        </Container>
      </div>

      <Container className="mt-12 space-y-16">
        <section aria-labelledby="roadmap-title">
          <h2 id="roadmap-title" className="text-2xl font-semibold text-fog-100">
            Project & capability roadmap
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-fog-300">{roadmapIntro}</p>

          <div className="mt-8 space-y-4">
            {roadmap.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-white/8 bg-ink-850/40 p-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={horizonTone[item.horizon]}>
                    {horizonLabel[item.horizon]}
                  </Badge>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-fog-100">
                  {item.capability}
                </h3>
                <p className="mt-2 text-sm text-fog-300">
                  <span className="text-fog-500">Why: </span>
                  {item.why}
                </p>
                <p className="mt-2 text-sm text-fog-300">
                  <span className="text-fog-500">Evidence to produce: </span>
                  {item.evidence}
                </p>
                <p className="mt-3 font-mono text-[11px] text-fog-500">
                  Roles · {item.relatedRoles.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="interview-title">
          <h2
            id="interview-title"
            className="text-2xl font-semibold text-fog-100"
          >
            Technical interview preparation
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-fog-300">
            {interviewPrepIntro}
          </p>

          <div className="mt-8 space-y-4">
            {interviewQuestions.map((qa) => (
              <article
                key={qa.id}
                className="rounded-xl border border-white/8 bg-ink-850/40 p-5"
              >
                <Badge tone="muted">{qa.project}</Badge>
                <h3 className="mt-3 text-base font-semibold text-fog-100">
                  {qa.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fog-300">
                  {qa.answer}
                </p>
                {qa.tip ? (
                  <p className="mt-3 rounded-md border border-accent-400/20 bg-accent-500/5 px-3 py-2 text-xs text-accent-300">
                    Tip: {qa.tip}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      </Container>
    </div>
  )
}
