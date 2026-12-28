"use client";

import Link from "next/link";
import { ArrowUpRight, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ApiError, apiRequest } from "@/lib/api";
import { formatPrice } from "@/types/catalog";
import Spinner from "@/components/ui/spinner";

type Preferences = {
  eventType: string;
  guestCount: number;
  budget: number;
  foodPreference: string;
};

type Recommendation = {
  packageId: string;
  name: string;
  pricePerPerson: number;
  estimatedTotal: number;
  currency: string;
};

type Answer = { message: string; recommendations: Recommendation[] };
type Turn = {
  id: number;
  request: Preferences;
  state: "loading" | "success" | "error";
  answer?: Answer;
  error?: string;
  signIn?: boolean;
};

export default function AssistantChat({ open }: { open: boolean }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [eventType, setEventType] = useState("");
  const [guests, setGuests] = useState("");
  const [budget, setBudget] = useState("");
  const [food, setFood] = useState("");
  const [formError, setFormError] = useState("");
  const nextId = useRef(0);
  const sending = useRef(false);
  const requestController = useRef<AbortController | null>(null);
  const messages = useRef<HTMLDivElement>(null);
  const loading = turns.some((turn) => turn.state === "loading");

  useEffect(() => {
    if (open && messages.current) messages.current.scrollTop = messages.current.scrollHeight;
  }, [turns, open]);

  useEffect(() => () => {
    requestController.current?.abort();
    requestController.current = null;
  }, []);

  async function send(id: number, request: Preferences, retry = false) {
    if (sending.current) return;
    sending.current = true;
    const controller = new AbortController();
    requestController.current = controller;
    let timedOut = false;
    const timeout = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 45_000);
    if (retry) {
      setTurns((previous) => previous.map((turn) => turn.id === id ? { id, request, state: "loading" } : turn));
    } else {
      setTurns((previous) => [...previous, { id, request, state: "loading" }]);
    }
    try {
      const answer = await apiRequest<Answer>("/api/customer/assistant/recommendations", {
        method: "POST", body: request, signal: controller.signal,
      });
      if (requestController.current !== controller) return;
      setTurns((previous) => previous.map((turn) => turn.id === id ? { ...turn, state: "success", answer } : turn));
    } catch (error) {
      if (requestController.current !== controller) return;
      setTurns((previous) => previous.map((turn) => turn.id === id ? {
        ...turn, state: "error",
        error: timedOut ? "The assistant took too long to respond. Please retry."
          : error instanceof Error ? error.message : "The assistant could not respond. Please try again.",
        signIn: error instanceof ApiError && error.status === 401,
      } : turn));
    } finally {
      window.clearTimeout(timeout);
      if (requestController.current === controller) requestController.current = null;
      sending.current = false;
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const request = {
      eventType: eventType.trim(), guestCount: Number(guests),
      budget: Number(budget), foodPreference: food.trim(),
    };
    if (!request.eventType || !request.foodPreference || !Number.isInteger(request.guestCount) ||
        request.guestCount < 1 || request.guestCount > 10000 || !Number.isFinite(request.budget) ||
        request.budget <= 0 || request.budget > 1_000_000_000_000) {
      setFormError("Enter an event, valid guest count, total budget and food preference.");
      return;
    }
    setFormError("");
    void send(++nextId.current, request);
  }

  return (
    <>
      <div ref={messages} role="log" aria-live="polite" aria-label="Assistant conversation" className="min-h-20 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4">
        <p className="rounded-xl bg-sage-soft p-3 text-sm leading-6 text-ink-secondary">
          Tell me about your event and I’ll look for catering packages within your budget.
        </p>
        {turns.map((turn) => (
          <div key={turn.id} className="space-y-3">
            <p className="ml-5 rounded-xl bg-emerald-deep p-3 text-sm leading-6 text-ivory">
              {turn.request.eventType} · {turn.request.guestCount} guests · {formatPrice(turn.request.budget)} total · {turn.request.foodPreference}
            </p>
            {turn.state === "loading" && (
              <p className="flex items-center gap-2 text-sm text-ink-secondary"><Spinner className="h-4 w-4" /> Finding packages...</p>
            )}
            {turn.state === "error" && (
              <div className="rounded-xl bg-red-50 p-3 text-sm text-red-800">
                <p>{turn.error}</p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {turn.signIn && <Link href="/login" className="font-semibold underline">Log in</Link>}
                  <button type="button" disabled={loading} onClick={() => void send(turn.id, turn.request, true)} className="font-semibold underline">Retry</button>
                </div>
              </div>
            )}
            {turn.state === "success" && turn.answer && (
              <div className="space-y-2">
                <p className="rounded-xl bg-sage-soft p-3 text-sm leading-6 text-ink-secondary">{turn.answer.message}</p>
                {turn.answer.recommendations.map((item) => (
                  <Link key={item.packageId} href={"/packages/" + encodeURIComponent(item.packageId)} className="block rounded-xl border border-sage bg-ivory-surface p-3 hover:border-emerald-deep">
                    <span className="flex items-start justify-between gap-2 font-semibold text-emerald-deep">
                      {item.name} <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" />
                    </span>
                    <span className="mt-1 block text-xs text-ink-secondary">{formatPrice(item.pricePerPerson)} / person · {formatPrice(item.estimatedTotal)} estimated</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="shrink-0 space-y-3 border-t border-sage bg-ivory-surface p-4">
        <div className="grid grid-cols-2 gap-2">
          <label className="grid gap-1 text-xs font-semibold text-ink-secondary">Event type
            <input className="ui-input min-w-0" required maxLength={80} value={eventType} onChange={(event) => setEventType(event.target.value)} placeholder="Wedding" />
          </label>
          <label className="grid gap-1 text-xs font-semibold text-ink-secondary">Guests
            <input className="ui-input min-w-0" type="number" required min="1" max="10000" step="1" value={guests} onChange={(event) => setGuests(event.target.value)} placeholder="120" />
          </label>
          <label className="grid gap-1 text-xs font-semibold text-ink-secondary">Total budget (BDT)
            <input className="ui-input min-w-0" type="number" required min="1" max="1000000000000" step="any" value={budget} onChange={(event) => setBudget(event.target.value)} placeholder="60000" />
          </label>
          <label className="grid gap-1 text-xs font-semibold text-ink-secondary">Food preference
            <input className="ui-input min-w-0" required maxLength={300} value={food} onChange={(event) => setFood(event.target.value)} placeholder="Kacchi" />
          </label>
        </div>
        {formError && <p role="alert" className="text-xs text-red-700">{formError}</p>}
        <button type="submit" disabled={loading} className="ui-button ui-button--primary w-full">
          <Send size={16} aria-hidden="true" /> {loading ? "Searching..." : "Find recommendations"}
        </button>
      </form>
    </>
  );
}
