import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import heroImage from '@/app/public/assets/bd_kacchi_hero_1798291146279.jpg';
import chefImage from '@/app/public/assets/bd_chef_plating_1798291146051.jpg';
import tableImage from '@/app/public/assets/bd_table_setting_1798291147599.jpg';
import celebrationImage from '@/app/public/assets/bd_holud_spread_1798291147140.jpg';
import dessertImage from '@/app/public/assets/bd_borhani_dessert_1798291145873.jpg';
import HomeSearch from '@/components/home/home-search';
import HomeCatalog from '@/components/home/home-catalog';
import FeaturedPackages from '@/components/home/featured-packages';
import HostStories from '@/components/home/host-stories';
import { Container } from '@/components/ui';
import WhySwitchSection from '@/components/home/why-switch';

const steps = [
  {
    title: 'Choose your spread',
    description:
      'Browse full kacchi, holud, walima, and corporate menus with published per-person BDT rates and real dish lists.',
    image: chefImage,
  },
  {
    title: 'Lock date and headcount',
    description:
      'Enter your venue, date, and expected guests. Your total is calculated from the selected package.',
    image: tableImage,
  },
  {
    title: 'Host with zero deposit',
    description:
      'The kitchen confirms your booking inside CaterPro while payment stays due until the service is complete.',
    image: celebrationImage,
  },
  {
    title: 'Settle after the last guest leaves',
    description:
      'Once service concludes, review your event and pay online through the available payment options.',
    image: dessertImage,
  },
];

function HowItWorks() {
  return (
    <section className="border-y border-sage bg-ivory-surface py-20 sm:py-24">
      <Container>
        <div className="grid items-end gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-saffron-dark">
              How CaterPro Works
            </p>
            <h2 className="mt-2 text-4xl font-medium leading-tight tracking-[-0.02em] text-emerald-deep sm:text-5xl">
              Four calm steps from menu shortlist to clean-up
            </h2>
          </div>
          <p className="leading-7 text-ink-secondary lg:col-span-5 lg:text-right">
            Designed around how Bangladeshi families and corporate teams
            actually plan events.
          </p>
        </div>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sage-soft">
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <p className="mt-5 font-mono text-sm text-saffron-dark">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2 text-xl font-medium text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-ink-secondary sm:text-base sm:leading-7">
                {step.description}
              </p>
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
          className="-z-20 scale-[1.01] object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald-dark/90 via-emerald-dark/45 to-emerald-dark/55" />
        <Container className="pb-24 pt-36 sm:pb-28">
          <div className="max-w-3xl text-ivory">
            <p className="text-sm font-medium text-saffron sm:text-base">
              Old Dhaka kacchi, holud courtyard spreads &amp; modern corporate
              dining
            </p>
            <h1 className="mt-5 text-[2.8rem] font-medium leading-[1.04] tracking-[-0.025em] sm:text-6xl lg:text-[4.5rem]">
              Feasts worthy
              <br className="hidden sm:block" /> of the{' '}
              <em className="font-medium text-saffron">occasion.</em>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-ivory/90 sm:text-lg sm:leading-8">
              Compare verified caterers across Dhaka, Chattogram, and Sylhet
              with transparent BDT per-person menus. Book with zero advance
              deposit and pay after service concludes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/packages"
                className="ui-button ui-button--saffron min-h-12 px-6"
              >
                Explore Catering Services{' '}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="ui-button min-h-12 border-ivory/70 px-6 text-ivory hover:bg-ivory/10"
              >
                Become a Partner Kitchen
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <HomeSearch />
      <FeaturedPackages />
      <HomeCatalog />
      <HowItWorks />
      <WhySwitchSection />
      <HostStories />
    </main>
  );
}
