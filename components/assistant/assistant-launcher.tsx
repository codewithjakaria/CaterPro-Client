"use client";

import { MessageSquareText, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import AssistantChat from "@/components/assistant/assistant-chat";

export default function AssistantLauncher() {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard")) return null;
  return <Launcher key={pathname} />;
}

function Launcher() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      close.current?.focus();
      function onKeyDown(event: KeyboardEvent) {
        if (event.key === "Escape") setOpen(false);
      }
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }
    if (wasOpen.current) button.current?.focus();
  }, [open]);

  return (
    <div className="fixed bottom-3 right-3 z-40 sm:bottom-5 sm:right-5">
      <section
        id="caterpro-assistant-panel"
        aria-label="CaterPro Assistant"
        className={`${open ? "flex" : "hidden"} assistant-panel shadow-luxury-lg h-[min(40rem,calc(100dvh-1.5rem))] w-[min(26rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-sage bg-ivory-surface`}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 bg-emerald-deep px-5 py-3 text-ivory">
          <h2 className="flex items-center gap-2 font-sans text-base font-semibold">
            <MessageSquareText size={20} className="text-saffron" aria-hidden="true" /> CaterPro Assistant
          </h2>
          <button ref={close} type="button" aria-label="Close assistant" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-md hover:bg-white/10">
            <X size={19} aria-hidden="true" />
          </button>
        </div>
        <AssistantChat open={open} />
      </section>
      {!open && (
        <button
          ref={button}
          type="button"
          aria-expanded={false}
          aria-controls="caterpro-assistant-panel"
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
