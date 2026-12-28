"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3, CalendarDays, ChevronLeft, ChevronRight, ClipboardList,
  LayoutDashboard, Menu, Package, PanelLeftClose, PanelLeftOpen, UserRound, UsersRound, X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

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

type Props = {
  title: string;
  subtitle?: string;
  profile: { name: string; caption: string };
  links: DashboardLink[];
  children: ReactNode;
};

function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "CP";
}

export default function DashboardLayout({ title, subtitle, profile, links, children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  const [activeAnchor, setActiveAnchor] = useState(links[0]?.href || "");
  const active = links.find((link) => link.href.startsWith("#")
    ? link.href === activeAnchor
    : pathname === link.href || (link.icon !== "overview" && pathname.startsWith(link.href + "/")))?.href;
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const opener = menuButton.current;
    closeButton.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setDrawerOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [drawerOpen]);

  function sidebar(compact: boolean) {
    return (
      <div className="flex h-full flex-col bg-emerald-deep text-ivory">
        <div className="flex min-h-20 items-center gap-3 border-b border-white/10 px-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-saffron font-display text-lg font-bold text-emerald-dark">C</span>
          {!compact && (
            <div className="min-w-0">
              <p className="font-display text-xl font-semibold">Cater<span className="italic text-saffron">Pro</span></p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-dashboard-line">Workspace</p>
            </div>
          )}
        </div>
        <nav aria-label="Dashboard navigation" className="flex-1 space-y-1 px-3 py-5">
          {links.map((link) => {
            const Icon = icons[link.icon];
            return (
              <Link
                key={link.href} href={link.href} title={compact ? link.label : undefined}
                aria-current={active === link.href ? "page" : undefined}
                onClick={() => { setActiveAnchor(link.href); setDrawerOpen(false); }}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${active === link.href ? "bg-saffron font-semibold text-emerald-dark" : "text-dashboard-line hover:bg-white/10"}`}
              >
                <Icon size={20} className="shrink-0" aria-hidden="true" />
                {compact ? <span className="sr-only">{link.label}</span> : <span className="flex-1">{link.label}</span>}
                {!compact && link.count !== undefined && <span className="rounded-full bg-emerald-dark/20 px-2 py-0.5 text-xs">{link.count}</span>}
              </Link>
            );
          })}
        </nav>
        <div className="space-y-1 border-t border-white/10 p-3">
          <Link href="/" title={compact ? "Public marketplace" : undefined} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-dashboard-line hover:bg-white/10">
            <ChevronLeft size={20} className="shrink-0" aria-hidden="true" />
            {compact ? <span className="sr-only">Public marketplace</span> : "Public marketplace"}
          </Link>
          <button type="button" onClick={() => setCollapsed(!collapsed)} aria-label={compact ? "Expand sidebar" : "Collapse sidebar"} className="hidden min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-dashboard-line hover:bg-white/10 lg:flex">
            {compact ? <PanelLeftOpen size={20} aria-hidden="true" /> : <PanelLeftClose size={20} aria-hidden="true" />}
            {!compact && "Collapse sidebar"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-ivory text-ink">
      <aside className={`sticky top-0 hidden h-screen shrink-0 overflow-y-auto border-r border-emerald-dark transition-[width] duration-200 motion-reduce:transition-none lg:block ${collapsed ? "w-[76px]" : "w-[252px]"}`}>
        {sidebar(collapsed)}
      </aside>
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-emerald-dark/55 backdrop-blur-[1px] lg:hidden">
          <button type="button" aria-label="Close navigation" onClick={() => setDrawerOpen(false)} className="absolute inset-0 h-full w-full" />
          <div role="dialog" aria-modal="true" aria-label="Dashboard navigation" className="relative h-full w-[264px] max-w-[82vw] overflow-y-auto shadow-2xl">
            <button ref={closeButton} type="button" aria-label="Close sidebar" onClick={() => setDrawerOpen(false)} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-lg text-ivory hover:bg-white/10">
              <X size={19} aria-hidden="true" />
            </button>
            {sidebar(false)}
          </div>
        </div>
      )}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 border-b border-dashboard-line bg-ivory/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button ref={menuButton} type="button" aria-label="Open sidebar" aria-expanded={drawerOpen} onClick={() => setDrawerOpen(true)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-sage lg:hidden">
              <Menu size={20} aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-semibold text-emerald-deep sm:text-xl">{title}</p>
              {subtitle && <p className="hidden text-xs text-dashboard-muted sm:block">{subtitle}</p>}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-deep font-display font-semibold text-ivory">{initials(profile.name)}</span>
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-ink">{profile.name}</p>
              <p className="text-xs text-dashboard-muted">{profile.caption}</p>
            </div>
            <ChevronRight size={16} className="hidden text-dashboard-muted md:block" aria-hidden="true" />
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1440px] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
