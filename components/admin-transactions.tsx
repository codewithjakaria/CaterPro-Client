"use client";

import { useDashboardData } from "@/lib/use-dashboard-data";
import { AdminDataState, AdminHeading } from "@/components/admin-ui";
import { StatusBadge } from "@/components/customer-dashboard-ui";
import { EmptyState } from "@/components/ui/async-states";
import { displayDate } from "@/types/customer-dashboard";

type Transaction = {
  _id: string;
  transactionId: string;
  bookingId: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
};

export function AdminTransactions() {
  const transactions = useDashboardData<{ items: Transaction[] }>("/api/admin/payments");
  return (
    <>
      <AdminHeading title="All transactions" description="Review platform payment records." />
      <AdminDataState {...transactions} retry={transactions.reload}>
        {!transactions.data?.items.length ? <EmptyState title="No transactions" message="Payment records will appear here when available." /> : (
          <div className="grid gap-3">
            {transactions.data.items.map((item) => (
              <article key={item.transactionId} className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="break-all font-semibold text-emerald-deep">{item.transactionId}</h2>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-2 text-sm text-ink-secondary">{item.currency} {item.amount.toLocaleString("en-BD")} · {displayDate(item.createdAt)}</p>
                <p className="mt-1 break-all text-xs text-dashboard-muted">Booking {item.bookingId}</p>
              </article>
            ))}
          </div>
        )}
      </AdminDataState>
    </>
  );
}
