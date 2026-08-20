import { SETS } from '../content/curriculum'
import { modulesOfSet } from '../content/modules'
import { QUIZZES } from '../content/quizzes'
import { CATALOG } from '../content/people'
import { SectionTitle } from '../components/ui'
import { listUsers } from '../lib/users'
import { peekProgress, setsPassed } from '../lib/store'

/** Real enrollment count across workspace accounts. */
function enrollCount(id: string): number {
  return listUsers().filter(u => !u.isHR && peekProgress(u.id).enrolled.includes(id)).length
}

export function HRPrograms() {
  return (
    <div>
      <SectionTitle
        kicker="Programs"
        title="Curriculum & catalog overview"
        right={<span className="text-xs text-navy-300">Curriculum v2 · {CATALOG.length} active programs</span>}
      />

      <div className="mb-10 grid gap-4 md:grid-cols-3">
        {SETS.map(set => {
          const mods = modulesOfSet(set.id)
          const quiz = QUIZZES[set.id]
          return (
            <div key={set.id} className="card p-5">
              <div className="mb-1 text-xs font-bold uppercase tracking-widest text-teal-600">
                Set {set.order}
              </div>
              <div className="font-extrabold text-navy-700">{set.title}</div>
              <div className="mb-3 font-serif text-sm italic text-gold-600">{set.tagline}</div>
              <ul className="mb-3 space-y-1.5">
                {mods.map(m => (
                  <li key={m.id} className="flex items-center gap-2 text-sm text-ink/80">
                    <span aria-hidden>{m.heroIcon}</span>
                    <span className="leading-tight">{m.title}</span>
                    <span className="ml-auto shrink-0 text-[11px] text-navy-300">{m.minutes}m</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-lg bg-mint px-3 py-2 text-xs text-navy-500">
                📝 {quiz.questions.length} questions · pass {quiz.passScore}% ·{' '}
                {listUsers().filter(u => !u.isHR && setsPassed(peekProgress(u.id)) >= set.order).length}{' '}
                workspace passes
              </div>
            </div>
          )
        })}
      </div>

      <SectionTitle kicker="Catalog" title="Active trainings, events & programs" />
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="bg-mint text-left text-xs uppercase tracking-wider text-navy-400">
              <th className="px-4 py-3 font-bold">Program</th>
              <th className="px-4 py-3 font-bold">Type</th>
              <th className="px-4 py-3 font-bold">Audience</th>
              <th className="px-4 py-3 font-bold">Duration</th>
              <th className="px-4 py-3 font-bold">Where / when</th>
              <th className="px-4 py-3 text-right font-bold">Enrolled</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-50">
            {CATALOG.map(c => (
              <tr key={c.id}>
                <td className="px-4 py-3">
                  <div className="font-semibold text-navy-700">{c.title}</div>
                  {c.mandatory && (
                    <span className="chip mt-1 bg-[#FDEEEC] text-[10px] text-[#9A3324]">Mandatory</span>
                  )}
                </td>
                <td className="px-4 py-3 capitalize text-navy-500">{c.kind.replace('-', ' ')}</td>
                <td className="px-4 py-3 text-xs text-navy-400">
                  {c.roles === 'all' ? 'All new hires' : `${c.roles.length} role${c.roles.length > 1 ? 's' : ''}`}
                </td>
                <td className="px-4 py-3 text-xs text-navy-400">{c.duration}</td>
                <td className="px-4 py-3 text-xs text-navy-400">
                  {c.where}
                  {c.when ? ` · ${c.when}` : ''}
                </td>
                <td className="px-4 py-3 text-right font-bold tabular-nums text-teal-600">
                  {enrollCount(c.id)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
