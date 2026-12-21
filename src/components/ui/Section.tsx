import type { ReactNode } from 'react'

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = '',
}: {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-t border-white/6 py-16 md:py-24 ${className}`}
      aria-labelledby={id ? `${id}-title` : undefined}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <header className="mb-10 max-w-2xl">
          {eyebrow ? (
            <p className="mb-3 font-mono text-xs tracking-[0.2em] text-accent-400 uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id={id ? `${id}-title` : undefined}
            className="text-2xl font-semibold tracking-tight text-fog-100 text-balance sm:text-3xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-3 text-sm leading-relaxed text-fog-300 sm:text-base">
              {description}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  )
}
