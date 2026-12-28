import Image from "next/image";
import Link from "next/link";
import heroImage from "@/app/public/assets/hero_catering_banquet_1798204116018.jpg";
import HealthStatus from "@/components/health-status";
import { Container } from "@/components/ui";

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
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-dark/95 via-emerald-dark/55 to-emerald-dark/25" />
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
            <Link href="/ui-preview" className="ui-button ui-button--saffron mt-7">
              View UI preview
            </Link>
          </div>
        </Container>
      </section>
      <Container className="pb-16 pt-8">
        <HealthStatus />
      </Container>
    </main>
  );
}
