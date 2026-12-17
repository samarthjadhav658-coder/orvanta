
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CircleCheck,
  Plus,
  X,
  Save,
  Mail,
  GraduationCap,
  Target,
  FileText,
} from 'lucide-react';

import { PageHeader, DemoBanner } from '@/components/dashboard/PageShell';
import { Progress } from '@/components/common/Progress';
import { api, type Student, type StudentSkill } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

const tabs = [
  'Personal',
  'Education',
  'Skills',
  'Career Preferences',
  'Account',
] as const;

type Tab = (typeof tabs)[number];

const initialPrefs = {
  targetRoles: 'Frontend Engineer, UI Engineer',
  locations: 'Bengaluru, Remote',
  workMode: 'Hybrid',
  startingSalary: '₹10 LPA',
};

export default function ProfilePage() {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const [tab, setTab] = useState<Tab>('Personal');

  const [profile, setProfile] = useState<Student | null>(null);
  const [skills, setSkills] = useState<StudentSkill[]>([]);

  const [profileLoading, setProfileLoading] = useState(true);
  const [skillsLoading, setSkillsLoading] = useState(true);

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingSkill, setSavingSkill] = useState(false);

  const [newSkill, setNewSkill] = useState('');
  const [newProficiency, setNewProficiency] =
    useState<StudentSkill['proficiency']>('Beginner');

  const [prefs, setPrefs] = useState(initialPrefs);

  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch actual profile from FastAPI
  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const data = await api.profile.get();

        if (active) {
          setProfile(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load your profile.'
          );
        }
      } finally {
        if (active) {
          setProfileLoading(false);
        }
      }
    }

    async function loadSkills() {
      try {
        const data = await api.skills.list();

        if (active) {
          setSkills(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load your skills.'
          );
        }
      } finally {
        if (active) {
          setSkillsLoading(false);
        }
      }
    }

    loadProfile();
    loadSkills();

    return () => {
      active = false;
    };
  }, []);

  // Update profile fields in the backend
  async function saveProfile(payload: Partial<Student>) {
    setError('');
    setSuccess('');
    setSavingProfile(true);

    try {
      const updatedProfile = await api.profile.update(payload);

      setProfile(updatedProfile);
      setSuccess('Profile updated successfully.');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to update your profile.'
      );
    } finally {
      setSavingProfile(false);
    }
  }

  // Add skill to PostgreSQL
  async function addSkill() {
    const name = newSkill.trim();

    if (!name) return;

    setError('');
    setSuccess('');
    setSavingSkill(true);

    try {
      const createdSkill = await api.skills.create({
        name,
        proficiency: newProficiency,
      });

      setSkills((previous) => [...previous, createdSkill]);
      setNewSkill('');
      setNewProficiency('Beginner');
      setSuccess('Skill added successfully.');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to add skill.'
      );
    } finally {
      setSavingSkill(false);
    }
  }

  // Update skill proficiency in PostgreSQL
  async function updateSkill(
    id: number,
    proficiency: StudentSkill['proficiency']
  ) {
    setError('');
    setSuccess('');

    try {
      const updatedSkill = await api.skills.update(id, {
        proficiency,
      });

      setSkills((previous) =>
        previous.map((skill) =>
          skill.id === id ? updatedSkill : skill
        )
      );

      setSuccess('Skill updated successfully.');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to update skill.'
      );
    }
  }

  // Delete skill from PostgreSQL
  async function removeSkill(id: number) {
    setError('');
    setSuccess('');

    try {
      await api.skills.remove(id);

      setSkills((previous) =>
        previous.filter((skill) => skill.id !== id)
      );

      setSuccess('Skill removed successfully.');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to remove skill.'
      );
    }
  }

  function savePrefs() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  }

  function handleSignOut() {
    signOut();
    navigate('/login', { replace: true });
  }

  const fullName = profile?.full_name || 'Student';

  const initials = fullName
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  const completionFields = profile
    ? [
        profile.full_name,
        profile.email,
        profile.college,
        profile.branch,
        profile.cgpa,
        profile.graduation_year,
      ]
    : [];

  const profileCompletion = Math.round(
    (completionFields.filter(
      (value) => value !== null && value !== undefined && value !== ''
    ).length /
      6) *
      100
  );

  if (profileLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-ink-dim">
          Loading your profile...
        </p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p className="text-sm text-danger">
          {error || 'Unable to load your profile.'}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="btn-secondary mt-4"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Profile & Settings"
        description="Your personal details, education, skills and career preferences."
      />

      <DemoBanner
        note="Personal details, education and skills are connected to your FastAPI backend. Career preferences and resume management are not yet connected."
      />

      {/* Feedback messages */}
      {error && (
        <div className="rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm text-danger">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-success/30 bg-success/10 p-4 text-sm text-success">
          {success}
        </div>
      )}

      {/* Profile summary */}
      <section className="card-raised flex flex-wrap items-center gap-6 p-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-cyan-brand font-display text-2xl font-bold text-white">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="font-display text-xl font-bold text-ink">
            {fullName}
          </h2>

          <p className="mt-0.5 text-sm text-ink-dim">
            {profile.email}
          </p>

          <p className="text-sm text-ink-dim">
            {profile.college || 'Add your college'}
          </p>
        </div>

        <div className="w-full sm:w-52">
          <div className="flex items-center justify-between text-xs font-bold text-ink-dim">
            <span>Profile completion</span>
            <span className="font-mono text-accent-soft">
              {profileCompletion}%
            </span>
          </div>

          <Progress
            value={profileCompletion}
            className="mt-2 bg-base/70"
          />
        </div>
      </section>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto rounded-xl border border-line bg-soft/60 p-1.5">
        {tabs.map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-[13px] font-bold transition-colors ${
              tab === item
                ? 'bg-accent/15 text-accent-soft'
                : 'text-ink-dim hover:bg-raised hover:text-ink'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Personal tab */}
      {tab === 'Personal' && (
        <section className="card-raised space-y-5 p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="p-name" className="label">
                Full Name
              </label>

              <input
                id="p-name"
                value={profile.full_name}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    full_name: e.target.value,
                  })
                }
                className="input"
              />
            </div>

            <div>
              <label htmlFor="p-email" className="label">
                Email
              </label>

              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />

                <input
                  id="p-email"
                  value={profile.email}
                  className="input pl-10"
                  type="email"
                  disabled
                />
              </div>

              <p className="mt-1 text-[11px] text-ink-faint">
                Email cannot currently be changed.
              </p>
            </div>
          </div>

          <p className="text-xs text-ink-faint">
            Phone number, location and About section will be connected
            when their backend fields are implemented.
          </p>

          <button
            onClick={() =>
              saveProfile({
                full_name: profile.full_name,
              })
            }
            disabled={savingProfile}
            className="btn-primary disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {savingProfile ? 'Saving...' : 'Save Changes'}
          </button>
        </section>
      )}

      {/* Education tab */}
      {tab === 'Education' && (
        <section className="card-raised space-y-5 p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="e-college" className="label">
                College / University
              </label>

              <input
                id="e-college"
                value={profile.college ?? ''}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    college: e.target.value || null,
                  })
                }
                className="input"
                placeholder="Enter college name"
              />
            </div>

            <div>
              <label htmlFor="e-branch" className="label">
                Branch
              </label>

              <input
                id="e-branch"
                value={profile.branch ?? ''}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    branch: e.target.value || null,
                  })
                }
                className="input"
                placeholder="e.g. Computer Science"
              />
            </div>

            <div>
              <label htmlFor="e-grad" className="label">
                Graduation Year
              </label>

              <input
                id="e-grad"
                type="number"
                value={profile.graduation_year ?? ''}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    graduation_year: e.target.value
                      ? Number(e.target.value)
                      : null,
                  })
                }
                className="input"
                placeholder="2027"
              />
            </div>

            <div>
              <label htmlFor="e-cgpa" className="label">
                CGPA
              </label>

              <input
                id="e-cgpa"
                type="number"
                min="0"
                max="10"
                step="0.01"
                value={profile.cgpa ?? ''}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    cgpa: e.target.value
                      ? Number(e.target.value)
                      : null,
                  })
                }
                className="input"
                placeholder="Out of 10"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-line bg-base/60 p-4">
            <GraduationCap className="h-5 w-5 shrink-0 text-accent-soft" />

            <p className="text-xs leading-relaxed text-ink-dim">
              Your education details feed into placement eligibility
              filters and future job recommendations.
            </p>
          </div>

          <button
            onClick={() =>
              saveProfile({
                college: profile.college,
                branch: profile.branch,
                graduation_year: profile.graduation_year,
                cgpa: profile.cgpa,
              })
            }
            disabled={savingProfile}
            className="btn-primary disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {savingProfile ? 'Saving...' : 'Save Changes'}
          </button>
        </section>
      )}

      {/* Skills tab */}
      {tab === 'Skills' && (
        <section className="card-raised p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-ink">
              Your Skills
            </h2>

            <div className="flex flex-wrap gap-2">
              <input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="Add a skill..."
                className="input w-40"
                aria-label="New skill name"
              />

              <select
                value={newProficiency}
                onChange={(e) =>
                  setNewProficiency(
                    e.target.value as StudentSkill['proficiency']
                  )
                }
                className="input w-36"
                aria-label="New skill proficiency"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>

              <button
                onClick={addSkill}
                disabled={savingSkill || !newSkill.trim()}
                className="btn-secondary disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                {savingSkill ? 'Adding...' : 'Add'}
              </button>
            </div>
          </div>

          {skillsLoading ? (
            <p className="mt-5 text-sm text-ink-dim">
              Loading skills...
            </p>
          ) : skills.length === 0 ? (
            <p className="mt-5 rounded-xl border border-line bg-base/60 p-5 text-sm text-ink-dim">
              You haven't added any skills yet. Add your first skill above.
            </p>
          ) : (
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {skills.map((skill) => (
                <li
                  key={skill.id}
                  className="rounded-xl border border-line bg-base/60 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[13px] font-bold text-ink">
                      {skill.name}
                    </span>

                    <button
                      onClick={() => removeSkill(skill.id)}
                      className="rounded p-1 text-ink-faint hover:text-danger"
                      aria-label={`Remove ${skill.name}`}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <label className="mt-3 block text-[11px] text-ink-faint">
                    Proficiency
                  </label>

                  <select
                    value={skill.proficiency}
                    onChange={(e) =>
                      updateSkill(
                        skill.id,
                        e.target.value as StudentSkill['proficiency']
                      )
                    }
                    className="input mt-1"
                    aria-label={`${skill.name} proficiency`}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Career Preferences tab */}
      {tab === 'Career Preferences' && (
        <section className="card-raised space-y-5 p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="cp-roles" className="label">
                Target Roles
              </label>

              <input
                id="cp-roles"
                value={prefs.targetRoles}
                onChange={(e) =>
                  setPrefs((p) => ({
                    ...p,
                    targetRoles: e.target.value,
                  }))
                }
                className="input"
              />
            </div>

            <div>
              <label htmlFor="cp-locations" className="label">
                Preferred Locations
              </label>

              <input
                id="cp-locations"
                value={prefs.locations}
                onChange={(e) =>
                  setPrefs((p) => ({
                    ...p,
                    locations: e.target.value,
                  }))
                }
                className="input"
              />
            </div>

            <div>
              <label htmlFor="cp-mode" className="label">
                Work Mode
              </label>

              <select
                id="cp-mode"
                value={prefs.workMode}
                onChange={(e) =>
                  setPrefs((p) => ({
                    ...p,
                    workMode: e.target.value,
                  }))
                }
                className="input"
              >
                <option>On-site</option>
                <option>Hybrid</option>
                <option>Remote</option>
              </select>
            </div>

            <div>
              <label htmlFor="cp-salary" className="label">
                Expected Starting Salary
              </label>

              <input
                id="cp-salary"
                value={prefs.startingSalary}
                onChange={(e) =>
                  setPrefs((p) => ({
                    ...p,
                    startingSalary: e.target.value,
                  }))
                }
                className="input"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-accent/25 bg-accent/5 p-4">
            <Target className="h-5 w-5 shrink-0 text-accent-soft" />

            <p className="text-xs leading-relaxed text-ink-dim">
              Career preferences are currently stored locally in this
              prototype. Backend persistence will be added later.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={savePrefs} className="btn-primary">
              <Save className="h-4 w-4" />
              Save Preferences
            </button>

            {saved && (
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-success">
                <CircleCheck className="h-4 w-4" />
                Saved locally
              </span>
            )}
          </div>
        </section>
      )}

      {/* Account tab */}
      {tab === 'Account' && (
        <section className="card-raised space-y-5 p-6">
          <div>
            <h2 className="font-display text-lg font-bold text-ink">
              Resume
            </h2>

            <div className="mt-3 flex items-center gap-3.5 rounded-xl border border-line bg-base/60 p-4">
              <FileText className="h-5 w-5 shrink-0 text-accent-soft" />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-ink">
                  No resume uploaded yet
                </p>
                <p className="text-xs text-ink-dim">
                  Resume upload integration is coming soon.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-line pt-5">
            <h2 className="font-display text-lg font-bold text-ink">
              Session
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-ink-dim">
              Your account is authenticated through the FastAPI backend
              using JWT tokens.
            </p>

            <button
              onClick={handleSignOut}
              className="btn-secondary mt-4"
            >
              Sign out of this device
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
