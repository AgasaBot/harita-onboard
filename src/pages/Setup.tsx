import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Logo } from '../components/Brand'
import { BrandHero } from './Login'
import {
  addUser,
  listUsers,
  loadSampleWorkspace,
  sampleLoaded,
  suggestUsername,
  SAMPLE_PASSWORD,
} from '../lib/users'

export function Setup() {
  const nav = useNavigate()
  const hasUsers = listUsers().length > 0
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [sampleBusy, setSampleBusy] = useState(false)

  const createAdmin = async () => {
    if (busy) return
    setBusy(true)
    setError(null)
    const res = await addUser({
      name,
      username: username || suggestUsername(name),
      password,
      role: 'community-relations',
      isHR: true,
      roleTitle: 'People Development',
    })
    setBusy(false)
    if ('error' in res) {
      setError(res.error)
      return
    }
    nav('/login', { replace: true })
  }

  const loadSamples = async () => {
    if (sampleBusy) return
    setSampleBusy(true)
    await loadSampleWorkspace()
    setSampleBusy(false)
    nav('/login', { replace: true })
  }

  return (
    <div className="flex min-h-screen bg-forest">
      <BrandHero />
      <div className="flex w-full items-center justify-center bg-mint p-6 lg:max-w-xl">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>

          <div className="card p-8">
            <div className="mb-1 text-xs font-bold uppercase tracking-[0.25em] text-teal-600">
              Workspace setup
            </div>
            <h2 className="mb-1 text-2xl font-extrabold text-navy-700">
              {hasUsers ? 'Add another way in' : 'Welcome to Harita Onboard'}
            </h2>
            <p className="mb-6 text-sm text-ink/60">
              {hasUsers
                ? 'This workspace is already set up. You can still load the sample accounts for a walkthrough.'
                : 'Create the HR administrator account. HR then adds every new hire from the dashboard.'}
            </p>

            <form
              onSubmit={e => {
                e.preventDefault()
                createAdmin()
              }}
            >
              <label htmlFor="su-name" className="mb-1 block text-xs font-bold uppercase tracking-wider text-navy-400">
                Full name
              </label>
              <input
                id="su-name"
                value={name}
                onChange={e => {
                  setName(e.target.value)
                  if (!username) setUsername(suggestUsername(e.target.value))
                }}
                placeholder="e.g. Dewi Kartika"
                className="mb-4 w-full rounded-lg border border-navy-100 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-teal focus:ring-2 focus:ring-teal-100"
              />
              <label htmlFor="su-user" className="mb-1 block text-xs font-bold uppercase tracking-wider text-navy-400">
                Username
              </label>
              <input
                id="su-user"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="dewi.kartika"
                className="mb-4 w-full rounded-lg border border-navy-100 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-teal focus:ring-2 focus:ring-teal-100"
              />
              <label htmlFor="su-pass" className="mb-1 block text-xs font-bold uppercase tracking-wider text-navy-400">
                Password
              </label>
              <input
                id="su-pass"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="new-password"
                placeholder="min. 6 characters"
                className="mb-4 w-full rounded-lg border border-navy-100 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-teal focus:ring-2 focus:ring-teal-100"
              />
              {error && (
                <p className="mb-4 rounded-lg bg-[#FDEEEC] px-3 py-2 text-sm font-semibold text-[#9A3324]">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={!name || !password || busy}
                className="btn-primary w-full"
              >
                {busy ? 'Creating…' : 'Create HR administrator →'}
              </button>
            </form>

            <div className="my-6 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-navy-200">
              <span className="h-px flex-1 bg-navy-100" />
              or
              <span className="h-px flex-1 bg-navy-100" />
            </div>

            <button onClick={loadSamples} disabled={sampleBusy || sampleLoaded()} className="btn-ghost w-full">
              {sampleLoaded()
                ? '✓ Sample workspace already loaded'
                : sampleBusy
                  ? 'Loading sample workspace…'
                  : 'Load sample workspace (3 accounts + cohort)'}
            </button>
            <p className="mt-2 text-center text-[11px] leading-relaxed text-ink/45">
              Creates dewi (HR), rizky and nadia with realistic progress — password{' '}
              <code className="font-bold">{SAMPLE_PASSWORD}</code>. Good for a guided walkthrough.
            </p>
          </div>

          {hasUsers && (
            <p className="mt-4 text-center text-xs">
              <button onClick={() => nav('/login')} className="font-semibold text-teal-600 hover:underline">
                ← Back to sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
