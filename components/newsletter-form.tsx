"use client";

import { useState, type FormEvent } from "react";

export default function NewsletterForm() {
  const [previewed, setPreviewed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewed(true);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <label htmlFor="newsletter-email" className="sr-only">Email for seasonal dispatches</label>
      <div className="flex items-center gap-3 border-b border-white/30 focus-within:border-saffron">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Your email"
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-ivory placeholder:text-dashboard-line"
          onChange={() => setPreviewed(false)}
        />
        <button type="submit" className="py-2 text-sm font-semibold text-saffron">Join</button>
      </div>
      {previewed && (
        <p role="status" className="mt-2 text-xs text-saffron">
          Newsletter signup is a preview and is not connected yet.
        </p>
      )}
    </form>
  );
}
