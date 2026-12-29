"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { apiRequest } from "@/lib/api";
import { useDashboardData } from "@/lib/use-dashboard-data";
import { ApiErrorState, LoadingState } from "@/components/ui/async-states";
import { StatusBadge } from "@/components/dashboard/shared/status-badge";
import { formatPrice } from "@/types/catalog";
import { displayDate, displayStatus } from "@/lib/dashboard-format";
import { eventStages, nextBookingStatuses, type ManagerBooking } from "@/types/dashboard/manager-booking";

const actionLabels: Record<string, string> = {
  confirmed: "Accept request",
  rejected: "Reject request",
  preparation: "Start preparation",
  in_progress: "Start event",
  completed: "Mark completed",
};

export function ManagerBookingDetails({ id }: { id: string }) {
  const details = useDashboardData<{ booking: ManagerBooking }>(`/api/manager/bookings/${encodeURIComponent(id)}`);
  const booking = details.data?.booking;
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const sending = useRef(false);

  async function changeStatus(status: string) {
    if (sending.current) return;
    sending.current = true;
    setSaving(true);
    setMessage("");
    try {
      await apiRequest(`/api/manager/bookings/${encodeURIComponent(id)}/status`, {
        method: "PATCH", body: { status },
      });
      setConfirm("");
      setMessage("Booking status updated.");
      details.reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update booking status.");
      setConfirm("");
      details.reload();
    } finally {
      sending.current = false;
      setSaving(false);
    }
  }

  const actions = booking ? nextBookingStatuses[booking.status] || [] : [];
  const stageIndex = booking ? eventStages.indexOf(booking.status) : -1;

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-4 text-sm font-semibold text-emerald-deep">
        <Link href="/dashboard/manager/requests" className="hover:underline">← Requests</Link>
        <Link href="/dashboard/manager/events" className="hover:underline">Events</Link>
      </div>
      <h1 className="text-3xl font-medium text-emerald-deep sm:text-4xl">Booking details</h1>
      {message && <p role="status" className="mt-4 rounded-xl border border-dashboard-line bg-dashboard-surface p-4 text-sm">{message}</p>}
      {details.loading ? <LoadingState message="Loading booking..." /> :
        details.error ? <div className="mt-5"><ApiErrorState message={details.error} onRetry={details.reload} /></div> :
        booking && (
          <div className="mt-6 grid items-start gap-5 xl:grid-cols-[1fr_320px]">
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
              <div className="mt-5">
                {confirm ? (
                  <div className="rounded-xl border border-dashboard-line p-4">
                    <p className="text-sm">Confirm this action to {actionLabels[confirm].toLowerCase()}?</p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <button type="button" disabled={saving} onClick={() => changeStatus(confirm)} className="ui-button ui-button--primary">{saving ? "Updating..." : "Confirm"}</button>
                      <button type="button" disabled={saving} onClick={() => setConfirm("")} className="ui-button ui-button--secondary">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    {actions.map((status) => (
                      <button key={status} type="button" disabled={saving} onClick={() => setConfirm(status)}
                        className={`ui-button ${status === "rejected" ? "ui-button--secondary" : "ui-button--primary"}`}>
                        {actionLabels[status]}
                      </button>
                    ))}
                    {!actions.length && <p className="text-sm text-ink-secondary">No further status updates available.</p>}
                  </div>
                )}
              </div>
            </section>
            <section className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
              <h2 className="text-xl font-medium text-emerald-deep">Event progress</h2>
              {stageIndex < 0 && <p className="mt-3 text-sm text-ink-secondary">Current status · {displayStatus(booking.status)}</p>}
              <ol className="mt-4 space-y-3">
                {eventStages.map((stage, index) => (
                  <li key={stage} className={`flex items-center gap-3 text-sm ${index <= stageIndex ? "font-semibold text-emerald-deep" : "text-dashboard-muted"}`}>
                    <span className={`grid h-7 w-7 place-items-center rounded-full border ${index <= stageIndex ? "border-emerald-deep bg-emerald-deep text-ivory" : "border-dashboard-line"}`} aria-hidden="true">{index + 1}</span>
                    {displayStatus(stage)}{index === stageIndex && <span className="sr-only"> (current)</span>}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        )}
    </>
  );
}
