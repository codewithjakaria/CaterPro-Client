'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import BrandWordmark from '@/components/layout/brand-wordmark';
import { conciergePhone, conciergePhoneHref } from '@/lib/site-contact';
import { signOut, useSession } from '@/lib/auth-client';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Catering Services', href: '/packages' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

type NavigationAccount = {
  name: string;
  dashboardHref: string;
  image?: string | null;
};

type NavbarProps = {
  account?: NavigationAccount | null;
  onLogout?: () => void;
};

function subscribeToScroll(notify: () => void) {
  window.addEventListener('scroll', notify, { passive: true });
  return () => window.removeEventListener('scroll', notify);
}

function getScrollSnapshot() {
  return window.scrollY > 40;
}

function getServerScrollSnapshot() {
  return false;
}

function isActive(pathname: string, href: string) {
  return href === '/'
    ? pathname === '/'
    : pathname === href || pathname.startsWith(href + '/');
}

export default function SiteNavbar(props: NavbarProps) {
  const pathname = usePathname();
  return <NavbarContent key={pathname} pathname={pathname} {...props} />;
}

function NavbarContent({
  pathname,
  account: propAccount,
  onLogout: propOnLogout,
}: NavbarProps & { pathname: string }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrollSnapshot,
    getServerScrollSnapshot,
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const mobileDialog = useRef<HTMLDivElement>(null);
  const accountArea = useRef<HTMLDivElement>(null);
  const accountButton = useRef<HTMLButtonElement>(null);
  const homeOverlay = pathname === '/' && !scrolled && !mobileOpen;

  const userRole = (
    session?.user as { role?: string } | undefined
  )?.role?.toLowerCase();
  const roleDashboardHref =
    userRole === 'admin'
      ? '/dashboard/admin'
      : userRole === 'manager'
        ? '/dashboard/manager'
        : '/dashboard/customer';

  const account: NavigationAccount | null =
    propAccount !== undefined
      ? propAccount
      : session?.user
        ? {
            name: session.user.name || session.user.email || 'Account',
            dashboardHref: roleDashboardHref,
            image: session.user.image ?? null,
          }
        : null;

  useEffect(() => {
    if (!mobileOpen) return;
    const trigger = mobileButton.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const desktop = window.matchMedia('(min-width: 768px)');

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMobileOpen(false);
      if (event.key !== 'Tab') return;
      const controls = mobileDialog.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    function onDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) setMobileOpen(false);
    }

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onDesktopChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktopChange);
      trigger?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!accountOpen) return;

    function onPointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !accountArea.current?.contains(event.target)
      ) {
        setAccountOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setAccountOpen(false);
        accountButton.current?.focus();
      }
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [accountOpen]);

  async function logout() {
    setAccountOpen(false);
    setMobileOpen(false);

    if (propOnLogout) {
      propOnLogout();
      return;
    }

    await signOut();
    router.push('/login');
    router.refresh();
  }

  return (
    <>
      <header
        className={`${pathname === '/' ? 'fixed' : 'sticky'} inset-x-0 top-0 z-40 transition-colors duration-300 ${
          homeOverlay
            ? 'border-b border-white/10 bg-gradient-to-b from-emerald-dark/75 to-emerald-dark/25 text-ivory'
            : 'border-b border-sage bg-ivory/95 text-ink shadow-luxury backdrop-blur-md'
        }`}
      >
        <div
          className={`hidden overflow-hidden bg-emerald-dark text-dashboard-line transition-[max-height,opacity] duration-300 md:block ${
            scrolled ? 'max-h-0 opacity-0' : 'max-h-8 opacity-100'
          }`}
        >
          <div className="ui-container flex h-8 items-center justify-between text-xs">
            <span>
              Dhaka, Chattogram &amp; Sylhet · Fixed BDT menus · 0 BDT due
              upfront
            </span>
            <div className="flex items-center gap-4">
              <a href={conciergePhoneHref} className="hover:text-saffron">
                Concierge {conciergePhone}
              </a>
              <span aria-hidden="true" className="text-ivory/40">
                |
              </span>
              <Link href="/contact" className="hover:text-saffron">
                Become a partner
              </Link>
            </div>
          </div>
        </div>
        <div className="ui-container flex h-16 items-center justify-between gap-4 sm:h-[70px]">
          <BrandWordmark light={homeOverlay} />
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            {links.map(link =>
              link.href === '/packages' ? (
                <details key={link.href} className="group relative">
                  <summary
                    className="nav-underline flex cursor-pointer list-none items-center gap-1 whitespace-nowrap text-sm font-medium"
                    data-active={isActive(pathname, link.href)}
                  >
                    {link.label} <ChevronDown size={15} aria-hidden="true" />
                  </summary>
                  <div className="ui-card absolute left-0 top-full mt-3 w-52 p-2 text-ink shadow-luxury-lg">
                    <Link
                      href="/packages"
                      className="block rounded-md px-3 py-2 text-sm hover:bg-sage-soft"
                    >
                      All packages
                    </Link>
                    {[
                      'Wedding',
                      'Corporate',
                      'Birthday',
                      'Outdoor',
                      'Family',
                    ].map(name => (
                      <Link
                        key={name}
                        href={`/packages?category=${name.toLowerCase()}`}
                        className="block rounded-md px-3 py-2 text-sm hover:bg-sage-soft"
                      >
                        {name}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={
                    isActive(pathname, link.href) ? 'page' : undefined
                  }
                  data-active={isActive(pathname, link.href)}
                  className="nav-underline whitespace-nowrap text-sm font-medium"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            {isPending && propAccount === undefined ? (
              <div className="h-10 w-28 animate-pulse rounded-md bg-sage/30" />
            ) : account ? (
              <div ref={accountArea} className="relative">
                <button
                  ref={accountButton}
                  type="button"
                  aria-expanded={accountOpen}
                  aria-controls="account-menu"
                  onClick={() => setAccountOpen(!accountOpen)}
                  className="inline-flex min-h-10 items-center gap-2 rounded-md border border-sage bg-ivory-surface px-3 text-sm font-semibold text-emerald-deep"
                >
                  {account.image ? (
                    <img
                      src={account.image}
                      alt={account.name}
                      className="h-6 w-6 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-saffron text-xs font-bold text-emerald-dark">
                      {account.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <span className="max-w-28 truncate">{account.name}</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                {accountOpen && (
                  <div
                    id="account-menu"
                    className="ui-card shadow-luxury-lg absolute right-0 top-full mt-2 w-56 p-2 text-ink"
                  >
                    <Link
                      href={account.dashboardHref}
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-sage-soft"
                    >
                      <LayoutDashboard size={16} aria-hidden="true" /> Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={logout}
                      className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-red-700 hover:bg-red-50"
                    >
                      <LogOut size={16} aria-hidden="true" /> Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="nav-underline text-sm font-medium"
                >
                  Log in
                </Link>
                <Link href="/register" className="ui-button ui-button--saffron">
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            ref={mobileButton}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-md border border-current/30 md:hidden"
          >
            <Menu size={23} aria-hidden="true" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          ref={mobileDialog}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 overflow-y-auto bg-emerald-deep text-ivory md:hidden"
        >
          <div className="ui-container flex min-h-full flex-col py-6">
            <div className="flex items-center justify-between">
              <BrandWordmark light onClick={() => setMobileOpen(false)} />
              <button
                ref={closeButton}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-md border border-white/30"
              >
                <X size={23} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="mt-10">
              {links.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={
                    isActive(pathname, link.href) ? 'page' : undefined
                  }
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-baseline gap-4 border-b border-white/15 py-4 font-display text-3xl ${
                    isActive(pathname, link.href)
                      ? 'text-saffron'
                      : 'text-ivory'
                  }`}
                >
                  <span className="font-mono text-xs text-saffron">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 grid gap-3 pb-6">
              {account ? (
                <>
                  <Link
                    href={account.dashboardHref}
                    onClick={() => setMobileOpen(false)}
                    className="ui-button ui-button--saffron"
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="min-h-11 text-left font-semibold"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="ui-button ui-button--saffron"
                  >
                    Register
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="min-h-11 py-3 text-center font-semibold"
                  >
                    Log in
                  </Link>
                </>
              )}
            </div>
            <p className="mt-auto text-xs text-dashboard-line">
              CaterPro · Dhaka, Chattogram &amp; Sylhet
            </p>
          </div>
        </div>
      )}
    </>
  );
}
