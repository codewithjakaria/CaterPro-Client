"use client";

import Link from "next/link";
import { useDashboardData } from "@/lib/use-dashboard-data";
import type { CustomerBooking, CustomerSummary } from "@/types/dashboard/customer";
import { BookingList, customerBase, DashboardHeading, DataState } from "@/components/dashboard/customer/ui";

type BookingListResponse = { items: CustomerBooking[] };

export function CustomerOverview() {
  const summary = useDashboardData<{ dashboard: CustomerSummary }>("/api/customer/dashboard");
  const bookings = useDashboardData<BookingListResponse>("/api/customer/bookings");
  const stats = summary.data?.dashboard;
  function count(status: string, payment = false) {
    const counts = payment ? stats?.paymentStatusCounts : stats?.bookingStatusCounts;
    return counts?.find((item) => item.status === status)?.count || 0;
  }
  return (
    <>
      <DashboardHeading title="Overview" description="Track your catering requests and payments." />
      <DataState {...summary} retry={summary.reload}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {[
            ["Total", stats?.totalBookings || 0], ["Pending", count("pending")],
            ["Confirmed", count("confirmed")], ["Completed", count("completed")], ["Paid", count("paid", true)],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-4 sm:p-5">
              <p className="text-sm text-dashboard-muted">{label}</p>
              <p className="mt-2 font-display text-3xl font-semibold text-emerald-deep">{value}</p>
            </div>
          ))}
        </div>
      </DataState>
      <div className="mb-4 mt-9 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-medium text-emerald-deep">Recent bookings</h2>
        <Link href={`${customerBase}/bookings`} className="text-sm font-semibold text-emerald-deep hover:underline">View all bookings</Link>
      </div>
      <DataState {...bookings} retry={bookings.reload}>
        <BookingList bookings={(bookings.data?.items || []).slice(0, 5)} />
      </DataState>
      {!bookings.loading && !bookings.error && !bookings.data?.items.length && (
        <Link href="/packages" className="ui-button ui-button--primary mt-4">Explore packages</Link>
      )}
    </>
  );
}
