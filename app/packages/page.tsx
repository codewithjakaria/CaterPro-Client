import { Suspense } from "react";
import { Container } from "@/components/ui";
import { PackageGridSkeleton } from "@/components/ui/async-states";
import PackageBrowser from "@/components/package-browser";

export default function PackagesPage() {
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
        <Suspense fallback={<PackageGridSkeleton count={6} />}>
          <PackageBrowser />
        </Suspense>
      </Container>
    </main>
  );
}
