import { useState } from 'react'
import { Logo } from '../components/Brand'
import { useStore } from '../lib/store'
import { changePassword } from '../lib/users'

/** Shown when a user signs in with a temporary password set by HR. */
export function FirstPassword() {
  const { user, refreshUser, logout } = useStore()
  const [pw1, setPw1] = useState('')
  const [pw2, setPw2] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  if (!user) return null

  const submit = async () => {
    if (busy) return
    if (pw1 !== pw2) {
      setError('Passwords do not match.')
      return
    }
    setBusy(true)
    setError(null)
    const res = await changePassword(user.id, pw1)
    setBusy(false)
    if ('error' in res) {
      setError(res.error)
      return
    }
    refreshUser()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-mint p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <form
          className="card p-8"
          onSubmit={e => {
            e.preventDefault()
            submit()
          }}
        >
          <h2 className="mb-1 text-2xl font-extrabold text-navy-700">
            Selamat datang, {user.name.split(' ')[0]}!
          </h2>
          <p className="mb-6 text-sm text-ink/60">
            You signed in with a temporary password. Set your own before continuing.
          </p>
          <label htmlFor="fp-1" className="mb-1 block text-xs font-bold uppercase tracking-wider text-navy-400">
            New password
          </label>
          <input
            id="fp-1"
            type="password"
            value={pw1}
            onChange={e => setPw1(e.target.value)}
            autoComplete="new-password"
            autoFocus
            placeholder="min. 6 characters"
            className="mb-4 w-full rounded-lg border border-navy-100 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-teal focus:ring-2 focus:ring-teal-100"
          />
          <label htmlFor="fp-2" className="mb-1 block text-xs font-bold uppercase tracking-wider text-navy-400">
            Repeat new password
          </label>
          <input
            id="fp-2"
            type="password"
            value={pw2}
            onChange={e => setPw2(e.target.value)}
            autoComplete="new-password"
            className="mb-4 w-full rounded-lg border border-navy-100 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-teal focus:ring-2 focus:ring-teal-100"
          />
          {error && (
            <p className="mb-4 rounded-lg bg-[#FDEEEC] px-3 py-2 text-sm font-semibold text-[#9A3324]">
              {error}
            </p>
          )}
          <button type="submit" disabled={!pw1 || !pw2 || busy} className="btn-primary w-full">
            {busy ? 'Saving…' : 'Set password & start →'}
          </button>
          <button
            type="button"
            onClick={logout}
            className="mt-3 w-full text-center text-xs font-semibold text-navy-300 hover:text-navy-500"
          >
            Sign out instead
          </button>
        </form>
      </div>
    </div>
  )
}
