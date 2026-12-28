"use client";

import Link from "next/link";
import { ArrowUpRight, MessageSquareText, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function AssistantLauncher() {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard")) return null;
  return <Launcher key={pathname} />;
}

function Launcher() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function closePanel() {
    setOpen(false);
    button.current?.focus();
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <section aria-label="CaterPro Assistant" className="shadow-luxury-lg w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-sage bg-ivory-surface">
          <div className="flex items-center justify-between bg-emerald-deep px-5 py-4 text-ivory">
            <h2 className="flex items-center gap-2 font-sans text-base font-semibold">
              <MessageSquareText size={20} className="text-saffron" aria-hidden="true" /> CaterPro Assistant
            </h2>
            <button ref={close} type="button" aria-label="Close assistant" onClick={closePanel} className="grid h-9 w-9 place-items-center rounded-md hover:bg-white/10">
              <X size={19} aria-hidden="true" />
            </button>
          </div>
          <div className="space-y-3 p-5">
            <p className="text-sm leading-6 text-ink-secondary">
              Explore catering menus or contact the CaterPro desk for help planning your event.
            </p>
            <Link href="/packages" className="ui-button ui-button--primary w-full">Browse packages <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link href="/contact" className="ui-button ui-button--secondary w-full">Contact CaterPro</Link>
          </div>
        </section>
      ) : (
        <button
          ref={button}
          type="button"
          aria-expanded={false}
          onClick={() => setOpen(true)}
          className="shadow-luxury-lg flex min-h-12 items-center gap-3 rounded-full border border-saffron/50 bg-emerald-deep px-5 py-3 font-semibold text-ivory transition-transform hover:scale-[1.03] hover:bg-emerald-dark motion-reduce:transition-none"
        >
          <MessageSquareText size={21} className="text-saffron" aria-hidden="true" />
          CaterPro Assistant
        </button>
      )}
    </div>
  );
}
