"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { apiRequest } from "@/lib/api";
import { useDashboardData } from "@/lib/use-dashboard-data";
import { formatPrice } from "@/types/catalog";
import {
  displayDate, displayStatus, type CustomerBooking, type CustomerPayment,
  type CustomerProfile, type CustomerSummary,
} from "@/types/customer-dashboard";
import { BookingList, customerBase, DashboardHeading, DataState, StatusBadge } from "@/components/customer-dashboard-ui";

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

export function CustomerBookings() {
  const bookings = useDashboardData<BookingListResponse>("/api/customer/bookings");
  return (
    <>
      <DashboardHeading title="My bookings" description="Review your catering requests and event status." />
      <DataState {...bookings} retry={bookings.reload}>
        <BookingList bookings={bookings.data?.items || []} />
      </DataState>
      <Link href="/packages" className="ui-button ui-button--secondary mt-5">Explore packages</Link>
    </>
  );
}

const stages = ["pending", "confirmed", "preparation", "in_progress", "completed"];

export function CustomerBookingDetails({ id }: { id: string }) {
  const details = useDashboardData<{ booking: CustomerBooking }>(`/api/customer/bookings/${encodeURIComponent(id)}`);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [busy, setBusy] = useState<"cancel" | "payment" | null>(null);
  const [message, setMessage] = useState("");
  const startingPayment = useRef(false);
  const booking = details.data?.booking;

  async function cancelBooking() {
    if (busy) return;
    setBusy("cancel");
    setMessage("");
    try {
      await apiRequest(`/api/customer/bookings/${encodeURIComponent(id)}/cancel`, { method: "PATCH" });
      setConfirmCancel(false);
      setMessage("Booking cancelled.");
      details.reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not cancel the booking.");
    } finally {
      setBusy(null);
    }
  }

  async function startPayment() {
    if (busy || startingPayment.current) return;
    startingPayment.current = true;
    setBusy("payment");
    setMessage("");
    try {
      const result = await apiRequest<{ payment: { gatewayPageURL?: string } }>(
        `/api/customer/payments/bookings/${encodeURIComponent(id)}/session`, { method: "POST" },
      );
      if (!result.payment.gatewayPageURL) throw new Error("Payment page is unavailable. Please try again.");
      window.location.assign(result.payment.gatewayPageURL);
    } catch (error) {
      startingPayment.current = false;
      setMessage(error instanceof Error ? error.message : "Could not start payment.");
      setBusy(null);
    }
  }

  const stageIndex = booking ? stages.indexOf(booking.status) : -1;
  return (
    <>
      <Link href={`${customerBase}/bookings`} className="mb-4 inline-block text-sm font-semibold text-emerald-deep hover:underline">← My bookings</Link>
      <DashboardHeading title="Booking details" description="View your event information and progress." />
      <DataState {...details} retry={details.reload}>
        {booking && (
          <div className="grid items-start gap-5 xl:grid-cols-[1fr_320px]">
            <section className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-medium text-emerald-deep">{booking.packageName}</h2>
                <StatusBadge status={booking.status} />
              </div>
              <dl className="mt-5 divide-y divide-dashboard-line text-sm">
                {[
                  ["Booking ID", booking._id], ["Event type", booking.eventType],
                  ["Event date", displayDate(booking.eventDate)], ["Location", booking.location],
                  ["Guests", String(booking.guestCount)], ["Price per person", formatPrice(booking.pricePerPerson)],
                  ["Total", formatPrice(booking.totalAmount)], ["Payment", displayStatus(booking.paymentStatus)],
                  ["Instructions", booking.specialInstruction || "None"],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-wrap justify-between gap-3 py-3">
                    <dt className="text-dashboard-muted">{label}</dt>
                    <dd className="break-all font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-3">
                {booking.status === "pending" && !confirmCancel && (
                  <button type="button" onClick={() => setConfirmCancel(true)} disabled={!!busy} className="ui-button ui-button--secondary">Cancel request</button>
                )}
                {booking.status === "pending" && confirmCancel && (
                  <div className="rounded-xl border border-dashboard-line p-4">
                    <p className="text-sm">Cancel this booking request?</p>
                    <div className="mt-3 flex gap-3">
                      <button type="button" disabled={!!busy} onClick={cancelBooking} className="ui-button ui-button--secondary">{busy === "cancel" ? "Cancelling..." : "Yes, cancel"}</button>
                      <button type="button" disabled={!!busy} onClick={() => setConfirmCancel(false)} className="text-sm font-semibold text-emerald-deep">Keep booking</button>
                    </div>
                  </div>
                )}
                {booking.status === "completed" && booking.paymentStatus === "unpaid" && (
                  <button type="button" onClick={startPayment} disabled={!!busy} className="ui-button ui-button--primary">{busy === "payment" ? "Opening payment..." : "Pay now"}</button>
                )}
                {booking.paymentStatus === "pending" && (
                  <Link href={`${customerBase}/payments`} className="text-sm font-semibold text-emerald-deep hover:underline">View payment history</Link>
                )}
              </div>
              {message && <p role="status" className="mt-4 text-sm text-ink-secondary">{message}</p>}
            </section>
            <section className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
              <h2 className="text-xl font-medium text-emerald-deep">Event progress</h2>
              {stageIndex < 0 ? <p className="mt-3 text-sm text-ink-secondary">This request is {displayStatus(booking.status).toLowerCase()}.</p> : (
                <ol className="mt-4 space-y-3">
                  {stages.map((stage, index) => (
                    <li key={stage} className={`flex items-center gap-3 text-sm ${index <= stageIndex ? "font-semibold text-emerald-deep" : "text-dashboard-muted"}`}>
                      <span className={`grid h-7 w-7 place-items-center rounded-full border ${index <= stageIndex ? "border-emerald-deep bg-emerald-deep text-ivory" : "border-dashboard-line"}`} aria-hidden="true">{index + 1}</span>
                      {displayStatus(stage)}{index === stageIndex && <span className="sr-only"> (current)</span>}
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </div>
        )}
      </DataState>
    </>
  );
}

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

export function CustomerProfilePage() {
  const profile = useDashboardData<{ user: CustomerProfile }>("/api/customer/profile");
  const user = profile.data?.user;
  return (
    <>
      <DashboardHeading title="My profile" description="Your customer account details." />
      <DataState {...profile} retry={profile.reload}>
        {user && (
          <dl className="max-w-2xl divide-y divide-dashboard-line rounded-2xl border border-dashboard-line bg-dashboard-surface px-6 py-2 text-sm">
            {[["Name", user.name], ["Email", user.email], ["Phone", user.phone], ["Address", user.address]].map(([label, value]) => (
              <div key={label} className="flex flex-wrap justify-between gap-3 py-4">
                <dt className="text-dashboard-muted">{label}</dt>
                <dd className="break-all font-semibold text-ink">{value || "—"}</dd>
              </div>
            ))}
          </dl>
        )}
      </DataState>
    </>
  );
}
