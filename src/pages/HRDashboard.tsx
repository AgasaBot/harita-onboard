import { useEffect, useMemo, useState } from 'react'
import { SEED_COHORT, type CohortRow } from '../content/people'
import { SETS, TOPICS } from '../content/curriculum'
import { peekProgress, setsPassed, avgScore, weakTopics } from '../lib/store'
import type { UserProgress } from '../lib/store'
import { Avatar } from '../components/Brand'
import { ProgressBar, StatusChip, ScoreBadge, SectionTitle, STATUS_STYLES } from '../components/ui'
import { storage } from '../lib/storage'
import {
  listUsers,
  removeUser,
  sampleLoaded,
  type User,
} from '../lib/users'
import { AddHireModal } from '../components/AddHireModal'

interface LiveRow extends CohortRow {
  /** true = a real account in this workspace (not a seeded sample row) */
  real?: boolean
  username?: string
  progress?: UserProgress
}

function liveStatus(p: UserProgress, startDate: string): CohortRow['status'] {
  const done = Object.values(p.modulesDone).filter(Boolean).length
  if (done === 0) return 'not-started'
  const daysIn = Math.max(
    1,
    Math.round((Date.now() - new Date(startDate).getTime()) / 86400000),
  )
  const expected = Math.min(9, (daysIn / 28) * 9) // ~4 weeks to finish
  if (done >= expected + 2) return 'ahead'
  if (done <= expected - 4) return 'at-risk' // live personas are active in-session, so flag late
  return 'on-track'
}

function rowFromUser(u: User): LiveRow {
  const prog = peekProgress(u.id)
  const done = Object.values(prog.modulesDone).filter(Boolean).length
  return {
    id: u.id,
    name: u.name,
    roleTitle: u.roleTitle,
    department: u.department,
    site: u.site,
    startDate: u.startDate,
    modulesDone: done,
    setsPassed: setsPassed(prog),
    avgScore: avgScore(prog),
    lastActive: done > 0 ? 'active' : u.temp ? 'invited' : '—',
    status: liveStatus(prog, u.startDate),
    avatarHue: u.avatarHue,
    real: true,
    username: u.username,
    progress: prog,
  }
}

function buildRows(includeSamples: boolean): LiveRow[] {
  const live = listUsers()
    .filter(u => !u.isHR)
    .map(rowFromUser)
  return includeSamples ? [...live, ...SEED_COHORT] : live
}

/** Deterministic per-set scores for seeded rows, consistent with their avg:
 *  passed sets never show below the pass mark; the current set shows a
 *  below-pass score only when its modules are done (a real failed attempt). */
function seedSetScores(row: CohortRow): (number | null)[] {
  if (row.avgScore == null) return [null, null, null]
  const offsets = [5, -3, -2]
  return SETS.map((_, i) => {
    if (i < row.setsPassed) return Math.min(100, Math.max(80, row.avgScore! + offsets[i]))
    if (i === row.setsPassed && row.modulesDone >= (i + 1) * 3)
      return Math.min(79, Math.max(40, row.avgScore!))
    return null
  })
}

export function HRDashboard() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [openRow, setOpenRow] = useState<LiveRow | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [version, setVersion] = useState(0)
  const hasSamples = sampleLoaded()
  const [showSamples, setShowSamples] = useState(
    () => hasSamples && storage.get('harita-onboard:show-samples') !== '0',
  )

  const toggleSamples = () => {
    setShowSamples(v => {
      storage.set('harita-onboard:show-samples', v ? '0' : '1')
      return !v
    })
  }

  const rows = useMemo(() => buildRows(showSamples), [showSamples, version])

  // While the drawer is open: lock background scroll, close on Escape.
  useEffect(() => {
    if (!openRow) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenRow(null)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [openRow])

  const filtered = rows.filter(r => {
    const q = query.toLowerCase()
    const matches =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.roleTitle.toLowerCase().includes(q) ||
      r.department.toLowerCase().includes(q) ||
      r.site.toLowerCase().includes(q)
    const st = statusFilter === 'all' || r.status === statusFilter
    return matches && st
  })

  // KPIs
  const n = rows.length
  const avgCompletion = n ? rows.reduce((a, r) => a + r.modulesDone / 9, 0) / n : 0
  const scores = rows.map(r => r.avgScore).filter((x): x is number => x != null)
  const cohortAvgScore = scores.length
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : null
  const atRisk = rows.filter(r => r.status === 'at-risk' || r.status === 'not-started').length
  const graduated = rows.filter(r => r.setsPassed === 3).length

  // Funnel: how far has each hire progressed
  const funnel = [
    { label: 'Started journey', count: rows.filter(r => r.modulesDone > 0).length },
    { label: 'Passed Set 1', count: rows.filter(r => r.setsPassed >= 1).length },
    { label: 'Passed Set 2', count: rows.filter(r => r.setsPassed >= 2).length },
    { label: 'Passed Set 3 · onboarded', count: rows.filter(r => r.setsPassed >= 3).length },
  ]

  // Status distribution
  const statusCounts = ['ahead', 'on-track', 'at-risk', 'not-started'].map(s => ({
    status: s,
    count: rows.filter(r => r.status === s).length,
  }))

  return (
    <div>
      <SectionTitle
        kicker="People Development"
        title="New hire onboarding progression"
        right={
          <div className="flex items-center gap-3">
            {hasSamples && (
              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-navy-400">
                <button
                  role="switch"
                  aria-checked={showSamples}
                  onClick={toggleSamples}
                  className={`relative h-5 w-9 rounded-full transition ${showSamples ? 'bg-teal' : 'bg-navy-100'}`}
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${showSamples ? 'left-[18px]' : 'left-0.5'}`}
                  />
                </button>
                Sample cohort
              </label>
            )}
            <button onClick={() => setShowAdd(true)} className="btn-primary !px-4 !py-2 text-sm">
              + Add new hire
            </button>
          </div>
        }
      />

      {/* KPI tiles */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'New hires in cohort', value: String(n), sub: 'real accounts + sample cohort' , color: '#3D4A97' },
          {
            label: 'Avg journey completion',
            value: `${Math.round(avgCompletion * 100)}%`,
            sub: 'of 9 pre-learning modules',
            color: '#0A93A6',
          },
          {
            label: 'Cohort avg quiz score',
            value: cohortAvgScore != null ? String(cohortAvgScore) : '—',
            sub: 'pass mark 80',
            color: '#B07F1F',
          },
          {
            label: 'Fully onboarded',
            value: `${graduated}`,
            sub: `${atRisk} need attention`,
            color: '#268A52',
          },
        ].map((kpi, i) => (
          <div key={i} className="card p-5">
            <div className="text-3xl font-extrabold tabular-nums" style={{ color: kpi.color }}>
              {kpi.value}
            </div>
            <div className="mt-1 text-sm font-semibold text-navy-700">{kpi.label}</div>
            <div className="mt-0.5 text-xs text-ink/50">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        {/* Funnel */}
        <div className="card p-6">
          <h3 className="mb-1 font-bold text-navy-700">Onboarding funnel</h3>
          <p className="mb-4 text-xs text-ink/50">How far the cohort has progressed</p>
          <div className="space-y-3">
            {funnel.map((f, i) => (
              <div key={i}>
                <div className="mb-1 flex justify-between text-xs font-semibold">
                  <span className="text-navy-600">{f.label}</span>
                  <span className="tabular-nums text-navy-400">
                    {f.count}/{n}
                  </span>
                </div>
                <div className="h-5 w-full overflow-hidden rounded-md bg-mint">
                  <div
                    className="flex h-full items-center rounded-md pl-2 text-[10px] font-bold text-white transition-all duration-700"
                    style={{
                      width: `${Math.max(6, (f.count / n) * 100)}%`,
                      background: '#0A93A6',
                      opacity: 1 - i * 0.14,
                    }}
                  >
                    {Math.round((f.count / n) * 100)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status distribution */}
        <div className="card p-6">
          <h3 className="mb-1 font-bold text-navy-700">Cohort health</h3>
          <p className="mb-4 text-xs text-ink/50">Status vs. expected pace (9 modules in ~3 weeks)</p>
          <div className="mb-4 flex h-6 w-full overflow-hidden rounded-md">
            {statusCounts.map(s => {
              const meta = STATUS_STYLES[s.status]
              return s.count > 0 ? (
                <div
                  key={s.status}
                  className="flex h-full items-center justify-center text-[10px] font-bold"
                  style={{
                    width: `${(s.count / n) * 100}%`,
                    background: meta.fg,
                    color: 'white',
                    marginRight: 2,
                  }}
                  title={`${meta.label}: ${s.count}`}
                >
                  {s.count}
                </div>
              ) : null
            })}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {statusCounts.map(s => {
              const meta = STATUS_STYLES[s.status]
              return (
                <div key={s.status} className="flex items-center justify-between rounded-lg px-3 py-2" style={{ background: meta.bg }}>
                  <span className="flex items-center gap-1.5 text-xs font-bold" style={{ color: meta.fg }}>
                    <span aria-hidden>{meta.icon}</span>
                    {meta.label}
                  </span>
                  <span className="text-sm font-extrabold tabular-nums" style={{ color: meta.fg }}>
                    {s.count}
                  </span>
                </div>
              )
            })}
          </div>
          <p className="mt-4 border-t border-navy-50 pt-3 text-xs leading-relaxed text-ink/60">
            {atRisk > 0 ? (
              <>
                <strong className="text-[#9A3324]">⚠ {atRisk} hire{atRisk === 1 ? '' : 's'}</strong>{' '}
                {atRisk === 1 ? 'is' : 'are'} behind pace or not started — consider a buddy check-in.
              </>
            ) : (
              <>Everyone is on pace — no follow-ups needed right now.</>
            )}
          </p>
        </div>
      </div>

      {/* Cohort table */}
      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-navy-50 p-4">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search name, role, department…"
            className="w-64 rounded-lg border border-navy-100 px-3.5 py-2 text-sm outline-none transition focus:border-teal focus:ring-2 focus:ring-teal-100"
          />
          <div className="flex gap-1.5">
            {[
              ['all', 'All'],
              ['ahead', 'Ahead'],
              ['on-track', 'On track'],
              ['at-risk', 'At risk'],
              ['not-started', 'Not started'],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setStatusFilter(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  statusFilter === key
                    ? 'bg-navy-700 text-white'
                    : 'bg-mint text-navy-400 hover:text-navy-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="ml-auto text-xs text-navy-300">
            {filtered.length} of {n} shown · click a row for detail
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-sm">
            <thead>
              <tr className="bg-mint text-left text-xs uppercase tracking-wider text-navy-400">
                <th className="px-4 py-3 font-bold">New hire</th>
                <th className="px-4 py-3 font-bold">Role & site</th>
                <th className="px-4 py-3 font-bold">Start</th>
                <th className="px-4 py-3 font-bold">Modules (9)</th>
                <th className="px-4 py-3 text-center font-bold">Sets</th>
                <th className="px-4 py-3 text-center font-bold">Avg score</th>
                <th className="px-4 py-3 font-bold">Last active</th>
                <th className="px-4 py-3 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-50">
              {filtered.map(r => (
                <tr
                  key={r.id}
                  onClick={() => setOpenRow(r)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setOpenRow(r)
                    }
                  }}
                  tabIndex={0}
                  aria-label={`Open detail for ${r.name}`}
                  className="cursor-pointer transition hover:bg-teal-50/50 focus:bg-teal-50/70 focus:outline-none"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={r.name} hue={r.avatarHue} size="sm" />
                      <div>
                        <div className="font-bold text-navy-700">
                          {r.name}
                          {!r.real && (
                            <span className="chip ml-2 bg-navy-50 text-[10px] text-navy-400">sample</span>
                          )}
                        </div>
                        <div className="text-xs text-navy-300">
                          {r.username ? `@${r.username} · ` : ''}
                          {r.department}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs font-semibold text-navy-600">{r.roleTitle}</div>
                    <div className="text-xs text-navy-300">{r.site}</div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs tabular-nums text-navy-400">
                    {new Date(r.startDate).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </td>
                  <td className="w-40 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <ProgressBar value={r.modulesDone / 9} height={7} />
                      <span className="w-8 shrink-0 text-right text-xs font-bold tabular-nums text-navy-500">
                        {r.modulesDone}/9
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-flex gap-1">
                      {SETS.map((s, i) => (
                        <span
                          key={s.id}
                          className={`inline-block h-2.5 w-2.5 rounded-full ${
                            i < r.setsPassed ? 'bg-leaf-400' : 'bg-navy-100'
                          }`}
                          title={`${s.title}: ${i < r.setsPassed ? 'passed' : 'pending'}`}
                        />
                      ))}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <ScoreBadge score={r.avgScore} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-navy-400">{r.lastActive}</td>
                  <td className="px-4 py-3">
                    <StatusChip status={r.status} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-navy-300">
                    {rows.length === 0
                      ? 'No new hires yet — use “+ Add new hire” to create the first account.'
                      : 'No new hires match this filter.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail drawer */}
      {openRow && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-navy-900/40 backdrop-blur-sm"
          onClick={() => setOpenRow(null)}
        >
          <div
            className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-lift"
            onClick={e => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar name={openRow.name} hue={openRow.avatarHue} size="lg" />
                <div>
                  <div className="text-lg font-extrabold text-navy-700">{openRow.name}</div>
                  <div className="text-xs text-navy-400">{openRow.roleTitle}</div>
                  <div className="text-xs text-navy-300">
                    {openRow.site} · started{' '}
                    {new Date(openRow.startDate).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                    })}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpenRow(null)}
                className="rounded-lg p-2 text-navy-300 hover:bg-mint hover:text-navy-600"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="mb-5 flex items-center gap-3">
              <StatusChip status={openRow.status} />
              <span className="text-xs text-navy-300">
                {openRow.modulesDone}/9 modules · {openRow.setsPassed}/3 sets passed
              </span>
            </div>

            <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-navy-300">
              Checkpoint scores
            </h4>
            <div className="mb-6 space-y-2.5">
              {SETS.map((s, i) => {
                const score = openRow.real
                  ? (openRow.progress?.quiz[s.id]?.score ?? null)
                  : seedSetScores(openRow)[i]
                const passed = openRow.real
                  ? !!openRow.progress?.quiz[s.id]?.passed
                  : i < openRow.setsPassed
                return (
                  <div
                    key={s.id}
                    className="flex items-center justify-between rounded-xl border border-navy-50 p-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-navy-700">
                        Set {s.order} · {s.title}
                      </div>
                      <div className="text-[11px] text-navy-300">
                        {passed ? '✓ passed' : score != null ? 'attempted — below pass mark' : 'not attempted'}
                      </div>
                    </div>
                    <ScoreBadge score={score} big />
                  </div>
                )
              })}
            </div>

            {openRow.real && openRow.progress && (
              <>
                <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-navy-300">
                  Flagged topics (from quiz answers)
                </h4>
                <div className="mb-6 flex flex-wrap gap-1.5">
                  {weakTopics(openRow.progress).length === 0 ? (
                    <span className="text-xs text-navy-300">No weak topics detected 🎉</span>
                  ) : (
                    weakTopics(openRow.progress).map(t => (
                      <span key={t} className="chip bg-[#FDEEEC] text-[#9A3324]">
                        {TOPICS.find(x => x.id === t)?.label ?? t}
                      </span>
                    ))
                  )}
                </div>
              </>
            )}

            <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-navy-300">
              Suggested HR actions
            </h4>
            <ul className="space-y-2">
              {(openRow.status === 'at-risk' || openRow.status === 'not-started'
                ? [
                    'Schedule a 15-min buddy check-in this week',
                    'Confirm site connectivity & device access',
                    'Re-send journey link with a personal note',
                  ]
                : openRow.setsPassed === 3
                  ? [
                      'Trigger 90-day development review invite',
                      'Confirm mandatory certifications are booked',
                      'Invite to Olimpiade Harita Nickel team draft',
                    ]
                  : [
                      'No action needed — pace is healthy',
                      'Auto-reminder scheduled for next checkpoint',
                    ]
              ).map((a, i) => (
                <li key={i} className="flex gap-2 rounded-lg bg-mint px-3 py-2 text-xs text-ink/80">
                  <span className="text-teal-600" aria-hidden>
                    →
                  </span>
                  {a}
                </li>
              ))}
            </ul>

            {openRow.real && (
              <div className="mt-6 border-t border-navy-50 pt-4">
                <button
                  onClick={() => {
                    if (
                      window.confirm(
                        `Remove ${openRow.name}'s account and all their progress? This cannot be undone.`,
                      )
                    ) {
                      removeUser(openRow.id)
                      setOpenRow(null)
                      setVersion(v => v + 1)
                    }
                  }}
                  className="w-full rounded-lg border border-[#E5B8AE] bg-white py-2 text-xs font-bold text-[#9A3324] transition hover:bg-[#FDEEEC]"
                >
                  Remove user account…
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {showAdd && (
        <AddHireModal
          onClose={() => setShowAdd(false)}
          onCreated={() => setVersion(v => v + 1)}
        />
      )}
    </div>
  )
}
