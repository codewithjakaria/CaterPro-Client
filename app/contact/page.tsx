import Image from "next/image";
import table from "@/app/public/assets/bd_table_setting_1798291147599.jpg";
import { Container } from "@/components/ui";
import ContactInquiry from "@/components/forms/contact-inquiry";
import { conciergePhone, conciergePhoneHref } from "@/lib/site-contact";

export default function ContactPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-emerald-dark py-16 text-ivory sm:py-20">
        <Image src={table} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-dark/95 via-emerald-dark/70 to-emerald-dark/45" />
        <Container>
          <p className="text-xs font-semibold text-saffron">Contact CaterPro</p>
          <h1 className="mt-3 text-4xl font-medium tracking-[-0.02em] sm:text-5xl">Get in touch</h1>
          <p className="mt-4 max-w-xl leading-7 text-ivory/90">
            Questions about a booking or becoming a catering partner? Reach the CaterPro desk.
          </p>
        </Container>
      </section>
      <Container className="grid items-start gap-10 py-16 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7"><ContactInquiry /></div>
        <aside className="lg:col-span-5">
          <h2 className="text-3xl font-medium">Banani Desk</h2>
          <dl className="mt-5 divide-y divide-sage border-y border-sage">
            <div className="py-4">
              <dt className="text-xs font-semibold text-ink-muted">Phone</dt>
              <dd className="mt-1"><a href={conciergePhoneHref} className="font-medium text-emerald-deep underline">{conciergePhone}</a></dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-semibold text-ink-muted">Location</dt>
              <dd className="mt-1 text-ink-secondary">Banani, Dhaka, Bangladesh</dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-semibold text-ink-muted">Service areas</dt>
              <dd className="mt-1 text-ink-secondary">Dhaka · Chattogram · Sylhet</dd>
            </div>
          </dl>
          <div className="mt-6 overflow-hidden rounded-lg bg-emerald-deep p-6 text-ivory">
            <p className="font-mono text-sm text-saffron">Banani · Dhaka</p>
            <h3 className="mt-2 text-xl font-medium">CaterPro concierge</h3>
            <p className="mt-2 text-sm leading-6 text-dashboard-line">
              Call the desk for catering and partnership inquiries.
            </p>
          </div>
        </aside>
      </Container>
    </main>
  );
}
