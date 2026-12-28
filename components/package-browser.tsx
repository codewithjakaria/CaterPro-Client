"use client";

import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { apiRequest } from "@/lib/api";
import { useHomeData } from "@/lib/use-home-data";
import {
  filtersFromForm, packageApiQuery, priceRangeError, readPackageFilters,
  type PackageFilters,
} from "@/lib/package-filters";
import type { CateringCategory, CateringPackage } from "@/types/catalog";
import { ApiErrorState, EmptyState, PackageGridSkeleton } from "@/components/ui/async-states";
import PackageGrid from "@/components/package-grid";

type PackageList = {
  items: CateringPackage[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
};

export default function PackageBrowser() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.toString();
  const filters = readPackageFilters(new URLSearchParams(urlQuery));
  const apiQuery = packageApiQuery(filters).toString();
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ownQuery = useRef<string | null>(null);
  const [validation, setValidation] = useState("");
  const categories = useHomeData<CateringCategory>("/api/categories");

  function stopTimer() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }

  // Update the form on browser Back/Forward or navigation from another page.
  useEffect(() => {
    if (ownQuery.current === urlQuery) {
      ownQuery.current = null;
      return;
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    const current = readPackageFilters(new URLSearchParams(urlQuery));
    const element = form.current;
    if (!element) return;
    for (const name of ["search", "category", "minPrice", "maxPrice", "sort", "limit"] as const) {
      const field = element.elements.namedItem(name);
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) {
        field.value = String(current[name]);
      }
    }
  }, [urlQuery]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function updateUrl(next: PackageFilters, clear = false) {
    const params = clear ? new URLSearchParams() : new URLSearchParams(window.location.search);
    for (const name of ["search", "category", "minPrice", "maxPrice", "sort", "page", "limit"]) {
      params.delete(name);
    }
    if (!clear) {
      const query = packageApiQuery(next);
      query.forEach((value, name) => params.set(name, value));
    }
    const queryString = params.toString();
    if (queryString === new URLSearchParams(window.location.search).toString()) return;
    ownQuery.current = queryString;
    window.history.pushState(null, "", "/packages" + (queryString ? "?" + queryString : ""));
  }

  function applyFilters() {
    stopTimer();
    if (!form.current) return;
    const next = filtersFromForm(form.current);
    const error = priceRangeError(next);
    setValidation(error);
    if (!error) updateUrl(next);
  }

  function clearFilters() {
    stopTimer();
    setValidation("");
    const element = form.current;
    if (element) {
      for (const name of ["search", "category", "minPrice", "maxPrice"] as const) {
        const field = element.elements.namedItem(name);
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.value = "";
      }
      const sort = element.elements.namedItem("sort");
      const limit = element.elements.namedItem("limit");
      if (sort instanceof HTMLSelectElement) sort.value = "newest";
      if (limit instanceof HTMLSelectElement) limit.value = "10";
    }
    updateUrl(readPackageFilters(new URLSearchParams()), true);
  }

  function changePage(page: number) {
    if (timer.current) {
      applyFilters();
      return;
    }
    updateUrl({ ...filters, page });
    document.getElementById("package-results")?.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  const options = categories.data.state === "success" ? categories.data.items : [];
  const hasCategoryOption = options.some((item) => item._id === filters.category);
  const selectedCategory = options.find((item) => item.slug === filters.category);
  const date = searchParams.get("date");
  const guests = searchParams.get("guests");

  return (
    <>
      {(date || guests) && (
        <p className="mb-6 rounded-lg border border-sage bg-ivory-surface p-4 text-sm text-ink-secondary">
          {date && <>Event date: {date}. </>}
          {guests && <>Guests: {guests}. </>}
          Confirm event availability when booking.
        </p>
      )}
      <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
      <aside className="ui-card p-5 lg:sticky lg:top-24">
        <form
          ref={form}
          onSubmit={(event) => { event.preventDefault(); applyFilters(); }}
          onChange={(event) => {
            stopTimer();
            if (event.target instanceof HTMLSelectElement) applyFilters();
            else timer.current = setTimeout(applyFilters, 400);
          }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
        >
          <div className="flex items-center justify-between gap-2 sm:col-span-2 lg:col-span-1">
            <h2 className="text-2xl font-medium text-emerald-deep">Filters</h2>
            <button type="button" onClick={clearFilters} className="text-sm font-semibold text-emerald-deep hover:underline">Clear filters</button>
          </div>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Package name
            <span className="relative">
              <Search size={17} className="absolute left-3 top-3.5 text-ink-muted" aria-hidden="true" />
              <input name="search" type="search" defaultValue={filters.search} maxLength={120} placeholder="Search packages" className="ui-input pl-9 font-normal" />
            </span>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Category
            <select name="category" defaultValue={filters.category} className="ui-input font-normal">
              <option value="">All categories</option>
              {filters.category && !hasCategoryOption && (
                <option key={filters.category} value={filters.category}>{selectedCategory?.name || "Selected category"}</option>
              )}
              {options.map((item) => (
                <option key={item._id} value={item._id}>{item.name}</option>
              ))}
            </select>
          </label>
          {categories.data.state === "error" && (
            <button type="button" onClick={categories.retry} className="text-left text-sm text-emerald-deep underline">Retry loading categories</button>
          )}
          <fieldset className="grid grid-cols-2 gap-2 sm:col-span-2 lg:col-span-1">
            <legend className="mb-2 text-sm font-semibold text-ink">Price per person (BDT)</legend>
            <label className="grid gap-1 text-xs text-ink-secondary">
              Min
              <input name="minPrice" type="number" min="0" max="10000000" step="0.01" defaultValue={filters.minPrice} placeholder="0" className="ui-input px-2" />
            </label>
            <label className="grid gap-1 text-xs text-ink-secondary">
              Max
              <input name="maxPrice" type="number" min="0" max="10000000" step="0.01" defaultValue={filters.maxPrice} placeholder="Any" className="ui-input px-2" />
            </label>
          </fieldset>
          {validation && <p role="alert" className="text-sm text-red-700 sm:col-span-2 lg:col-span-1">{validation}</p>}
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Sort by
            <select name="sort" defaultValue={filters.sort} className="ui-input font-normal">
              <option value="newest">Newest</option>
              <option value="low-to-high">Price: low to high</option>
              <option value="high-to-low">Price: high to low</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Per page
            <select name="limit" defaultValue={filters.limit} className="ui-input font-normal">
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
          </label>
          <button type="submit" className="ui-button ui-button--primary sm:col-span-2 lg:col-span-1">Apply filters</button>
        </form>
      </aside>
      <section id="package-results" className="min-w-0 scroll-mt-24" aria-label="Package results">
        <Results key={apiQuery} query={apiQuery} onPage={changePage} />
      </section>
      </div>
    </>
  );
}

function Results({ query, onPage }: { query: string; onPage: (page: number) => void }) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<
    { status: "loading" } | { status: "error" } | { status: "ready"; data: PackageList }
  >({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const data = await apiRequest<PackageList>("/api/packages?" + query, {
          signal: controller.signal, cache: "no-store",
        });
        if (!Array.isArray(data.items) || !data.pagination) throw new Error("Invalid response");
        if (!controller.signal.aborted) setState({ status: "ready", data });
      } catch {
        if (!controller.signal.aborted) setState({ status: "error" });
      }
    }
    void load();
    return () => controller.abort();
  }, [query, attempt]);

  if (state.status === "loading") return <PackageGridSkeleton count={6} />;
  if (state.status === "error") {
    return <ApiErrorState message="Packages could not be loaded. Please try again." onRetry={() => {
      setState({ status: "loading" });
      setAttempt((value) => value + 1);
    }} />;
  }

  const { items, pagination } = state.data;
  return (
    <>
      <p className="mb-6 text-sm text-ink-secondary" aria-live="polite">
        {pagination.total} {pagination.total === 1 ? "package" : "packages"} found
      </p>
      {items.length ? <PackageGrid items={items} /> : (
        <EmptyState title="No packages found" message="Try changing or clearing your filters." />
      )}
      {pagination.totalPages > 1 && (
        <nav aria-label="Package pages" className="mt-10 flex flex-wrap items-center gap-4">
          <button type="button" disabled={pagination.page <= 1} onClick={() => onPage(pagination.page - 1)} className="ui-button ui-button--secondary disabled:opacity-50">Previous</button>
          <span className="text-sm">Page {pagination.page} of {pagination.totalPages}</span>
          <button type="button" disabled={pagination.page >= pagination.totalPages} onClick={() => onPage(pagination.page + 1)} className="ui-button ui-button--secondary disabled:opacity-50">Next</button>
        </nav>
      )}
    </>
  );
}
