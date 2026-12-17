import { useMemo, useState } from 'react';
import { Search, MapPin, Clock, ChevronDown } from 'lucide-react';
import { PageHeader, DemoBanner } from '@/components/dashboard/PageShell';
import { Progress } from '@/components/common/Progress';
import { recommendedJobs, DEMO_NOTICE, type Job } from '@/data/demo';

const scoreTone = (s: number) =>
  s >= 85 ? 'text-success' : s >= 70 ? 'text-accent-soft' : 'text-ink-dim';

function JobCard({ job }: { job: Job }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className="card-raised p-5 transition-colors hover:border-accent/35">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-[15px] font-bold text-ink">{job.title}</h2>
          <p className="mt-1 text-sm font-semibold text-ink-dim">
            {job.company} · {job.type}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-faint">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {job.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {job.posted}
            </span>
            <span>{job.salary}</span>
          </div>
        </div>
        <div className="text-right">
          <p className={`font-display text-2xl font-bold ${scoreTone(job.matchScore)}`}>
            {job.matchScore}%
          </p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-ink-faint">Match</p>
        </div>
      </div>

      <div className="mt-4">
        <Progress
          value={job.matchScore}
          height="h-1.5"
          className="bg-base/70"
          barClassName={job.matchScore >= 85 ? 'bg-success' : 'bg-accent'}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {job.requiredSkills.map((s) => {
          const matched = job.matchedSkills.includes(s);
          return (
            <span
              key={s}
              className={`rounded-md px-2 py-1 text-[11px] font-bold ${
                matched
                  ? 'bg-success/10 text-success'
                  : 'border border-line bg-raised text-ink-faint'
              }`}
            >
              {matched ? '✓ ' : ''}{s}
            </span>
          );
        })}
      </div>

      <button
        onClick={() => setExpanded((v) => !v)}
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent-soft hover:text-ink"
      >
        {expanded ? 'Hide alignment details' : 'Why this match?'}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>

      {expanded && (
        <div className="mt-3 rounded-xl border border-line bg-base/60 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-faint">
            Skill alignment explanation
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-ink-dim">
            Your profile overlaps with <span className="font-bold text-ink">{job.matchedSkills.length}</span> of{' '}
            {job.requiredSkills.length} required skills
            {job.matchedSkills.length > 0 && <>: {job.matchedSkills.join(', ')}</>}.
            {job.missingSkills.length > 0
              ? ` Adding ${job.missingSkills.join(' and ')} would raise this match.`
              : ' You meet every listed requirement.'}
          </p>
          <p className="mt-2 text-[11px] text-ink-faint">
            This score measures similarity between your profile and the role&apos;s
            requirements — not your chance of being hired.
          </p>
        </div>
      )}
    </article>
  );
}

export default function JobMatchesPage() {
  const [query, setQuery] = useState('');
  const [minScore, setMinScore] = useState(0);
  const [type, setType] = useState('All');

  const filtered = useMemo(() => {
    return recommendedJobs.filter((j) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.requiredSkills.some((s) => s.toLowerCase().includes(q));
      const matchesType = type === 'All' || j.type === type;
      return matchesQuery && matchesType && j.matchScore >= minScore;
    });
  }, [query, minScore, type]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Job Matches"
        description="Opportunities ranked by how closely each role's requirements align with your profile."
      />

      <DemoBanner note={DEMO_NOTICE} />

      {/* Filters */}
      <section className="card-raised grid gap-4 p-4 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, company or skill…"
            className="input pl-10"
            aria-label="Search jobs"
          />
        </div>
        <div>
          <select value={type} onChange={(e) => setType(e.target.value)} className="input" aria-label="Job type">
            <option value="All">All types</option>
            <option value="Full-time">Full-time</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink-dim">
            Min. match
            <span className="font-mono text-accent-soft">{minScore}%</span>
          </label>
          <input
            type="range"
            min={0}
            max={90}
            step={5}
            value={minScore}
            onChange={(e) => setMinScore(Number(e.target.value))}
            className="w-full accent-accent"
            aria-label="Minimum match score"
          />
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="card-raised flex h-48 flex-col items-center justify-center gap-2 text-center">
          <Search className="h-7 w-7 text-line-strong" />
          <p className="text-sm font-semibold text-ink-dim">No jobs match your filters.</p>
          <button
            onClick={() => {
              setQuery('');
              setMinScore(0);
              setType('All');
            }}
            className="text-xs font-bold text-accent-soft hover:text-ink"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      <p className="text-center text-[11px] text-ink-faint">
        Match scores measure similarity between your profile and each role&apos;s
        requirements. They are not a prediction of hiring outcomes.
      </p>
    </div>
  );
}
