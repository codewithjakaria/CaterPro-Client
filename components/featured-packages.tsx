"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui";
import { ApiErrorState, EmptyState, PackageGridSkeleton } from "@/components/ui/async-states";
import PackageCard from "@/components/package-card";
import { useHomeData } from "@/lib/use-home-data";
import type { CateringPackage } from "@/types/catalog";

export default function FeaturedPackages() {
  const { data, retry } = useHomeData<CateringPackage>("/api/packages/featured");

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-sage pb-6">
          <div>
            <p className="text-sm font-semibold text-saffron-dark">Featured packages</p>
            <h2 className="mt-2 text-4xl font-medium text-emerald-deep sm:text-5xl">Menus worth celebrating</h2>
          </div>
          <Link href="/packages" className="inline-flex items-center gap-2 font-semibold text-emerald-deep hover:underline">
            View all packages <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        {data.state === "loading" && <PackageGridSkeleton count={3} />}
        {data.state === "error" && <ApiErrorState message="Featured packages could not be loaded." onRetry={retry} />}
        {data.state === "success" && (data.items.length ? (
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((item) => <PackageCard key={item._id} item={item} />)}
          </div>
        ) : <EmptyState title="No featured packages yet" message="Published catering menus will appear here when available." />)}
      </Container>
    </section>
  );
}
