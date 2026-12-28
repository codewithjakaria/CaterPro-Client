"use client";

import { useState, type FormEvent } from "react";
import { Button, Card, FormField, Input } from "@/components/ui";

const PRICE_PER_PERSON = 1250;
const MINIMUM_GUESTS = 30;

export default function SampleEstimateForm() {
  const [estimate, setEstimate] = useState<{ event: string; guests: number } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const eventType = String(form.get("eventType") || "").trim();
    const guests = Number(form.get("guests"));

    if (eventType && Number.isInteger(guests) && guests >= MINIMUM_GUESTS && guests <= 10000) {
      setEstimate({ event: eventType, guests });
    }
  }

  return (
    <Card id="sample-estimate" className="self-start rounded-3xl bg-dashboard-surface p-6 sm:p-8">
      <h2 className="text-2xl font-semibold text-ink">Estimate form</h2>
      <p className="mt-2 text-sm leading-6 text-ink-secondary">
        Try the shared input and button styles with this sample package.
      </p>
      <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
        <FormField id="eventType" label="Event type">
          <Input id="eventType" name="eventType" defaultValue="Wedding" required maxLength={80} />
        </FormField>
        <FormField id="guests" label="Number of guests">
          <Input
            id="guests"
            name="guests"
            type="number"
            min={MINIMUM_GUESTS}
            max={10000}
            defaultValue={50}
            required
          />
        </FormField>
        <Button type="submit" className="w-fit">Calculate estimate</Button>
      </form>
      {estimate && (
        <p className="mt-5 rounded-xl bg-saffron-soft p-4 text-sm text-emerald-deep" role="status">
          {estimate.event} for {estimate.guests} guests · Estimated total ৳
          {(estimate.guests * PRICE_PER_PERSON).toLocaleString("en-BD")}
        </p>
      )}
    </Card>
  );
}
