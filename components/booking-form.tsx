"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Button, Input } from "@/components/ui";
import { ApiError, apiRequest } from "@/lib/api";
import { formatPrice } from "@/types/catalog";

type Booking = {
  _id: string;
  packageName: string;
  guestCount: number;
  totalAmount: number;
  eventType: string;
  eventDate: string;
  location: string;
  status: string;
  paymentStatus: string;
};

type Errors = Partial<Record<"eventType" | "eventDate" | "location" | "guestCount" | "specialInstruction", string>>;

function Field({ id, label, error, children }: {
  id: string; label: string; error?: string; children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink">{label}</label>
      {children}
      {error && <p id={id + "-error"} className="text-sm text-red-700">{error}</p>}
    </div>
  );
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function BookingForm({ packageId, minimumGuests }: { packageId: string; minimumGuests: number }) {
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const sending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const data = new FormData(event.currentTarget);
    const eventType = String(data.get("eventType") || "").trim();
    const eventDate = String(data.get("eventDate") || "");
    const location = String(data.get("location") || "").trim();
    const guestCount = Number(data.get("guestCount"));
    const specialInstruction = String(data.get("specialInstruction") || "").trim();
    const nextErrors: Errors = {};
    const parsedDate = new Date(eventDate + "T00:00:00.000Z");

    if (eventType.length < 2 || eventType.length > 60) nextErrors.eventType = "Enter an event type of 2–60 characters.";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || Number.isNaN(parsedDate.getTime())
      || parsedDate.toISOString().slice(0, 10) !== eventDate || eventDate < today()) {
      nextErrors.eventDate = "Choose today or a future date.";
    }
    if (location.length < 5 || location.length > 300) nextErrors.location = "Enter a location of 5–300 characters.";
    if (!Number.isInteger(guestCount) || guestCount < minimumGuests || guestCount > 10000) {
      nextErrors.guestCount = `Enter a whole number from ${minimumGuests} to 10,000.`;
    }
    if (specialInstruction.length > 1000) nextErrors.specialInstruction = "Keep instructions under 1,001 characters.";

    setErrors(nextErrors);
    setMessage("");
    if (Object.keys(nextErrors).length) return;

    sending.current = true;
    setSubmitting(true);
    try {
      const result = await apiRequest<{ booking: Booking }>("/api/customer/bookings", {
        method: "POST",
        body: { packageId, eventType, eventDate, location, guestCount, specialInstruction },
      });
      setBooking(result.booking);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Booking could not be submitted. Please try again.");
    } finally {
      sending.current = false;
      setSubmitting(false);
    }
  }

  if (booking) {
    return (
      <section role="status" className="ui-card mt-12 max-w-2xl p-6 sm:p-8">
        <p className="text-sm font-semibold text-saffron-dark">Booking request sent</p>
        <h2 className="mt-2 text-3xl font-medium text-emerald-deep">Booking details</h2>
        <dl className="mt-5 divide-y divide-sage text-sm">
          {[
            ["Booking ID", booking._id],
            ["Package", booking.packageName],
            ["Event type", booking.eventType],
            ["Event date", booking.eventDate.slice(0, 10)],
            ["Location", booking.location],
            ["Guests", String(booking.guestCount)],
            ["Total", formatPrice(booking.totalAmount)],
            ["Status", booking.status],
            ["Payment", booking.paymentStatus],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-3 py-3">
              <dt className="text-ink-muted">{label}</dt>
              <dd className="break-all font-semibold text-ink">{value}</dd>
            </div>
          ))}
        </dl>
        <Link href={`/dashboard/customer/bookings/${encodeURIComponent(booking._id)}`} className="ui-button ui-button--primary mt-5">
          View booking
        </Link>
      </section>
    );
  }

  function fieldProps(name: keyof Errors) {
    return { "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? name + "-error" : undefined };
  }

  return (
    <section className="ui-card mt-12 max-w-2xl p-6 sm:p-8">
      <p className="text-sm font-semibold text-saffron-dark">Catering request</p>
      <h2 className="mt-2 text-3xl font-medium text-emerald-deep">Book this package</h2>
      <p className="mt-2 text-sm leading-6 text-ink-secondary">Share your event details with the catering partner.</p>
      <form noValidate onSubmit={submit} className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="eventType" label="Event type" error={errors.eventType}>
          <Input id="eventType" name="eventType" list="event-types" maxLength={60} placeholder="e.g. Wedding" {...fieldProps("eventType")} />
          <datalist id="event-types">
            {["Wedding", "Corporate", "Birthday", "Family gathering", "Outdoor"].map((type) => <option key={type} value={type} />)}
          </datalist>
        </Field>
        <Field id="eventDate" label="Event date" error={errors.eventDate}>
          <Input id="eventDate" name="eventDate" type="date" min={today()} {...fieldProps("eventDate")} />
        </Field>
        <Field id="location" label="Event location" error={errors.location}>
          <Input id="location" name="location" maxLength={300} placeholder="Venue or address" {...fieldProps("location")} />
        </Field>
        <Field id="guestCount" label="Guest count" error={errors.guestCount}>
          <Input id="guestCount" name="guestCount" type="number" min={minimumGuests} max={10000} step="1" placeholder={`Minimum ${minimumGuests}`} {...fieldProps("guestCount")} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="specialInstruction" label="Special instructions (optional)" error={errors.specialInstruction}>
            <textarea id="specialInstruction" name="specialInstruction" maxLength={1000} rows={4} placeholder="Dietary needs or other details" className="ui-input resize-y" {...fieldProps("specialInstruction")} />
          </Field>
        </div>
        {Object.keys(errors).length > 0 && <p role="alert" className="text-sm text-red-700 sm:col-span-2">Please correct the highlighted fields.</p>}
        {message && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800 sm:col-span-2">{message}</p>}
        <div className="sm:col-span-2">
          <Button type="submit" loading={submitting} loadingText="Sending request...">Send booking request</Button>
        </div>
      </form>
    </section>
  );
}
