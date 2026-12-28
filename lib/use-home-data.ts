"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

type HomeData<T> =
  | { state: "loading" }
  | { state: "error" }
  | { state: "success"; items: T[] };

export function useHomeData<T>(path: string) {
  const [data, setData] = useState<HomeData<T>>({ state: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const result = await apiRequest<{ items: T[] }>(path, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!Array.isArray(result.items)) throw new Error("Invalid response");
        if (!controller.signal.aborted) setData({ state: "success", items: result.items });
      } catch {
        if (!controller.signal.aborted) setData({ state: "error" });
      }
    }

    void load();
    return () => controller.abort();
  }, [path, attempt]);

  function retry() {
    setData({ state: "loading" });
    setAttempt((value) => value + 1);
  }

  return { data, retry };
}
