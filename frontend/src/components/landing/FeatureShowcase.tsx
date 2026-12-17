import type { ReactNode } from 'react';
import { FileSearch, Sparkles, Target, Map, MessagesSquare, ClipboardList } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { Progress } from '@/components/common/Progress';

function Panel({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-line bg-soft/80 p-6 transition-colors duration-300 hover:border-accent/35 ${className}`}
    >
      {children}
    </div>
  );
}

function PanelIcon({ icon: Icon, tint }: { icon: typeof FileSearch; tint: string }) {
  return (
    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${tint}`}>
      <Icon className="h-5 w-5" />
    </div>
  );
}

function MiniRow({ label, value, tone = 'bg-accent' }: { label: string; value: number; tone?: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-28 shrink-0 truncate text-xs font-semibold text-ink-dim">{label}</span>
      <Progress value={value} height="h-1.5" barClassName={tone} className="bg-base/70" />
      <span className="w-9 text-right font-mono text-[11px] text-ink-faint">{value}%</span>
    </div>
  );
}

export default function FeatureShowcase() {
  return (
    <section id="platform" className="section-pad">
      <div className="container-orvanta">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">The Platform</span>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Every step of the placement journey, in one intelligent workspace.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-dim">
              Six connected modules that understand your profile and work together —
              not six disconnected tools.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Resume Intelligence — large feature panel */}
          <Reveal className="lg:col-span-2" delay={0.05}>
            <Panel className="h-full">
              <div className="grid h-full gap-6 sm:grid-cols-2">
                <div className="flex flex-col">
                  <PanelIcon icon={FileSearch} tint="bg-accent/15 text-accent-soft" />
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">Resume Intelligence</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                    Deep resume analysis that identifies strengths and weaknesses, and
                    extracts the skills recruiters actually search for.
                  </p>
                  <div className="mt-auto pt-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-soft">
                      <Sparkles className="h-3.5 w-3.5" />
                      AI-powered
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-3 rounded-xl border border-line bg-raised p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">
                    Resume score · 74/100
                  </p>
                  <MiniRow label="Structure" value={86} />
                  <MiniRow label="Keywords" value={74} />
                  <MiniRow label="Impact" value={58} tone="bg-warn" />
                  <MiniRow label="Clarity" value={82} tone="bg-success" />
                </div>
              </div>
            </Panel>
          </Reveal>

          {/* Smart Job Matching */}
          <Reveal delay={0.1}>
            <Panel className="h-full">
              <PanelIcon icon={Sparkles} tint="bg-cyan-brand/15 text-cyan-brand" />
              <h3 className="mt-4 font-display text-xl font-bold text-ink">Smart Job Matching</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                Relevant job recommendations with a clear skill-to-job alignment
                explanation for every match — so you know why a role fits.
              </p>
              <div className="mt-5 space-y-2 rounded-xl border border-line bg-raised p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-ink">Nimbus Labs · Frontend</span>
                  <span className="font-mono text-xs font-bold text-success">91%</span>
                </div>
                <p className="text-xs leading-relaxed text-ink-dim">
                  Strong overlap: React, TypeScript, CSS. Missing: Testing.
                </p>
              </div>
            </Panel>
          </Reveal>

          {/* Skill Gap Analysis */}
          <Reveal delay={0.05}>
            <Panel className="h-full">
              <PanelIcon icon={Target} tint="bg-accent/15 text-accent-soft" />
              <h3 className="mt-4 font-display text-xl font-bold text-ink">Skill Gap Analysis</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                See exactly where you stand against the roles you want, with
                prioritised improvement areas.
              </p>
              <div className="mt-5 space-y-2.5">
                <MiniRow label="System Design" value={30} tone="bg-danger" />
                <MiniRow label="Testing" value={22} tone="bg-danger" />
                <MiniRow label="Statistics" value={38} tone="bg-warn" />
              </div>
            </Panel>
          </Reveal>

          {/* Career Roadmap — wide */}
          <Reveal className="lg:col-span-2" delay={0.1}>
            <Panel className="h-full">
              <div className="grid h-full gap-6 sm:grid-cols-2">
                <div className="flex flex-col">
                  <PanelIcon icon={Map} tint="bg-success/15 text-success" />
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">
                    Personalized Career Roadmap
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                    Learning milestones, recommended skills and a progression path
                    that adapts as you grow — from fundamentals to placement-ready.
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {['Milestones', 'Skill plan', 'Progress tracking'].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line bg-raised px-2.5 py-1 text-[11px] font-semibold text-ink-dim"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-3 rounded-xl border border-line bg-raised p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">
                    Stage 2 · Skill Depth
                  </p>
                  <MiniRow label="System design" value={55} />
                  <MiniRow label="Testing & tooling" value={20} tone="bg-warn" />
                  <div className="flex items-center gap-2 pt-1 text-xs text-ink-dim">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    Stage 1 · Foundations — complete
                  </div>
                </div>
              </div>
            </Panel>
          </Reveal>

          {/* Interview Coach */}
          <Reveal delay={0.05}>
            <Panel className="h-full">
              <PanelIcon icon={MessagesSquare} tint="bg-cyan-brand/15 text-cyan-brand" />
              <h3 className="mt-4 font-display text-xl font-bold text-ink">AI Interview Coach</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                Practise with role-relevant questions and get structured feedback on
                your answers before it counts.
              </p>
              <div className="mt-5 rounded-xl border border-line bg-raised p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">
                  Practice prompt
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-dim">
                  &ldquo;Walk me through how you&apos;d make a slow API feel fast for users.&rdquo;
                </p>
                <div className="mt-3 flex gap-2">
                  <span className="rounded-md bg-accent/15 px-2 py-1 text-[10px] font-bold text-accent-soft">
                    Clarity 8/10
                  </span>
                  <span className="rounded-md bg-cyan-brand/15 px-2 py-1 text-[10px] font-bold text-cyan-brand">
                    Depth 6/10
                  </span>
                </div>
              </div>
            </Panel>
          </Reveal>

          {/* Application Tracker — wide */}
          <Reveal className="lg:col-span-3" delay={0.1}>
            <Panel>
              <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-center">
                <div>
                  <PanelIcon icon={ClipboardList} tint="bg-warn/15 text-warn" />
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">Application Tracker</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-dim">
                    Keep every application organised — from applied to offer — and see
                    your interview progress at a glance.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {[
                    { label: 'Applied', n: 2, tone: 'text-ink' },
                    { label: 'Shortlisted', n: 1, tone: 'text-cyan-brand' },
                    { label: 'Interview', n: 1, tone: 'text-accent-soft' },
                    { label: 'Offered', n: 1, tone: 'text-success' },
                    { label: 'Rejected', n: 1, tone: 'text-danger' },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-line bg-raised p-3 text-center">
                      <p className={`font-display text-2xl font-bold ${s.tone}`}>{s.n}</p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-ink-faint">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Panel>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
