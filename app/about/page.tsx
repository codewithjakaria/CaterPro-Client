import Image from "next/image";
import Link from "next/link";
import chef from "@/app/public/assets/bd_chef_plating_1798291146051.jpg";
import dessert from "@/app/public/assets/bd_borhani_dessert_1798291145873.jpg";
import holud from "@/app/public/assets/bd_holud_spread_1798291147140.jpg";
import wedding from "@/app/public/assets/pkg_wedding_feast_1798204115816.jpg";
import corporate from "@/app/public/assets/pkg_corporate_dining_1798204116290.jpg";
import outdoor from "@/app/public/assets/pkg_outdoor_bbq_1798204118287.jpg";
import { Container } from "@/components/ui";

const steps = [
  ["01", "Explore menus", "Compare catering packages for your occasion."],
  ["02", "Request a booking", "Share your event details and guest count."],
  ["03", "Confirm the plan", "Your catering partner reviews the request."],
  ["04", "Celebrate", "Enjoy the event and settle the payment after completion."],
];

export default function AboutPage() {
  return (
    <main>
      <section className="py-16 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-emerald-deep">About CaterPro</p>
            <h1 className="mt-4 text-4xl font-medium leading-[1.06] tracking-[-0.02em] sm:text-5xl">
              A better way to plan <em className="text-emerald-deep">hospitality.</em>
            </h1>
            <p className="mt-5 leading-8 text-ink-secondary">
              CaterPro brings event hosts and catering kitchens together. Explore menus, compare
              per-person pricing and request a package for your celebration.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/packages" className="ui-button ui-button--primary">Explore packages</Link>
              <Link href="/contact" className="ui-button ui-button--secondary">Partner with us</Link>
            </div>
          </div>
          <div className="grid grid-cols-12 items-end gap-3 sm:gap-4 lg:col-span-7">
            <Image src={chef} alt="Chef preparing a plate" className="col-span-7 aspect-[4/3] w-full rounded-lg object-cover" sizes="(min-width: 1024px) 35vw, 55vw" />
            <Image src={dessert} alt="Beverages and dessert at a catered table" className="col-span-5 aspect-[3/4] w-full rounded-lg object-cover" sizes="(min-width: 1024px) 25vw, 38vw" />
            <Image src={holud} alt="A festive Bengali catering spread" className="col-span-8 col-start-3 aspect-[16/9] w-full rounded-lg object-cover" sizes="(min-width: 1024px) 40vw, 65vw" />
          </div>
        </Container>
      </section>
      <section className="bg-emerald-deep py-16 text-ivory sm:py-24">
        <Container>
          <p className="text-xs font-semibold text-saffron">How it works</p>
          <h2 className="mt-3 text-3xl font-medium sm:text-4xl">From menu to celebration</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {steps.map(([number, title, description]) => (
              <div key={number} className="flex gap-4 border-t border-white/20 py-4">
                <span className="font-mono text-sm text-saffron">{number}</span>
                <div>
                  <h3 className="text-xl font-medium">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-dashboard-line">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-16 sm:py-24">
        <Container>
          <p className="text-xs font-semibold text-emerald-deep">Occasions</p>
          <h2 className="mt-3 text-3xl font-medium sm:text-4xl">A taste of the collection</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              { image: wedding, name: "Wedding feasts" },
              { image: corporate, name: "Corporate dining" },
              { image: outdoor, name: "Outdoor gatherings" },
            ].map(({ image, name }) => (
              <div key={name} className="group">
                <Image src={image} alt={name} className="aspect-[4/3] w-full rounded-lg object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                <h3 className="mt-4 text-xl font-medium">{name}</h3>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
