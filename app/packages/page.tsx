import { Suspense } from "react";
import { Container } from "@/components/ui";
import { PackageGridSkeleton } from "@/components/ui/async-states";
import PackageResults from "@/components/package-results";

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
  const queryString = query.toString();

  return (
    <main>
      <section className="bg-emerald-deep py-16 text-ivory sm:py-20">
        <Container>
          <p className="text-sm font-semibold text-saffron">Catering Services</p>
          <h1 className="mt-2 text-4xl font-medium sm:text-5xl">Explore catering packages</h1>
          <p className="mt-4 max-w-xl leading-7 text-ivory/90">Browse published menus for your next occasion.</p>
        </Container>
      </section>
      <Container className="min-h-[45vh] py-12 sm:py-16">
        {(date || guests) && (
          <p className="mb-6 rounded-lg border border-sage bg-ivory-surface p-4 text-sm text-ink-secondary">
            {date && <>Event date: {date}. </>}
            {guests && <>Guests: {guests}. </>}
            Confirm event availability when booking.
          </p>
        )}
        <Suspense key={queryString} fallback={<PackageGridSkeleton count={6} />}>
          <PackageResults queryString={queryString} date={date} guests={guests} />
        </Suspense>
      </Container>
    </main>
  );
}
