"use client";

import { useState, type FormEvent } from "react";
import { apiRequest } from "@/lib/api";
import { useDashboardData } from "@/lib/use-dashboard-data";
import { AdminConfirm, AdminDataState, AdminHeading } from "@/components/dashboard/admin/ui";
import { StatusBadge } from "@/components/dashboard/shared/status-badge";
import { EmptyState } from "@/components/ui/async-states";
import { formatPrice } from "@/types/catalog";
import { displayDate, displayStatus } from "@/lib/dashboard-format";

type Kind = "people" | "packages" | "bookings";
type RecordItem = {
  _id: string;
  name?: string;
  email?: string;
  role?: string;
  businessName?: string;
  categoryName?: string;
  status?: string;
  pricePerPerson?: number;
  minimumGuests?: number;
  packageName?: string;
  eventType?: string;
  eventDate?: string;
  location?: string;
  guestCount?: number;
  totalAmount?: number;
  paymentStatus?: string;
  createdAt?: string;
};
type PageResult = { items: RecordItem[]; pagination: { page: number; limit: number; total: number; totalPages: number } };

const config = {
  people: { title: "Customers & managers", description: "Browse customer and catering partner accounts.", filter: "role", options: ["customer", "manager"] },
  packages: { title: "All packages", description: "Browse packages across catering partners.", filter: "status", options: ["published", "hidden", "archived"] },
  bookings: { title: "All bookings", description: "Review booking activity across the platform.", filter: "status", options: ["pending", "confirmed", "preparation", "in_progress", "completed", "rejected", "cancelled"] },
};

export function AdminRecordList({ kind }: { kind: Kind }) {
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [visibility, setVisibility] = useState<{ id: string; name: string; status: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const info = config[kind];
  const params = new URLSearchParams({ page: String(page), limit: "20" });
  if (search) params.set("search", search);
  if (filter) params.set(info.filter, filter);
  const result = useDashboardData<PageResult>(`/api/admin/${kind}?${params}`);

  function applySearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearch(draft.trim());
    setPage(1);
  }

  function clear() {
    setDraft("");
    setSearch("");
    setFilter("");
    setPage(1);
  }

  async function changeVisibility() {
    if (!visibility || busy) return;
    setBusy(true);
    setMessage("");
    try {
      await apiRequest(`/api/admin/packages/${encodeURIComponent(visibility.id)}/visibility`, {
        method: "PATCH", body: { status: visibility.status },
      });
      setMessage("Package visibility updated.");
      setVisibility(null);
      result.reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update package visibility.");
      setVisibility(null);
      result.reload();
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <AdminHeading title={info.title} description={info.description} />
      <form onSubmit={applySearch} className="mb-5 flex flex-wrap items-end gap-3 rounded-2xl border border-dashboard-line bg-dashboard-surface p-4">
        <label className="grid min-w-40 flex-1 gap-2 text-sm font-semibold">Search
          <input className="ui-input" value={draft} maxLength={120} onChange={(event) => setDraft(event.target.value)} placeholder="Search records" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">{kind === "people" ? "Account type" : "Status"}
          <select className="ui-input" value={filter} onChange={(event) => { setFilter(event.target.value); setPage(1); }}>
            <option value="">All</option>
            {info.options.map((option) => <option key={option} value={option}>{displayStatus(option)}</option>)}
          </select>
        </label>
        <button type="submit" className="ui-button ui-button--primary">Search</button>
        <button type="button" onClick={clear} className="ui-button ui-button--secondary">Clear</button>
      </form>
      {message && <p role="status" className="mb-4 rounded-xl border border-dashboard-line bg-dashboard-surface p-4 text-sm">{message}</p>}
      <AdminDataState {...result} retry={result.reload}>
        {!result.data?.items.length ? <EmptyState title="No records found" message="Try changing the search or filter." /> : (
          <>
            <p className="mb-3 text-sm text-dashboard-muted">{result.data.pagination.total} results</p>
            <div className="grid gap-3">
              {result.data.items.map((item) => (
                <article key={item._id} className="rounded-2xl border border-dashboard-line bg-dashboard-surface p-5">
                  {kind === "people" && (
                    <>
                      <StatusBadge status={item.role || "unknown"} />
                      <h2 className="mt-3 text-xl font-medium text-emerald-deep">{item.name || item.businessName || "Account"}</h2>
                      <p className="mt-1 text-sm text-ink-secondary">{item.email || "—"}</p>
                      {item.businessName && <p className="mt-1 text-sm text-ink-secondary">{item.businessName}</p>}
                    </>
                  )}
                  {kind === "packages" && (
                    <>
                      <StatusBadge status={item.status || "unknown"} />
                      <h2 className="mt-3 text-xl font-medium text-emerald-deep">{item.name}</h2>
                      <p className="mt-1 text-sm text-ink-secondary">{item.categoryName} · {formatPrice(item.pricePerPerson || 0)} / person · Min {item.minimumGuests} guests</p>
                      {item.status !== "archived" && (
                        <button type="button" className="ui-button ui-button--secondary mt-4"
                          onClick={() => setVisibility({ id: item._id, name: item.name || "Package", status: item.status === "published" ? "hidden" : "published" })}>
                          {item.status === "published" ? "Hide package" : "Publish package"}
                        </button>
                      )}
                    </>
                  )}
                  {kind === "bookings" && (
                    <>
                      <StatusBadge status={item.status || "unknown"} />
                      <h2 className="mt-3 text-xl font-medium text-emerald-deep">{item.packageName}</h2>
                      <p className="mt-1 text-sm text-ink-secondary">{item.eventType} · {displayDate(item.eventDate)} · {item.guestCount} guests</p>
                      <p className="mt-1 text-sm text-ink-secondary">{item.location} · {formatPrice(item.totalAmount || 0)} · {displayStatus(item.paymentStatus || "unknown")}</p>
                    </>
                  )}
                </article>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3">
              <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)} className="ui-button ui-button--secondary">Previous</button>
              <span className="text-sm">Page {page} of {result.data.pagination.totalPages}</span>
              <button type="button" disabled={page >= result.data.pagination.totalPages} onClick={() => setPage(page + 1)} className="ui-button ui-button--secondary">Next</button>
            </div>
          </>
        )}
      </AdminDataState>
      {visibility && <AdminConfirm title="Change package visibility" description={`${visibility.status === "hidden" ? "Hide" : "Publish"} ${visibility.name}?`}
        busy={busy} onConfirm={changeVisibility} onCancel={() => setVisibility(null)} />}
    </>
  );
}
