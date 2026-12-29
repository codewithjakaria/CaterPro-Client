"use client";

import { useState, type FormEvent } from "react";
import { Button, FormField, Input } from "@/components/ui";

export default function ContactInquiry() {
  const [draft, setDraft] = useState({ name: "", email: "", topic: "General inquiry", message: "" });
  const [showPreview, setShowPreview] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setDraft({
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      topic: String(form.get("topic") || ""),
      message: String(form.get("message") || "").trim(),
    });
    setShowPreview(true);
  }

  return (
    <div className="ui-card p-6 sm:p-10">
      <p className="text-xs font-semibold text-emerald-deep">Inquiry form</p>
      <h2 className="mt-2 text-3xl font-medium">Tell us about your inquiry</h2>
      <p className="mt-2 text-sm leading-6 text-ink-secondary">
        This form previews your message. Online delivery is not connected yet.
      </p>
      {showPreview ? (
        <div className="mt-6 rounded-lg bg-sage-soft p-4" role="status">
          <p className="font-semibold">Inquiry preview</p>
          <p className="mt-2 text-sm text-ink-secondary">{draft.name} · {draft.topic}</p>
          <p className="mt-2 whitespace-pre-wrap break-words text-sm">{draft.message}</p>
          <Button variant="secondary" className="mt-4" onClick={() => setShowPreview(false)}>Edit inquiry</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField id="contact-name" label="Name">
              <Input id="contact-name" name="name" defaultValue={draft.name} required maxLength={100} autoComplete="name" />
            </FormField>
            <FormField id="contact-email" label="Email">
              <Input id="contact-email" name="email" defaultValue={draft.email} type="email" required maxLength={254} autoComplete="email" />
            </FormField>
          </div>
          <FormField id="contact-topic" label="Topic">
            <select id="contact-topic" name="topic" className="ui-input" defaultValue={draft.topic}>
              <option>General inquiry</option>
              <option>Booking question</option>
              <option>Become a partner</option>
            </select>
          </FormField>
          <FormField id="contact-message" label="Message">
            <textarea id="contact-message" name="message" defaultValue={draft.message} className="ui-input" rows={5} required maxLength={2000} />
          </FormField>
          <Button type="submit" className="w-fit">Preview inquiry</Button>
        </form>
      )}
    </div>
  );
}
