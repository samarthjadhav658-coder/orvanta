import { CircleCheck, Circle, CircleDot, Clock } from 'lucide-react';
import { PageHeader, DemoBanner } from '@/components/dashboard/PageShell';
import { Progress, ScoreRing } from '@/components/common/Progress';
import { milestones, allSkills, DEMO_NOTICE } from '@/data/demo';

export default function CareerRoadmapPage() {
  const overall = Math.round(milestones.reduce((acc, m) => acc + m.progress, 0) / milestones.length);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Career Roadmap"
        description="A staged path from foundations to placement-ready, personalised to your profile and goals."
      />

      <DemoBanner note={DEMO_NOTICE} />

      {/* Overview */}
      <section className="card-raised flex flex-col items-center gap-6 p-6 sm:flex-row sm:gap-8">
        <ScoreRing value={overall} size={104} label="Overall" />
        <div className="flex-1 text-center sm:text-left">
          <h2 className="font-display text-lg font-bold text-ink">You&apos;re in Stage 2 · Skill Depth</h2>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-dim">
            Foundations are complete. Focus on system design and testing to unlock
            the placement-ready stage. Consistent weekly progress matters more than
            speed.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            {['Stage 1 ✓', 'Stage 2 · in progress', 'Stage 3 · locked'].map((t, i) => (
              <span
                key={t}
                className={`rounded-full border px-3 py-1 text-[11px] font-bold ${
                  i === 0
                    ? 'border-success/30 bg-success/10 text-success'
                    : i === 1
                      ? 'border-accent/30 bg-accent/10 text-accent-soft'
                      : 'border-line bg-raised text-ink-faint'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="card-raised p-5 sm:p-6">
        <h2 className="font-display text-lg font-bold text-ink">Learning Milestones</h2>
        <ol className="relative mt-6 space-y-8 border-l border-line pl-8">
          {milestones.map((m) => (
            <li key={m.id} className="relative">
              <span className="absolute -left-[41px] top-0">
                {m.done ? (
                  <CircleCheck className="h-6 w-6 rounded-full bg-soft text-success" />
                ) : m.progress > 0 ? (
                  <CircleDot className="h-6 w-6 rounded-full bg-soft text-accent" />
                ) : (
                  <Circle className="h-6 w-6 rounded-full bg-soft text-line-strong" />
                )}
              </span>
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">
                {m.stage}
              </p>
              <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className={`text-[15px] font-bold ${m.done ? 'text-ink-dim line-through' : 'text-ink'}`}>
                  {m.title}
                </h3>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-faint">
                  <Clock className="h-3 w-3" /> {m.targetDate}
                </span>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-dim">{m.description}</p>
              <div className="mt-3 flex items-center gap-3">
                <Progress
                  value={m.progress}
                  height="h-1.5"
                  className="bg-base/70"
                  barClassName={m.done ? 'bg-success' : 'bg-accent'}
                />
                <span className="shrink-0 font-mono text-[11px] text-ink-faint">{m.progress}%</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Recommended skills */}
      <section className="card-raised p-5">
        <h2 className="font-display text-lg font-bold text-ink">Recommended Skills for Your Track</h2>
        <p className="mt-1 text-xs text-ink-faint">
          Frontend engineering track — based on your profile and target roles.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {allSkills.slice(0, 8).map((s) => (
            <div key={s.name} className="rounded-xl border border-line bg-base/60 p-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-ink">{s.name}</span>
                <span className="font-mono text-[11px] text-accent-soft">{s.level}%</span>
              </div>
              <Progress
                value={s.level}
                height="h-1"
                className="mt-2.5 bg-base/70"
                barClassName={s.level >= 80 ? 'bg-success' : 'bg-accent'}
              />
              <p className="mt-2 text-[11px] text-ink-faint">{s.category}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
