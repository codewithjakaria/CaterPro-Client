'use client';

import { MessageSquareText, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import AssistantChat from '@/components/assistant/assistant-chat';

export default function AssistantLauncher() {
  const pathname = usePathname();
  if (pathname.startsWith('/dashboard')) return null;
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
        if (event.key === 'Escape') setOpen(false);
      }
      document.addEventListener('keydown', onKeyDown);
      return () => document.removeEventListener('keydown', onKeyDown);
    }
    if (wasOpen.current) button.current?.focus();
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <section
        id="caterpro-assistant-panel"
        aria-label="CaterPro Assistant"
        className={`${open ? 'flex' : 'hidden'} assistant-panel h-[min(42rem,calc(100dvh-2rem))] w-[min(26.5rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-emerald-deep/15 bg-ivory shadow-[0_24px_64px_rgba(10,41,30,0.3)]`}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 bg-emerald-deep px-5 py-4 text-ivory">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-medium leading-tight">
              <MessageSquareText
                size={19}
                className="text-saffron"
                aria-hidden="true"
              />
              CaterPro Assistant
            </h2>
            <p className="mt-0.5 text-xs text-ivory/75">
              Instant menu &amp; BDT budget concierge
            </p>
          </div>
          <button
            ref={close}
            type="button"
            aria-label="Close assistant"
            onClick={() => setOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-xl text-ivory/85 transition-colors hover:bg-white/10 hover:text-ivory"
          >
            <X size={18} aria-hidden="true" />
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
          className="flex min-h-12 items-center gap-3 rounded-full border border-saffron/40 bg-emerald-deep px-5 py-3 text-sm font-semibold text-ivory shadow-[0_14px_34px_rgba(10,41,30,0.28)] transition-all hover:-translate-y-0.5 hover:bg-emerald-dark motion-reduce:transition-none"
        >
          <MessageSquareText
            size={19}
            className="text-saffron"
            aria-hidden="true"
          />
          CaterPro Assistant
        </button>
      )}
    </div>
  );
}
