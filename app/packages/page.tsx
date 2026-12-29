import { Suspense } from "react";
import { Container } from "@/components/ui";
import { PackageGridSkeleton } from "@/components/ui/async-states";
import PackageBrowser from "@/components/packages/package-browser";

export default function PackagesPage() {
  return (
    <main>
      <h1 className="sr-only">Explore catering packages</h1>
      <Container className="min-h-[60vh] pb-20 pt-10 sm:pt-16">
        <Suspense fallback={<PackageGridSkeleton count={6} />}>
          <PackageBrowser />
        </Suspense>
      </Container>
    </main>
  );
}
