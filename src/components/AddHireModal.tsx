import { useEffect, useState } from 'react'
import { ROLES, type RoleId } from '../content/people'
import {
  addUser,
  generateTempPassword,
  suggestUsername,
  SITES,
  type User,
} from '../lib/users'

const ROLE_IDS = Object.keys(ROLES) as RoleId[]

export function AddHireModal({
  onClose,
  onCreated,
}: {
  onClose: () => void
  onCreated: (u: User) => void
}) {
  const [name, setName] = useState('')
  const [role, setRole] = useState<RoleId>('process-engineer')
  const [roleTitle, setRoleTitle] = useState(ROLES['process-engineer'].title)
  const [titleTouched, setTitleTouched] = useState(false)
  const [site, setSite] = useState(SITES[0])
  const [startDate, setStartDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [username, setUsername] = useState('')
  const [userTouched, setUserTouched] = useState(false)
  const [tempPw] = useState(generateTempPassword)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [created, setCreated] = useState<User | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const submit = async () => {
    if (busy) return
    setBusy(true)
    setError(null)
    const res = await addUser({
      name,
      username: username || suggestUsername(name),
      password: tempPw,
      role,
      roleTitle,
      site,
      startDate,
      temp: true,
    })
    setBusy(false)
    if ('error' in res) {
      setError(res.error)
      return
    }
    setCreated(res)
    onCreated(res)
  }

  const copyCreds = async () => {
    if (!created) return
    try {
      await navigator.clipboard.writeText(
        `Harita Onboard — your account\nUsername: ${created.username}\nTemporary password: ${tempPw}\nYou will set your own password at first sign-in.`,
      )
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable — credentials stay visible on screen */
    }
  }

  const input =
    'w-full rounded-lg border border-navy-100 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-teal focus:ring-2 focus:ring-teal-100'
  const label = 'mb-1 block text-xs font-bold uppercase tracking-wider text-navy-400'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/40 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Add new hire"
    >
      <div className="card w-full max-w-lg p-6" onClick={e => e.stopPropagation()}>
        {!created ? (
          <form
            onSubmit={e => {
              e.preventDefault()
              submit()
            }}
          >
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-navy-700">Add new hire</h3>
                <p className="text-xs text-ink/55">
                  Creates their account and pre-learning journey. Share the credentials with them —
                  they set their own password at first sign-in.
                </p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 text-navy-300 hover:bg-mint hover:text-navy-600">
                ✕
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={label} htmlFor="ah-name">Full name</label>
                <input
                  id="ah-name"
                  className={input}
                  value={name}
                  autoFocus
                  onChange={e => {
                    setName(e.target.value)
                    if (!userTouched) setUsername(suggestUsername(e.target.value))
                  }}
                  placeholder="e.g. Putra Ramadhan"
                />
              </div>
              <div>
                <label className={label} htmlFor="ah-role">Role</label>
                <select
                  id="ah-role"
                  className={input}
                  value={role}
                  onChange={e => {
                    const r = e.target.value as RoleId
                    setRole(r)
                    if (!titleTouched) setRoleTitle(ROLES[r].title)
                  }}
                >
                  {ROLE_IDS.map(r => (
                    <option key={r} value={r}>
                      {ROLES[r].title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={label} htmlFor="ah-title">Job title</label>
                <input
                  id="ah-title"
                  className={input}
                  value={roleTitle}
                  onChange={e => {
                    setTitleTouched(true)
                    setRoleTitle(e.target.value)
                  }}
                />
              </div>
              <div>
                <label className={label} htmlFor="ah-site">Site</label>
                <select id="ah-site" className={input} value={site} onChange={e => setSite(e.target.value)}>
                  {SITES.map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={label} htmlFor="ah-start">Start date</label>
                <input id="ah-start" type="date" className={input} value={startDate} onChange={e => setStartDate(e.target.value)} />
              </div>
              <div>
                <label className={label} htmlFor="ah-user">Username</label>
                <input
                  id="ah-user"
                  className={input}
                  value={username}
                  onChange={e => {
                    setUserTouched(true)
                    setUsername(e.target.value.toLowerCase())
                  }}
                />
              </div>
              <div>
                <label className={label}>Temporary password</label>
                <div className="rounded-lg border border-dashed border-gold-300 bg-gold-50 px-3.5 py-2.5 font-mono text-sm font-bold text-gold-700">
                  {tempPw}
                </div>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-lg bg-[#FDEEEC] px-3 py-2 text-sm font-semibold text-[#9A3324]">
                {error}
              </p>
            )}

            <div className="mt-5 flex justify-end gap-3">
              <button type="button" onClick={onClose} className="btn-ghost">
                Cancel
              </button>
              <button type="submit" disabled={!name || busy} className="btn-primary">
                {busy ? 'Creating…' : 'Create account'}
              </button>
            </div>
          </form>
        ) : (
          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-leaf-100 text-2xl">
              ✅
            </div>
            <h3 className="text-xl font-extrabold text-navy-700">{created.name} is set up</h3>
            <p className="mt-1 text-sm text-ink/60">
              Share these credentials with them once — the temporary password will not be shown again.
            </p>
            <div className="mt-4 space-y-2 rounded-xl bg-mint p-4 text-sm">
              <div>
                <span className="text-navy-400">Username:</span>{' '}
                <code className="font-bold text-navy-700">{created.username}</code>
              </div>
              <div>
                <span className="text-navy-400">Temporary password:</span>{' '}
                <code className="font-bold text-navy-700">{tempPw}</code>
              </div>
              <div className="text-xs text-ink/55">
                {created.roleTitle} · {created.site} · starts{' '}
                {new Date(created.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={copyCreds} className="btn-ghost">
                {copied ? '✓ Copied' : 'Copy credentials'}
              </button>
              <button onClick={onClose} className="btn-primary">
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
