import { CircleAlert, SearchX } from "lucide-react";
import { Button, Card } from "@/components/ui";
import Spinner from "@/components/ui/spinner";

export function LoadingState({ message = "Loading..." }: { message?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center gap-3 py-12 text-ink-secondary">
      <Spinner className="h-6 w-6 text-emerald-deep" />
      <span>{message}</span>
    </div>
  );
}

export function PackageGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div role="status" aria-label="Loading packages">
      <span className="sr-only">Loading packages...</span>
      <div aria-hidden="true" className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className="animate-pulse motion-reduce:animate-none">
            <div className="aspect-[4/3] rounded-lg bg-sage-soft" />
            <div className="mt-4 h-3 w-2/5 rounded bg-sage-soft" />
            <div className="mt-3 h-6 w-3/4 rounded bg-sage-soft" />
            <div className="mt-3 h-3 w-full rounded bg-sage-soft" />
            <div className="mt-2 h-3 w-4/5 rounded bg-sage-soft" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmptyState({
  title = "Nothing here yet",
  message = "There are no results to display.",
  action,
}: {
  title?: string;
  message?: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <Card className="px-6 py-12 text-center">
      <SearchX className="mx-auto h-8 w-8 text-emerald-deep" aria-hidden="true" />
      <h2 className="mt-4 text-2xl font-medium">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-ink-secondary">{message}</p>
      {action && <Button variant="secondary" className="mt-5" onClick={action.onClick}>{action.label}</Button>}
    </Card>
  );
}

export function ApiErrorState({
  message = "We couldn’t load this information. Please try again.",
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-900">
      <div className="flex items-start gap-3">
        <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-semibold">Something went wrong</p>
          <p className="mt-1 text-sm leading-6">{message}</p>
          {onRetry && <Button variant="secondary" className="mt-3" onClick={onRetry}>Try again</Button>}
        </div>
      </div>
    </div>
  );
}
