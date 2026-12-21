import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'

const COPYRIGHT_YEAR = 2026

export function Footer() {
  return (
    <footer className="border-t border-white/6 bg-ink-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-fog-100">{profile.fullName}</p>
          <p className="mt-1 max-w-md text-sm text-fog-400">
            Cloud · DevOps · MLOps portfolio for Dubai & UAE technology roles.
            Personal labs and internship experience — not fabricated seniority.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 font-mono text-xs text-fog-400">
          <Link to="/career" className="hover:text-accent-300">
            Career toolkit
          </Link>
          <Link to="/resume" className="hover:text-accent-300">
            Resume
          </Link>
          <a href={profile.contact.github} className="hover:text-accent-300">
            GitHub
          </a>
          <a href={profile.contact.linkedin} className="hover:text-accent-300">
            LinkedIn
          </a>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center font-mono text-[11px] text-fog-500">
        © {COPYRIGHT_YEAR} {profile.fullName}. Built with React, TypeScript &
        Vite.
      </div>
    </footer>
  )
}
