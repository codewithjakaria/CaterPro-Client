'use client';

import { useMemo } from 'react';
import { useDashboardData } from '@/lib/use-dashboard-data';
import {
  ApiErrorState,
  EmptyState,
  LoadingState,
} from '@/components/ui/async-states';
import { formatPrice } from '@/types/catalog';
import type { ManagerBooking } from '@/types/dashboard/manager-booking';

type PaymentRecord = {
  id: string;
  txnId: string;
  customerName: string;
  packageName: string;
  method: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Awaiting';
};

function Sparkline({
  points,
  stroke = '#0F3D2E',
}: {
  points: number[];
  stroke?: string;
}) {
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const span = Math.max(max - min, 1);
  const coords = points
    .map((val, idx) => {
      const x = (idx / Math.max(points.length - 1, 1)) * 96 + 2;
      const y = 34 - ((val - min) / span) * 26;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      viewBox="0 0 100 40"
      className="h-9 w-24 shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords}
      />
    </svg>
  );
}

function statusPillClass(status: PaymentRecord['status']) {
  if (status === 'Paid') {
    return 'border-emerald-deep/20 bg-emerald-deep/10 text-emerald-deep';
  }
  if (status === 'Pending') {
    return 'border-saffron/40 bg-saffron/15 text-saffron-dark';
  }
  return 'border-sage bg-sage-soft text-ink-secondary';
}

export function ManagerPaymentsView() {
  const bookings = useDashboardData<{ items: ManagerBooking[] }>(
    '/api/manager/bookings',
  );

  const { totalReceived, paidInvoices, awaitingPayment, rows } = useMemo(() => {
    const items = bookings.data?.items ?? [];
    let received = 0;
    let paidCount = 0;
    let awaiting = 0;

    const mapped: PaymentRecord[] = items.map((booking, index) => {
      const meta = booking as ManagerBooking & {
        customerName?: string;
        hostName?: string;
        paymentMethod?: string;
        paymentStatus?: string;
        transactionId?: string;
      };

      const amount = Number(booking.totalAmount || 0);
      const isPaid =
        booking.status === 'completed' ||
        meta.paymentStatus?.toLowerCase() === 'paid';
      const status: PaymentRecord['status'] = isPaid
        ? 'Paid'
        : booking.status === 'pending'
          ? 'Pending'
          : 'Awaiting';

      if (isPaid) {
        received += amount;
        paidCount += 1;
      } else if (booking.status !== 'rejected') {
        awaiting += amount;
      }

      return {
        id: booking._id,
        txnId:
          meta.transactionId ||
          `TXN-CP-${booking._id.slice(-6).toUpperCase() || String(index + 1).padStart(4, '0')}`,
        customerName: meta.hostName || meta.customerName || 'Customer',
        packageName: booking.packageName,
        method: meta.paymentMethod || (isPaid ? 'SSLCommerz Card' : 'Pending'),
        amount,
        status,
      };
    });

    return {
      totalReceived: received,
      paidInvoices: paidCount,
      awaitingPayment: awaiting,
      rows: mapped,
    };
  }, [bookings.data?.items]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron-dark">
          Manager console
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-emerald-deep sm:text-4xl">
          Payments &amp; Revenue
        </h1>
        <p className="mt-1.5 text-sm text-dashboard-muted">
          Track settled catering payouts, paid invoices, and pending customer
          balances.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-dashboard-line bg-ivory p-5 shadow-[0_1px_2px_rgba(15,61,46,0.04)] sm:p-6">
          <p className="text-sm font-medium text-dashboard-muted">
            Total Received
          </p>
          <div className="mt-3 flex items-end justify-between gap-3">
            <p className="font-display text-3xl font-semibold text-emerald-deep">
              {bookings.loading ? '...' : formatPrice(totalReceived)}
            </p>
            <Sparkline points={[14, 18, 17, 23, 26, 32]} stroke="#0F3D2E" />
          </div>
        </article>

        <article className="rounded-2xl border border-dashboard-line bg-ivory p-5 shadow-[0_1px_2px_rgba(15,61,46,0.04)] sm:p-6">
          <p className="text-sm font-medium text-dashboard-muted">
            Paid Invoices
          </p>
          <div className="mt-3 flex items-end justify-between gap-3">
            <p className="font-display text-3xl font-semibold text-emerald-deep">
              {bookings.loading ? '...' : paidInvoices}
            </p>
            <Sparkline points={[4, 6, 5, 8, 9, 12]} stroke="#0F3D2E" />
          </div>
        </article>

        <article className="rounded-2xl border border-dashboard-line bg-ivory p-5 shadow-[0_1px_2px_rgba(15,61,46,0.04)] sm:p-6">
          <p className="text-sm font-medium text-dashboard-muted">
            Awaiting Customer Payment
          </p>
          <div className="mt-3 flex items-end justify-between gap-3">
            <p className="font-display text-3xl font-semibold text-emerald-deep">
              {bookings.loading ? '...' : formatPrice(awaitingPayment)}
            </p>
            <Sparkline points={[8, 12, 10, 14, 13, 16]} stroke="#E69A28" />
          </div>
        </article>
      </div>

      {bookings.loading ? (
        <LoadingState message="Loading transactions..." />
      ) : bookings.error ? (
        <ApiErrorState message={bookings.error} onRetry={bookings.reload} />
      ) : !rows.length ? (
        <EmptyState
          title="No payment records yet"
          message="Settled invoices and transactions will appear here once bookings are processed."
        />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-dashboard-line bg-ivory shadow-[0_1px_2px_rgba(15,61,46,0.04)]">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-dashboard-line text-[11px] font-semibold uppercase tracking-[0.12em] text-dashboard-muted">
                <th className="px-6 py-4">TXN ID</th>
                <th className="px-6 py-4">Customer / Package</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dashboard-line/70">
              {rows.map(row => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-ivory-surface/70"
                >
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-dashboard-muted">
                    {row.txnId}
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-emerald-deep">
                      {row.customerName}
                    </p>
                    <p className="text-xs text-dashboard-muted">
                      {row.packageName}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-ink-secondary">{row.method}</td>
                  <td className="px-6 py-4 font-semibold text-emerald-deep">
                    {formatPrice(row.amount)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-semibold ${statusPillClass(row.status)}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
