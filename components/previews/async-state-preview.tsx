"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui";
import { ApiErrorState, EmptyState, LoadingState, PackageGridSkeleton } from "@/components/ui/async-states";

const states = ["Loading", "Skeleton", "Empty", "Error", "Button"] as const;
type PreviewState = (typeof states)[number];

export default function AsyncStatePreview() {
  const [state, setState] = useState<PreviewState>("Loading");

  return (
    <section className="mt-16 border-t border-sage pt-8">
      <h2 className="text-3xl font-medium">Loading and feedback</h2>
      <p className="mt-2 text-sm text-ink-secondary">Select a state to preview the shared UI.</p>
      <div className="my-5 flex flex-wrap gap-2">
        {states.map((item) => (
          <Button
            key={item}
            variant={state === item ? "primary" : "secondary"}
            aria-pressed={state === item}
            onClick={() => setState(item)}
          >
            {item}
          </Button>
        ))}
      </div>
      {state === "Loading" && <LoadingState message="Loading catering packages..." />}
      {state === "Skeleton" && <PackageGridSkeleton />}
      {state === "Empty" && (
        <EmptyState title="No packages found" message="Try a different search or filter." action={{ label: "Reset preview", onClick: () => setState("Loading") }} />
      )}
      {state === "Error" && <ApiErrorState onRetry={() => setState("Loading")} />}
      {state === "Button" && <Button loading loadingText="Please wait...">Submit</Button>}
      <Link href="/preview-missing-page" className="mt-6 inline-block font-semibold text-emerald-deep underline">
        Preview 404 page
      </Link>
    </section>
  );
}
