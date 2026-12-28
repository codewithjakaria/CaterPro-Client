"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ApiErrorState, LoadingState } from "@/components/ui/async-states";

export function AdminHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-7">
      <p className="text-sm font-semibold text-saffron-dark">Platform workspace</p>
      <h1 className="mt-2 text-3xl font-medium text-emerald-deep sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-ink-secondary">{description}</p>
    </div>
  );
}

export function AdminDataState({ loading, error, retry, children }: {
  loading: boolean; error: string; retry: () => void; children: ReactNode;
}) {
  if (loading) return <LoadingState message="Loading platform data..." />;
  if (error) return <ApiErrorState message={error} onRetry={retry} />;
  return children;
}

export function AdminConfirm({ title, description, busy, onConfirm, onCancel }: {
  title: string; description: string; busy: boolean; onConfirm: () => void; onCancel: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => { if (element?.open) element.close(); };
  }, []);
  return (
    <dialog ref={dialog} aria-labelledby="admin-confirm-title" onCancel={(event) => {
      event.preventDefault();
      if (!busy) onCancel();
    }} className="fixed inset-0 m-auto w-[min(90vw,420px)] rounded-2xl border border-dashboard-line bg-dashboard-surface p-6 text-ink shadow-xl backdrop:bg-emerald-dark/60">
      <h2 id="admin-confirm-title" className="text-2xl font-medium text-emerald-deep">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-ink-secondary">{description}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" autoFocus disabled={busy} onClick={onCancel} className="ui-button ui-button--secondary">Cancel</button>
        <button type="button" disabled={busy} onClick={onConfirm} className="ui-button ui-button--primary">{busy ? "Working..." : "Confirm"}</button>
      </div>
    </dialog>
  );
}
