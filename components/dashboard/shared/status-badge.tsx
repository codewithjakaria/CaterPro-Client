"use client";

import { displayStatus } from "@/lib/dashboard-format";

export function StatusBadge({ status }: { status: string }) {
  const color = status === "paid" || status === "completed" || status === "confirmed"
    ? "bg-emerald-deep/10 text-emerald-deep"
    : status === "cancelled" || status === "rejected" || status === "failed"
      ? "bg-red-100 text-red-800"
      : "bg-saffron/20 text-ink";
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{displayStatus(status)}</span>;
}

