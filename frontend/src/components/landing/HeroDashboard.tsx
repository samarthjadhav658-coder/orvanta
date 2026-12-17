import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CircleCheck } from 'lucide-react';
import { Progress, ScoreRing } from '@/components/common/Progress';

const recommendedRoles = [
  { title: 'Frontend Engineer — Nimbus Labs', score: 91 },
  { title: 'Platform SDE — Corewave', score: 84 },
  { title: 'Data Analyst — Fintrail', score: 77 },
];

const skillTips = [
  { skill: 'System Design', lift: '+23%' },
  { skill: 'Testing (Jest)', lift: '+18%' },
];

export default function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.21, 0.6, 0.35, 1] }}
      className="relative mx-auto w-full max-w-[560px]"
    >
      {/* soft ambient glows behind the panel */}
      <div aria-hidden className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent/25 blur-[110px]" />
      <div aria-hidden className="absolute -bottom-12 -right-10 h-64 w-64 rounded-full bg-cyan-brand/20 blur-[110px]" />

      <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-soft/90 shadow-[0_40px_120px_-30px_rgba(130,107,255,0.35)] backdrop-blur">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-line px-5 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warn/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
          <span className="ml-3 rounded-md bg-raised px-2.5 py-1 font-mono text-[10px] tracking-wide text-ink-faint">
            orvanta · career intelligence
          </span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-line bg-raised px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-faint">
            <Sparkles className="h-3 w-3 text-accent-soft" />
            Demo
          </span>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          {/* top row: two KPI tiles */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-line bg-raised p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">
                Profile Strength
              </p>
              <div className="mt-3 flex items-center gap-4">
                <ScoreRing value={78} size={76} label="Complete" />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink">Strong start</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-dim">
                    Add two skills to reach 90% and unlock deeper matches.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-raised p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">
                Skill Alignment
              </p>
              <div className="mt-3 flex items-center gap-4">
                <ScoreRing value={74} size={76} label="Aligned" />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink">Frontend track</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-dim">
                    Closest alignment with 3 of 5 recommended roles.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* recommended opportunities */}
          <div className="rounded-2xl border border-line bg-raised p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">
                Recommended Opportunities
              </p>
              <span className="text-[11px] font-semibold text-accent-soft">View all</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {recommendedRoles.map((r, i) => (
                <li key={r.title} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-xs font-bold text-accent-soft">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-ink">{r.title}</p>
                    <Progress
                      value={r.score}
                      height="h-1.5"
                      barClassName={r.score >= 85 ? 'bg-success' : 'bg-accent'}
                      className="mt-1.5 bg-base/70"
                    />
                  </div>
                  <span className="font-mono text-xs font-semibold text-cyan-brand">{r.score}%</span>
                </li>
              ))}
            </ul>
          </div>

          {/* bottom row: roadmap + skill tips */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-raised p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">
                Roadmap Preview
              </p>
              <ul className="mt-3 space-y-2.5">
                <li className="flex items-center gap-2 text-[13px] text-ink-dim">
                  <CircleCheck className="h-4 w-4 shrink-0 text-success" />
                  CS fundamentals · complete
                </li>
                <li className="flex items-center gap-2 text-[13px] text-ink-dim">
                  <span className="h-4 w-4 shrink-0 rounded-full border-2 border-accent" />
                  System design · in progress
                </li>
                <li className="flex items-center gap-2 text-[13px] text-ink-dim">
                  <span className="h-4 w-4 shrink-0 rounded-full border-2 border-line-strong" />
                  Interview sprint · Apr
                </li>
              </ul>
            </div>
            <div className="flex flex-col rounded-2xl border border-accent/25 bg-gradient-to-br from-accent/15 to-cyan-brand/10 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-accent-soft">
                Skill Suggestions
              </p>
              <ul className="mt-3 space-y-2">
                {skillTips.map((t) => (
                  <li key={t.skill} className="flex items-center justify-between text-[13px]">
                    <span className="font-semibold text-ink">{t.skill}</span>
                    <span className="font-mono text-xs font-bold text-cyan-brand">{t.lift}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-bold text-accent-soft hover:text-ink"
              >
                Build my profile
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
