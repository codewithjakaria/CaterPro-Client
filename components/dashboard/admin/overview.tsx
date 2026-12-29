"use client";

import Link from "next/link";
import { useDashboardData } from "@/lib/use-dashboard-data";
import { AdminDataState, AdminHeading } from "@/components/dashboard/admin/ui";
import { formatPrice } from "@/types/catalog";
import { displayStatus } from "@/lib/dashboard-format";

type AdminSummary = {
  totalUsers: number;
  totalCustomers: number;
  totalManagers: number;
  totalPackages: number;
  totalBookings: number;
  totalRevenue: number;
  completedUnpaidBookings: number;
  bookingStatusCounts: { status: string; count: number }[];
  monthlyRevenue: { month: string; revenue: number }[];
};

export function AdminOverview() {
  const summary = useDashboardData<{ dashboard: AdminSummary }>("/api/admin/dashboard");
  const data = summary.data?.dashboard;
  return (
    <>
      <AdminHeading title="Platform overview" description="Review catering activity and verified revenue." />
      <AdminDataState {...summary} retry={summary.reload}>
        {data && (
          <>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
              {[
                ["Customers", data.totalCustomers], ["Managers", data.totalManagers],
                ["Packages", data.totalPackages], ["Bookings", data.totalBookings],
                ["Completed · unpaid", data.completedUnpaidBookings], ["Paid revenue", formatPrice(data.totalRevenue)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-4 sm:p-5">
                  <p className="text-sm text-dashboard-muted">{label}</p>
                  <p className="mt-2 font-display text-2xl font-semibold text-emerald-deep">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 grid gap-5 lg:grid-cols-2">
              <section className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
                <h2 className="text-xl font-medium text-emerald-deep">Booking statuses</h2>
                {!data.bookingStatusCounts.length ? <p className="mt-3 text-sm text-ink-secondary">No bookings yet.</p> : (
                  <dl className="mt-3 divide-y divide-dashboard-line">
                    {data.bookingStatusCounts.map((item) => (
                      <div key={item.status} className="flex justify-between gap-3 py-3 text-sm">
                        <dt>{displayStatus(item.status)}</dt><dd className="font-semibold">{item.count}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <Link href="/dashboard/admin/bookings" className="mt-3 inline-block text-sm font-semibold text-emerald-deep hover:underline">View bookings</Link>
              </section>
              <section className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
                <h2 className="text-xl font-medium text-emerald-deep">Monthly revenue</h2>
                {!data.monthlyRevenue.length ? <p className="mt-3 text-sm text-ink-secondary">No paid transactions yet.</p> : (
                  <dl className="mt-3 divide-y divide-dashboard-line">
                    {data.monthlyRevenue.map((item) => (
                      <div key={item.month} className="flex justify-between gap-3 py-3 text-sm">
                        <dt>{item.month}</dt><dd className="font-semibold">{formatPrice(item.revenue)}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <Link href="/dashboard/admin/transactions" className="mt-3 inline-block text-sm font-semibold text-emerald-deep hover:underline">View transactions</Link>
              </section>
            </div>
          </>
        )}
      </AdminDataState>
    </>
  );
}
