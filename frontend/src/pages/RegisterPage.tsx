import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AuthShell,
  PasswordInput,
  FieldError,
  FormAlert,
  SubmitButton,
} from '@/components/common/AuthUI';
import { useAuth } from '@/context/AuthContext';
import { ApiError } from '@/services/api';

const branches = [
  'Computer Science',
  'Information Technology',
  'Electronics & Communication',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Other',
];

const currentYear = new Date().getFullYear();
const gradYears = Array.from({ length: 7 }, (_, i) => currentYear - 1 + i);

export default function RegisterPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: '',
    branch: branches[0],
    gradYear: String(currentYear + 1),
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (!form.password) errs.password = 'Password is required.';
    else if (form.password.length < 8) errs.password = 'Use at least 8 characters.';
    if (form.confirmPassword !== form.password) errs.confirmPassword = 'Passwords do not match.';
    if (!form.college.trim()) errs.college = 'College is required.';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await signUp({
  fullName: form.fullName.trim(),
  email: form.email.trim(),
  password: form.password,
  college: form.college.trim(),
  branch: form.branch,
  graduationYear: Number(form.gradYear),
});
      navigate('/dashboard');
    } catch (err) {
      setFormError(
        err instanceof ApiError && err.status !== 0
          ? err.message
          : 'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start building an intelligent, structured path towards your career goals."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && <FormAlert message={formError} />}

        <div>
          <label htmlFor="fullName" className="label">Full Name</label>
          <input
            id="fullName"
            value={form.fullName}
            onChange={(e) => set('fullName')(e.target.value)}
            placeholder="Your full name"
            autoComplete="name"
            className="input"
          />
          <FieldError message={fieldErrors.fullName} />
        </div>

        <div>
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => set('email')(e.target.value)}
            placeholder="you@college.edu"
            autoComplete="email"
            className="input"
          />
          <FieldError message={fieldErrors.email} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="password" className="label">Password</label>
            <PasswordInput
              value={form.password}
              onChange={set('password')}
              placeholder="8+ characters"
              autoComplete="new-password"
            />
            <FieldError message={fieldErrors.password} />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="label">Confirm</label>
            <PasswordInput
              value={form.confirmPassword}
              onChange={set('confirmPassword')}
              placeholder="Repeat password"
              autoComplete="new-password"
            />
            <FieldError message={fieldErrors.confirmPassword} />
          </div>
        </div>

        <div>
          <label htmlFor="college" className="label">College</label>
          <input
            id="college"
            value={form.college}
            onChange={(e) => set('college')(e.target.value)}
            placeholder="Your college or university"
            className="input"
          />
          <FieldError message={fieldErrors.college} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="branch" className="label">Branch</label>
            <select
              id="branch"
              value={form.branch}
              onChange={(e) => set('branch')(e.target.value)}
              className="input"
            >
              {branches.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="gradYear" className="label">Graduation Year</label>
            <select
              id="gradYear"
              value={form.gradYear}
              onChange={(e) => set('gradYear')(e.target.value)}
              className="input"
            >
              {gradYears.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>

        <SubmitButton loading={loading}>Create Account</SubmitButton>

        <p className="text-center text-sm text-ink-dim">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-accent-soft hover:text-ink">
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
