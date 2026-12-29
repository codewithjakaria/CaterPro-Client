import Link from "next/link";
import AsyncStatePreview from "@/components/previews/async-state-preview";
import SampleEstimateForm from "@/components/previews/sample-estimate-form";
import SamplePackageCard from "@/components/previews/sample-package-card";
import { Container } from "@/components/ui";

export default function UiPreviewPage() {
  return (
    <main className="py-10 sm:py-14">
      <Container>
        <Link href="/" className="font-semibold text-emerald-deep underline underline-offset-4">
          Back to home
        </Link>
        <header className="mt-6 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-deep">CaterPro</p>
          <h1 className="mt-2 text-4xl font-medium leading-tight tracking-[-0.02em] sm:text-5xl">UI preview</h1>
          <p className="mt-3 leading-7 text-ink-secondary">
            A sample package and form using the shared CaterPro styles.
          </p>
        </header>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          <SamplePackageCard />
          <SampleEstimateForm />
        </div>
        <AsyncStatePreview />
      </Container>
    </main>
  );
}
