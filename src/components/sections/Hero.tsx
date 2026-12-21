import { motion } from 'framer-motion'
import { ArrowDown, Download, FolderGit2, MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { withBase } from '../../lib/paths'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/6">
      <div className="pointer-events-none absolute inset-0 grid-tech opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl"
        aria-hidden
      />

      <Container className="relative py-20 sm:py-28 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-md border border-white/10 bg-ink-800/80 px-3 py-1.5 font-mono text-[11px] tracking-wide text-fog-300 uppercase">
            <MapPin size={12} className="text-accent-400" aria-hidden />
            {profile.location}
          </p>

          <p className="font-mono text-xs tracking-[0.25em] text-accent-400 uppercase">
            Engineering portfolio
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-fog-100 text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            {profile.fullName}
          </h1>

          <p className="mt-4 text-lg font-medium text-accent-300 sm:text-xl">
            {profile.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-fog-300 sm:text-lg">
            {profile.subheadline}
          </p>

          <p className="mt-4 max-w-2xl text-sm text-fog-400">{profile.availability}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={withBase(profile.resumePath)} download variant="primary">
              <Download size={16} aria-hidden />
              Download Resume
            </Button>
            <Button href="#projects" variant="secondary">
              <FolderGit2 size={16} aria-hidden />
              View Projects
            </Button>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-2 gap-4 border-t border-white/8 pt-8 sm:grid-cols-3">
            {[
              { label: 'Focus', value: 'Azure · DevOps · MLOps' },
              { label: 'Cert path', value: 'AZ-900 · AZ-104*' },
              { label: 'Level', value: 'Early career' },
            ].map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[10px] tracking-wider text-fog-500 uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm text-fog-200">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 font-mono text-[10px] text-fog-500">
            * AZ-104 in progress — not claimed as certified.
          </p>
        </motion.div>

        <motion.a
          href="#about"
          className="mt-16 inline-flex items-center gap-2 font-mono text-xs text-fog-500 transition-colors hover:text-accent-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <ArrowDown size={14} aria-hidden />
          Scroll to explore
        </motion.a>
      </Container>
    </section>
  )
}
