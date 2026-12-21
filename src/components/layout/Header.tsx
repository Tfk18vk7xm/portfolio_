import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { profile } from '../../data/profile'

const home = import.meta.env.BASE_URL.replace(/\/$/, '') || ''

const nav = [
  { to: `${home}/#about`, label: 'About', hash: true },
  { to: `${home}/#skills`, label: 'Skills', hash: true },
  { to: `${home}/#experience`, label: 'Experience', hash: true },
  { to: `${home}/#projects`, label: 'Projects', hash: true },
  { to: `${home}/#architecture`, label: 'Architecture', hash: true },
  { to: `${home}/#certifications`, label: 'Certifications', hash: true },
  { to: '/career', label: 'Career', hash: false },
  { to: `${home}/#contact`, label: 'Contact', hash: true },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-ink-900/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-2 font-semibold tracking-tight text-fog-100"
        >
          <span className="flex size-8 items-center justify-center rounded-md border border-accent-400/30 bg-ink-800 font-mono text-xs text-accent-400">
            LS
          </span>
          <span className="hidden sm:inline">
            {profile.shortName}
            <span className="ml-2 font-mono text-[10px] font-normal tracking-wider text-fog-400 uppercase">
              Portfolio
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) =>
            item.hash ? (
              <a
                key={item.to}
                href={item.to}
                className="rounded-md px-2.5 py-1.5 text-xs text-fog-300 transition-colors hover:bg-white/5 hover:text-fog-100"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md px-2.5 py-1.5 text-xs transition-colors hover:bg-white/5 hover:text-fog-100 ${
                    isActive ? 'text-accent-300' : 'text-fog-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-fog-200 hover:bg-white/5 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/6 bg-ink-900 px-4 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.to}>
                {item.hash ? (
                  <a
                    href={item.to}
                    className="block rounded-md px-3 py-2 text-sm text-fog-200 hover:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    to={item.to}
                    className="block rounded-md px-3 py-2 text-sm text-fog-200 hover:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
