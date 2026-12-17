import { PageHeader, DemoBanner } from '@/components/dashboard/PageShell';
import { Progress } from '@/components/common/Progress';
import { allSkills, skillGaps, DEMO_NOTICE } from '@/data/demo';

const priorityStyle = {
  high: 'bg-danger/10 text-danger border-danger/30',
  medium: 'bg-warn/10 text-warn border-warn/30',
  low: 'bg-cyan-brand/10 text-cyan-brand border-cyan-brand/30',
};

export default function SkillGapPage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Skill Gap Analysis"
        description="Compare the skills you have today with what your target roles require, and see what to learn first."
      />

      <DemoBanner note={DEMO_NOTICE} />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Current skills */}
        <section className="card-raised p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-ink">Your Current Skills</h2>
            <span className="rounded-full border border-line bg-base/60 px-2.5 py-1 text-[11px] font-bold text-ink-dim">
              {allSkills.length} skills
            </span>
          </div>
          <ul className="mt-5 space-y-3.5">
            {allSkills.map((s) => (
              <li key={s.name}>
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-bold text-ink">{s.name}</span>
                  <span className="flex items-center gap-2">
                    <span className="rounded-md bg-raised px-1.5 py-0.5 text-[10px] font-semibold text-ink-faint">
                      {s.category}
                    </span>
                    <span className="font-mono text-xs text-accent-soft">{s.level}%</span>
                  </span>
                </div>
                <Progress
                  value={s.level}
                  height="h-1.5"
                  className="mt-1.5 bg-base/70"
                  barClassName={s.level >= 80 ? 'bg-success' : 'bg-accent'}
                />
              </li>
            ))}
          </ul>
        </section>

        {/* Gaps */}
        <section className="card-raised p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-ink">Gaps to Close</h2>
            <span className="rounded-full border border-line bg-base/60 px-2.5 py-1 text-[11px] font-bold text-ink-dim">
              Prioritised by impact
            </span>
          </div>
          <ul className="mt-5 space-y-5">
            {skillGaps.map((g) => (
              <li key={g.name}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-bold text-ink">{g.name}</span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${priorityStyle[g.priority]}`}
                  >
                    {g.priority} priority
                  </span>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-14 shrink-0 text-[11px] font-semibold text-ink-faint">Now</span>
                    <Progress value={g.current} height="h-1.5" className="bg-base/70" barClassName="bg-ink-dim/50" />
                    <span className="w-9 text-right font-mono text-[11px] text-ink-faint">{g.current}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-14 shrink-0 text-[11px] font-semibold text-ink-faint">Target</span>
                    <Progress value={g.target} height="h-1.5" className="bg-base/70" barClassName="bg-accent" />
                    <span className="w-9 text-right font-mono text-[11px] text-accent-soft">{g.target}%</span>
                  </div>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-dim">{g.reason}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Improvement suggestions */}
      <section className="card-raised p-5">
        <h2 className="font-display text-lg font-bold text-ink">Where to Start</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            {
              title: 'Begin with system design',
              detail: 'Your highest-impact gap. Start with scaling and API-design basics, then two guided case studies.',
            },
            {
              title: 'Add testing to an existing project',
              detail: 'Write tests for your capstone instead of starting something new — it doubles as portfolio evidence.',
            },
            {
              title: 'Schedule focused practice blocks',
              detail: 'Two 90-minute sessions a week on one gap at a time beats scattered multi-skill cramming.',
            },
          ].map((c) => (
            <div key={c.title} className="rounded-xl border border-line bg-base/60 p-4">
              <h3 className="text-sm font-bold text-ink">{c.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-dim">{c.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
