'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldAlert,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { signOut, useSession } from '@/lib/auth-client';

const icons = {
  overview: LayoutDashboard,
  bookings: CalendarDays,
  packages: Package,
  analytics: BarChart3,
  profile: UserRound,
  requests: ClipboardList,
  people: UsersRound,
};

export type DashboardLink = {
  label: string;
  href: string;
  icon: keyof typeof icons;
  count?: number;
};

export type DashboardRole = 'customer' | 'manager' | 'admin';

type Props = {
  title: string;
  subtitle?: string;
  consoleLabel?: string;
  roleBadge?: string;
  allowedRole?: DashboardRole;
  unreadNotifications?: number;
  onNotificationsClick?: () => void;
  profile: { name: string; caption: string };
  links: DashboardLink[];
  children: ReactNode;
};

function initials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part[0]?.toUpperCase())
      .join('') || 'CP'
  );
}

function getRoleDashboardHref(role?: string) {
  switch ((role || '').toLowerCase()) {
    case 'admin':
      return '/dashboard/admin';
    case 'manager':
      return '/dashboard/manager';
    default:
      return '/dashboard/customer';
  }
}

export default function DashboardLayout({
  title,
  subtitle,
  consoleLabel = 'Workspace',
  roleBadge,
  allowedRole,
  unreadNotifications = 0,
  onNotificationsClick,
  profile,
  links,
  children,
}: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [activeAnchor, setActiveAnchor] = useState(links[0]?.href || '');

  const { data: session, isPending } = useSession();
  const sessionUser = session?.user as
    | { name?: string; email?: string; role?: string }
    | undefined;
  const userRole = (sessionUser?.role || '').toLowerCase();

  const active = links.find(link =>
    link.href.startsWith('#')
      ? link.href === activeAnchor
      : pathname === link.href ||
        (link.icon !== 'overview' && pathname.startsWith(link.href + '/')),
  )?.href;

  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!allowedRole || isPending) return;
    if (!sessionUser) {
      const nextParam = encodeURIComponent(pathname || '/');
      router.replace(`/login?next=${nextParam}`);
    }
  }, [allowedRole, isPending, pathname, router, sessionUser]);

  useEffect(() => {
    if (!drawerOpen) return;
    const opener = menuButton.current;
    closeButton.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setDrawerOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [drawerOpen]);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await signOut();
      router.replace('/login');
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  if (allowedRole && isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF6EE] text-emerald-deep">
        <div className="flex items-center gap-3 rounded-2xl border border-sage bg-ivory px-5 py-4 shadow-sm">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
          <span className="text-sm font-medium">Verifying session...</span>
        </div>
      </div>
    );
  }

  if (allowedRole && !sessionUser) {
    return null;
  }

  if (allowedRole && userRole !== allowedRole) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF6EE] p-6 text-ink">
        <div className="w-full max-w-md rounded-2xl border border-sage bg-ivory p-6 text-center shadow-sm">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-saffron/20 text-emerald-deep">
            <ShieldAlert size={24} aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-emerald-deep">
            403 — Access restricted
          </h1>
          <p className="mt-2 text-sm text-dashboard-muted">
            This area requires the{' '}
            <span className="font-semibold">{allowedRole}</span> role. Your
            current role is{' '}
            <span className="font-semibold">{userRole || 'unknown'}</span>.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href={getRoleDashboardHref(userRole)}
              className="rounded-xl bg-emerald-deep px-4 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-dark"
            >
              Go to my dashboard
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-xl border border-sage px-4 py-2.5 text-sm font-semibold text-emerald-deep hover:bg-sage-soft"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const displayName = sessionUser?.name || profile.name;
  const displayCaption = sessionUser?.role
    ? `${sessionUser.role} account`
    : profile.caption;

  function sidebar(compact: boolean) {
    return (
      <div className="flex h-full flex-col bg-emerald-deep text-ivory">
        <div className="flex min-h-20 items-center gap-3 border-b border-white/10 px-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-saffron font-display text-lg font-bold text-emerald-dark shadow-sm">
            C
          </span>
          {!compact && (
            <div className="min-w-0">
              <p className="font-display text-xl font-semibold leading-tight">
                Cater<span className="italic text-saffron">Pro</span>
              </p>
              <p className="truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-dashboard-line/80">
                {consoleLabel}
              </p>
            </div>
          )}
        </div>

        <nav
          aria-label="Dashboard navigation"
          className="flex-1 space-y-1 px-3 py-5"
        >
          {links.map(link => {
            const Icon = icons[link.icon];
            const isCurrent = active === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                title={compact ? link.label : undefined}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={() => {
                  setActiveAnchor(link.href);
                  setDrawerOpen(false);
                }}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${
                  isCurrent
                    ? 'bg-saffron font-semibold text-emerald-dark shadow-sm'
                    : 'text-dashboard-line hover:bg-white/10 hover:text-ivory'
                }`}
              >
                <Icon size={19} className="shrink-0" aria-hidden="true" />
                {compact ? (
                  <span className="sr-only">{link.label}</span>
                ) : (
                  <span className="flex-1 truncate">{link.label}</span>
                )}
                {!compact && link.count !== undefined && link.count > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      isCurrent
                        ? 'bg-emerald-dark text-saffron'
                        : 'bg-saffron text-emerald-dark'
                    }`}
                  >
                    {link.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-white/10 p-3">
          <Link
            href="/"
            title={compact ? 'Public marketplace' : undefined}
            className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-dashboard-line transition-colors hover:bg-white/10 hover:text-ivory"
          >
            <ChevronLeft size={19} className="shrink-0" aria-hidden="true" />
            {compact ? (
              <span className="sr-only">Public marketplace</span>
            ) : (
              'Public marketplace'
            )}
          </Link>
          {sessionUser && (
            <button
              type="button"
              disabled={signingOut}
              onClick={handleSignOut}
              title={compact ? 'Sign out' : undefined}
              className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-dashboard-line transition-colors hover:bg-white/10 hover:text-ivory disabled:opacity-60"
            >
              <LogOut size={19} className="shrink-0" aria-hidden="true" />
              {compact ? (
                <span className="sr-only">Sign out</span>
              ) : signingOut ? (
                'Signing out...'
              ) : (
                'Sign out'
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={compact ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-dashboard-line transition-colors hover:bg-white/10 hover:text-ivory lg:flex"
          >
            {compact ? (
              <PanelLeftOpen size={19} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={19} aria-hidden="true" />
            )}
            {!compact && 'Collapse sidebar'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#FAF6EE] text-ink">
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 overflow-y-auto border-r border-emerald-dark transition-[width] duration-200 motion-reduce:transition-none lg:block ${
          collapsed ? 'w-[78px]' : 'w-[260px]'
        }`}
      >
        {sidebar(collapsed)}
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-emerald-dark/55 backdrop-blur-[1px] lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 h-full w-full"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Dashboard navigation"
            className="relative h-full w-[268px] max-w-[82vw] overflow-y-auto shadow-2xl"
          >
            <button
              ref={closeButton}
              type="button"
              aria-label="Close sidebar"
              onClick={() => setDrawerOpen(false)}
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-lg text-ivory hover:bg-white/10"
            >
              <X size={19} aria-hidden="true" />
            </button>
            {sidebar(false)}
          </div>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-4 border-b border-dashboard-line bg-[#FAF6EE]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              ref={menuButton}
              type="button"
              aria-label="Open sidebar"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-sage bg-ivory lg:hidden"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-display text-xl font-semibold text-emerald-deep sm:text-2xl">
                {title}
              </p>
              {subtitle && (
                <p className="hidden truncate text-xs text-dashboard-muted sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            {roleBadge && (
              <span className="hidden rounded-full border border-sage bg-ivory px-3 py-1 text-xs font-semibold text-emerald-deep sm:inline-flex">
                {roleBadge}
              </span>
            )}

            <button
              type="button"
              onClick={onNotificationsClick}
              aria-label="Notifications"
              className="relative grid h-10 w-10 place-items-center rounded-xl border border-sage bg-ivory text-emerald-deep transition-colors hover:bg-sage-soft"
            >
              <Bell size={18} aria-hidden="true" />
              {unreadNotifications > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-saffron px-1 text-[10px] font-bold text-emerald-dark">
                  {unreadNotifications}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2.5 rounded-2xl border border-sage/80 bg-ivory px-2.5 py-1.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-deep font-display text-sm font-semibold text-ivory">
                {initials(displayName)}
              </span>
              <div className="hidden pr-1 md:block">
                <p className="text-sm font-semibold leading-tight text-ink">
                  {displayName}
                </p>
                <p className="text-[11px] text-dashboard-muted">
                  {displayCaption}
                </p>
              </div>
              <ChevronRight
                size={15}
                className="hidden text-dashboard-muted md:block"
                aria-hidden="true"
              />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
