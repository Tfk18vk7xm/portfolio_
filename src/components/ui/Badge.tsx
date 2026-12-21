import type { ReactNode } from 'react'

type Tone = 'accent' | 'ok' | 'warn' | 'muted' | 'neutral'

const tones: Record<Tone, string> = {
  accent: 'bg-accent-500/15 text-accent-300 border-accent-400/25',
  ok: 'bg-signal-ok/15 text-signal-ok border-signal-ok/25',
  warn: 'bg-signal-warn/15 text-signal-warn border-signal-warn/25',
  muted: 'bg-white/5 text-fog-300 border-white/10',
  neutral: 'bg-ink-700 text-fog-200 border-white/10',
}

export function Badge({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] tracking-wide uppercase ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
