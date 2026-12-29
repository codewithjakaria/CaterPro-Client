'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Archive, Pencil, Plus, UtensilsCrossed } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { useDashboardData } from '@/lib/use-dashboard-data';
import {
  ApiErrorState,
  EmptyState,
  LoadingState,
} from '@/components/ui/async-states';
import { formatPrice } from '@/types/catalog';
import type { ManagerPackage } from '@/types/dashboard/manager-package';

export const managerPackagesPath = '/dashboard/manager/packages';

function statusMeta(status: ManagerPackage['status']) {
  if (status === 'archived') {
    return {
      label: 'Archived',
      className: 'bg-emerald-dark/80 text-ivory border-white/20',
    };
  }
  if (status === 'hidden') {
    return {
      label: 'Hidden',
      className: 'bg-saffron text-emerald-dark border-saffron',
    };
  }
  return {
    label: 'Available',
    className: 'bg-emerald-deep/90 text-ivory border-white/15',
  };
}

export function ManagerPackageList() {
  const packages = useDashboardData<{ items: ManagerPackage[] }>(
    '/api/manager/packages',
  );
  const [archiving, setArchiving] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const stats = useMemo(() => {
    const items = packages.data?.items ?? [];
    return {
      total: items.length,
      published: items.filter(
        item => item.status !== 'archived' && item.status !== 'hidden',
      ).length,
      hidden: items.filter(item => item.status === 'hidden').length,
      archived: items.filter(item => item.status === 'archived').length,
    };
  }, [packages.data?.items]);

  async function archivePackage(id: string) {
    if (archiving) return;
    setArchiving(id);
    setMessage('');
    try {
      await apiRequest(`/api/manager/packages/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      setConfirmId(null);
      setMessage('Package archived.');
      packages.reload();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Could not archive the package.',
      );
    } finally {
      setArchiving(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-dashboard-muted">
            Manage catering packages and edit dishes directly inside each
            package form.
          </p>
        </div>
        <Link
          href={`${managerPackagesPath}/new`}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-emerald-dark"
        >
          <Plus size={18} aria-hidden="true" />
          New Package
        </Link>
      </div>

      {!packages.loading && !packages.error && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="rounded-2xl border border-dashboard-line bg-ivory p-4">
            <p className="text-xs font-medium text-dashboard-muted">
              Total packages
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-emerald-deep">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl border border-dashboard-line bg-ivory p-4">
            <p className="text-xs font-medium text-dashboard-muted">
              Available
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-emerald-deep">
              {stats.published}
            </p>
          </div>
          <div className="rounded-2xl border border-dashboard-line bg-ivory p-4">
            <p className="text-xs font-medium text-dashboard-muted">Hidden</p>
            <p className="mt-1 font-display text-2xl font-semibold text-saffron-dark">
              {stats.hidden}
            </p>
          </div>
          <div className="rounded-2xl border border-dashboard-line bg-ivory p-4">
            <p className="text-xs font-medium text-dashboard-muted">Archived</p>
            <p className="mt-1 font-display text-2xl font-semibold text-ink-secondary">
              {stats.archived}
            </p>
          </div>
        </div>
      )}

      {message && (
        <p
          role="status"
          className="rounded-xl border border-emerald-deep/20 bg-emerald-deep/5 px-4 py-3 text-sm font-medium text-emerald-deep"
        >
          {message}
        </p>
      )}

      {packages.loading ? (
        <LoadingState message="Loading packages..." />
      ) : packages.error ? (
        <ApiErrorState message={packages.error} onRetry={packages.reload} />
      ) : !packages.data?.items.length ? (
        <EmptyState
          title="No packages yet"
          message="Create your first package to add a catering menu."
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {packages.data.items.map(item => {
            const status = statusMeta(item.status);
            const dishCount = item.menuItems?.length || 0;
            const imageSrc =
              item.imageUrl ||
              'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80';

            return (
              <article
                key={item._id}
                className="flex flex-col overflow-hidden rounded-3xl border border-dashboard-line bg-ivory shadow-[0_1px_2px_rgba(15,61,46,0.04)] transition-colors hover:border-emerald-deep/35"
              >
                <div className="relative h-52 w-full overflow-hidden bg-sage-soft">
                  <img
                    src={imageSrc}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                  <span
                    className={`absolute left-4 top-4 inline-flex rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-sm ${status.className}`}
                  >
                    {status.label}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-saffron-dark">
                    {(item.categoryName || 'Catering').toUpperCase()} ·{' '}
                    {dishCount} {dishCount === 1 ? 'DISH' : 'DISHES'}
                  </p>

                  <h2 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-emerald-deep">
                    {item.name}
                  </h2>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-dashboard-muted">
                    {item.description ||
                      `Minimum ${item.minimumGuests} guests with curated courses and full service.`}
                  </p>

                  <div className="mt-auto border-t border-dashboard-line/80 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-display text-lg font-semibold text-emerald-deep">
                          {formatPrice(item.pricePerPerson)}{' '}
                          <span className="font-sans text-xs font-normal text-dashboard-muted">
                            / person
                          </span>
                        </p>
                        <p className="inline-flex items-center gap-1 text-xs text-dashboard-muted">
                          <UtensilsCrossed size={12} aria-hidden="true" />
                          Min {item.minimumGuests} guests
                        </p>
                      </div>

                      {item.status !== 'archived' && (
                        <div className="flex items-center gap-1.5">
                          <Link
                            href={`${managerPackagesPath}/${encodeURIComponent(item._id)}/edit`}
                            aria-label={`Edit ${item.name}`}
                            className="grid h-9 w-9 place-items-center rounded-xl border border-dashboard-line bg-ivory-surface text-emerald-deep transition-colors hover:bg-sage-soft"
                          >
                            <Pencil size={15} aria-hidden="true" />
                          </Link>
                          <button
                            type="button"
                            aria-label={`Archive ${item.name}`}
                            onClick={() => {
                              setConfirmId(
                                confirmId === item._id ? null : item._id,
                              );
                              setMessage('');
                            }}
                            className="grid h-9 w-9 place-items-center rounded-xl border border-dashboard-line bg-ivory-surface text-ink-secondary transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                          >
                            <Archive size={15} aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>

                    {confirmId === item._id && item.status !== 'archived' && (
                      <div className="mt-3 rounded-2xl border border-saffron/40 bg-ivory-surface p-3.5">
                        <p className="text-xs leading-relaxed text-ink-secondary">
                          Archive this package? Existing bookings will remain
                          available.
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={!!archiving}
                            onClick={() => archivePackage(item._id)}
                            className="inline-flex min-h-9 items-center rounded-xl bg-emerald-deep px-3.5 py-1.5 text-xs font-semibold text-ivory transition-colors hover:bg-emerald-dark disabled:opacity-60"
                          >
                            {archiving === item._id
                              ? 'Archiving...'
                              : 'Confirm archive'}
                          </button>
                          <button
                            type="button"
                            disabled={!!archiving}
                            onClick={() => setConfirmId(null)}
                            className="inline-flex min-h-9 items-center rounded-xl border border-sage bg-ivory px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-sage-soft disabled:opacity-60"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
