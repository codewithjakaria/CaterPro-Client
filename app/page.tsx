import Image from "next/image";
import Link from "next/link";
import heroImage from "@/app/public/assets/hero_catering_banquet_1798204116018.jpg";
import chefImage from "@/app/public/assets/bd_chef_plating_1798291146051.jpg";
import tableImage from "@/app/public/assets/bd_table_setting_1798291147599.jpg";
import celebrationImage from "@/app/public/assets/bd_holud_spread_1798291147140.jpg";
import dessertImage from "@/app/public/assets/bd_borhani_dessert_1798291145873.jpg";
import HealthStatus from "@/components/health-status";
import { Container } from "@/components/ui";

const steps = [
  {
    title: "Explore catering",
    description: "Browse catering packages and find a menu that suits your occasion.",
    image: chefImage,
  },
  {
    title: "Send a booking request",
    description: "Choose a package and share your event date, location and guest count.",
    image: tableImage,
  },
  {
    title: "Get confirmation",
    description: "Your catering partner reviews the request and confirms the booking.",
    image: celebrationImage,
  },
  {
    title: "Enjoy your event",
    description: "Your catering team prepares the food so you can enjoy the occasion.",
    image: dessertImage,
  },
];

function HowItWorks() {
  return (
    <section className="border-y border-sage bg-ivory-surface py-20 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-mid">
            How it works
          </p>
          <h2 className="mt-3 text-4xl font-medium tracking-[-0.02em] sm:text-5xl">
            From planning to <em className="text-saffron-dark">the feast.</em>
          </h2>
          <p className="mt-4 leading-7 text-ink-secondary">
            Plan your catering in four simple steps.
          </p>
        </div>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sage-soft">
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-5 font-mono text-sm text-saffron-dark">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-xl font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <section className="relative isolate flex min-h-[78vh] items-end overflow-hidden bg-emerald-dark sm:min-h-[82vh]">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-dark/95 via-emerald-dark/55 to-emerald-dark/30" />
        <Container className="pb-24 pt-36 sm:pb-28">
          <div className="max-w-3xl text-ivory">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
              CaterPro catering
            </p>
            <h1 className="mt-4 text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-balance sm:text-6xl lg:text-[4.5rem]">
              Feasts worthy of the <em className="font-medium text-saffron">occasion.</em>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ivory/90 sm:text-lg">
              Discover catering packages and plan your next event in one place.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/packages" className="ui-button ui-button--saffron">
                Explore Catering Services
              </Link>
              <Link
                href="/contact"
                className="ui-button border-ivory/70 text-ivory hover:bg-ivory/10"
              >
                Become a Catering Partner
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <HowItWorks />
      <Container className="pb-16 pt-8">
        <HealthStatus />
      </Container>
    </main>
  );
}
