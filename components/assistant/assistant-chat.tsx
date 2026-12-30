'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Send, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ApiError, apiRequest } from '@/lib/api';
import { formatPrice } from '@/types/catalog';
import Spinner from '@/components/ui/spinner';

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

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

type ChatApiResponse = {
  reply: string;
  recommendations?: Recommendation[];
};

type Turn = {
  id: number;
  prompt: string;
  state: 'loading' | 'success' | 'error';
  reply?: string;
  recommendations?: Recommendation[];
  error?: string;
  signIn?: boolean;
};

const QUICK_PROMPTS = [
  'Birthday party for 80 guests under 40,000 BDT',
  'Royal wedding reception for 150 guests',
  'Corporate lunch for 40 people',
  'How does Pay After Completion work?',
] as const;

export default function AssistantChat({ open }: { open: boolean }) {
  const pathname = usePathname();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [question, setQuestion] = useState('');
  const [showPrefs, setShowPrefs] = useState(false);
  const [eventType, setEventType] = useState('');
  const [guests, setGuests] = useState('');
  const [budget, setBudget] = useState('');
  const [food, setFood] = useState('');
  const [formError, setFormError] = useState('');

  const nextId = useRef(0);
  const sending = useRef(false);
  const requestController = useRef<AbortController | null>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const loading = turns.some(turn => turn.state === 'loading');

  useEffect(() => {
    if (open && messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [turns, open]);

  useEffect(
    () => () => {
      requestController.current?.abort();
      requestController.current = null;
    },
    [],
  );

  function buildHistory(upToId?: number): ChatMessage[] {
    const history: ChatMessage[] = [];
    for (const turn of turns) {
      if (upToId !== undefined && turn.id === upToId) break;
      history.push({ role: 'user', content: turn.prompt });
      if (turn.state === 'success' && turn.reply) {
        history.push({ role: 'assistant', content: turn.reply });
      }
    }
    return history.slice(-12);
  }

  async function sendToGemini(
    id: number,
    prompt: string,
    preferences?: Preferences,
    retry = false,
  ) {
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
      setTurns(prev =>
        prev.map(turn =>
          turn.id === id
            ? { ...turn, state: 'loading', error: undefined }
            : turn,
        ),
      );
    } else {
      setTurns(prev => [...prev, { id, prompt, state: 'loading' }]);
    }

    try {
      const history = buildHistory(retry ? id : undefined);
      const data = await apiRequest<ChatApiResponse>(
        '/api/customer/assistant/chat',
        {
          method: 'POST',
          signal: controller.signal,
          body: {
            message: prompt,
            messages: [...history, { role: 'user', content: prompt }],
            context: { pathname },
            ...(preferences ? { preferences } : {}),
          },
        },
      );

      if (requestController.current !== controller) return;
      setTurns(prev =>
        prev.map(turn =>
          turn.id === id
            ? {
                ...turn,
                state: 'success',
                reply: data.reply,
                recommendations: data.recommendations ?? [],
              }
            : turn,
        ),
      );
    } catch (error) {
      if (requestController.current !== controller) return;
      setTurns(prev =>
        prev.map(turn =>
          turn.id === id
            ? {
                ...turn,
                state: 'error',
                error: timedOut
                  ? 'Gemini took too long to respond. Please retry.'
                  : error instanceof Error
                    ? error.message
                    : 'Could not reach Gemini assistant.',
                signIn: error instanceof ApiError && error.status === 401,
              }
            : turn,
        ),
      );
    } finally {
      window.clearTimeout(timeout);
      if (requestController.current === controller)
        requestController.current = null;
      sending.current = false;
    }
  }

  function handleChatSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    setFormError('');
    setQuestion('');
    void sendToGemini(++nextId.current, trimmed);
  }

  function handlePrefsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const request: Preferences = {
      eventType: eventType.trim(),
      guestCount: Number(guests),
      budget: Number(budget),
      foodPreference: food.trim(),
    };
    if (
      !request.eventType ||
      !request.foodPreference ||
      !Number.isInteger(request.guestCount) ||
      request.guestCount < 1 ||
      request.guestCount > 10000 ||
      !Number.isFinite(request.budget) ||
      request.budget <= 0 ||
      request.budget > 1_000_000_000_000
    ) {
      setFormError(
        'Enter an event, valid guest count, total budget and food preference.',
      );
      return;
    }
    setFormError('');
    const prompt = `${request.eventType} for ${request.guestCount} guests, budget ${request.budget} BDT, food preference: ${request.foodPreference}`;
    void sendToGemini(++nextId.current, prompt, request);
  }

  return (
    <>
      <div
        ref={messagesRef}
        role="log"
        aria-live="polite"
        aria-label="Assistant conversation"
        className="min-h-20 flex-1 space-y-3.5 overflow-y-auto overscroll-contain bg-[#f4f1ea] px-4 py-4"
      >
        <div className="rounded-2xl border border-sage/80 bg-ivory p-4 text-sm leading-6 text-ink shadow-[0_2px_10px_rgba(15,61,46,0.04)]">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-saffron-dark">
            <Sparkles size={13} aria-hidden="true" />
            Concierge brief
          </p>
          <p className="mt-1.5 text-ink-secondary">
            Welcome to CaterPro. Ask anything naturally — powered by Gemini.
          </p>
        </div>

        {turns.length === 0 && (
          <div className="space-y-2 pt-0.5">
            {QUICK_PROMPTS.map(item => (
              <button
                key={item}
                type="button"
                disabled={loading}
                onClick={() => {
                  setFormError('');
                  void sendToGemini(++nextId.current, item);
                }}
                className="block w-fit rounded-full border border-sage bg-ivory px-3.5 py-2 text-left text-xs font-medium text-emerald-deep transition-colors hover:border-emerald-deep/40 hover:bg-sage-soft/60 disabled:opacity-50"
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {turns.map(turn => (
          <div key={turn.id} className="space-y-2.5">
            <div className="ml-6 rounded-2xl bg-emerald-deep px-4 py-3 text-xs font-medium leading-5 text-ivory shadow-sm">
              {turn.prompt}
            </div>

            {turn.state === 'loading' && (
              <div className="flex items-center gap-2 rounded-2xl border border-sage/70 bg-ivory px-4 py-3 text-xs font-medium text-ink-secondary">
                <Spinner className="h-4 w-4 text-emerald-deep" /> Thinking...
              </div>
            )}

            {turn.state === 'error' && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
                <p className="leading-5">{turn.error}</p>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {turn.signIn && (
                    <Link href="/login" className="font-semibold underline">
                      Log in
                    </Link>
                  )}
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() =>
                      void sendToGemini(turn.id, turn.prompt, undefined, true)
                    }
                    className="font-semibold underline"
                  >
                    Retry
                  </button>
                </div>
              </div>
            )}

            {turn.state === 'success' && (
              <div className="space-y-2">
                {turn.reply && (
                  <p className="whitespace-pre-wrap rounded-2xl border border-sage/80 bg-ivory px-4 py-3 text-sm leading-6 text-ink-secondary">
                    {turn.reply}
                  </p>
                )}
                {turn.recommendations?.map(item => (
                  <Link
                    key={item.packageId}
                    href={'/packages/' + encodeURIComponent(item.packageId)}
                    className="group block rounded-2xl border border-sage bg-ivory p-3.5 transition-all hover:-translate-y-0.5 hover:border-emerald-deep/50 hover:shadow-sm"
                  >
                    <span className="flex items-start justify-between gap-2 font-display text-base font-semibold text-emerald-deep">
                      {item.name}
                      <ArrowUpRight
                        size={17}
                        className="mt-0.5 shrink-0 text-saffron-dark transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1 block text-xs text-ink-secondary">
                      {formatPrice(item.pricePerPerson)} / person ·{' '}
                      <strong className="font-semibold text-emerald-deep">
                        {formatPrice(item.estimatedTotal)}
                      </strong>{' '}
                      estimated
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="shrink-0 border-t border-sage bg-ivory px-4 py-3">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-[11px] font-medium text-dashboard-muted">
            Gemini live chat
          </span>
          <button
            type="button"
            onClick={() => setShowPrefs(prev => !prev)}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-deep hover:underline"
          >
            <SlidersHorizontal size={12} aria-hidden="true" />
            {showPrefs ? 'Hide filters' : 'Exact filters'}
          </button>
        </div>

        {showPrefs && (
          <form
            onSubmit={handlePrefsSubmit}
            className="mb-3 space-y-2 rounded-2xl border border-sage/80 bg-[#f7f5f0] p-3"
          >
            <div className="grid grid-cols-2 gap-2">
              <label className="grid gap-1 text-[10px] font-semibold uppercase tracking-wider text-dashboard-muted">
                Event type
                <input
                  className="ui-input min-w-0 rounded-xl bg-ivory text-xs normal-case tracking-normal text-ink"
                  required
                  maxLength={80}
                  value={eventType}
                  onChange={e => setEventType(e.target.value)}
                  placeholder="Wedding"
                />
              </label>
              <label className="grid gap-1 text-[10px] font-semibold uppercase tracking-wider text-dashboard-muted">
                Guests
                <input
                  className="ui-input min-w-0 rounded-xl bg-ivory text-xs normal-case tracking-normal text-ink"
                  type="number"
                  required
                  min="1"
                  max="10000"
                  step="1"
                  value={guests}
                  onChange={e => setGuests(e.target.value)}
                  placeholder="120"
                />
              </label>
              <label className="grid gap-1 text-[10px] font-semibold uppercase tracking-wider text-dashboard-muted">
                Budget (BDT)
                <input
                  className="ui-input min-w-0 rounded-xl bg-ivory text-xs normal-case tracking-normal text-ink"
                  type="number"
                  required
                  min="1"
                  max="1000000000000"
                  step="any"
                  value={budget}
                  onChange={e => setBudget(e.target.value)}
                  placeholder="60000"
                />
              </label>
              <label className="grid gap-1 text-[10px] font-semibold uppercase tracking-wider text-dashboard-muted">
                Food preference
                <input
                  className="ui-input min-w-0 rounded-xl bg-ivory text-xs normal-case tracking-normal text-ink"
                  required
                  maxLength={300}
                  value={food}
                  onChange={e => setFood(e.target.value)}
                  placeholder="Kacchi"
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="ui-button ui-button--primary w-full rounded-xl py-2 text-xs font-semibold"
            >
              {loading ? 'Searching...' : 'Ask Gemini with filters'}
            </button>
          </form>
        )}

        <form onSubmit={handleChatSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder="Ask anything..."
            className="min-w-0 flex-1 rounded-xl border border-sage bg-[#f7f5f0] px-3.5 py-2.5 text-sm text-ink placeholder:text-dashboard-muted focus:border-emerald-deep focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            aria-label="Send question"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-deep text-ivory transition-colors hover:bg-emerald-dark disabled:bg-[#8fa39a]"
          >
            <Send size={16} aria-hidden="true" />
          </button>
        </form>

        {formError && (
          <p role="alert" className="mt-2 text-xs font-medium text-red-700">
            {formError}
          </p>
        )}
      </div>
    </>
  );
}
