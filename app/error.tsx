"use client";

import Link from "next/link";
import { Container } from "@/components/ui";
import { ApiErrorState } from "@/components/ui/async-states";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="min-h-[55vh] py-16">
      <ApiErrorState message="This page couldn’t be displayed. Please try again." onRetry={reset} />
      <Link href="/" className="mt-6 inline-block font-semibold text-emerald-deep underline">Back to home</Link>
    </Container>
  );
}
