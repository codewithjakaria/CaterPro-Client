import Link from "next/link";
import { ApiError, apiRequest } from "@/lib/api";
import { ApiErrorState, EmptyState } from "@/components/ui/async-states";
import PackageGrid from "@/components/packages/package-grid";
import type { CateringPackage } from "@/types/catalog";

type PackageList = {
  items: CateringPackage[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
};

export default async function PackageResults({ queryString, date, guests }: {
  queryString: string;
  date: string;
  guests: string;
}) {
  const query = new URLSearchParams(queryString);
  function pageLink(page: number) {
    const next = new URLSearchParams(query);
    next.set("page", String(page));
    if (date) next.set("date", date);
    if (guests) next.set("guests", guests);
    return "/packages?" + next.toString();
  }

  let result: PackageList;
  try {
    result = await apiRequest<PackageList>("/api/packages?" + queryString, { cache: "no-store" });
    if (!Array.isArray(result.items) || !result.pagination) throw new Error("Invalid response");
  } catch (error) {
    const invalid = error instanceof ApiError && error.status === 400;
    return (
      <div>
        <ApiErrorState message={invalid ? "The package request is invalid. Browse all packages to start again." : "Packages could not be loaded. Please try again."} />
        <a href={invalid ? "/packages" : pageLink(Number(query.get("page")) || 1)} className="ui-button ui-button--secondary mt-4">
          {invalid ? "View all packages" : "Try again"}
        </a>
      </div>
    );
  }

  return (
    <>
      <p className="mb-6 text-sm text-ink-secondary" aria-live="polite">
        {result.pagination.total} {result.pagination.total === 1 ? "package" : "packages"} found
      </p>
      {result.items.length === 0 ? (
        <div>
          <EmptyState title="No packages found" message="There are no published packages on this page." />
          <div className="mt-4 text-center">
            <Link href="/packages" className="ui-button ui-button--secondary">View all packages</Link>
          </div>
        </div>
      ) : <PackageGrid items={result.items} />}
      {result.pagination.totalPages > 1 && (
        <nav aria-label="Package pages" className="mt-10 flex flex-wrap items-center gap-4">
          {result.pagination.page > 1 && <Link href={pageLink(result.pagination.page - 1)} className="ui-button ui-button--secondary">Previous</Link>}
          <span className="text-sm">Page {result.pagination.page} of {result.pagination.totalPages}</span>
          {result.pagination.page < result.pagination.totalPages && <Link href={pageLink(result.pagination.page + 1)} className="ui-button ui-button--secondary">Next</Link>}
        </nav>
      )}
    </>
  );
}
