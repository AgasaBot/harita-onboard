import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Logo, Avatar, Mosaic } from './Brand'
import { useStore } from '../lib/store'

export function Shell({ children }: { children: ReactNode }) {
  const { user, logout } = useStore()
  const nav = useNavigate()
  const loc = useLocation()
  // Login/setup own their full-bleed layout even when a session persists.
  if (!user || loc.pathname === '/login' || loc.pathname === '/setup') return <>{children}</>

  const links = user.isHR
    ? [
        { to: '/hr', label: 'Cohort Dashboard', icon: '📊' },
        { to: '/hr/programs', label: 'Programs', icon: '🗂️' },
      ]
    : [
        { to: '/', label: 'My Journey', icon: '🧭' },
        { to: '/development', label: 'My Development', icon: '🌱' },
      ]

  return (
    <div className="min-h-screen bg-mint">
      <header className="sticky top-0 z-40 border-b border-navy-50 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <button onClick={() => nav(user.isHR ? '/hr' : '/')} className="shrink-0" aria-label="Home">
            <Logo size="sm" />
          </button>
          <nav className="flex items-center gap-1">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/' || l.to === '/hr'}
                aria-label={l.label}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    isActive ? 'bg-teal-50 text-teal-700' : 'text-navy-400 hover:bg-mint hover:text-navy-600'
                  }`
                }
              >
                <span className="mr-1.5" aria-hidden>
                  {l.icon}
                </span>
                <span className="hidden sm:inline">{l.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden text-right md:block">
              <div className="text-sm font-bold leading-tight text-navy-700">{user.name}</div>
              <div className="text-xs text-navy-300">{user.roleTitle}</div>
            </div>
            <Avatar name={user.name} hue={user.avatarHue} />
            <button
              onClick={() => {
                logout()
                nav('/login')
              }}
              className="rounded-lg border border-navy-100 px-2.5 py-1.5 text-xs font-semibold text-navy-400 transition hover:border-teal hover:text-teal"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>
      <main className="relative mx-auto max-w-6xl px-4 pb-20 pt-8">{children}</main>
      <footer className="border-t border-navy-50 bg-forest py-8 text-center">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4">
          <Mosaic className="h-6 w-10" />
          <div className="font-serif text-lg italic text-gold-200">Dari Obi, untuk Indonesia</div>
          <div className="text-xs text-white/50">
            Harita Onboard · New Employee Learning Platform · Pilot
          </div>
        </div>
      </footer>
    </div>
  )
}
