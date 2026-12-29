"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useDashboardData } from "@/lib/use-dashboard-data";
import { ApiErrorState, EmptyState, LoadingState } from "@/components/ui/async-states";
import { StatusBadge } from "@/components/dashboard/shared/status-badge";
import { formatPrice } from "@/types/catalog";
import { displayDate } from "@/lib/dashboard-format";
import { eventStages, type ManagerBooking } from "@/types/dashboard/manager-booking";

export function ManagerBookingList({ view }: { view: "requests" | "events" }) {
  const bookings = useDashboardData<{ items: ManagerBooking[] }>("/api/manager/bookings");
  const items = (bookings.data?.items || []).filter((booking) =>
    view === "requests"
      ? ["pending", "rejected"].includes(booking.status)
      : eventStages.includes(booking.status),
  );
  const requests = view === "requests";

  return (
    <>
      <p className="text-sm font-semibold text-saffron-dark">Manager workspace</p>
      <h1 className="mt-2 text-3xl font-medium text-emerald-deep sm:text-4xl">{requests ? "Booking requests" : "Confirmed events"}</h1>
      <p className="mb-7 mt-2 text-sm text-ink-secondary">
        {requests ? "Review incoming requests and previous rejections." : "Follow confirmed bookings through preparation and completion."}
      </p>
      {bookings.loading ? <LoadingState message="Loading bookings..." /> :
        bookings.error ? <ApiErrorState message={bookings.error} onRetry={bookings.reload} /> :
        !items.length ? <EmptyState title={requests ? "No booking requests" : "No confirmed events"} message="New bookings will appear here when available." /> : (
          <div className="grid gap-4">
            {items.map((booking) => (
              <article key={booking._id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashboard-line bg-dashboard-surface p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge status={booking.status} />
                    <span className="text-xs text-dashboard-muted">{displayDate(booking.eventDate)}</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-medium text-emerald-deep">{booking.packageName}</h2>
                  <p className="mt-1 text-sm text-ink-secondary">{booking.eventType} · {booking.guestCount} guests · {formatPrice(booking.totalAmount)}</p>
                  <p className="mt-1 text-sm text-dashboard-muted">{booking.location}</p>
                </div>
                <Link href={`/dashboard/manager/bookings/${encodeURIComponent(booking._id)}`} className="inline-flex items-center gap-1 font-semibold text-emerald-deep hover:underline">
                  View details <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        )}
    </>
  );
}
