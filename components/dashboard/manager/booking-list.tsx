'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Calendar, Check, MapPin, Users, X } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { useDashboardData } from '@/lib/use-dashboard-data';
import {
  ApiErrorState,
  EmptyState,
  LoadingState,
} from '@/components/ui/async-states';
import { StatusBadge } from '@/components/dashboard/shared/status-badge';
import { formatPrice } from '@/types/catalog';
import { displayDate } from '@/lib/dashboard-format';
import {
  eventStages,
  type ManagerBooking,
} from '@/types/dashboard/manager-booking';

export function ManagerBookingList({ view }: { view: 'requests' | 'events' }) {
  const bookings = useDashboardData<{ items: ManagerBooking[] }>(
    '/api/manager/bookings',
  );
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');

  const items = (bookings.data?.items || []).filter(booking =>
    view === 'requests'
      ? ['pending', 'rejected'].includes(booking.status)
      : eventStages.includes(booking.status),
  );
  const isRequests = view === 'requests';

  async function updateBookingStatus(
    id: string,
    status: 'confirmed' | 'rejected',
  ) {
    if (updatingId) return;
    setUpdatingId(id);
    setFeedback('');
    try {
      await apiRequest(`/api/manager/bookings/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: { status },
      });
      setFeedback(
        status === 'confirmed'
          ? 'Booking request accepted.'
          : 'Booking request rejected.',
      );
      bookings.reload();
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Could not update booking status.',
      );
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron-dark">
            Manager console
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-emerald-deep sm:text-4xl">
            {isRequests ? 'Booking Requests' : 'Events Schedule'}
          </h1>
          <p className="mt-1.5 text-sm text-dashboard-muted">
            {isRequests
              ? 'Review incoming customer requests, accept eligible events, or inspect rejections.'
              : 'Follow confirmed bookings through preparation, setup, and completion.'}
          </p>
        </div>
      </div>

      {feedback && (
        <p
          role="status"
          className="rounded-xl border border-emerald-deep/20 bg-emerald-deep/5 px-4 py-3 text-sm font-medium text-emerald-deep"
        >
          {feedback}
        </p>
      )}

      {bookings.loading ? (
        <LoadingState message="Loading bookings..." />
      ) : bookings.error ? (
        <ApiErrorState message={bookings.error} onRetry={bookings.reload} />
      ) : !items.length ? (
        <EmptyState
          title={isRequests ? 'No booking requests' : 'No confirmed events'}
          message="New bookings will appear here when available."
        />
      ) : (
        <div className="grid gap-4">
          {items.map(booking => {
            const bookingWithMeta = booking as ManagerBooking & {
              code?: string;
              customerName?: string;
              hostName?: string;
            };
            const hostName =
              bookingWithMeta.hostName || bookingWithMeta.customerName;
            const referenceCode =
              bookingWithMeta.code ||
              `CP-${booking._id.slice(-6).toUpperCase()}`;
            const isPending = booking.status === 'pending';

            return (
              <article
                key={booking._id}
                className="rounded-3xl border border-dashboard-line bg-ivory p-5 shadow-[0_1px_2px_rgba(15,61,46,0.04)] transition-colors hover:border-emerald-deep/30 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg border border-emerald-deep/20 bg-emerald-deep/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-deep">
                        {referenceCode}
                      </span>
                      <StatusBadge status={booking.status} />
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-semibold text-emerald-deep">
                      {booking.packageName}
                    </h2>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-secondary">
                      {hostName && (
                        <>
                          <span className="font-medium text-ink">
                            Host: {hostName}
                          </span>
                          <span aria-hidden="true" className="text-sage">
                            ·
                          </span>
                        </>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={14} aria-hidden="true" />
                        {displayDate(booking.eventDate)}
                      </span>
                      <span aria-hidden="true" className="text-sage">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users size={14} aria-hidden="true" />
                        {booking.guestCount} guests
                      </span>
                      {booking.location && (
                        <>
                          <span aria-hidden="true" className="text-sage">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={14} aria-hidden="true" />
                            {booking.location}
                          </span>
                        </>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm text-emerald-deep">
                      <span className="text-dashboard-muted">
                        {booking.eventType} · Total:{' '}
                      </span>
                      <strong className="font-semibold">
                        {formatPrice(booking.totalAmount)}
                      </strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                    {isRequests && isPending && (
                      <>
                        <button
                          type="button"
                          disabled={updatingId === booking._id}
                          onClick={() =>
                            updateBookingStatus(booking._id, 'confirmed')
                          }
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-emerald-deep px-4 py-2 text-sm font-semibold text-ivory transition-colors hover:bg-emerald-dark disabled:opacity-60"
                        >
                          <Check size={16} aria-hidden="true" />
                          Accept Request
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === booking._id}
                          onClick={() =>
                            updateBookingStatus(booking._id, 'rejected')
                          }
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-dashboard-line bg-ivory-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
                        >
                          <X size={16} aria-hidden="true" />
                          Reject
                        </button>
                      </>
                    )}

                    <Link
                      href={`/dashboard/manager/bookings/${encodeURIComponent(booking._id)}`}
                      className="inline-flex min-h-10 items-center gap-1 rounded-xl border border-sage bg-ivory-surface px-4 py-2 text-sm font-semibold text-emerald-deep transition-colors hover:bg-sage-soft"
                    >
                      Details
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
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
