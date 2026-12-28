"use client";

import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

type Result<T> = { key: string; data: T | null; error: string };

export function useDashboardData<T>(path: string) {
  const [result, setResult] = useState<Result<T> | null>(null);
  const [revision, setRevision] = useState(0);
  const key = path + ":" + revision;
  const reload = useCallback(() => setRevision((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest<T>(path, { signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) setResult({ key, data, error: "" });
      })
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) {
          const error = reason instanceof Error ? reason.message : "Could not load dashboard data.";
          setResult({ key, data: null, error });
        }
      });
    return () => controller.abort();
  }, [path, key]);

  const current = result?.key === key ? result : null;
  return { data: current?.data || null, error: current?.error || "", loading: !current, reload };
}
