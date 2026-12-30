// The URL keeps the selected filters shareable and supports browser Back/Forward.
export type PackageFilters = {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  guests: string;
  sort: string;
  page: number;
  limit: number;
};

const VALID_SORTS = new Set(['newest', 'low-to-high', 'high-to-low']);
const VALID_LIMITS = new Set([10, 20, 50]);

export function readPackageFilters(params: URLSearchParams): PackageFilters {
  const page = Number(params.get('page'));
  const limit = Number(params.get('limit'));
  const sort = params.get('sort') || 'newest';

  return {
    search: (params.get('search') || '').trim(),
    category: (params.get('category') || '').trim(),
    minPrice: (params.get('minPrice') || '').trim(),
    maxPrice: (params.get('maxPrice') || '').trim(),
    guests: (params.get('guests') || '').trim(),
    sort: VALID_SORTS.has(sort) ? sort : 'newest',
    page:
      Number.isSafeInteger(page) && page >= 1 && page <= 1_000_000 ? page : 1,
    limit: VALID_LIMITS.has(limit) ? limit : 10,
  };
}

export function packageApiQuery(filters: PackageFilters) {
  const params = new URLSearchParams({
    page: String(filters.page),
    limit: String(filters.limit),
    sort: filters.sort,
  });
  if (filters.search.trim()) params.set('search', filters.search.trim());
  if (filters.category.trim()) params.set('category', filters.category.trim());
  if (filters.minPrice.trim()) params.set('minPrice', filters.minPrice.trim());
  if (filters.maxPrice.trim()) params.set('maxPrice', filters.maxPrice.trim());
  if (filters.guests.trim()) params.set('guests', filters.guests.trim());
  return params;
}

export function filtersFromForm(form: HTMLFormElement): PackageFilters {
  const data = new FormData(form);
  const params = new URLSearchParams();

  const search = String(data.get('search') || '').trim();
  const category = String(data.get('category') || '').trim();
  const minPrice = String(data.get('minPrice') || '').trim();
  const maxPrice = String(data.get('maxPrice') || '').trim();
  const guests = String(data.get('guests') || '').trim();
  const sort = String(data.get('sort') || 'newest').trim();
  const limit = String(data.get('limit') || '10').trim();

  if (search) params.set('search', search);
  if (category) params.set('category', category);
  if (minPrice) params.set('minPrice', minPrice);
  if (maxPrice) params.set('maxPrice', maxPrice);
  if (guests) params.set('guests', guests);
  params.set('sort', sort);
  params.set('limit', limit);
  params.set('page', '1');

  return readPackageFilters(params);
}

export function priceRangeError(filters: PackageFilters) {
  const validPrice = (value: string) =>
    !value || (/^\d+(\.\d{1,2})?$/.test(value) && Number(value) <= 10_000_000);

  if (!validPrice(filters.minPrice) || !validPrice(filters.maxPrice)) {
    return 'Enter a price between 0 and 10,000,000 with up to two decimal places.';
  }
  if (
    filters.minPrice &&
    filters.maxPrice &&
    Number(filters.minPrice) > Number(filters.maxPrice)
  ) {
    return 'Minimum price must be less than or equal to maximum price.';
  }
  return '';
}

export function guestCountError(filters: PackageFilters) {
  if (
    filters.guests &&
    (!/^\d+$/.test(filters.guests) ||
      Number(filters.guests) < 1 ||
      Number(filters.guests) > 100_000)
  ) {
    return 'Enter a whole guest count between 1 and 100,000.';
  }
  return '';
}
