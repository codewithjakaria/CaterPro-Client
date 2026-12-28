import { Container } from "@/components/ui";

const examples = [
  "Seeing the menu and per-person price together made it easier to plan our family celebration.",
  "We could compare the catering options before sending our event details to the kitchen.",
  "Having the booking details in one place helped our team prepare for the office lunch.",
];

export default function HostStories() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="border-t border-sage pt-10">
          <p className="text-sm font-semibold text-saffron-dark">Host stories · Illustrative examples</p>
          <h2 className="mt-2 text-4xl font-medium text-emerald-deep sm:text-5xl">Around the table</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <blockquote className="font-display text-2xl leading-snug text-emerald-deep sm:text-3xl lg:col-span-7 lg:border-r lg:border-sage lg:pr-10">
              “{examples[0]}”
            </blockquote>
            <div className="divide-y divide-sage lg:col-span-5">
              {examples.slice(1).map((quote) => (
                <blockquote key={quote} className="py-4 leading-7 text-ink-secondary">“{quote}”</blockquote>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
