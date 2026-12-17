
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FileText,
  Target,
  Briefcase,
  Map,
  MessagesSquare,
  CircleCheck,
  Circle,
  Sparkles,
} from 'lucide-react';

import { PageHeader } from '@/components/dashboard/PageShell';
import { ScoreRing } from '@/components/common/Progress';
import { useAuth } from '@/context/AuthContext';
import { api, ApiError, type DashboardSummary } from '@/services/api';

const quickActions = [
  { label: 'Analyze Resume', to: '/resume-analysis', icon: FileText },
  { label: 'Browse Job Matches', to: '/job-matches', icon: Briefcase },
  { label: 'View Skill Gaps', to: '/skill-gap', icon: Target },
  { label: 'Practice Interviews', to: '/interview-prep', icon: MessagesSquare },
  { label: 'Continue Roadmap', to: '/career-roadmap', icon: Map },
];

function ComingSoonCard({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: typeof FileText;
}) {
  return (
    <section className="card-raised p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15">
          <Icon className="h-5 w-5 text-accent-soft" />
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-ink">{title}</h2>
          <p className="text-xs text-ink-faint">Coming soon</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-dim">
        {description}
      </p>
    </section>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();

  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        setLoading(true);
        setError('');

        const data = await api.dashboard.getSummary();

        if (active) {
          setSummary(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof ApiError
              ? err.message
              : 'Unable to load dashboard information.'
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const firstName = user?.name?.trim().split(/\s+/)[0] || 'there';

  const student = summary?.student;

  const description = student
    ? [student.branch, student.college].filter(Boolean).join(' · ') ||
      'Your career journey starts here.'
    : 'Your career journey starts here.';

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title={`Welcome back, ${firstName}`}
        description={description}
        actions={
          <Link to="/profile" className="btn-secondary">
            Complete Profile
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {loading ? (
        <div className="card-raised p-8 text-center text-sm text-ink-dim">
          Loading your dashboard...
        </div>
      ) : error ? (
        <div className="card-raised space-y-3 p-6">
          <p className="text-sm font-semibold text-danger">
            {error}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn-secondary"
          >
            Try again
          </button>
        </div>
      ) : summary ? (
        <>
          <section className="grid gap-4 md:grid-cols-3">
            <div className="card-raised flex items-center gap-5 p-5">
              <ScoreRing
                value={summary.profile_completion}
                label="Profile"
              />
              <div>
                <h2 className="text-sm font-bold text-ink">
                  Profile Completion
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-dim">
                  {summary.completed_profile_fields} of{' '}
                  {summary.total_profile_fields} profile fields completed.
                </p>
              </div>
            </div>

            <div className="card-raised flex items-center gap-5 p-5">
              <ScoreRing value={0} label="Ready" />
              <div>
                <h2 className="text-sm font-bold text-ink">
                  Career Readiness
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-dim">
                  Readiness scoring will be available after the career
                  assessment is implemented.
                </p>
              </div>
            </div>

            <div className="card-raised flex items-center gap-5 p-5">
              <ScoreRing value={0} label="Aligned" />
              <div>
                <h2 className="text-sm font-bold text-ink">
                  Skill Alignment
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-dim">
                  Skill alignment will be calculated after job matching
                  is implemented.
                </p>
              </div>
            </div>
          </section>

          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-6">
              <section className="card-raised p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-ink">
                    Recommended Jobs
                  </h2>
                  <Link
                    to="/job-matches"
                    className="inline-flex items-center gap-1 text-xs font-bold text-accent-soft hover:text-ink"
                  >
                    View all <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-4 rounded-xl border border-line bg-base/60 p-5 text-center">
                  <Briefcase className="mx-auto h-7 w-7 text-ink-faint" />
                  <p className="mt-2 text-sm font-semibold text-ink">
                    Job recommendations coming soon
                  </p>
                  <p className="mt-1 text-xs text-ink-dim">
                    Your job matches will appear here once the matching
                    engine is implemented.
                  </p>
                </div>
              </section>

              <ComingSoonCard
                title="Upcoming Milestones"
                description="Your personalized career roadmap and milestone progress will appear here."
                icon={Circle}
              />
            </div>

            <div className="space-y-6">
              <ComingSoonCard
                title="Resume Analysis"
                description="Upload your resume to receive real analysis, extracted skills, and improvement suggestions."
                icon={FileText}
              />

              <ComingSoonCard
                title="Recent Applications"
                description="Your job application history and application statuses will appear here."
                icon={CircleCheck}
              />

              <section className="card-raised p-5">
                <h2 className="font-display text-lg font-bold text-ink">
                  Your Skills
                </h2>
                <div className="mt-4 flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-accent-soft" />
                  <div>
                    <p className="text-2xl font-bold text-ink">
                      {summary.total_skills}
                    </p>
                    <p className="text-xs text-ink-dim">
                      Skills added to your profile
                    </p>
                  </div>
                </div>
                <Link
                  to="/profile"
                  className="btn-secondary mt-4 w-full"
                >
                  Manage Skills
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </section>
            </div>
          </div>
        </>
      ) : null}

      <section className="card-raised p-5">
        <h2 className="font-display text-lg font-bold text-ink">
          Quick Actions
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              to={action.to}
              className="flex flex-col gap-2 rounded-xl border border-line bg-base/60 p-3.5 transition-colors hover:border-accent/40 hover:bg-hover"
            >
              <action.icon className="h-4.5 w-4.5 text-accent-soft" />
              <span className="text-xs font-bold text-ink">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
