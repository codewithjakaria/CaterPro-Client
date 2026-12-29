"use client";

import Link from "next/link";
import { useDashboardData } from "@/lib/use-dashboard-data";
import { displayDate } from "@/lib/dashboard-format";
import type { CustomerPayment } from "@/types/dashboard/customer";
import { customerBase, DashboardHeading, DataState } from "@/components/dashboard/customer/ui";
import { StatusBadge } from "@/components/dashboard/shared/status-badge";

export function CustomerPayments() {
  const payments = useDashboardData<{ items: CustomerPayment[] }>("/api/customer/payments");
  return (
    <>
      <DashboardHeading title="Payment history" description="Review payment transactions for your bookings." />
      <DataState {...payments} retry={payments.reload}>
        {!payments.data?.items.length ? <p className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-6 text-ink-secondary">No payment transactions yet.</p> : (
          <div className="grid gap-3">
            {payments.data.items.map((payment) => (
              <article key={payment.transactionId} className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-semibold text-emerald-deep">{payment.transactionId}</h2>
                  <StatusBadge status={payment.status} />
                </div>
                <p className="mt-2 text-sm text-ink-secondary">{payment.currency} {payment.amount.toLocaleString("en-BD")} · {displayDate(payment.createdAt)}</p>
                <Link href={`${customerBase}/bookings/${encodeURIComponent(payment.bookingId)}`} className="mt-3 inline-block text-sm font-semibold text-emerald-deep hover:underline">View booking</Link>
              </article>
            ))}
          </div>
        )}
      </DataState>
    </>
  );
}
