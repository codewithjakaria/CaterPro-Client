'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useDashboardData } from '@/lib/use-dashboard-data';
import type { CustomerBooking } from '@/types/dashboard/customer';
import { customerBase, DataState } from '@/components/dashboard/customer/ui';
import { StatusBadge } from '@/components/dashboard/shared/status-badge';
import { formatPrice } from '@/types/catalog';
import { displayDate, displayStatus } from '@/lib/dashboard-format';

type BookingListResponse = { items: CustomerBooking[] };

export function CustomerBookings() {
  const bookings = useDashboardData<BookingListResponse>(
    '/api/customer/bookings',
  );
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(() => {
    const items = bookings.data?.items || [];
    const q = query.trim().toLowerCase();
    return items.filter(b => {
      const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
      const matchesQuery =
        !q ||
        b.packageName.toLowerCase().includes(q) ||
        b._id.toLowerCase().includes(q) ||
        (b.location || '').toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings.data?.items, query, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-emerald-deep sm:text-4xl">
            My Bookings
          </h1>
          <p className="mt-1 text-sm text-dashboard-muted">
            Cancel pending requests or settle completed events[cite: 8].
          </p>
        </div>
        <Link href="/packages" className="ui-button ui-button--secondary">
          Explore packages
        </Link>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-dashboard-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by reference, package, or venue..."
            className="ui-input w-full rounded-xl bg-ivory pl-10"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="ui-input rounded-xl bg-ivory"
          aria-label="Filter by status"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="preparation">Preparation</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <DataState {...bookings} retry={bookings.reload}>
        {!filtered.length ? (
          <div className="rounded-3xl border border-dashboard-line bg-ivory p-8 text-center text-sm text-dashboard-muted">
            No matching bookings found.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-dashboard-line bg-ivory">
            <table className="w-full min-w-[740px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-dashboard-line text-[11px] font-semibold uppercase tracking-wider text-dashboard-muted">
                  <th className="px-5 py-4">Reference / Package</th>
                  <th className="px-4 py-4">Event Date</th>
                  <th className="px-4 py-4">Guests</th>
                  <th className="px-4 py-4">Total</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Payment</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dashboard-line/70">
                {filtered.map(b => {
                  const needsPay =
                    b.status === 'completed' && b.paymentStatus === 'unpaid';
                  return (
                    <tr key={b._id} className="hover:bg-ivory-surface/70">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-emerald-deep">
                          {b.packageName}
                        </p>
                        <p className="font-mono text-xs text-dashboard-muted">
                          CP-{b._id.slice(-6).toUpperCase()}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-ink-secondary">
                        {displayDate(b.eventDate)}
                      </td>
                      <td className="px-4 py-4 font-semibold">
                        {b.guestCount}
                      </td>
                      <td className="px-4 py-4 font-semibold text-emerald-deep">
                        {formatPrice(b.totalAmount)}
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={b.status} />
                      </td>
                      <td className="px-4 py-4 text-xs font-medium text-ink-secondary">
                        {displayStatus(b.paymentStatus)}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          {needsPay && (
                            <Link
                              href={`${customerBase}/bookings/${encodeURIComponent(b._id)}`}
                              className="rounded-lg bg-saffron px-3 py-1.5 text-xs font-semibold text-emerald-dark"
                            >
                              Pay Now
                            </Link>
                          )}
                          <Link
                            href={`${customerBase}/bookings/${encodeURIComponent(b._id)}`}
                            className="rounded-lg border border-dashboard-line bg-ivory-surface px-3 py-1.5 text-xs font-semibold text-emerald-deep hover:bg-sage-soft"
                          >
                            Details
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </DataState>
    </div>
  );
}
