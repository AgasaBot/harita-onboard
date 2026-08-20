import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo, Mosaic } from '../components/Brand'
import { useStore } from '../lib/store'
import { listUsers, sampleLoaded, SAMPLE_PASSWORD } from '../lib/users'

export function BrandHero() {
  return (
    <div className="relative hidden flex-1 flex-col justify-between overflow-hidden p-12 lg:flex">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(60% 50% at 20% 10%, rgba(14,132,148,0.55), transparent), radial-gradient(50% 40% at 85% 90%, rgba(201,162,75,0.35), transparent)',
        }}
      />
      <Logo dark size="md" />
      <div className="relative">
        <Mosaic className="mb-6 h-9 w-14" />
        <h1 className="max-w-md font-sans text-5xl font-extrabold leading-tight text-white">
          From <span className="text-gold-300">Obi</span>,<br />
          for <span className="text-teal-300">Indonesia</span>
        </h1>
        <p className="mt-5 max-w-md leading-relaxed text-white/70">
          <strong className="text-white">Harita Onboard</strong> — the learning platform for every new
          member of the Harita Nickel family. Our story, our values, and how the ore of Obi Island
          becomes the batteries of the future.
        </p>
        <div className="mt-8 flex gap-8 text-sm">
          <div>
            <div className="text-2xl font-extrabold text-gold-300">26,529</div>
            <div className="text-white/60">employees</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-gold-300">45.5%</div>
            <div className="text-white/60">from North Maluku</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-gold-300">2010</div>
            <div className="text-white/60">on Obi Island since</div>
          </div>
        </div>
      </div>
      <div className="relative text-xs text-white/40">Satu Harita, Satu Cerita — one Harita, one story.</div>
    </div>
  )
}

export function Login() {
  const { login } = useStore()
  const nav = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const samples = sampleLoaded()

  // Nothing set up yet → run first-time setup.
  useEffect(() => {
    if (listUsers().length === 0) nav('/setup', { replace: true })
  }, [nav])

  const submit = async () => {
    if (!username || !password || busy) return
    setBusy(true)
    setError(null)
    const err = await login(username, password)
    setBusy(false)
    if (err) {
      setError(err)
      return
    }
    nav('/', { replace: true })
  }

  return (
    <div className="flex min-h-screen bg-forest">
      <BrandHero />
      <div className="flex w-full items-center justify-center bg-mint p-6 lg:max-w-xl">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <form
            className="card p-8"
            onSubmit={e => {
              e.preventDefault()
              submit()
            }}
          >
            <div className="mb-1 text-xs font-bold uppercase tracking-[0.25em] text-teal-600">
              Harita Onboard
            </div>
            <h2 className="mb-1 text-2xl font-extrabold text-navy-700">Sign in</h2>
            <p className="mb-6 text-sm text-ink/60">Use the account your HR team created for you.</p>

            <label htmlFor="login-user" className="mb-1 block text-xs font-bold uppercase tracking-wider text-navy-400">
              Username
            </label>
            <input
              id="login-user"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoComplete="username"
              autoFocus
              placeholder="e.g. rizky.pratama"
              className="mb-4 w-full rounded-lg border border-navy-100 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-teal focus:ring-2 focus:ring-teal-100"
            />

            <label htmlFor="login-pass" className="mb-1 block text-xs font-bold uppercase tracking-wider text-navy-400">
              Password
            </label>
            <input
              id="login-pass"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
              className="mb-4 w-full rounded-lg border border-navy-100 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-teal focus:ring-2 focus:ring-teal-100"
            />

            {error && (
              <p className="mb-4 rounded-lg bg-[#FDEEEC] px-3 py-2 text-sm font-semibold text-[#9A3324]">
                {error}
              </p>
            )}

            <button type="submit" disabled={!username || !password || busy} className="btn-primary w-full">
              {busy ? 'Signing in…' : 'Sign in →'}
            </button>

            <p className="mt-4 text-center text-xs text-ink/50">
              First day? Your HR team creates your account and gives you a temporary password.
            </p>
          </form>

          {samples && (
            <details className="mt-4 rounded-xl border border-dashed border-navy-200 bg-white/70 p-4 text-xs text-ink/70">
              <summary className="cursor-pointer select-none font-bold text-navy-500">
                Sample workspace accounts
              </summary>
              <div className="mt-2 space-y-1">
                <div>
                  <code className="font-bold">dewi</code> — HR / People Development
                </div>
                <div>
                  <code className="font-bold">rizky</code> — Process Engineer (journey in progress)
                </div>
                <div>
                  <code className="font-bold">nadia</code> — HSE Officer (just started)
                </div>
                <div className="pt-1">
                  Password for all three: <code className="font-bold">{SAMPLE_PASSWORD}</code>
                </div>
              </div>
            </details>
          )}

          <p className="mt-4 text-center text-[11px] text-ink/40">
            <Link to="/setup" className="hover:text-teal-600">
              Workspace setup
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
