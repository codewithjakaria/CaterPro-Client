"use client";

import { useDashboardData } from "@/lib/use-dashboard-data";
import { AdminDataState, AdminHeading } from "@/components/dashboard/admin/ui";
import { StatusBadge } from "@/components/dashboard/shared/status-badge";
import { EmptyState } from "@/components/ui/async-states";
import { displayDate } from "@/lib/dashboard-format";

type Transaction = {
  _id: string;
  transactionId: string;
  bookingId: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
};

function amount(item: Transaction) {
  return item.currency + " " + item.amount.toLocaleString("en-BD");
}

export function AdminTransactions() {
  const transactions = useDashboardData<{ items: Transaction[] }>("/api/admin/payments");
  return (
    <>
      <AdminHeading title="All transactions" description="Review platform payment records." />
      <AdminDataState {...transactions} retry={transactions.reload}>
        {!transactions.data?.items.length ? <EmptyState title="No transactions" message="Payment records will appear here when available." /> : (
          <>
            <div className="hidden overflow-x-auto rounded-2xl border border-dashboard-line bg-dashboard-surface md:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-dashboard-line text-dashboard-muted">
                  <tr>{["Transaction", "Booking", "Amount", "Status", "Date"].map((label) => <th key={label} scope="col" className="px-4 py-3 font-semibold">{label}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-dashboard-line">
                  {transactions.data.items.map((item) => (
                    <tr key={item.transactionId}>
                      <td className="break-all px-4 py-4 font-semibold">{item.transactionId}</td>
                      <td className="break-all px-4 py-4">{item.bookingId}</td>
                      <td className="whitespace-nowrap px-4 py-4">{amount(item)}</td>
                      <td className="px-4 py-4"><StatusBadge status={item.status} /></td>
                      <td className="whitespace-nowrap px-4 py-4">{displayDate(item.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid gap-3 md:hidden">
              {transactions.data.items.map((item) => (
                <article key={item.transactionId} className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="break-all font-semibold text-emerald-deep">{item.transactionId}</h2>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-2 text-sm text-ink-secondary">{amount(item)} · {displayDate(item.createdAt)}</p>
                  <p className="mt-1 break-all text-xs text-dashboard-muted">Booking {item.bookingId}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </AdminDataState>
    </>
  );
}
