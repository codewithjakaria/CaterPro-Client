'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { apiRequest } from '@/lib/api';
import { useDashboardData } from '@/lib/use-dashboard-data';
import type { CustomerProfile } from '@/types/dashboard/customer';
import { DataState } from '@/components/dashboard/customer/ui';

export function CustomerProfilePage() {
  const profile = useDashboardData<{ user: CustomerProfile }>(
    '/api/customer/profile',
  );
  const user = profile.data?.user;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!user) return;
    setName(user.name || '');
    setPhone(user.phone || '');
    setAddress(user.address || '');
  }, [user]);

  const initials = (name || user?.name || 'CU')
    .split(' ')
    .filter(Boolean)
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const isDirty =
    !!user &&
    (name !== (user.name || '') ||
      phone !== (user.phone || '') ||
      address !== (user.address || ''));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const trimmedName = name.trim();
    if (!trimmedName) {
      setMessage({ type: 'error', text: 'Full name cannot be empty.' });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      await apiRequest('/api/customer/profile', {
        method: 'PATCH',
        body: {
          name: trimmedName,
          phone: phone.trim(),
          address: address.trim(),
        },
      });
      setMessage({ type: 'success', text: 'Profile updated successfully.' });
      profile.reload();
    } catch (error) {
      setMessage({
        type: 'error',
        text:
          error instanceof Error ? error.message : 'Could not update profile.',
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-emerald-deep sm:text-4xl">
          Host Profile
        </h1>
        <p className="mt-1 text-sm text-dashboard-muted">
          Keep your delivery address and phone number current.
        </p>
      </div>

      <DataState {...profile} retry={profile.reload}>
        {user && (
          <form
            onSubmit={handleSubmit}
            className="max-w-2xl rounded-3xl border border-dashboard-line bg-ivory p-6 shadow-[0_1px_2px_rgba(15,61,46,0.04)] sm:p-7"
          >
            <div className="flex items-center gap-4 border-b border-dashboard-line pb-5">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-emerald-deep font-display text-lg font-semibold text-saffron">
                {initials}
              </div>
              <div className="min-w-0">
                <h2 className="truncate font-display text-2xl font-semibold text-emerald-deep">
                  {user.name}
                </h2>
                <p className="truncate text-sm text-dashboard-muted">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-semibold text-emerald-deep">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Your full name"
                  className="ui-input rounded-xl bg-ivory-surface"
                />
              </label>

              <label className="grid gap-1.5">
                <span className="text-xs font-semibold text-emerald-deep">
                  Phone
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+880 1XXX-XXXXXX"
                  className="ui-input rounded-xl bg-ivory-surface"
                />
              </label>

              <label className="grid gap-1.5 sm:col-span-2">
                <span className="text-xs font-semibold text-emerald-deep">
                  Default Address
                </span>
                <input
                  type="text"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  placeholder="House, Road, Area, City"
                  className="ui-input rounded-xl bg-ivory-surface"
                />
              </label>

              <label className="grid gap-1.5 sm:col-span-2">
                <span className="text-xs font-semibold text-dashboard-muted">
                  Email (read-only)
                </span>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="ui-input cursor-not-allowed rounded-xl bg-sage-soft/50 text-dashboard-muted"
                />
              </label>
            </div>

            {message && (
              <p
                role="status"
                className={`mt-4 rounded-xl border px-4 py-2.5 text-sm font-medium ${
                  message.type === 'success'
                    ? 'border-emerald-deep/20 bg-emerald-deep/5 text-emerald-deep'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                {message.text}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={saving || !isDirty}
                className="inline-flex min-h-11 items-center rounded-xl bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-emerald-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save Profile Changes'}
              </button>
              {isDirty && !saving && (
                <button
                  type="button"
                  onClick={() => {
                    setName(user.name || '');
                    setPhone(user.phone || '');
                    setAddress(user.address || '');
                    setMessage(null);
                  }}
                  className="inline-flex min-h-11 items-center rounded-xl border border-sage bg-ivory-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sage-soft"
                >
                  Reset
                </button>
              )}
            </div>
          </form>
        )}
      </DataState>
    </div>
  );
}
