"use client";

import Link from "next/link";
import { useDashboardData } from "@/lib/use-dashboard-data";
import { DashboardHeading, DataState } from "@/components/dashboard/customer/ui";
import { StatusBadge } from "@/components/dashboard/shared/status-badge";
import { type CustomerBooking, type CustomerPayment } from "@/types/dashboard/customer";
import { displayStatus } from "@/lib/dashboard-format";
import { formatPrice } from "@/types/catalog";

const base = "/dashboard/customer";

const statusMessages: Record<string, { title: string; description: string }> = {
  paid: { title: "Payment received", description: "The server reports this transaction as paid." },
  pending: { title: "Payment pending", description: "The server is still processing this transaction. Refresh to check again." },
  failed: { title: "Payment failed", description: "The server reports this transaction as failed. Check your booking before trying again." },
  refunded: { title: "Payment refunded", description: "The server reports this transaction as refunded." },
};

export function PaymentReturn({ transactionId }: { transactionId: string }) {
  if (!transactionId) {
    return (
      <>
        <DashboardHeading title="Payment status" description="We could not identify a transaction from this return." />
        <Link href={base + "/payments"} className="ui-button ui-button--secondary">View payment history</Link>
      </>
    );
  }
  return <PaymentResult transactionId={transactionId} />;
}

function PaymentResult({ transactionId }: { transactionId: string }) {
  const payments = useDashboardData<{ items: CustomerPayment[] }>("/api/customer/payments");
  const payment = payments.data?.items.find((item) => item.transactionId === transactionId);
  const text = payment ? statusMessages[payment.status] : undefined;

  return (
    <>
      <DashboardHeading title="Payment status" description="The latest status is loaded from CaterPro." />
      <DataState {...payments} retry={payments.reload}>
        {!payment ? (
          <div className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
            <p className="text-ink-secondary">This transaction is not available yet. Check your payment history or refresh.</p>
            <button type="button" onClick={payments.reload} className="ui-button ui-button--secondary mt-4">Refresh status</button>
          </div>
        ) : (
          <div className="grid gap-5">
            <section className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5 sm:p-7">
              <StatusBadge status={payment.status} />
              <h2 className="mt-3 text-2xl font-medium text-emerald-deep">{text?.title || "Payment status"}</h2>
              <p className="mt-2 text-sm text-ink-secondary">{text?.description || `Current status: ${displayStatus(payment.status)}.`}</p>
              <p className="mt-3 text-sm font-semibold">{payment.currency} {payment.amount.toLocaleString("en-BD")}</p>
              <p className="mt-1 break-all text-xs text-dashboard-muted">Transaction {payment.transactionId}</p>
              <button type="button" onClick={payments.reload} className="ui-button ui-button--secondary mt-4">Refresh status</button>
            </section>
            <PaymentBookingSummary id={payment.bookingId} />
          </div>
        )}
      </DataState>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href={base + "/payments"} className="ui-button ui-button--secondary">Payment history</Link>
        <Link href={base + "/bookings"} className="ui-button ui-button--secondary">My bookings</Link>
      </div>
    </>
  );
}

function PaymentBookingSummary({ id }: { id: string }) {
  const booking = useDashboardData<{ booking: CustomerBooking }>(`/api/customer/bookings/${encodeURIComponent(id)}`);
  const item = booking.data?.booking;
  return (
    <section className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
      <h2 className="text-xl font-medium text-emerald-deep">Booking status</h2>
      <DataState {...booking} retry={booking.reload}>
        {item && (
          <>
            <p className="mt-2 font-semibold">{item.packageName}</p>
            <p className="mt-1 text-sm text-ink-secondary">Event · {displayStatus(item.status)} · Payment · {displayStatus(item.paymentStatus)}</p>
            <p className="mt-1 text-sm text-ink-secondary">Booking total · {formatPrice(item.totalAmount)}</p>
            <Link href={`${base}/bookings/${encodeURIComponent(id)}`} className="mt-3 inline-block text-sm font-semibold text-emerald-deep hover:underline">View booking</Link>
          </>
        )}
      </DataState>
    </section>
  );
}
