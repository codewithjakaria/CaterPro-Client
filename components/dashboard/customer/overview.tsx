'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { useDashboardData } from '@/lib/use-dashboard-data';
import type {
  CustomerBooking,
  CustomerSummary,
} from '@/types/dashboard/customer';
import { customerBase, DataState } from '@/components/dashboard/customer/ui';
import { StatusBadge } from '@/components/dashboard/shared/status-badge';
import { formatPrice } from '@/types/catalog';
import { displayDate, displayStatus } from '@/lib/dashboard-format';

type BookingListResponse = { items: CustomerBooking[] };
type MonthlyPoint = { label: string; total: number };

function BudgetCurve({ series }: { series: MonthlyPoint[] }) {
  const w = 560;
  const h = 210;
  const padX = 44;
  const padY = 20;
  const values = series.map(s => s.total);
  const maxVal = Math.max(...values, 10000);
  const pts = series.map((s, i) => {
    const x = padX + (i / Math.max(series.length - 1, 1)) * (w - padX * 2);
    const y = h - padY - (s.total / maxVal) * (h - padY * 2);
    return { x, y, label: s.label };
  });
  const line = pts
    .map((p, i) =>
      i === 0
        ? `M ${p.x} ${p.y}`
        : `C ${(pts[i - 1].x + p.x) / 2} ${pts[i - 1].y}, ${(pts[i - 1].x + p.x) / 2} ${p.y}, ${p.x} ${p.y}`,
    )
    .join(' ');
  const area = `${line} L ${pts[pts.length - 1].x} ${h - padY} L ${pts[0].x} ${h - padY} Z`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-56 w-full"
      role="img"
      aria-label="Event budget rhythm"
    >
      <defs>
        <linearGradient id="budgetFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F3D2E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0F3D2E" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map(t => {
        const y = h - padY - t * (h - padY * 2);
        return (
          <g key={t}>
            <line
              x1={padX}
              x2={w - 16}
              y1={y}
              y2={y}
              stroke="#E6DEC8"
              strokeDasharray="4 4"
            />
            <text
              x={padX - 8}
              y={y + 4}
              textAnchor="end"
              className="fill-[#7A7467] text-[10px]"
            >
              {t === 0 ? '0k' : `${Math.round((maxVal * t) / 1000)}k`}
            </text>
          </g>
        );
      })}
      <path d={area} fill="url(#budgetFill)" />
      <path d={line} fill="none" stroke="#0F3D2E" strokeWidth="2.5" />
      {pts.map(p => (
        <text
          key={p.label}
          x={p.x}
          y={h - 4}
          textAnchor="middle"
          className="fill-[#7A7467] text-[10px]"
        >
          {p.label}
        </text>
      ))}
    </svg>
  );
}

export function CustomerOverview() {
  const summary = useDashboardData<{ dashboard: CustomerSummary }>(
    '/api/customer/dashboard',
  );
  const bookings = useDashboardData<BookingListResponse>(
    '/api/customer/bookings',
  );

  const stats = summary.data?.dashboard;
  const items = bookings.data?.items || [];

  const metrics = useMemo(() => {
    const active = items.filter(b =>
      ['pending', 'confirmed', 'preparation', 'in_progress'].includes(b.status),
    ).length;
    const settled = items
      .filter(b => b.paymentStatus === 'paid')
      .reduce((acc, b) => acc + Number(b.totalAmount || 0), 0);
    const awaitingBookings = items.filter(
      b => b.status === 'completed' && b.paymentStatus === 'unpaid',
    );
    const awaitingAmount = awaitingBookings.reduce(
      (acc, b) => acc + Number(b.totalAmount || 0),
      0,
    );

    const now = new Date();
    const monthlySeries: MonthlyPoint[] = Array.from(
      { length: 6 },
      (_, idx) => {
        const d = new Date(now.getFullYear(), now.getMonth() - (5 - idx), 1);
        const label = d.toLocaleString('en-US', { month: 'short' });
        const total = items
          .filter(b => {
            const bd = new Date(b.eventDate);
            return (
              !Number.isNaN(bd.getTime()) &&
              bd.getFullYear() === d.getFullYear() &&
              bd.getMonth() === d.getMonth()
            );
          })
          .reduce((sum, b) => sum + Number(b.totalAmount || 0), 0);
        return { label, total };
      },
    );

    return {
      active,
      settled,
      awaitingAmount,
      firstUnpaid: awaitingBookings[0],
      monthlySeries,
    };
  }, [items]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-emerald-deep sm:text-4xl">
          Overview
        </h1>
        <p className="mt-1 text-sm text-dashboard-muted">
          Track upcoming feasts, locked quotes, and post-event settlements.
        </p>
      </div>

      <DataState {...summary} retry={summary.reload}>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-dashboard-line bg-ivory p-5">
            <div className="flex items-center justify-between text-xs text-dashboard-muted">
              <span>Active Bookings</span>
              <span className="rounded-full bg-emerald-deep/10 px-2 py-0.5 font-semibold text-emerald-deep">
                {stats?.totalBookings ?? items.length} total
              </span>
            </div>
            <p className="mt-3 font-display text-3xl font-semibold text-emerald-deep">
              {metrics.active}
            </p>
            <p className="mt-1 text-xs text-dashboard-muted">
              Pending to In Progress
            </p>
          </div>

          <div className="rounded-2xl border border-dashboard-line bg-ivory p-5">
            <p className="text-xs text-dashboard-muted">Total Settled</p>
            <p className="mt-3 font-display text-3xl font-semibold text-emerald-deep">
              {formatPrice(metrics.settled)}
            </p>
            <p className="mt-1 text-xs text-dashboard-muted">
              Paid post-completion
            </p>
          </div>

          <div className="rounded-2xl border border-dashboard-line bg-ivory p-5">
            <p className="text-xs text-dashboard-muted">Awaiting Settlement</p>
            <p className="mt-3 font-display text-3xl font-semibold text-saffron-dark">
              {formatPrice(metrics.awaitingAmount)}
            </p>
            <p className="mt-1 text-xs text-dashboard-muted">
              Completed &amp; unpaid
            </p>
          </div>

          <div className="rounded-2xl border border-dashboard-line bg-ivory p-5">
            <p className="text-xs text-dashboard-muted">Total Bookings</p>
            <p className="mt-3 font-display text-3xl font-semibold text-emerald-deep">
              {stats?.totalBookings ?? items.length}
            </p>
            <Link
              href="/packages"
              className="mt-1 inline-block text-xs font-semibold text-emerald-deep hover:underline"
            >
              Explore packages
            </Link>
          </div>
        </div>
      </DataState>

      <div className="grid gap-5 lg:grid-cols-12">
        <section className="rounded-3xl border border-dashboard-line bg-ivory p-5 sm:p-6 lg:col-span-8">
          <h2 className="font-display text-xl font-semibold text-emerald-deep">
            Event Budget Rhythm
          </h2>
          <p className="text-xs text-dashboard-muted">
            Monthly catering value in BDT (last 6 months)
          </p>
          <div className="mt-3">
            <BudgetCurve series={metrics.monthlySeries} />
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-3xl bg-emerald-deep p-6 text-ivory lg:col-span-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron">
              Settlement ready
            </p>
            <p className="mt-3 font-display text-3xl font-semibold">
              {formatPrice(metrics.awaitingAmount)} ready to settle.
            </p>
            <p className="mt-2 text-sm text-ivory/80">
              Completed events awaiting payment can be settled directly from
              your booking details.
            </p>
          </div>
          <Link
            href={
              metrics.firstUnpaid
                ? `${customerBase}/bookings/${encodeURIComponent(metrics.firstUnpaid._id)}`
                : `${customerBase}/bookings`
            }
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-saffron px-4 py-2.5 text-sm font-semibold text-emerald-dark transition-colors hover:bg-saffron/90"
          >
            View Booking &amp; Pay
          </Link>
        </section>
      </div>

      <section className="rounded-3xl border border-dashboard-line bg-ivory p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-emerald-deep">
            Recent Bookings
          </h2>
          <Link
            href={`${customerBase}/bookings`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-deep hover:underline"
          >
            View all <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <DataState {...bookings} retry={bookings.reload}>
          {!items.length ? (
            <div className="py-6 text-center">
              <p className="text-sm text-dashboard-muted">No bookings yet.</p>
              <Link
                href="/packages"
                className="ui-button ui-button--primary mt-3"
              >
                Explore packages
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-dashboard-line text-[11px] font-semibold uppercase tracking-wider text-dashboard-muted">
                    <th className="py-3 pr-4">Reference / Package</th>
                    <th className="px-4 py-3">Event Date</th>
                    <th className="px-4 py-3">Guests</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Payment</th>
                    <th className="py-3 pl-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dashboard-line/70">
                  {items.slice(0, 5).map(b => (
                    <tr key={b._id}>
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold text-emerald-deep">
                          {b.packageName}
                        </p>
                        <p className="font-mono text-xs text-dashboard-muted">
                          CP-{b._id.slice(-6).toUpperCase()}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-ink-secondary">
                        {displayDate(b.eventDate)}
                      </td>
                      <td className="px-4 py-3.5 font-medium">
                        {b.guestCount}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-emerald-deep">
                        {formatPrice(b.totalAmount)}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={b.status} />
                      </td>
                      <td className="px-4 py-3.5 text-xs font-medium text-ink-secondary">
                        {displayStatus(b.paymentStatus)}
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <Link
                          href={`${customerBase}/bookings/${encodeURIComponent(b._id)}`}
                          className="inline-flex rounded-lg border border-dashboard-line bg-ivory-surface px-3 py-1.5 text-xs font-semibold text-emerald-deep hover:bg-sage-soft"
                        >
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </DataState>
      </section>
    </div>
  );
}
