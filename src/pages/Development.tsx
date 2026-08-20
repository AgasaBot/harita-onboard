import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATALOG, ROLES, type CatalogItem } from '../content/people'
import { useStore, journeyComplete, weakTopics, setsPassed } from '../lib/store'
import { SectionTitle } from '../components/ui'
import { Mosaic } from '../components/Brand'

const KIND_META: Record<string, { icon: string; label: string }> = {
  training: { icon: '🎓', label: 'Training' },
  certification: { icon: '🏅', label: 'Certification' },
  event: { icon: '🎪', label: 'Event' },
  'video-series': { icon: '🎬', label: 'Video series' },
  mentoring: { icon: '🤝', label: 'Mentoring' },
}

const CAT_COLORS: Record<string, string> = {
  Technical: '#0A93A6',
  Safety: '#B4532A',
  People: '#268A52',
  Compliance: '#3D4A97',
}

/** Skills that quiz weaknesses map to, per topic — connects assessment to development. */
const TOPIC_TO_SKILLS: Record<string, string[]> = {
  'safety-k3': ['k3-basic', 'hiradc', 'smkp'],
  emergency: ['emergency-mgmt'],
  'hpal-refining': ['hpal-fund', 'dcs-ops'],
  products: ['met-account'],
  'mining-ops': ['mine-plan', 'grade-control'],
  sustainability: ['rehab'],
  'ethics-conduct': ['audit'],
  community: ['stakeholder', 'local-culture'],
}

export function Development() {
  const { user, progress, toggleEnroll } = useStore()
  const [filter, setFilter] = useState<'all' | 'recommended' | 'mandatory' | 'events'>(
    'recommended',
  )
  const role = user ? ROLES[user.role] : undefined
  const unlocked = journeyComplete(progress)
  const weak = useMemo(() => weakTopics(progress), [progress])

  if (!user || !role) return null

  const weakSkillIds = new Set(weak.flatMap(t => TOPIC_TO_SKILLS[t] ?? []))

  const relevant = CATALOG.filter(c => c.roles === 'all' || c.roles.includes(user.role))
  const gapSkillIds = new Set(role.skills.filter(s => s.current < s.required).map(s => s.id))

  const isRecommended = (c: CatalogItem) =>
    c.mandatory ||
    (c.skills ?? []).some(s => gapSkillIds.has(s)) ||
    (c.skills ?? []).some(s => weakSkillIds.has(s))

  const shown = relevant.filter(c => {
    if (filter === 'recommended') return isRecommended(c)
    if (filter === 'mandatory') return c.mandatory
    if (filter === 'events') return c.kind === 'event'
    return true
  })

  const gapCount = role.skills.filter(s => s.current < s.required).length

  return (
    <div>
      {/* Gate */}
      {!unlocked && (
        <div className="card relative mb-8 overflow-hidden border-2 border-dashed border-gold-300 p-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-4xl" aria-hidden>
              🔓
            </span>
            <div className="flex-1">
              <div className="font-extrabold text-navy-700">
                Your development plan unlocks after the pre-learning journey
              </div>
              <p className="mt-1 text-sm text-ink/60">
                You have passed {setsPassed(progress)}/3 checkpoints. This preview shows what is waiting
                for you — finish your journey to enroll.
              </p>
            </div>
            <Link to="/" className="btn-gold shrink-0">
              Back to my journey →
            </Link>
          </div>
        </div>
      )}

      {/* Role header */}
      <div className="relative mb-10 overflow-hidden rounded-3xl bg-navy-700 p-8 text-white md:p-10">
        <Mosaic className="absolute right-8 top-8 hidden h-8 w-12 md:block" flip />
        <div className="relative">
          <div className="mb-1 text-xs font-bold uppercase tracking-[0.25em] text-gold-300">
            My development · tailored to my role
          </div>
          <h1 className="text-3xl font-extrabold">{role.title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">{role.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="chip bg-white/10 text-white">🏢 {role.department}</span>
            <span className="chip bg-white/10 text-white">📍 {user.site}</span>
            <span className="chip bg-gold-400/20 text-gold-200">
              {gapCount} skill gap{gapCount === 1 ? '' : 's'} to close
            </span>
            {weak.length > 0 && (
              <span className="chip bg-[#B4532A]/30 text-[#FBD5C0]">
                {weak.length} quiz topic{weak.length === 1 ? '' : 's'} flagged for review
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mb-12 grid gap-8 lg:grid-cols-5">
        {/* Skill matrix */}
        <div className="lg:col-span-3">
          <SectionTitle kicker="Skill matrix" title="Where you are vs. where the role needs you" />
          <div className="card p-6">
            <div className="mb-4 flex flex-wrap gap-4 text-[11px] font-semibold text-navy-400">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-6 rounded-sm bg-teal" aria-hidden /> Your level today
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block h-3.5 w-[3px] rounded-full bg-navy-700"
                  aria-hidden
                />{' '}
                Required for role
              </span>
            </div>
            <div className="space-y-4">
              {role.skills.map(s => {
                const gap = s.required - s.current
                return (
                  <div key={s.id}>
                    <div className="mb-1 flex items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-navy-700">
                        <span
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ background: CAT_COLORS[s.category] }}
                          aria-hidden
                        />
                        {s.name}
                        {weakSkillIds.has(s.id) && (
                          <span className="chip bg-[#FDEEEC] text-[10px] text-[#9A3324]">
                            quiz flag
                          </span>
                        )}
                      </div>
                      <span className="text-xs tabular-nums text-navy-300">
                        L{s.current} → L{s.required}
                        {gap > 0 ? ` · gap ${gap}` : ' · ✓'}
                      </span>
                    </div>
                    <div className="relative h-3 w-full rounded-full bg-mint">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(s.current / 5) * 100}%`,
                          background: CAT_COLORS[s.category],
                          opacity: 0.85,
                        }}
                      />
                      <div
                        className="absolute top-1/2 h-[18px] w-[3px] -translate-y-1/2 rounded-full bg-navy-700"
                        style={{ left: `calc(${(s.required / 5) * 100}% - 1.5px)` }}
                        title={`Required: level ${s.required}`}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="mt-5 flex flex-wrap gap-3 border-t border-navy-50 pt-4 text-[11px] font-semibold">
              {Object.entries(CAT_COLORS).map(([cat, color]) => (
                <span key={cat} className="flex items-center gap-1.5" style={{ color }}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} aria-hidden />
                  {cat}
                </span>
              ))}
              <span className="ml-auto text-navy-300">Levels: 1 aware · 3 practitioner · 5 expert</span>
            </div>
          </div>
        </div>

        {/* Quick stats + first 90 days */}
        <div className="lg:col-span-2">
          <SectionTitle kicker="Suggested rhythm" title="Your first 90 days" />
          <div className="card p-6">
            <ol className="relative space-y-5 border-l-2 border-teal-100 pl-6">
              {[
                {
                  when: 'Weeks 1–2',
                  what: 'K3 Safety Induction, meet your buddy, HPAL/site familiarization walkdowns.',
                },
                {
                  when: 'Weeks 3–6',
                  what: 'Mandatory certifications for your role, shadow shifts, join the English Club.',
                },
                {
                  when: 'Weeks 7–10',
                  what: 'First solo responsibilities, close your top-2 skill gaps, first roster break planning.',
                },
                {
                  when: 'Day 90',
                  what: 'Development review with your supervisor — skill matrix re-assessed together.',
                },
              ].map((step, i) => (
                <li key={i} className="relative">
                  <span
                    className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-white bg-teal"
                    aria-hidden
                  />
                  <div className="text-xs font-bold uppercase tracking-widest text-teal-600">
                    {step.when}
                  </div>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink/80">{step.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Catalog */}
      <SectionTitle
        kicker="Catalog"
        title="Trainings, events & programs for you"
        right={
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['recommended', '✨ Recommended'],
                ['mandatory', 'Mandatory'],
                ['events', 'Events'],
                ['all', 'All'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  filter === key ? 'bg-teal text-white' : 'bg-white text-navy-400 shadow-sm hover:text-teal'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        }
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map(item => {
          const meta = KIND_META[item.kind]
          const enrolled = progress.enrolled.includes(item.id)
          const rec = isRecommended(item)
          return (
            <div key={item.id} className="card flex flex-col p-5">
              <div className="mb-2 flex items-start justify-between gap-2">
                <span className="text-2xl" aria-hidden>
                  {meta.icon}
                </span>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {item.mandatory && <span className="chip bg-[#FDEEEC] text-[#9A3324]">Mandatory</span>}
                  {!item.mandatory && rec && (
                    <span className="chip bg-gold-100 text-gold-700">✨ For you</span>
                  )}
                  <span className="chip bg-mint text-navy-400">{meta.label}</span>
                </div>
              </div>
              <div className="font-bold leading-snug text-navy-700">{item.title}</div>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/70">{item.desc}</p>
              <div className="mt-3 space-y-1 text-xs text-navy-300">
                <div>⏱ {item.duration}</div>
                <div>📍 {item.where}</div>
                {item.when && <div>🗓 {item.when}</div>}
              </div>
              <button
                onClick={() => unlocked && toggleEnroll(item.id)}
                disabled={!unlocked}
                className={`mt-4 w-full rounded-lg py-2 text-sm font-bold transition ${
                  enrolled
                    ? 'bg-leaf-100 text-leaf-600'
                    : unlocked
                      ? 'bg-teal text-white hover:bg-teal-600'
                      : 'bg-mint text-navy-300'
                }`}
              >
                {enrolled ? '✓ Enrolled — tap to withdraw' : unlocked ? 'Enroll' : '🔒 Finish journey first'}
              </button>
            </div>
          )
        })}
        {shown.length === 0 && (
          <div className="card col-span-full p-10 text-center text-sm text-navy-300">
            Nothing in this filter — try another one.
          </div>
        )}
      </div>
    </div>
  )
}
