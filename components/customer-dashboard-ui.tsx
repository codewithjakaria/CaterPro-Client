"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { EmptyState, LoadingState } from "@/components/ui/async-states";
import { displayDate, displayStatus, type CustomerBooking } from "@/types/customer-dashboard";
import { formatPrice } from "@/types/catalog";

export const customerBase = "/dashboard/customer";

export function DashboardHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-7">
      <p className="text-sm font-semibold text-saffron-dark">Customer workspace</p>
      <h1 className="mt-2 text-3xl font-medium text-emerald-deep sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm leading-6 text-ink-secondary sm:text-base">{description}</p>
    </div>
  );
}

export function DataState({ loading, error, retry, children }: {
  loading: boolean; error: string; retry: () => void; children: ReactNode;
}) {
  if (loading) return <LoadingState message="Loading dashboard data..." />;
  if (error) {
    return (
      <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800">
        <p>{error}</p>
        <button type="button" onClick={retry} className="mt-3 font-semibold underline">Try again</button>
      </div>
    );
  }
  return children;
}

export function StatusBadge({ status }: { status: string }) {
  const color = status === "paid" || status === "completed" || status === "confirmed"
    ? "bg-emerald-deep/10 text-emerald-deep"
    : status === "cancelled" || status === "rejected" || status === "failed"
      ? "bg-red-100 text-red-800"
      : "bg-saffron/20 text-ink";
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{displayStatus(status)}</span>;
}

export function BookingRow({ booking }: { booking: CustomerBooking }) {
  return (
    <article className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={booking.status} />
          <span className="text-xs text-dashboard-muted">{displayDate(booking.eventDate)}</span>
        </div>
        <h3 className="mt-3 text-xl font-medium text-emerald-deep">{booking.packageName}</h3>
        <p className="mt-1 text-sm text-ink-secondary">{booking.eventType} · {booking.guestCount} guests · {formatPrice(booking.totalAmount)}</p>
      </div>
      <Link href={`${customerBase}/bookings/${encodeURIComponent(booking._id)}`} className="inline-flex items-center gap-1 font-semibold text-emerald-deep hover:underline">
        View details <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}

export function BookingList({ bookings }: { bookings: CustomerBooking[] }) {
  if (!bookings.length) return <EmptyState title="No bookings yet" message="Explore catering packages to send your first booking request." />;
  return <div className="grid gap-3">{bookings.map((booking) => <BookingRow key={booking._id} booking={booking} />)}</div>;
}
