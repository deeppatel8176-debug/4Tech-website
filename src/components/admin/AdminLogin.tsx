import { useState, useId } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Moon,
  ShieldAlert,
  Sun,
} from 'lucide-react';
import { Logo } from '../Logo';
import { ScrollProgressBar } from '../ScrollProgressBar';
import {
  signInWithSupabase,
  type AdminSessionUser,
} from '../../utils/adminAuth';

interface AdminLoginProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onAuthenticated: (user: AdminSessionUser) => void;
  onExitAdmin: () => void;
}

export function AdminLogin({
  theme,
  onToggleTheme,
  onAuthenticated,
  onExitAdmin,
}: AdminLoginProps) {
  const emailId = useId();
  const passwordId = useId();
  const errorId = useId();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState<number>(0);

  const MAX_ATTEMPTS = 5;
  const LOCKOUT_MS = 30_000;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = Date.now();
    if (lockoutUntil > now) {
      const secondsLeft = Math.ceil((lockoutUntil - now) / 1000);
      setError(`Too many failed attempts. Try again in ${secondsLeft}s.`);
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const result = await signInWithSupabase(email, password);
      if (result.ok) {
        setFailedAttempts(0);
        setLockoutUntil(0);
        onAuthenticated(result.user);
        return;
      }

      const nextAttempts = failedAttempts + 1;
      if (nextAttempts >= MAX_ATTEMPTS) {
        setFailedAttempts(0);
        setLockoutUntil(now + LOCKOUT_MS);
        setError('Too many failed attempts. Sign in locked for 30 seconds.');
        return;
      }
      setFailedAttempts(nextAttempts);
      setError(result.message);
    } catch {
      setError('Unable to reach authentication service. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#1638FF] focus:outline-none dark:border-neutral-700 dark:bg-[#090B10] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#4D6BFF]';

  return (
    <div className="bg-blueprint-grid relative flex min-h-screen flex-col justify-between bg-white text-neutral-950 transition-colors duration-200 dark:bg-[#090B10] dark:text-neutral-100">
      <ScrollProgressBar />

      <header className="sticky top-0 z-40 border-b-2 border-neutral-950 bg-white/95 backdrop-blur-sm dark:border-neutral-800 dark:bg-[#090B10]/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Logo size="sm" />
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center justify-center rounded-lg border-2 border-neutral-950 bg-white p-2 text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Site
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-12">
        <div className="animate-hero-enter shadow-4tech-lg w-full rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520] sm:p-8">
          <div className="mb-6 border-b-2 border-neutral-950 pb-5 dark:border-neutral-800">
            <div className="mb-2 inline-flex items-center gap-2">
              <span className="bg-[#1638FF] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                RESTRICTED
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1638FF] dark:text-[#7C93FF]">
                // ADMIN ACCESS
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
              4 TECH Admin Sign In
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-sm">
              Sign in with Supabase Auth to manage showcase builds, tracks, traffic, users, and enquiries.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor={emailId}
                className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300"
              >
                Admin Username *
              </label>
              <input
                id={emailId}
                name="email"
                type="email"
                required
                autoComplete="username"
                spellCheck={false}
                autoCapitalize="none"
                autoCorrect="off"
                enterKeyHint="next"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? errorId : undefined}
                placeholder="admin@company.com"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor={passwordId}
                className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300"
              >
                Password *
              </label>
              <div className="relative">
                <input
                  id={passwordId}
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  enterKeyHint="done"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  aria-invalid={error ? 'true' : undefined}
                  aria-describedby={error ? errorId : undefined}
                  placeholder="Enter password"
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-1 text-neutral-600 hover:text-[#1638FF] dark:text-neutral-400 dark:hover:text-[#7C93FF]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                id={errorId}
                role="alert"
                className="flex items-start gap-2 rounded-lg border-2 border-red-600 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300"
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="shadow-4tech shadow-4tech-hover inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white disabled:cursor-not-allowed disabled:opacity-70 dark:border-white/80 sm:text-sm"
            >
              {submitting ? (
                <>
                  Signing In...
                  <Loader2 className="h-4 w-4 animate-spin" />
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  Sign In to Admin
                </>
              )}
            </button>
          </form>
        </div>
      </main>

      <footer className="border-t-2 border-neutral-950 bg-white/80 py-4 text-center font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:border-neutral-800 dark:bg-[#090B10]">
        4 TECH // PRIVATE MANAGEMENT CONSOLE
      </footer>
    </div>
  );
}
