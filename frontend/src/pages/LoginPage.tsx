
import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import {
  AuthShell,
  PasswordInput,
  FieldError,
  FormAlert,
  SubmitButton,
} from '@/components/common/AuthUI';

import { useAuth } from '@/context/AuthContext';
import { ApiError } from '@/services/api';

export default function LoginPage() {
  const { signIn } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  // Recover the page the user originally wanted to visit.
  const from = location.state?.from;

  const redirectTo =
    from &&
    typeof from === 'object' &&
    typeof from.pathname === 'string' &&
    from.pathname.startsWith('/') &&
    !from.pathname.startsWith('//')
      ? `${from.pathname}${from.search ?? ''}${from.hash ?? ''}`
      : '/dashboard';

  function validate() {
    const errors: typeof fieldErrors = {};

    if (!email.trim()) {
      errors.email = 'Email is required.';
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      errors.email = 'Enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Password is required.';
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setFormError('');

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      await signIn(email.trim(), password);

      navigate(redirectTo, { replace: true });
    } catch (err) {
      setFormError(
        err instanceof ApiError && err.status !== 0
          ? err.message
          : 'Sign-in failed. Please check your connection and try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue building your career strategy."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && <FormAlert message={formError} />}

        {/* Email */}
        <div>
          <label htmlFor="email" className="label">
            Email
          </label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setFieldErrors((previous) => ({
                ...previous,
                email: undefined,
              }));
            }}
            placeholder="you@college.edu"
            autoComplete="email"
            className="input"
          />

          <FieldError message={fieldErrors.email} />
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="label">
              Password
            </label>

            <button
              type="button"
              onClick={() =>
                setFormError(
                  'Password reset is not connected yet. This feature will be available soon.'
                )
              }
              className="text-xs font-semibold text-accent-soft hover:text-ink"
            >
              Forgot password?
            </button>
          </div>

          <PasswordInput
            value={password}
            onChange={(value) => {
              setPassword(value);
              setFieldErrors((previous) => ({
                ...previous,
                password: undefined,
              }));
            }}
            placeholder="Your password"
            autoComplete="current-password"
          />

          <FieldError message={fieldErrors.password} />
        </div>

        {/* Submit */}
        <SubmitButton loading={loading}>
          Sign In
        </SubmitButton>

        {/* Register */}
        <p className="text-center text-sm text-ink-dim">
          New to ORVANTA?{' '}
          <Link
            to="/register"
            className="font-bold text-accent-soft hover:text-ink"
          >
            Create an account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
