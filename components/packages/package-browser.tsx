'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { apiRequest } from '@/lib/api';
import { useHomeData } from '@/lib/use-home-data';
import {
  guestCountError,
  packageApiQuery,
  priceRangeError,
  readPackageFilters,
  type PackageFilters,
} from '@/lib/package-filters';
import type { CateringCategory, CateringPackage } from '@/types/catalog';
import {
  ApiErrorState,
  EmptyState,
  PackageGridSkeleton,
} from '@/components/ui/async-states';
import PackageGrid from '@/components/packages/package-grid';

type PackageList = {
  items: CateringPackage[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

const FIELD_CLASS =
  'h-10 w-full rounded-xl border border-sage/80 bg-ivory-surface/60 px-3 text-sm text-ink placeholder:text-dashboard-muted transition focus:border-emerald-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-deep/15';

export default function PackageBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.toString();
  const filters = readPackageFilters(new URLSearchParams(urlQuery));
  const apiQuery = packageApiQuery(filters).toString();

  // Local inputs for smooth typing
  const [search, setSearch] = useState(filters.search);
  const [minPrice, setMinPrice] = useState(filters.minPrice);
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice);
  const [guests, setGuests] = useState(filters.guests);
  const [validation, setValidation] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const categories = useHomeData<CateringCategory>(
    '/api/categories?counts=true',
  );
  const options =
    categories.data.state === 'success' ? categories.data.items : [];

  // Keep local inputs in sync when URL changes (Back/Forward or Clear)
  useEffect(() => {
    setSearch(filters.search);
    setMinPrice(filters.minPrice);
    setMaxPrice(filters.maxPrice);
    setGuests(filters.guests);
  }, [filters.search, filters.minPrice, filters.maxPrice, filters.guests]);

  function updateUrl(partial: Partial<PackageFilters>) {
    const next: PackageFilters = {
      ...filters,
      ...partial,
      page: partial.page ?? 1,
    };
    const error = priceRangeError(next) || guestCountError(next);
    setValidation(error);
    if (error) return;

    const qs = packageApiQuery(next).toString();
    router.replace(qs ? `/packages?${qs}` : '/packages', { scroll: false });
  }

  function handleApplySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateUrl({
      search: search.trim(),
      minPrice: minPrice.trim(),
      maxPrice: maxPrice.trim(),
      guests: guests.trim(),
      page: 1,
    });
    setMobileOpen(false);
  }

  function handleClear() {
    setValidation('');
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setGuests('');
    router.replace('/packages', { scroll: false });
  }

  const totalCount = options.reduce((sum, c) => sum + (c.packageCount || 0), 0);
  const activeCount = [
    filters.search,
    filters.category,
    filters.minPrice,
    filters.maxPrice,
    filters.guests,
  ].filter(Boolean).length;

  return (
    <div className="space-y-8">
      {/* Top Occasion Tabs + Search Bar */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => updateUrl({ category: '', page: 1 })}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              !filters.category
                ? 'border-emerald-deep bg-emerald-deep text-ivory shadow-sm'
                : 'border-sage/80 bg-ivory text-ink-secondary hover:border-emerald-deep/40 hover:text-emerald-deep'
            }`}
          >
            All occasions
            {categories.data.state === 'success' && (
              <span
                className={`font-mono text-[11px] ${
                  !filters.category
                    ? 'text-saffron-light'
                    : 'text-dashboard-muted'
                }`}
              >
                {totalCount}
              </span>
            )}
          </button>

          {options.map(cat => {
            const active = filters.category === cat._id;
            return (
              <button
                key={cat._id}
                type="button"
                onClick={() => updateUrl({ category: cat._id, page: 1 })}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-emerald-deep bg-emerald-deep text-ivory shadow-sm'
                    : 'border-sage/80 bg-ivory text-ink-secondary hover:border-emerald-deep/40 hover:text-emerald-deep'
                }`}
              >
                <span>{cat.name.replace(/ Catering$/i, '')}</span>
                {typeof cat.packageCount === 'number' && (
                  <span
                    className={`font-mono text-[11px] ${
                      active ? 'text-saffron-light' : 'text-dashboard-muted'
                    }`}
                  >
                    {cat.packageCount}
                  </span>
                )}
              </button>
            );
          })}

          {categories.data.state === 'error' && (
            <button
              type="button"
              onClick={categories.retry}
              className="text-xs font-semibold text-emerald-deep underline underline-offset-2"
            >
              Retry occasions
            </button>
          )}
        </div>

        {/* Mobile Filter Toggle */}
        <div className="flex items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-sage bg-ivory px-4 py-2 text-sm font-medium text-emerald-deep"
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            {mobileOpen ? 'Hide filters' : 'Filters'}
            {activeCount > 0 && (
              <span className="rounded-full bg-emerald-deep px-2 py-0.5 text-[11px] text-ivory">
                {activeCount}
              </span>
            )}
          </button>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 text-xs font-semibold text-saffron-dark hover:underline"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid items-start gap-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-10">
        {/* Clean Sidebar */}
        <aside
          className={`${mobileOpen ? 'block' : 'hidden'} lg:sticky lg:top-24 lg:block`}
        >
          <form
            onSubmit={handleApplySubmit}
            className="space-y-5 rounded-3xl border border-dashboard-line bg-ivory p-5 shadow-[0_6px_24px_rgba(15,61,46,0.05)]"
          >
            <div className="flex items-center justify-between border-b border-dashboard-line pb-3">
              <h2 className="font-display text-lg font-semibold text-emerald-deep">
                Filter menus
              </h2>
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-saffron-dark hover:underline"
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  Clear ({activeCount})
                </button>
              )}
            </div>

            <label className="grid gap-1.5 text-xs font-semibold text-emerald-deep">
              Search dishes or kitchens
              <span className="relative block">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-dashboard-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  maxLength={120}
                  placeholder="Kacchi, holud, BBQ..."
                  className={`${FIELD_CLASS} pl-9`}
                />
              </span>
            </label>

            <div className="grid grid-cols-2 gap-2.5 border-t border-dashboard-line pt-4">
              <label className="grid gap-1 text-[11px] font-semibold text-emerald-deep">
                Min (BDT)
                <input
                  type="number"
                  min="0"
                  max="10000000"
                  step="0.01"
                  value={minPrice}
                  onChange={e => setMinPrice(e.target.value)}
                  placeholder="300"
                  className={FIELD_CLASS}
                />
              </label>
              <label className="grid gap-1 text-[11px] font-semibold text-emerald-deep">
                Max (BDT)
                <input
                  type="number"
                  min="0"
                  max="10000000"
                  step="0.01"
                  value={maxPrice}
                  onChange={e => setMaxPrice(e.target.value)}
                  placeholder="2000"
                  className={FIELD_CLASS}
                />
              </label>
            </div>

            <label className="grid gap-1.5 border-t border-dashboard-line pt-4 text-xs font-semibold text-emerald-deep">
              Guest count
              <input
                type="number"
                min="1"
                max="100000"
                step="1"
                value={guests}
                onChange={e => setGuests(e.target.value)}
                placeholder="e.g. 120"
                className={FIELD_CLASS}
              />
              <span className="text-[11px] font-normal text-dashboard-muted">
                Shows menus accepting your group size.
              </span>
            </label>

            {validation && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {validation}
              </p>
            )}

            <button
              type="submit"
              className="ui-button ui-button--primary w-full rounded-xl py-2.5 text-sm font-semibold"
            >
              Apply filters
            </button>
          </form>
        </aside>

        {/* Results */}
        <section id="package-results" className="min-w-0 scroll-mt-24">
          <Results
            key={apiQuery}
            query={apiQuery}
            sort={filters.sort}
            limit={filters.limit}
            onSort={sort => updateUrl({ sort, page: 1 })}
            onLimit={limit => updateUrl({ limit, page: 1 })}
            onPage={page => {
              updateUrl({ page });
              document
                .getElementById('package-results')
                ?.scrollIntoView({ block: 'start', behavior: 'smooth' });
            }}
          />
        </section>
      </div>
    </div>
  );
}

function Results({
  query,
  sort,
  limit,
  onSort,
  onLimit,
  onPage,
}: {
  query: string;
  sort: string;
  limit: number;
  onSort: (sort: string) => void;
  onLimit: (limit: number) => void;
  onPage: (page: number) => void;
}) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<
    | { status: 'loading' }
    | { status: 'error' }
    | { status: 'ready'; data: PackageList }
  >({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const data = await apiRequest<PackageList>('/api/packages?' + query, {
          signal: controller.signal,
          cache: 'no-store',
        });
        if (!Array.isArray(data.items) || !data.pagination) {
          throw new Error('Invalid response');
        }
        if (!controller.signal.aborted) setState({ status: 'ready', data });
      } catch {
        if (!controller.signal.aborted) setState({ status: 'error' });
      }
    }
    void load();
    return () => controller.abort();
  }, [query, attempt]);

  const pagination = state.status === 'ready' ? state.data.pagination : null;
  const pageBtn =
    'inline-flex items-center gap-1.5 rounded-xl border border-sage/80 bg-ivory px-4 py-2 text-sm font-medium text-emerald-deep transition hover:border-emerald-deep disabled:cursor-not-allowed disabled:opacity-45';

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashboard-line bg-ivory px-5 py-3.5">
        <p className="text-sm text-ink-secondary" aria-live="polite">
          {pagination ? (
            <>
              <strong className="font-display text-base font-semibold text-emerald-deep">
                {pagination.total}
              </strong>{' '}
              {pagination.total === 1 ? 'package' : 'packages'} found
            </>
          ) : state.status === 'loading' ? (
            'Loading packages...'
          ) : (
            'Package results'
          )}
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Sort packages"
            value={sort}
            onChange={e => onSort(e.target.value)}
            className={`${FIELD_CLASS} !h-9 !w-auto min-w-[160px] cursor-pointer text-xs font-medium`}
          >
            <option value="newest">Featured order</option>
            <option value="low-to-high">Price: low to high</option>
            <option value="high-to-low">Price: high to low</option>
          </select>

          <select
            aria-label="Items per page"
            value={String(limit)}
            onChange={e => onLimit(Number(e.target.value))}
            className={`${FIELD_CLASS} !h-9 !w-auto cursor-pointer text-xs font-medium`}
          >
            <option value="10">10 / page</option>
            <option value="20">20 / page</option>
            <option value="50">50 / page</option>
          </select>
        </div>
      </div>

      {state.status === 'loading' && <PackageGridSkeleton count={6} />}

      {state.status === 'error' && (
        <ApiErrorState
          message="Packages could not be loaded. Please try again."
          onRetry={() => {
            setState({ status: 'loading' });
            setAttempt(v => v + 1);
          }}
        />
      )}

      {state.status === 'ready' &&
        (state.data.items.length ? (
          <PackageGrid items={state.data.items} catalog />
        ) : (
          <EmptyState
            title="No packages found"
            message="Try changing or clearing your filters."
          />
        ))}

      {pagination && pagination.totalPages > 1 && (
        <nav
          aria-label="Package pages"
          className="mt-10 flex items-center justify-between gap-4 border-t border-dashboard-line pt-6"
        >
          <button
            type="button"
            disabled={pagination.page <= 1}
            onClick={() => onPage(pagination.page - 1)}
            className={pageBtn}
          >
            <ChevronLeft size={16} aria-hidden="true" />
            Previous
          </button>

          <span className="font-mono text-xs text-ink-secondary">
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <button
            type="button"
            disabled={pagination.page >= pagination.totalPages}
            onClick={() => onPage(pagination.page + 1)}
            className={pageBtn}
          >
            Next
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </nav>
      )}
    </>
  );
}
