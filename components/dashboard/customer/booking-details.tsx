'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { apiRequest } from '@/lib/api';
import { useDashboardData } from '@/lib/use-dashboard-data';
import { formatPrice } from '@/types/catalog';
import { displayDate, displayStatus } from '@/lib/dashboard-format';
import type { CustomerBooking } from '@/types/dashboard/customer';
import {
  customerBase,
  DashboardHeading,
  DataState,
} from '@/components/dashboard/customer/ui';
import { StatusBadge } from '@/components/dashboard/shared/status-badge';

const stages = [
  'pending',
  'confirmed',
  'preparation',
  'in_progress',
  'completed',
];

function normalizePhone(value: string) {
  return value.trim().replace(/[\s()-]/g, '');
}

export function CustomerBookingDetails({ id }: { id: string }) {
  const details = useDashboardData<{ booking: CustomerBooking }>(
    `/api/customer/bookings/${encodeURIComponent(id)}`,
  );
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [showPhonePrompt, setShowPhonePrompt] = useState(false);
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState<'cancel' | 'payment' | null>(null);
  const [message, setMessage] = useState('');
  const startingPayment = useRef(false);
  const booking = details.data?.booking;

  async function cancelBooking() {
    if (busy) return;
    setBusy('cancel');
    setMessage('');
    try {
      await apiRequest(
        `/api/customer/bookings/${encodeURIComponent(id)}/cancel`,
        { method: 'PATCH' },
      );
      setConfirmCancel(false);
      setMessage('Booking cancelled.');
      details.reload();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Could not cancel the booking.',
      );
    } finally {
      setBusy(null);
    }
  }

  async function startPayment(overridePhone?: string) {
    if (busy || startingPayment.current) return;

    const cleanedPhone = normalizePhone(overridePhone ?? phone);
    if (cleanedPhone && !/^\+?\d{8,15}$/.test(cleanedPhone)) {
      setMessage('Phone number must contain 8 to 15 digits.');
      return;
    }

    startingPayment.current = true;
    setBusy('payment');
    setMessage('');
    try {
      const result = await apiRequest<{ payment: { gatewayPageURL?: string } }>(
        `/api/customer/payments/bookings/${encodeURIComponent(id)}/session`,
        {
          method: 'POST',
          body: cleanedPhone ? { phone: cleanedPhone } : {},
        },
      );
      if (!result.payment.gatewayPageURL) {
        throw new Error('Payment page is unavailable. Please try again.');
      }
      window.location.assign(result.payment.gatewayPageURL);
    } catch (error) {
      startingPayment.current = false;
      const errMsg =
        error instanceof Error ? error.message : 'Could not start payment.';
      setMessage(errMsg);
      if (errMsg.toLowerCase().includes('phone')) {
        setShowPhonePrompt(true);
      }
      setBusy(null);
    }
  }

  const stageIndex = booking ? stages.indexOf(booking.status) : -1;
  const canPay =
    booking &&
    booking.status !== 'cancelled' &&
    booking.status !== 'rejected' &&
    (booking.paymentStatus === 'unpaid' || booking.paymentStatus === 'failed');

  return (
    <>
      <Link
        href={`${customerBase}/bookings`}
        className="mb-4 inline-block text-sm font-semibold text-emerald-deep hover:underline"
      >
        ← My bookings
      </Link>
      <DashboardHeading
        title="Booking details"
        description="View your event information and progress."
      />
      <DataState {...details} retry={details.reload}>
        {booking && (
          <div className="grid items-start gap-5 xl:grid-cols-[1fr_320px]">
            <section className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-medium text-emerald-deep">
                  {booking.packageName}
                </h2>
                <StatusBadge status={booking.status} />
              </div>
              <dl className="mt-5 divide-y divide-dashboard-line text-sm">
                {[
                  ['Booking ID', booking._id],
                  ['Event type', booking.eventType],
                  ['Event date', displayDate(booking.eventDate)],
                  ['Location', booking.location],
                  ['Guests', String(booking.guestCount)],
                  ['Price per person', formatPrice(booking.pricePerPerson)],
                  ['Total', formatPrice(booking.totalAmount)],
                  ['Payment', displayStatus(booking.paymentStatus)],
                  ['Instructions', booking.specialInstruction || 'None'],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap justify-between gap-3 py-3"
                  >
                    <dt className="text-dashboard-muted">{label}</dt>
                    <dd className="break-all font-semibold text-ink">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {booking.status === 'pending' && !confirmCancel && (
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(true)}
                    disabled={!!busy}
                    className="ui-button ui-button--secondary"
                  >
                    Cancel request
                  </button>
                )}
                {booking.status === 'pending' && confirmCancel && (
                  <div className="rounded-xl border border-dashboard-line p-4">
                    <p className="text-sm">Cancel this booking request?</p>
                    <div className="mt-3 flex gap-3">
                      <button
                        type="button"
                        disabled={!!busy}
                        onClick={cancelBooking}
                        className="ui-button ui-button--secondary"
                      >
                        {busy === 'cancel' ? 'Cancelling...' : 'Yes, cancel'}
                      </button>
                      <button
                        type="button"
                        disabled={!!busy}
                        onClick={() => setConfirmCancel(false)}
                        className="text-sm font-semibold text-emerald-deep"
                      >
                        Keep booking
                      </button>
                    </div>
                  </div>
                )}
                {canPay && (
                  <button
                    type="button"
                    onClick={() => startPayment()}
                    disabled={!!busy}
                    className="ui-button ui-button--primary"
                  >
                    {busy === 'payment' ? 'Opening payment...' : 'Pay now'}
                  </button>
                )}
                {booking.paymentStatus === 'pending' && (
                  <Link
                    href={`${customerBase}/payments`}
                    className="text-sm font-semibold text-emerald-deep hover:underline"
                  >
                    View payment history
                  </Link>
                )}
              </div>

              {canPay && showPhonePrompt && (
                <div className="mt-4 rounded-xl border border-dashboard-line bg-ivory p-4">
                  <label
                    htmlFor="payment-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-dashboard-muted"
                  >
                    Customer phone for receipt
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <input
                      id="payment-phone"
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="01712345678"
                      className="min-w-[200px] flex-1 rounded-xl border border-dashboard-line bg-dashboard-surface px-3.5 py-2 text-sm text-ink outline-none focus:border-emerald-deep"
                    />
                    <button
                      type="button"
                      disabled={!!busy}
                      onClick={() => startPayment(phone)}
                      className="ui-button ui-button--primary"
                    >
                      {busy === 'payment'
                        ? 'Opening...'
                        : 'Continue to payment'}
                    </button>
                  </div>
                </div>
              )}

              {message && (
                <p role="status" className="mt-4 text-sm text-ink-secondary">
                  {message}
                </p>
              )}
            </section>
            <section className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
              <h2 className="text-xl font-medium text-emerald-deep">
                Event progress
              </h2>
              {stageIndex < 0 ? (
                <p className="mt-3 text-sm text-ink-secondary">
                  This request is {displayStatus(booking.status).toLowerCase()}.
                </p>
              ) : (
                <ol className="mt-4 space-y-3">
                  {stages.map((stage, index) => (
                    <li
                      key={stage}
                      className={`flex items-center gap-3 text-sm ${
                        index <= stageIndex
                          ? 'font-semibold text-emerald-deep'
                          : 'text-dashboard-muted'
                      }`}
                    >
                      <span
                        className={`grid h-7 w-7 place-items-center rounded-full border ${
                          index <= stageIndex
                            ? 'border-emerald-deep bg-emerald-deep text-ivory'
                            : 'border-dashboard-line'
                        }`}
                        aria-hidden="true"
                      >
                        {index + 1}
                      </span>
                      {displayStatus(stage)}
                      {index === stageIndex && (
                        <span className="sr-only"> (current)</span>
                      )}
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
