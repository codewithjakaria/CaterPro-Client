"use client";

import Link from "next/link";
import { useState } from "react";
import { apiRequest } from "@/lib/api";
import { useDashboardData } from "@/lib/use-dashboard-data";
import { ApiErrorState, EmptyState, LoadingState } from "@/components/ui/async-states";
import { formatPrice } from "@/types/catalog";
import type { ManagerPackage } from "@/types/dashboard/manager-package";

export const managerPackagesPath = "/dashboard/manager/packages";

export function ManagerPackageList() {
  const packages = useDashboardData<{ items: ManagerPackage[] }>("/api/manager/packages");
  const [archiving, setArchiving] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function archivePackage(id: string) {
    if (archiving) return;
    setArchiving(id);
    setMessage("");
    try {
      await apiRequest(`/api/manager/packages/${encodeURIComponent(id)}`, { method: "DELETE" });
      setConfirmId(null);
      setMessage("Package archived.");
      packages.reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not archive the package.");
    } finally {
      setArchiving(null);
    }
  }

  return (
    <>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-saffron-dark">Manager workspace</p>
          <h1 className="mt-2 text-3xl font-medium text-emerald-deep sm:text-4xl">My packages</h1>
          <p className="mt-2 text-sm text-ink-secondary">Create and maintain your catering packages and menus.</p>
        </div>
        <Link href={managerPackagesPath + "/new"} className="ui-button ui-button--primary">Create package</Link>
      </div>
      {message && <p role="status" className="mb-4 rounded-xl border border-dashboard-line bg-dashboard-surface p-4 text-sm">{message}</p>}
      {packages.loading ? <LoadingState message="Loading packages..." /> :
        packages.error ? <ApiErrorState message={packages.error} onRetry={packages.reload} /> :
        !packages.data?.items.length ? <EmptyState title="No packages yet" message="Create your first package to add a catering menu." /> : (
          <div className="grid gap-4">
            {packages.data.items.map((item) => (
              <article key={item._id} className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.status === "archived" ? "bg-sage-soft text-ink-secondary" : "bg-emerald-deep/10 text-emerald-deep"}`}>
                      {item.status === "archived" ? "Archived" : item.status === "hidden" ? "Hidden" : "Published"}
                    </span>
                    <h2 className="mt-3 text-2xl font-medium text-emerald-deep">{item.name}</h2>
                    <p className="mt-1 text-sm text-ink-secondary">{item.categoryName} · {formatPrice(item.pricePerPerson)} / person · Min {item.minimumGuests} guests</p>
                    <p className="mt-2 text-sm text-dashboard-muted">{item.menuItems?.length || 0} menu items</p>
                  </div>
                  {item.status !== "archived" && (
                    <div className="flex flex-wrap gap-2">
                      <Link href={`${managerPackagesPath}/${encodeURIComponent(item._id)}/edit`} className="ui-button ui-button--secondary">Edit</Link>
                      <button type="button" onClick={() => { setConfirmId(item._id); setMessage(""); }} className="ui-button ui-button--secondary">Archive</button>
                    </div>
                  )}
                </div>
                {confirmId === item._id && item.status !== "archived" && (
                  <div className="mt-4 rounded-xl border border-dashboard-line p-4">
                    <p className="text-sm text-ink-secondary">Archive this package? Existing bookings will remain available.</p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <button type="button" disabled={!!archiving} onClick={() => archivePackage(item._id)} className="ui-button ui-button--primary">
                        {archiving === item._id ? "Archiving..." : "Confirm archive"}
                      </button>
                      <button type="button" disabled={!!archiving} onClick={() => setConfirmId(null)} className="ui-button ui-button--secondary">Cancel</button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
    </>
  );
}
