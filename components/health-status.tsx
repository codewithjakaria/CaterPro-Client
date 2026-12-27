"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

type HealthResponse = {
  status: string;
  message: string;
};

type ConnectionState = "loading" | "connected" | "unavailable";

export default function HealthStatus() {
  const [state, setState] = useState<ConnectionState>("loading");
  const [message, setMessage] = useState("Checking the server...");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function checkHealth() {
      try {
        const result = await apiRequest<HealthResponse>("/api/health", {
          signal: controller.signal,
          cache: "no-store",
        });

        if (controller.signal.aborted) return;
        if (result.status !== "ok") throw new Error("Unexpected health response.");

        setState("connected");
        setMessage(result.message);
      } catch (error) {
        if (controller.signal.aborted) return;
        setState("unavailable");
        setMessage(error instanceof Error ? error.message : "Server check failed.");
      }
    }

    void checkHealth();
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setState("loading");
    setMessage("Checking the server...");
    setAttempt((value) => value + 1);
  }

  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="status" aria-live="polite">
          <p className="font-semibold text-slate-800">Server connection</p>
          <p className="mt-1 text-sm text-slate-600">{message}</p>
        </div>
        {state === "unavailable" && (
          <button
            type="button"
            onClick={retry}
            className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900"
          >
            Try again
          </button>
        )}
        {state === "connected" && (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-900">
            Connected
          </span>
        )}
      </div>
    </section>
  );
}
