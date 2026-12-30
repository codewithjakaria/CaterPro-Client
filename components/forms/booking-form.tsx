'use client';

import {
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { ApiError, apiRequest } from '@/lib/api';
import { formatPrice } from '@/types/catalog';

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

type Errors = Partial<
  Record<
    | 'eventType'
    | 'eventDate'
    | 'location'
    | 'guestCount'
    | 'specialInstruction',
    string
  >
>;

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-wider text-emerald-deep"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={id + '-error'} className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function BookingForm({
  packageId,
  minimumGuests,
  pricePerPerson,
}: {
  packageId: string;
  minimumGuests: number;
  pricePerPerson?: number;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [guestPreview, setGuestPreview] = useState<number>(minimumGuests);
  const sending = useRef(false);

  const estimatedTotal = useMemo(() => {
    if (!pricePerPerson || !Number.isFinite(guestPreview) || guestPreview <= 0)
      return null;
    return pricePerPerson * guestPreview;
  }, [pricePerPerson, guestPreview]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const data = new FormData(event.currentTarget);
    const eventType = String(data.get('eventType') || '').trim();
    const eventDate = String(data.get('eventDate') || '');
    const location = String(data.get('location') || '').trim();
    const guestCount = Number(data.get('guestCount'));
    const specialInstruction = String(
      data.get('specialInstruction') || '',
    ).trim();
    const nextErrors: Errors = {};
    const parsedDate = new Date(eventDate + 'T00:00:00.000Z');

    if (eventType.length < 2 || eventType.length > 60) {
      nextErrors.eventType = 'Enter an event type of 2–60 characters.';
    }
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(eventDate) ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== eventDate ||
      eventDate < today()
    ) {
      nextErrors.eventDate = 'Choose today or a future date.';
    }
    if (location.length < 5 || location.length > 300) {
      nextErrors.location = 'Enter a location of 5–300 characters.';
    }
    if (
      !Number.isInteger(guestCount) ||
      guestCount < minimumGuests ||
      guestCount > 10000
    ) {
      nextErrors.guestCount = `Enter a whole number from ${minimumGuests} to 10,000.`;
    }
    if (specialInstruction.length > 1000) {
      nextErrors.specialInstruction =
        'Keep instructions under 1,001 characters.';
    }

    setErrors(nextErrors);
    setMessage('');
    if (Object.keys(nextErrors).length) return;

    sending.current = true;
    setSubmitting(true);
    try {
      const result = await apiRequest<{ booking: Booking }>(
        '/api/customer/bookings',
        {
          method: 'POST',
          body: {
            packageId,
            eventType,
            eventDate,
            location,
            guestCount,
            specialInstruction,
          },
        },
      );
      setBooking(result.booking);
    } catch (error) {
      setMessage(
        error instanceof ApiError
          ? error.message
          : 'Booking could not be submitted. Please try again.',
      );
    } finally {
      sending.current = false;
      setSubmitting(false);
    }
  }

  if (booking) {
    return (
      <section
        role="status"
        className="rounded-2xl border border-emerald-deep/20 bg-ivory-surface p-5"
      >
        <div className="flex items-center gap-2 text-emerald-deep">
          <CheckCircle2 size={18} aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-wider">
            Booking request sent
          </p>
        </div>
        <h2 className="mt-1.5 font-display text-2xl font-semibold text-emerald-deep">
          Booking confirmed
        </h2>
        <dl className="mt-4 divide-y divide-dashboard-line text-xs">
          {[
            ['Package', booking.packageName],
            ['Event type', booking.eventType],
            ['Event date', booking.eventDate.slice(0, 10)],
            ['Location', booking.location],
            ['Guests', String(booking.guestCount)],
            ['Total', formatPrice(booking.totalAmount)],
            ['Status', booking.status],
            ['Payment', booking.paymentStatus],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3 py-2.5">
              <dt className="text-dashboard-muted">{label}</dt>
              <dd className="break-all font-semibold text-ink">{value}</dd>
            </div>
          ))}
        </dl>
        <Link
          href={`/dashboard/customer/bookings/${encodeURIComponent(booking._id)}`}
          className="ui-button ui-button--primary mt-4 w-full justify-center"
        >
          View booking
        </Link>
      </section>
    );
  }

  function fieldProps(name: keyof Errors) {
    return {
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? name + '-error' : undefined,
    };
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="eventType" label="Event type" error={errors.eventType}>
          <Input
            id="eventType"
            name="eventType"
            list="event-types"
            maxLength={60}
            placeholder="e.g. Wedding"
            className="rounded-xl bg-ivory-surface"
            {...fieldProps('eventType')}
          />
          <datalist id="event-types">
            {[
              'Wedding',
              'Corporate',
              'Birthday',
              'Family gathering',
              'Outdoor',
            ].map(type => (
              <option key={type} value={type} />
            ))}
          </datalist>
        </Field>

        <Field id="eventDate" label="Event date" error={errors.eventDate}>
          <Input
            id="eventDate"
            name="eventDate"
            type="date"
            min={today()}
            className="rounded-xl bg-ivory-surface"
            {...fieldProps('eventDate')}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="guestCount" label="Guest count" error={errors.guestCount}>
          <Input
            id="guestCount"
            name="guestCount"
            type="number"
            min={minimumGuests}
            max={10000}
            step="1"
            defaultValue={minimumGuests}
            onChange={e => setGuestPreview(Number(e.target.value))}
            placeholder={`Min ${minimumGuests}`}
            className="rounded-xl bg-ivory-surface"
            {...fieldProps('guestCount')}
          />
        </Field>

        <Field id="location" label="Venue / location" error={errors.location}>
          <Input
            id="location"
            name="location"
            maxLength={300}
            placeholder="Venue or address"
            className="rounded-xl bg-ivory-surface"
            {...fieldProps('location')}
          />
        </Field>
      </div>

      <Field
        id="specialInstruction"
        label="Special instructions (optional)"
        error={errors.specialInstruction}
      >
        <textarea
          id="specialInstruction"
          name="specialInstruction"
          maxLength={1000}
          rows={3}
          placeholder="Dietary needs, spice level, or setup notes"
          className="ui-input resize-y rounded-xl bg-ivory-surface"
          {...fieldProps('specialInstruction')}
        />
      </Field>

      {estimatedTotal !== null && (
        <div className="flex items-center justify-between rounded-2xl border border-dashboard-line bg-ivory-surface px-4 py-3 text-sm">
          <div>
            <p className="text-xs text-dashboard-muted">
              {formatPrice(pricePerPerson!)} × {guestPreview} guests
            </p>
            <p className="font-semibold text-emerald-deep">Estimated Total</p>
          </div>
          <p className="font-display text-xl font-semibold text-emerald-deep">
            {formatPrice(estimatedTotal)}
          </p>
        </div>
      )}

      {Object.keys(errors).length > 0 && (
        <p role="alert" className="text-xs font-medium text-red-700">
          Please correct the highlighted fields.
        </p>
      )}
      {message && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
        >
          {message}
        </p>
      )}

      <Button
        type="submit"
        loading={submitting}
        loadingText="Sending request..."
        className="w-full justify-center rounded-xl py-3"
      >
        Send booking request
      </Button>
    </form>
  );
}
