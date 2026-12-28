"use client";

import { Heart } from "lucide-react";
import { useSyncExternalStore } from "react";

const storageKey = "caterpro-saved-packages";
const changeEvent = "caterpro-saved-packages-changed";

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(changeEvent, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(changeEvent, notify);
  };
}

function snapshot() {
  try { return localStorage.getItem(storageKey) || "[]"; }
  catch { return "[]"; }
}

function savedIds(value: string): string[] {
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
  } catch { return []; }
}

export default function SavedPackageButton({ id, name }: { id: string; name: string }) {
  const value = useSyncExternalStore(subscribe, snapshot, () => "[]");
  const saved = savedIds(value).includes(id);

  function toggle() {
    const ids = savedIds(snapshot());
    const next = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event(changeEvent));
    } catch {
      // Browser storage may be unavailable in private browsing.
    }
  }

  return (
    <button
      type="button"
      aria-label={`${saved ? "Remove saved package" : "Save package"}: ${name}`}
      aria-pressed={saved}
      onClick={toggle}
      className={`absolute right-3.5 top-3.5 grid h-10 w-10 place-items-center rounded-full backdrop-blur-sm transition-colors ${saved ? "bg-saffron text-ink" : "bg-emerald-dark/65 text-ivory hover:bg-emerald-deep"}`}
    >
      <Heart size={20} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
