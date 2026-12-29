'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { registerWithEmail, signInWithGoogle } from '@/lib/auth-client';

type AvatarPresetId = 'emerald' | 'evening' | 'garden' | 'artisan';

const AVATAR_PRESETS: {
  id: AvatarPresetId;
  label: string;
  initials: string;
  bg: string;
  text: string;
}[] = [
  {
    id: 'emerald',
    label: 'Emerald Leaf',
    initials: 'CP',
    bg: 'bg-[#113a2c]',
    text: 'text-[#e9a23b]',
  },
  {
    id: 'evening',
    label: 'Evening Table',
    initials: 'ET',
    bg: 'bg-[#1c2b26]',
    text: 'text-white',
  },
  {
    id: 'garden',
    label: 'Garden Grill',
    initials: 'GG',
    bg: 'bg-[#2c4a3e]',
    text: 'text-[#f7f5f0]',
  },
  {
    id: 'artisan',
    label: 'Artisan Plate',
    initials: 'AP',
    bg: 'bg-[#e9a23b]',
    text: 'text-[#102820]',
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const [photoUrl, setPhotoUrl] = useState('');
  const [selectedPreset, setSelectedPreset] =
    useState<AvatarPresetId>('emerald');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cityArea, setCityArea] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const activePreset =
    AVATAR_PRESETS.find(p => p.id === selectedPreset) ?? AVATAR_PRESETS[0];

  async function handleGoogleSignUp() {
    setErrorMessage(null);
    setSuccessMessage(null);
    setGoogleLoading(true);
    try {
      const result = await signInWithGoogle('/');
      if (result?.error) {
        setErrorMessage(
          result.error.message || 'Google sign-up failed. Please try again.',
        );
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not start Google sign-up. Please try again.',
      );
    } finally {
      setGoogleLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await registerWithEmail({
        name: fullName.trim(),
        email: email.trim(),
        password,
        image: photoUrl.trim() || undefined,
        callbackURL: '/',
      });

      if (error) {
        setErrorMessage(
          error.message || 'Registration failed. Please try again.',
        );
        return;
      }

      setSuccessMessage('Account created successfully! Redirecting...');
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
          <div className="auth-story relative flex flex-col justify-between overflow-hidden bg-[#102820] p-8 text-white sm:p-10 lg:col-span-5 lg:p-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(233,162,59,0.24),transparent_48%),radial-gradient(circle_at_85%_85%,rgba(27,79,61,0.78),transparent_56%),linear-gradient(160deg,#133127_0%,#0b1b15_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:36px_36px]"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9a23b] font-serif text-xl font-bold text-[#102820] shadow-sm">
                  C
                </div>
                <span className="font-serif text-2xl font-semibold tracking-tight text-white">
                  Cater<span className="text-[#e9a23b]">Pro</span>
                </span>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#e9a23b] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bangladesh&apos;s Curated Catering Marketplace</span>
              </div>

              <h1 className="mt-5 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-white sm:text-[42px]">
                Reserve verified caterers with{' '}
                <span className="italic text-[#e9a23b]">zero</span>{' '}
                <span className="italic text-[#e9a23b]">upfront</span> deposit.
              </h1>

              <p className="mt-5 text-sm leading-relaxed text-white/80 sm:text-base">
                Browse transparent BDT per-person packages from Dhaka and
                Chattogram&apos;s premier hospitality houses. Confirm your menu,
                track live preparation, and settle only after the final course
                is served.
              </p>
            </div>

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
          <div className="auth-form-panel flex flex-col justify-center bg-white p-8 sm:p-10 lg:col-span-7 lg:p-12">
            <div className="mx-auto w-full max-w-xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#c48322] uppercase">
                Create Account
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#122620] sm:text-4xl">
                Join CaterPro
              </h2>
              <p className="mt-2 text-sm text-[#5c6863]">
                Plan weddings, corporate summits, and family celebrations with
                transparent BDT pricing.
              </p>

              {/* Google Sign-Up */}
              <button
                type="button"
                onClick={handleGoogleSignUp}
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
                    : 'Sign up with Google'}
                </span>
              </button>

              {/* Divider */}
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#ebe6dc]" />
                <span className="text-xs text-[#7c8782]">
                  or register with email
                </span>
                <div className="h-px flex-1 bg-[#ebe6dc]" />
              </div>

              {/* Profile Photo URL + Presets */}
              <div className="rounded-2xl border border-[#ebe6dc] bg-[#faf8f4] p-4">
                <div className="flex items-start gap-3.5">
                  {photoUrl.trim() ? (
                    <img
                      src={photoUrl.trim()}
                      alt="Profile preview"
                      className="h-12 w-12 shrink-0 rounded-xl border border-[#e3ddd2] object-cover"
                    />
                  ) : (
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-serif text-sm font-semibold ${activePreset.bg} ${activePreset.text}`}
                    >
                      {activePreset.initials}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="photoUrl"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#1b2b25]"
                    >
                      <ImagePlus className="h-3.5 w-3.5 text-[#5c6863]" />
                      <span>Profile Photo URL (Optional)</span>
                    </label>
                    <input
                      id="photoUrl"
                      type="url"
                      value={photoUrl}
                      onChange={e => setPhotoUrl(e.target.value)}
                      placeholder="Paste an image URL or pick a preset below"
                      className="mt-1.5 w-full rounded-lg border border-[#e3ddd2] bg-white px-3 py-2 text-xs text-[#122620] outline-none transition focus:border-[#113a2c]"
                    />

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {AVATAR_PRESETS.map(preset => {
                        const isSelected =
                          !photoUrl.trim() && selectedPreset === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setPhotoUrl('');
                              setSelectedPreset(preset.id);
                            }}
                            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                              isSelected
                                ? 'border-[#113a2c] bg-[#113a2c] text-white'
                                : 'border-[#e3ddd2] bg-white text-[#5c6863] hover:border-[#c8c1b4] hover:text-[#122620]'
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#1b2b25]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      placeholder="Nusrat Jahan"
                      className="mt-1.5 w-full rounded-xl border border-[#e3ddd2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm text-[#122620] outline-none transition focus:border-[#113a2c] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#1b2b25]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="nusrat@example.bd"
                      className="mt-1.5 w-full rounded-xl border border-[#e3ddd2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm text-[#122620] outline-none transition focus:border-[#113a2c] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#1b2b25]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+880 17XX-XXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-[#e3ddd2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm text-[#122620] outline-none transition focus:border-[#113a2c] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cityArea"
                      className="block text-xs font-semibold text-[#1b2b25]"
                    >
                      City / Area
                    </label>
                    <input
                      id="cityArea"
                      type="text"
                      value={cityArea}
                      onChange={e => setCityArea(e.target.value)}
                      placeholder="Gulshan, Dhaka"
                      className="mt-1.5 w-full rounded-xl border border-[#e3ddd2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm text-[#122620] outline-none transition focus:border-[#113a2c] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="password"
                      className="block text-xs font-semibold text-[#1b2b25]"
                    >
                      Password *
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="w-full rounded-xl border border-[#e3ddd2] bg-[#fcfbf8] px-3.5 py-2.5 pr-10 text-sm text-[#122620] outline-none transition focus:border-[#113a2c] focus:bg-white"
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

                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="block text-xs font-semibold text-[#1b2b25]"
                    >
                      Confirm Password *
                    </label>
                    <input
                      id="confirmPassword"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="mt-1.5 w-full rounded-xl border border-[#e3ddd2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm text-[#122620] outline-none transition focus:border-[#113a2c] focus:bg-white"
                    />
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
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <>
                      <span>Create Free Account</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>

              <p className="mt-5 text-center text-[11px] text-[#7c8782]">
                All new registrations open as Customer accounts. Catering
                partners are onboarded by our verification team.
              </p>

              <p className="mt-2.5 text-center text-xs text-[#5c6863]">
                Already have an account?{' '}
                <Link
                  href="/login"
                  className="font-semibold text-[#122620] underline underline-offset-4 hover:text-[#c48322]"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
