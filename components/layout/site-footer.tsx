import Link from "next/link";
import BrandWordmark from "@/components/layout/brand-wordmark";
import NewsletterForm from "@/components/forms/newsletter-form";
import SocialLinks from "@/components/layout/social-links";
import { conciergePhone, conciergePhoneHref } from "@/lib/site-contact";

const directory = [
  { label: "Home", href: "/" },
  { label: "Catering Services", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Log in", href: "/login" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-emerald-dark text-ivory">
      <div className="ui-container pb-8 pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="footer-wordmark"><BrandWordmark light /></div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-dashboard-line">
              CaterPro brings catering partners and event hosts together for memorable gatherings across Bangladesh.
            </p>
            <p className="mt-3 text-xs text-dashboard-line">Dhaka · Chattogram · Sylhet</p>
            <div className="mt-5"><SocialLinks /></div>
          </div>
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold text-saffron">Directory</h2>
            <nav aria-label="Footer navigation" className="mt-4 grid gap-3 text-sm text-dashboard-line">
              {directory.map((link) => (
                <Link key={link.href} href={link.href} className="w-fit hover:text-saffron">{link.label}</Link>
              ))}
            </nav>
          </div>
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold text-saffron">Banani Desk</h2>
            <address className="mt-4 grid gap-3 text-sm not-italic leading-6 text-dashboard-line">
              <span>Banani, Dhaka, Bangladesh</span>
              <a href={conciergePhoneHref} className="w-fit tabular-nums hover:text-saffron">{conciergePhone}</a>
              <Link href="/contact" className="w-fit hover:text-saffron">Contact the desk</Link>
            </address>
          </div>
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold text-saffron">Seasonal Dispatches</h2>
            <p className="mt-4 text-sm leading-6 text-dashboard-line">Catering ideas and seasonal updates.</p>
            <NewsletterForm />
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#a8bcb0] sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} CaterPro</span>
          <span>Fixed BDT rates · Pay only after completion</span>
        </div>
      </div>
    </footer>
  );
}
