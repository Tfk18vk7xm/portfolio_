import type { Project } from '../../data/projects'

const tierStyle: Record<string, string> = {
  ingest: 'border-sky-400/30 bg-sky-500/10',
  process: 'border-violet-400/30 bg-violet-500/10',
  serve: 'border-accent-400/30 bg-accent-500/10',
  observe: 'border-amber-400/30 bg-amber-500/10',
  secure: 'border-rose-400/30 bg-rose-500/10',
  store: 'border-emerald-400/30 bg-emerald-500/10',
  ci: 'border-blue-400/30 bg-blue-500/10',
}

export function ArchitectureDiagram({ project }: { project: Project }) {
  const { nodes, flows, summary } = project.architecture

  return (
    <div className="rounded-xl border border-white/8 bg-ink-850/60 p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-wider text-accent-400 uppercase">
            Architecture
          </p>
          <p className="mt-1 text-sm text-fog-300">{summary}</p>
        </div>
        <p className="font-mono text-[10px] text-fog-500">
          Diagram · conceptual flow (not a vendor icon set)
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nodes.map((node, index) => {
          const outbound = flows.filter((f) => f.from === node.id)
          return (
            <article
              key={node.id}
              className={`relative rounded-lg border p-3 ${tierStyle[node.tier] ?? 'border-white/10 bg-white/5'}`}
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-medium text-fog-100">{node.label}</h4>
                <span className="font-mono text-[10px] text-fog-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              {node.detail ? (
                <p className="mt-1 text-xs text-fog-300">{node.detail}</p>
              ) : null}
              <p className="mt-2 font-mono text-[10px] tracking-wide text-fog-500 uppercase">
                {node.tier}
              </p>
              {outbound.length > 0 ? (
                <ul className="mt-2 space-y-1 border-t border-white/10 pt-2">
                  {outbound.map((f) => {
                    const target = nodes.find((n) => n.id === f.to)
                    return (
                      <li
                        key={`${f.from}-${f.to}-${f.label ?? ''}`}
                        className="font-mono text-[10px] text-fog-400"
                      >
                        → {target?.label ?? f.to}
                        {f.label ? (
                          <span className="text-accent-400/80"> · {f.label}</span>
                        ) : null}
                      </li>
                    )
                  })}
                </ul>
              ) : null}
            </article>
          )
        })}
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg border border-white/6 bg-ink-950/50 p-3">
        <p className="mb-2 font-mono text-[10px] tracking-wider text-fog-500 uppercase">
          Flow sequence
        </p>
        <ol className="flex min-w-max items-center gap-2 font-mono text-[11px] text-fog-300">
          {flows.map((f, i) => {
            const from = nodes.find((n) => n.id === f.from)?.label ?? f.from
            const to = nodes.find((n) => n.id === f.to)?.label ?? f.to
            return (
              <li key={`${f.from}-${f.to}-${i}`} className="flex items-center gap-2">
                {i === 0 ? <span className="text-fog-100">{from}</span> : null}
                <span className="text-accent-400">→</span>
                <span className="text-fog-100">{to}</span>
                {f.label ? (
                  <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-fog-400">
                    {f.label}
                  </span>
                ) : null}
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
