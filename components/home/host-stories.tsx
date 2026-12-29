import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { Container } from "@/components/ui";

const examples = [
  "Seeing the menu and per-person price together made it easier to plan our family celebration.",
  "We could compare the catering options before sending our event details to the kitchen.",
  "Having the booking details in one place helped our team prepare for the office lunch.",
];

export default function HostStories() {
  return (
    <section className="bg-ivory-surface py-16 sm:py-24">
      <Container>
        <div className="border-t border-sage pt-10">
          <p className="text-sm font-semibold text-saffron-dark">Host stories · Illustrative examples</p>
          <h2 className="mt-2 text-4xl font-medium text-emerald-deep sm:text-5xl">Around the table</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {examples.map((quote) => (
              <blockquote key={quote} className="rounded-2xl border border-sage bg-ivory p-6">
                <Quote size={24} className="mb-4 text-saffron-dark" aria-hidden="true" />
                <p className="font-display text-xl leading-relaxed text-emerald-deep">“{quote}”</p>
              </blockquote>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-emerald-deep p-6 text-ivory sm:p-9">
          <div>
            <h2 className="text-2xl font-medium sm:text-3xl">Plan your next gathering</h2>
            <p className="mt-2 text-sm text-ivory/85">Explore catering menus and find a spread for your event.</p>
          </div>
          <Link href="/packages" className="ui-button ui-button--saffron">
            Explore packages <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
