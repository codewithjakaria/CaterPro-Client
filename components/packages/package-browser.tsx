'use client';

import { useSearchParams } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { apiRequest } from '@/lib/api';
import { useHomeData } from '@/lib/use-home-data';
import {
  filtersFromForm,
  packageApiQuery,
  priceRangeError,
  guestCountError,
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

export default function PackageBrowser() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.toString();
  const filters = readPackageFilters(new URLSearchParams(urlQuery));
  const apiQuery = packageApiQuery(filters).toString();
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ownQuery = useRef<string | null>(null);
  const priceOutput = useRef<HTMLOutputElement>(null);
  const [validation, setValidation] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const categories = useHomeData<CateringCategory>(
    '/api/categories?counts=true',
  );
  const options =
    categories.data.state === 'success' ? categories.data.items : [];

  function stopTimer() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }

  function showPrice(value: string) {
    if (priceOutput.current) {
      priceOutput.current.textContent = value
        ? `up to ${Number(value).toLocaleString('en-BD')} BDT`
        : 'Any price';
    }
    const slider = form.current?.elements.namedItem('priceSlider');
    if (slider instanceof HTMLInputElement) {
      slider.max = String(Math.max(2000, Number(value) || 0));
      slider.value = value || slider.max;
    }
  }

  // Restore the form when a shared link or browser Back/Forward changes the URL.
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
    for (const name of [
      'search',
      'category',
      'minPrice',
      'maxPrice',
      'guests',
      'sort',
      'limit',
    ] as const) {
      const field = element.elements.namedItem(name);
      if (
        field instanceof HTMLInputElement ||
        field instanceof HTMLSelectElement ||
        field instanceof RadioNodeList
      ) {
        field.value = String(current[name]);
      }
    }
    const slider = element.elements.namedItem('priceSlider');
    if (slider instanceof HTMLInputElement) {
      slider.max = String(Math.max(2000, Number(current.maxPrice) || 0));
      slider.value = current.maxPrice || slider.max;
    }
    if (priceOutput.current) {
      priceOutput.current.textContent = current.maxPrice
        ? `up to ${Number(current.maxPrice).toLocaleString('en-BD')} BDT`
        : 'Any price';
    }
  }, [urlQuery]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function updateUrl(next: PackageFilters, clear = false) {
    const params = clear
      ? new URLSearchParams()
      : new URLSearchParams(window.location.search);
    for (const name of [
      'search',
      'category',
      'minPrice',
      'maxPrice',
      'guests',
      'sort',
      'page',
      'limit',
    ]) {
      params.delete(name);
    }
    if (!clear)
      packageApiQuery(next).forEach((value, name) => params.set(name, value));
    const queryString = params.toString();
    if (queryString === new URLSearchParams(window.location.search).toString())
      return;
    ownQuery.current = queryString;
    window.history.pushState(
      null,
      '',
      '/packages' + (queryString ? '?' + queryString : ''),
    );
  }

  function applyFilters() {
    stopTimer();
    if (!form.current) return;
    const next = filtersFromForm(form.current);
    const error = priceRangeError(next) || guestCountError(next);
    setValidation(error);
    if (!error) updateUrl(next);
  }

  function clearFilters() {
    stopTimer();
    setValidation('');
    const element = form.current;
    if (element) {
      for (const name of [
        'search',
        'category',
        'minPrice',
        'maxPrice',
        'guests',
      ] as const) {
        const field = element.elements.namedItem(name);
        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLSelectElement ||
          field instanceof RadioNodeList
        ) {
          field.value = '';
        }
      }
      const all = element.elements.namedItem('category');
      if (all instanceof HTMLInputElement) all.checked = true;
      const sort = element.elements.namedItem('sort');
      const limit = element.elements.namedItem('limit');
      if (sort instanceof HTMLSelectElement) sort.value = 'newest';
      if (limit instanceof HTMLSelectElement) limit.value = '10';
    }
    showPrice('');
    updateUrl(readPackageFilters(new URLSearchParams()), true);
  }

  function changePage(page: number) {
    if (timer.current) {
      applyFilters();
      return;
    }
    updateUrl({ ...filters, page });
    document
      .getElementById('package-results')
      ?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  const totalCategories = options.reduce(
    (total, category) => total + (category.packageCount || 0),
    0,
  );
  const unknownCategory =
    filters.category && !options.some(item => item._id === filters.category);

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="mb-6 flex items-center justify-between lg:hidden">
        <button
          type="button"
          aria-expanded={mobileFiltersOpen}
          aria-controls="catalog-filters"
          onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          className="ui-button ui-button--secondary inline-flex items-center gap-2 rounded-lg border border-sage bg-white px-4 py-2 text-sm font-medium text-ink shadow-xs"
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          {mobileFiltersOpen ? 'Hide filters' : 'Filters'}
        </button>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[248px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        {/* Sidebar Filters */}
        <aside
          id="catalog-filters"
          className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:sticky lg:top-24 lg:block`}
        >
          <form
            id="package-filters"
            ref={form}
            onSubmit={event => {
              event.preventDefault();
              applyFilters();
            }}
            onChange={event => {
              stopTimer();
              const target = event.target;
              if (
                target instanceof HTMLInputElement &&
                target.name === 'maxPrice'
              ) {
                showPrice(target.value);
              }
              if (
                target instanceof HTMLSelectElement ||
                (target instanceof HTMLInputElement && target.type === 'radio')
              ) {
                applyFilters();
              } else {
                timer.current = setTimeout(applyFilters, 400);
              }
            }}
            className="space-y-6"
          >
            {/* Search */}
            <label className="grid gap-2.5 text-[13px] font-semibold text-ink">
              Search dishes or kitchens
              <span className="relative block">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  name="search"
                  type="search"
                  defaultValue={filters.search}
                  maxLength={120}
                  placeholder="Kacchi, borhani, holud..."
                  className="ui-input h-10 w-full rounded-lg border border-sage/80 bg-white pl-9 pr-3 text-sm font-normal text-ink placeholder:text-ink-muted/80 transition focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
                />
              </span>
            </label>

            {/* Occasion */}
            <fieldset className="border-t border-sage/70 pt-5">
              <legend className="sr-only">Occasion</legend>
              <p
                className="mb-3 text-[13px] font-semibold text-ink"
                aria-hidden="true"
              >
                Occasion
              </p>
              <div className="grid gap-0.5">
                <OccasionOption
                  value=""
                  name="All occasions"
                  count={
                    categories.data.state === 'success'
                      ? totalCategories
                      : undefined
                  }
                  selected={!filters.category}
                />
                {unknownCategory && (
                  <OccasionOption
                    value={filters.category}
                    name="Selected occasion"
                    selected
                  />
                )}
                {options.map(category => (
                  <OccasionOption
                    key={category._id}
                    value={category._id}
                    name={category.name.replace(/ Catering$/i, '')}
                    count={category.packageCount}
                    selected={filters.category === category._id}
                  />
                ))}
              </div>
              {categories.data.state === 'error' && (
                <button
                  type="button"
                  onClick={categories.retry}
                  className="mt-2 text-xs font-medium text-emerald-deep underline underline-offset-2"
                >
                  Retry occasions
                </button>
              )}
            </fieldset>

            {/* Price per guest */}
            <fieldset className="border-t border-sage/70 pt-5">
              <legend className="sr-only">Price per guest</legend>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                <span className="font-semibold text-ink">Price per guest</span>
                <output
                  ref={priceOutput}
                  className="font-mono text-xs font-medium text-ink-secondary"
                >
                  {filters.maxPrice
                    ? `up to ${Number(filters.maxPrice).toLocaleString('en-BD')} BDT`
                    : 'Any price'}
                </output>
              </div>
              <input
                name="priceSlider"
                aria-label="Maximum price slider"
                type="range"
                min="0"
                max={Math.max(2000, Number(filters.maxPrice) || 0)}
                step="1"
                defaultValue={filters.maxPrice || 2000}
                onChange={event => {
                  const max = form.current?.elements.namedItem('maxPrice');
                  if (max instanceof HTMLInputElement)
                    max.value = event.target.value;
                  showPrice(event.target.value);
                }}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-sage/60 accent-emerald-deep"
              />
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <label className="grid gap-1 text-[11px] font-medium text-ink-muted">
                  Min (BDT)
                  <input
                    name="minPrice"
                    type="number"
                    min="0"
                    max="10000000"
                    step="0.01"
                    defaultValue={filters.minPrice}
                    placeholder="300"
                    className="ui-input h-9 w-full rounded-lg border border-sage/80 bg-white px-2.5 text-sm font-normal text-ink transition focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
                  />
                </label>
                <label className="grid gap-1 text-[11px] font-medium text-ink-muted">
                  Max (BDT)
                  <input
                    name="maxPrice"
                    type="number"
                    min="0"
                    max="10000000"
                    step="0.01"
                    defaultValue={filters.maxPrice}
                    placeholder="2000"
                    className="ui-input h-9 w-full rounded-lg border border-sage/80 bg-white px-2.5 text-sm font-normal text-ink transition focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
                  />
                </label>
              </div>
            </fieldset>

            {/* Guest count */}
            <fieldset className="border-t border-sage/70 pt-5">
              <legend className="sr-only">Guest count</legend>
              <label className="grid gap-2 text-[13px] font-semibold text-ink">
                Guest count
                <input
                  name="guests"
                  type="number"
                  min="1"
                  max="100000"
                  step="1"
                  defaultValue={filters.guests}
                  placeholder="e.g. 120 guests"
                  className="ui-input h-10 w-full rounded-lg border border-sage/80 bg-white px-3 text-sm font-normal text-ink placeholder:text-ink-muted/80 transition focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
                />
              </label>
              <p className="mt-2 text-xs leading-5 text-ink-muted">
                Shows menus that accept your group size.
              </p>
            </fieldset>

            {/* Per page */}
            <label className="grid gap-2 border-t border-sage/70 pt-5 text-[13px] font-semibold text-ink">
              Per page
              <select
                name="limit"
                defaultValue={filters.limit}
                className="ui-input h-10 w-full rounded-lg border border-sage/80 bg-white px-3 text-sm font-normal text-ink transition focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
              >
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </label>

            {validation && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {validation}
              </p>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-emerald-deep transition hover:text-ink hover:underline underline-offset-4"
              >
                Clear all filters
              </button>
            </div>
            <button type="submit" className="sr-only">
              Apply filters
            </button>
          </form>
        </aside>

        {/* Results Column */}
        <section
          id="package-results"
          className="min-w-0 scroll-mt-24"
          aria-label="Package results"
        >
          <Results
            key={apiQuery}
            query={apiQuery}
            sort={filters.sort}
            onSort={applyFilters}
            onPage={changePage}
          />
        </section>
      </div>
    </>
  );
}

function OccasionOption({
  value,
  name,
  count,
  selected,
}: {
  value: string;
  name: string;
  count?: number;
  selected: boolean;
}) {
  return (
    <label className="group cursor-pointer">
      <input
        type="radio"
        name="category"
        value={value}
        defaultChecked={selected}
        className="peer sr-only"
      />
      <span className="flex items-center justify-between gap-3 rounded-md px-1.5 py-2 text-[13px] text-ink-secondary transition hover:bg-sage/20 hover:text-ink peer-checked:font-semibold peer-checked:text-emerald-deep peer-focus-visible:outline-2 peer-focus-visible:outline-saffron">
        <span className="truncate">{name}</span>
        <span className="font-mono text-xs text-ink-muted peer-checked:text-emerald-deep">
          {count ?? ''}
        </span>
      </span>
    </label>
  );
}

function Results({
  query,
  sort,
  onSort,
  onPage,
}: {
  query: string;
  sort: string;
  onSort: () => void;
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
        if (!Array.isArray(data.items) || !data.pagination)
          throw new Error('Invalid response');
        if (!controller.signal.aborted) setState({ status: 'ready', data });
      } catch {
        if (!controller.signal.aborted) setState({ status: 'error' });
      }
    }
    void load();
    return () => controller.abort();
  }, [query, attempt]);

  return (
    <>
      {/* Top Bar */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-sage/70 pb-4">
        <p className="text-sm text-ink-secondary" aria-live="polite">
          {state.status === 'ready' ? (
            <>
              <strong className="font-semibold text-ink">
                {state.data.pagination.total}
              </strong>{' '}
              {state.data.pagination.total === 1 ? 'package' : 'packages'} ready
              to book
            </>
          ) : state.status === 'loading' ? (
            'Loading packages...'
          ) : (
            'Package results'
          )}
        </p>

        <label className="inline-flex items-center">
          <span className="sr-only">Sort packages</span>
          <select
            form="package-filters"
            name="sort"
            defaultValue={sort}
            onChange={onSort}
            className="ui-input h-9 w-auto min-w-[168px] cursor-pointer rounded-lg border border-sage/80 bg-white px-3 pr-8 text-[13px] font-medium text-ink transition focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/15"
          >
            <option value="newest">Featured order</option>
            <option value="low-to-high">Price: low to high</option>
            <option value="high-to-low">Price: high to low</option>
          </select>
        </label>
      </div>

      {state.status === 'loading' && <PackageGridSkeleton count={6} />}

      {state.status === 'error' && (
        <ApiErrorState
          message="Packages could not be loaded. Please try again."
          onRetry={() => {
            setState({ status: 'loading' });
            setAttempt(value => value + 1);
          }}
        />
      )}

      {state.status === 'ready' && (
        <>
          {state.data.items.length ? (
            <PackageGrid items={state.data.items} catalog />
          ) : (
            <EmptyState
              title="No packages found"
              message="Try changing or clearing your filters."
            />
          )}

          {state.data.pagination.totalPages > 1 && (
            <nav
              aria-label="Package pages"
              className="mt-12 flex items-center justify-between gap-4 border-t border-sage/70 pt-6"
            >
              <button
                type="button"
                disabled={state.data.pagination.page <= 1}
                onClick={() => onPage(state.data.pagination.page - 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sage/80 bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-emerald-deep hover:text-emerald-deep disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft size={16} aria-hidden="true" />
                Previous
              </button>

              <span className="font-mono text-xs text-ink-secondary">
                Page{' '}
                <strong className="font-semibold text-ink">
                  {state.data.pagination.page}
                </strong>{' '}
                of {state.data.pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={
                  state.data.pagination.page >= state.data.pagination.totalPages
                }
                onClick={() => onPage(state.data.pagination.page + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sage/80 bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-emerald-deep hover:text-emerald-deep disabled:cursor-not-allowed disabled:opacity-45"
              >
                Next
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </nav>
          )}
        </>
      )}
    </>
  );
}
