import Link from 'next/link';
import { ArrowUpRight, Quote, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui';

const stories = [
  {
    index: '01',
    role: 'Family Host · Dhaka',
    event: 'Walima & Dawat',
    quote:
      'Seeing the menu and per-person price together made it easier to plan our family celebration.',
  },
  {
    index: '02',
    role: 'Event Planner · Chattogram',
    event: 'Reception Spread',
    quote:
      'We could compare the catering options before sending our event details to the kitchen.',
  },
  {
    index: '03',
    role: 'Operations Lead · Sylhet',
    event: 'Corporate Lunch',
    quote:
      'Having the booking details in one place helped our team prepare for the office lunch.',
  },
];

export default function HostStories() {
  return (
    <section className="bg-ivory-surface py-16 sm:py-24">
      <Container>
        <div className="border-t border-sage pt-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-saffron-dark">
                <Sparkles size={14} aria-hidden="true" />
                Host stories · Illustrative examples
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-emerald-deep sm:text-5xl">
                Around the table
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-ink-secondary">
              How families and teams coordinate menus, guest counts, and final
              headcount without scattered messages.
            </p>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {stories.map(item => (
              <figure
                key={item.index}
                className="group flex flex-col justify-between rounded-3xl border border-sage bg-ivory p-7 shadow-[0_8px_28px_rgba(15,61,46,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-deep/30 hover:shadow-[0_16px_36px_rgba(15,61,46,0.09)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-saffron/15 text-saffron-dark">
                      <Quote size={18} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-ink-muted">
                      {item.index}
                    </span>
                  </div>
                  <blockquote className="mt-6 font-display text-xl leading-relaxed text-emerald-deep">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-7 flex items-center justify-between gap-3 border-t border-sage/70 pt-4 text-xs">
                  <span className="font-semibold text-emerald-deep">
                    {item.role}
                  </span>
                  <span className="rounded-full bg-sage-soft px-2.5 py-1 font-medium text-ink-secondary">
                    {item.event}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-3xl border border-emerald-deep/20 bg-emerald-deep px-7 py-8 text-ivory shadow-[0_18px_45px_rgba(15,61,46,0.18)] sm:px-10 sm:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-saffron/15 blur-2xl"
          />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron">
                Fixed BDT rates · 0 upfront
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                Plan your next gathering
              </h2>
              <p className="mt-2 text-sm leading-6 text-ivory/80">
                Explore catering menus and find a spread for your event.
              </p>
            </div>
            <Link
              href="/packages"
              className="ui-button ui-button--saffron inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold shadow-sm transition-transform hover:scale-[1.02]"
            >
              Explore packages <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
