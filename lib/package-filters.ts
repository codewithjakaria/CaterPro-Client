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

export function readPackageFilters(params: URLSearchParams): PackageFilters {
  const page = Number(params.get("page"));
  const limit = Number(params.get("limit"));
  const sort = params.get("sort") || "newest";

  return {
    search: params.get("search") || "",
    category: params.get("category") || "",
    minPrice: params.get("minPrice") || "",
    maxPrice: params.get("maxPrice") || "",
    guests: params.get("guests") || "",
    sort: ["newest", "low-to-high", "high-to-low"].includes(sort) ? sort : "newest",
    page: Number.isSafeInteger(page) && page >= 1 && page <= 1_000_000 ? page : 1,
    limit: [10, 20, 50].includes(limit) ? limit : 10,
  };
}

export function packageApiQuery(filters: PackageFilters) {
  const params = new URLSearchParams({
    page: String(filters.page),
    limit: String(filters.limit),
    sort: filters.sort,
  });
  if (filters.search) params.set("search", filters.search);
  if (filters.category) params.set("category", filters.category);
  if (filters.minPrice) params.set("minPrice", filters.minPrice);
  if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
  if (filters.guests) params.set("guests", filters.guests);
  return params;
}

export function filtersFromForm(form: HTMLFormElement): PackageFilters {
  const data = new FormData(form);
  return readPackageFilters(new URLSearchParams({
    search: String(data.get("search") || "").trim(),
    category: String(data.get("category") || ""),
    minPrice: String(data.get("minPrice") || ""),
    maxPrice: String(data.get("maxPrice") || ""),
    guests: String(data.get("guests") || ""),
    sort: String(data.get("sort") || "newest"),
    limit: String(data.get("limit") || "10"),
    page: "1",
  }));
}

export function priceRangeError(filters: PackageFilters) {
  const validPrice = (value: string) => !value || /^\d+(\.\d{1,2})?$/.test(value) && Number(value) <= 10_000_000;
  if (!validPrice(filters.minPrice) || !validPrice(filters.maxPrice)) {
    return "Enter a price between 0 and 10,000,000 with up to two decimal places.";
  }
  if (filters.minPrice && filters.maxPrice && Number(filters.minPrice) > Number(filters.maxPrice)) {
    return "Minimum price must be less than or equal to maximum price.";
  }
  return "";
}

export function guestCountError(filters: PackageFilters) {
  if (filters.guests && (!/^\d+$/.test(filters.guests) || Number(filters.guests) < 1 || Number(filters.guests) > 100_000)) {
    return "Enter a whole guest count between 1 and 100,000.";
  }
  return "";
}
