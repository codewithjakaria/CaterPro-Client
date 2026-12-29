"use client";

import { useDashboardData } from "@/lib/use-dashboard-data";
import type { CustomerProfile } from "@/types/dashboard/customer";
import { DashboardHeading, DataState } from "@/components/dashboard/customer/ui";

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
