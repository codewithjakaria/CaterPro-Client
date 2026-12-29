"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { Badge, Button, Card } from "@/components/ui";
import Spinner from "@/components/ui/spinner";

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
    <Card className="mt-6 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="status" aria-live="polite">
          {state === "loading" && <Spinner className="mb-2 h-5 w-5 text-emerald-deep" />}
          <p className="font-semibold text-ink">Server connection</p>
          <p className="mt-1 text-sm text-ink-secondary">{message}</p>
        </div>
        {state === "unavailable" && (
          <Button onClick={retry}>Try again</Button>
        )}
        {state === "connected" && (
          <Badge variant="success">Connected</Badge>
        )}
      </div>
    </Card>
  );
}
