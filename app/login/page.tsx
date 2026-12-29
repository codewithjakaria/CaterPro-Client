'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { loginWithEmail, signInWithGoogle } from '@/lib/auth-client';

type DemoRole = 'Customer' | 'Manager' | 'Admin';

const DEMO_EMAILS: Record<DemoRole, string> = {
  Customer: 'farhana@caterpro.bd',
  Manager: 'manager@caterpro.bd',
  Admin: 'admin@caterpro.bd',
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('farhana@caterpro.bd');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<DemoRole>('Customer');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleRoleSwitch(role: DemoRole) {
    setSelectedRole(role);
    setEmail(DEMO_EMAILS[role]);
    setErrorMessage(null);
    setSuccessMessage(null);
  }

  async function handleGoogleLogin() {
    setErrorMessage(null);
    setSuccessMessage(null);
    setGoogleLoading(true);
    try {
      const result = await signInWithGoogle('/');
      if (result?.error) {
        setErrorMessage(
          result.error.message || 'Google sign-in failed. Please try again.',
        );
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not start Google sign-in. Please try again.',
      );
    } finally {
      setGoogleLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await loginWithEmail({
        email: email.trim(),
        password,
        rememberMe: true,
        callbackURL: '/',
      });

      if (error) {
        setErrorMessage(
          error.message || 'Invalid email or password. Please try again.',
        );
        return;
      }

      setSuccessMessage('Signed in successfully! Redirecting...');
      router.push('/');
      router.refresh();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page bg-[#f7f5f0] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="auth-panel mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-[#e7e1d6] bg-white shadow-[0_24px_70px_-24px_rgba(16,36,28,0.22)]">
        <div className="grid lg:grid-cols-12">
          {/* Left Brand Panel */}
          <div className="auth-story relative flex flex-col justify-between overflow-hidden bg-[#102820] p-8 text-white sm:p-10 lg:col-span-6 lg:p-12">
            {/* Background Atmosphere */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(233,162,59,0.24),transparent_48%),radial-gradient(circle_at_85%_85%,rgba(27,79,61,0.75),transparent_55%),linear-gradient(160deg,#133127_0%,#0b1b15_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:36px_36px]"
            />

            <div className="relative z-10">
              {/* Brand Badge */}
              <div className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9a23b] font-serif text-xl font-bold text-[#102820] shadow-sm">
                  C
                </div>
                <span className="font-serif text-2xl font-semibold tracking-tight text-white">
                  Cater<span className="text-[#e9a23b]">Pro</span>
                </span>
              </div>

              {/* Eyebrow */}
              <div className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#e9a23b] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bangladesh&apos;s Curated Catering Marketplace</span>
              </div>

              {/* Headline */}
              <h1 className="mt-5 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-white sm:text-5xl">
                Exceptional feasts,{' '}
                <span className="italic text-[#e9a23b]">effortlessly</span>{' '}
                orchestrated.
              </h1>

              {/* Subcopy */}
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                Browse transparent BDT per-person packages from Dhaka and
                Chattogram&apos;s premier hospitality houses. Confirm your menu,
                track live preparation, and settle only after the final course
                is served.
              </p>
            </div>

            {/* Bottom Metrics + Trust Strip */}
            <div className="auth-story-stats relative z-10 mt-10">
              <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#e9a23b] sm:text-3xl">
                    140+
                  </p>
                  <p className="mt-1 text-xs text-white/75">Events Served</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-white sm:text-3xl">
                    0 BDT
                  </p>
                  <p className="mt-1 text-xs text-white/75">Advance Due</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-white sm:text-3xl">
                    4.9/5
                  </p>
                  <p className="mt-1 text-xs text-white/75">Host Rating</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/70">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-[#e9a23b]"
                  aria-hidden="true"
                />
                <span>
                  Verified partner kitchens · Fixed per-person BDT quotes · PDF
                  quotations
                </span>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="auth-form-panel flex flex-col justify-center bg-white p-8 sm:p-10 lg:col-span-6 lg:p-12">
            <div className="mx-auto w-full max-w-md">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#c48322] uppercase">
                Welcome Back
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#122620] sm:text-4xl">
                Sign in to CaterPro
              </h2>
              <p className="mt-2 text-sm text-[#5c6863]">
                Access your bookings, live event milestones, and verified
                quotations.
              </p>

              {/* Google Sign-In */}
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={googleLoading || loading}
                className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl border border-[#e3ddd2] bg-white px-4 py-3 text-sm font-medium text-[#1b2b25] transition hover:bg-[#faf8f4] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {googleLoading ? (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.06 1.16-3.12 0-5.77-2.11-6.72-4.96H1.21v3.1C3.19 21.22 7.27 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.62H1.21A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.21 5.38l4.07-3.1z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.94 1.19 15.23 0 12 0 7.27 0 3.19 2.78 1.21 6.62l4.07 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
                    />
                  </svg>
                )}
                <span>
                  {googleLoading
                    ? 'Connecting to Google...'
                    : 'Continue with Google'}
                </span>
              </button>

              {/* Divider */}
              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#ebe6dc]" />
                <span className="text-xs text-[#7c8782]">
                  or sign in with email
                </span>
                <div className="h-px flex-1 bg-[#ebe6dc]" />
              </div>

              {/* Email / Password Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-[#1b2b25]"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@caterpro.bd"
                    className="mt-1.5 w-full rounded-xl border border-[#e3ddd2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm text-[#122620] outline-none transition focus:border-[#123c2d] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-xs font-semibold text-[#1b2b25]"
                  >
                    Password
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-[#e3ddd2] bg-[#fcfbf8] px-3.5 py-2.5 pr-10 text-sm text-[#122620] outline-none transition focus:border-[#123c2d] focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(prev => !prev)}
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#6c7772] hover:text-[#122620]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                  >
                    {errorMessage}
                  </p>
                )}

                {successMessage && (
                  <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                    {successMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || googleLoading}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#113a2c] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0b281e] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>

              {/* Quick Role Switcher */}
              <div className="mt-6 rounded-2xl border border-[#ebe6dc] bg-[#faf8f4] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#5c6863]">
                  <UserCheck
                    className="h-3.5 w-3.5 text-[#c48322]"
                    aria-hidden="true"
                  />
                  <span>Quick Portfolio Preview — Switch Role</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {(['Customer', 'Manager', 'Admin'] as const).map(role => {
                    const active = selectedRole === role;
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => handleRoleSwitch(role)}
                        className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                          active
                            ? 'border-[#113a2c] bg-[#113a2c] text-white'
                            : 'border-[#e3ddd2] bg-white text-[#1b2b25] hover:border-[#c8c1b4]'
                        }`}
                      >
                        {role}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footer Link */}
              <p className="mt-6 text-center text-xs text-[#5c6863]">
                New to CaterPro?{' '}
                <Link
                  href="/register"
                  className="font-semibold text-[#122620] underline underline-offset-4 hover:text-[#c48322]"
                >
                  Create a customer account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
