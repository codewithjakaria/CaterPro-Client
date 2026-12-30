'use client';

import Link from 'next/link';
import { useDashboardData } from '@/lib/use-dashboard-data';
import { displayDate } from '@/lib/dashboard-format';
import type { CustomerPayment } from '@/types/dashboard/customer';
import { customerBase, DataState } from '@/components/dashboard/customer/ui';
import { StatusBadge } from '@/components/dashboard/shared/status-badge';

export function CustomerPayments() {
  const payments = useDashboardData<{ items: CustomerPayment[] }>(
    '/api/customer/payments',
  );
  const rows = payments.data?.items || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-emerald-deep sm:text-4xl">
          Payment History
        </h1>
        <p className="mt-1 text-sm text-dashboard-muted">
          Verified receipts and gateway references in BDT[cite: 9].
        </p>
      </div>

      <DataState {...payments} retry={payments.reload}>
        {!rows.length ? (
          <div className="rounded-3xl border border-dashboard-line bg-ivory p-6 text-sm text-ink-secondary">
            No payment transactions yet.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-dashboard-line bg-ivory">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-dashboard-line text-[11px] font-semibold uppercase tracking-wider text-dashboard-muted">
                  <th className="px-5 py-4">Transaction ID</th>
                  <th className="px-4 py-4">Booking</th>
                  <th className="px-4 py-4">Method</th>
                  <th className="px-4 py-4">Amount</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-5 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dashboard-line/70">
                {rows.map(payment => (
                  <tr
                    key={payment.transactionId}
                    className="hover:bg-ivory-surface/70"
                  >
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-emerald-deep">
                      {payment.transactionId}
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={`${customerBase}/bookings/${encodeURIComponent(payment.bookingId)}`}
                        className="font-semibold text-emerald-deep hover:underline"
                      >
                        Booking #{payment.bookingId.slice(-6).toUpperCase()}
                      </Link>
                    </td>
                    <td className="px-4 py-4 text-ink-secondary">Gateway</td>
                    <td className="px-4 py-4 font-semibold text-emerald-deep">
                      {payment.currency}{' '}
                      {payment.amount.toLocaleString('en-BD')}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={payment.status} />
                    </td>
                    <td className="px-5 py-4 text-dashboard-muted">
                      {displayDate(payment.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </DataState>
    </div>
  );
}
