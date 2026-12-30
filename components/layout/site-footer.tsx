import Link from 'next/link';
import BrandWordmark from '@/components/layout/brand-wordmark';
import NewsletterForm from '@/components/forms/newsletter-form';
import SocialLinks from '@/components/layout/social-links';
import { conciergePhone, conciergePhoneHref } from '@/lib/site-contact';

const directory = [
  { label: 'Home', href: '/' },
  { label: 'All Packages', href: '/packages' },
  { label: 'Our Story', href: '/about' },
  { label: 'Contact & Partners', href: '/contact' },
  { label: 'Host Sign In', href: '/login' },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0d281e] text-ivory">
      <div className="ui-container pb-9 pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="footer-wordmark">
              <BrandWordmark light />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-7 text-ivory/75">
              A curated catering house for Bangladesh—bringing Old Dhaka kacchi,
              holud courtyard feasts, corporate luncheons, and walima banquets
              together under fixed BDT menus.
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs text-ivory/60">
              <span>Dhaka</span>
              <span aria-hidden="true">·</span>
              <span>Chattogram</span>
              <span aria-hidden="true">·</span>
              <span>Sylhet</span>
            </div>
            <div className="mt-6 [&_a]:border-white/15 [&_a]:bg-white/[0.03] [&_a]:rounded-md">
              <SocialLinks />
            </div>
          </div>

          {/* Directory */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-medium tracking-wide text-saffron">
              Directory
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-5 grid gap-3.5 text-sm text-ivory/80"
            >
              {directory.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit transition-colors hover:text-saffron"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Banani Desk */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-medium tracking-wide text-saffron">
              Banani Desk
            </h2>
            <address className="mt-5 grid gap-3.5 text-sm not-italic leading-6 text-ivory/80">
              <div>
                <p>House 14, Road 11</p>
                <p>Banani, Dhaka 1213</p>
              </div>
              <a
                href={conciergePhoneHref}
                className="w-fit tabular-nums transition-colors hover:text-saffron"
              >
                {conciergePhone}
              </a>
              <Link
                href="/contact"
                className="w-fit transition-colors hover:text-saffron"
              >
                concierge@caterpro.bd
              </Link>
              <p className="text-xs text-ivory/55">
                Daily · 9:00 AM – 10:00 PM
              </p>
            </address>
          </div>

          {/* Seasonal Dispatches */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-medium tracking-wide text-saffron">
              Seasonal Dispatches
            </h2>
            <p className="mt-5 text-sm leading-6 text-ivory/80">
              Monthly winter wedding menus, Iftar spreads, and newly onboarded
              kitchens.
            </p>
            <div className="mt-5">
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} CaterPro Bangladesh. Portfolio project
            showcasing editorial hospitality design.
          </span>
          <span>Fixed BDT rates · Pay only after completion</span>
        </div>
      </div>
    </footer>
  );
}
