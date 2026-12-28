import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import { apiRequest } from "@/lib/api";

type PackageItem = {
  _id: string;
  name: string;
  description: string;
  imageUrl: string;
  pricePerPerson: number;
  minimumGuests: number;
};

type PackageList = {
  items: PackageItem[];
  pagination: { page: number; total: number; totalPages: number };
};

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] || "" : value || "";
}

export default async function PackagesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const category = first(params.category);
  const date = first(params.date);
  const guests = first(params.guests);
  const page = first(params.page) || "1";
  const query = new URLSearchParams({ page, limit: "10" });
  if (category) query.set("category", category);

  let result: PackageList | null = null;
  try {
    result = await apiRequest<PackageList>("/api/packages?" + query.toString(), { cache: "no-store" });
  } catch {
    // Keep the page usable when the server is offline.
  }

  function pageLink(nextPage: number) {
    const next = new URLSearchParams(query);
    next.set("page", String(nextPage));
    if (date) next.set("date", date);
    if (guests) next.set("guests", guests);
    return "/packages?" + next.toString();
  }

  return (
    <main>
      <section className="bg-emerald-deep py-16 text-ivory sm:py-20">
        <Container>
          <p className="text-sm font-semibold text-saffron">Catering Services</p>
          <h1 className="mt-2 text-4xl font-medium sm:text-5xl">Explore catering packages</h1>
          <p className="mt-4 max-w-xl leading-7 text-ivory/90">Browse published menus for your next occasion.</p>
        </Container>
      </section>
      <Container className="py-12 sm:py-16">
        {(date || guests) && (
          <p className="mb-6 rounded-lg border border-sage bg-ivory-surface p-4 text-sm text-ink-secondary">
            {date && <>Event date: {date}. </>}
            {guests && <>Guests: {guests}. </>}
            Confirm event availability when booking.
          </p>
        )}
        {!result ? (
          <div role="alert" className="rounded-lg border border-sage bg-ivory-surface p-6">
            <h2 className="text-2xl font-medium">Packages are unavailable</h2>
            <p className="mt-2 text-ink-secondary">Please try again when the server is reachable.</p>
            <Link href={pageLink(Number(page) || 1)} className="ui-button ui-button--secondary mt-4">Try again</Link>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-ink-secondary">{result.pagination.total} packages found</p>
            {result.items.length === 0 ? (
              <div className="rounded-lg border border-sage bg-ivory-surface p-8 text-center">
                <h2 className="text-2xl font-medium">No packages found</h2>
                <p className="mt-2 text-ink-secondary">Try browsing all catering styles.</p>
                <Link href="/packages" className="ui-button ui-button--secondary mt-4">View all packages</Link>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {result.items.map((item) => (
                  <article key={item._id} className="ui-card overflow-hidden">
                    <div className="relative aspect-[4/3] bg-sage-soft">
                      {/^https?:\/\//i.test(item.imageUrl) && (
                        <Image src={item.imageUrl} alt="" fill unoptimized sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                      )}
                    </div>
                    <div className="p-5">
                      <h2 className="text-2xl font-medium text-emerald-deep">{item.name}</h2>
                      <p className="mt-2 text-sm leading-6 text-ink-secondary">{item.description}</p>
                      <p className="mt-4 font-semibold">৳{item.pricePerPerson.toLocaleString("en-BD")} / person</p>
                      <p className="mt-1 text-sm text-ink-muted">Minimum {item.minimumGuests} guests</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
            {result.pagination.totalPages > 1 && (
              <nav aria-label="Package pages" className="mt-8 flex items-center gap-4">
                {result.pagination.page > 1 && <Link href={pageLink(result.pagination.page - 1)} className="ui-button ui-button--secondary">Previous</Link>}
                <span className="text-sm">Page {result.pagination.page} of {result.pagination.totalPages}</span>
                {result.pagination.page < result.pagination.totalPages && <Link href={pageLink(result.pagination.page + 1)} className="ui-button ui-button--secondary">Next</Link>}
              </nav>
            )}
          </>
        )}
      </Container>
    </main>
  );
}
