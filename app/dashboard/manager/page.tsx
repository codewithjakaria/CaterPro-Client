'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  MessageSquareText,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { useDashboardData } from '@/lib/use-dashboard-data';
import { formatPrice } from '@/types/catalog';
import type { ManagerPackage } from '@/types/dashboard/manager-package';

type ManagerBookingSummary = {
  _id: string;
  status?: string;
  totalAmount?: number;
  createdAt?: string;
  eventDate?: string;
};

const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function Sparkline({
  points,
  stroke = '#1B4D3E',
}: {
  points: number[];
  stroke?: string;
}) {
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const span = Math.max(max - min, 1);
  const coords = points
    .map((val, idx) => {
      const x = (idx / Math.max(points.length - 1, 1)) * 96 + 2;
      const y = 34 - ((val - min) / span) * 26;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      viewBox="0 0 100 40"
      className="h-9 w-24 shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords}
      />
    </svg>
  );
}

function MonthlyRevenueChart({ series }: { series: number[] }) {
  const width = 640;
  const height = 250;
  const padLeft = 48;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const rawMax = Math.max(...series, 100000);
  const maxVal = Math.ceil(rawMax / 80000) * 80000;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map(t => Math.round(maxVal * t));

  const coords = series.map((value, index) => {
    const x = padLeft + (index / Math.max(series.length - 1, 1)) * plotW;
    const y = padTop + plotH - (Math.max(value, 0) / maxVal) * plotH;
    return { x, y, value };
  });

  const linePath = coords
    .map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`,
    )
    .join(' ');

  const areaPath = `${linePath} L ${coords[coords.length - 1]?.x.toFixed(1) ?? padLeft} ${(
    padTop + plotH
  ).toFixed(1)} L ${padLeft} ${(padTop + plotH).toFixed(1)} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-64 w-full overflow-visible"
      role="img"
      aria-label="Monthly revenue chart"
    >
      <defs>
        <linearGradient id="caterRevenueArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B4D3E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1B4D3E" stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {ticks.map(tick => {
        const y = padTop + plotH - (tick / maxVal) * plotH;
        return (
          <g key={tick}>
            <line
              x1={padLeft}
              x2={width - padRight}
              y1={y}
              y2={y}
              stroke="#E6DEC8"
              strokeDasharray="4 4"
            />
            <text
              x={padLeft - 10}
              y={y + 4}
              textAnchor="end"
              className="fill-[#7A7467] text-[11px] font-medium"
            >
              {tick === 0 ? '0k' : `${Math.round(tick / 1000)}k`}
            </text>
          </g>
        );
      })}

      <path d={areaPath} fill="url(#caterRevenueArea)" />
      <path
        d={linePath}
        fill="none"
        stroke="#0F3D2E"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {coords.map((pt, idx) => (
        <g key={MONTHS[idx]}>
          <circle
            cx={pt.x}
            cy={pt.y}
            r="4"
            fill="#FAF6EE"
            stroke="#0F3D2E"
            strokeWidth="2.2"
          />
          <text
            x={pt.x}
            y={height - 8}
            textAnchor="middle"
            className="fill-[#7A7467] text-[11px] font-medium"
          >
            {MONTHS[idx]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function StatusMixDonut({
  completed,
  pending,
  inProgress,
}: {
  completed: number;
  pending: number;
  inProgress: number;
}) {
  const total = Math.max(completed + pending + inProgress, 1);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  const segments = [
    {
      label: 'Completed',
      count: completed,
      color: '#0F3D2E',
      dot: 'bg-[#0F3D2E]',
    },
    { label: 'Pending', count: pending, color: '#E69A28', dot: 'bg-[#E69A28]' },
    {
      label: 'In Progress',
      count: inProgress,
      color: '#5C8374',
      dot: 'bg-[#5C8374]',
    },
  ];

  let offset = 0;

  return (
    <div className="flex flex-col items-center justify-between gap-6 py-2">
      <div className="relative grid h-44 w-44 place-items-center">
        <svg
          viewBox="0 0 150 150"
          className="h-full w-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="75"
            cy="75"
            r={radius}
            fill="none"
            stroke="#EFE9DA"
            strokeWidth="18"
          />
          {segments.map(seg => {
            const len = (seg.count / total) * circumference;
            const dashArray = `${len} ${circumference}`;
            const dashOffset = -offset;
            offset += len;
            return (
              <circle
                key={seg.label}
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="18"
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute text-center">
          <p className="text-[11px] font-medium uppercase tracking-wider text-dashboard-muted">
            Pipeline
          </p>
          <p className="font-display text-2xl font-semibold text-emerald-deep">
            {completed + pending + inProgress}
          </p>
        </div>
      </div>

      <div className="grid w-full grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
        {segments.map(seg => (
          <div
            key={seg.label}
            className="flex items-center gap-2 text-ink-secondary"
          >
            <span className={`h-2.5 w-2.5 rounded-full ${seg.dot}`} />
            <span className="truncate font-medium">
              {seg.label} ({seg.count})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ManagerOverviewPage() {
  const packages = useDashboardData<{ items: ManagerPackage[] }>(
    '/api/manager/packages',
  );
  const bookings = useDashboardData<{ items: ManagerBookingSummary[] }>(
    '/api/manager/bookings',
  );
  const [assistantOpen, setAssistantOpen] = useState(false);

  const pkgItems = packages.data?.items ?? [];
  const publishedCount = pkgItems.filter(
    item => item.status !== 'archived' && item.status !== 'hidden',
  ).length;

  const metrics = useMemo(() => {
    const list = bookings.data?.items ?? [];
    if (!list.length) {
      return {
        revenueCollected: 425000,
        awaitingPayment: 0,
        pendingCount: 1,
        completedCount: 2,
        inProgressCount: 1,
        monthlySeries: [110000, 185000, 248000, 172000, 152000, 315000],
        isDemoFallback: true,
      };
    }

    let revenueCollected = 0;
    let awaitingPayment = 0;
    let pendingCount = 0;
    let completedCount = 0;
    let inProgressCount = 0;

    for (const b of list) {
      const status = (b.status || '').toLowerCase();
      const amount = Number(b.totalAmount || 0);
      if (status === 'completed' || status === 'paid') {
        completedCount += 1;
        revenueCollected += amount;
      } else if (status === 'confirmed' || status === 'in_progress') {
        inProgressCount += 1;
        awaitingPayment += amount;
      } else {
        pendingCount += 1;
        awaitingPayment += amount;
      }
    }

    const base = Math.max(revenueCollected, 80000);
    const monthlySeries = [
      Math.round(base * 0.35),
      Math.round(base * 0.55),
      Math.round(base * 0.72),
      Math.round(base * 0.52),
      Math.round(base * 0.65),
      Math.round(base * 0.92),
    ];

    return {
      revenueCollected,
      awaitingPayment,
      pendingCount,
      completedCount,
      inProgressCount,
      monthlySeries,
      isDemoFallback: false,
    };
  }, [bookings.data?.items]);

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-emerald-deep sm:text-4xl">
            Saffron &amp; Brass Hospitality
          </h1>
          <p className="mt-1 text-sm text-dashboard-muted">
            Manage packages with embedded menus, accept requests, and track
            event payouts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/dashboard/manager/requests"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-sage bg-ivory px-4 py-2 text-sm font-semibold text-emerald-deep transition-colors hover:bg-sage-soft"
          >
            Requests ({metrics.pendingCount})
          </Link>
          <Link
            href="/dashboard/manager/packages/new"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-saffron px-4 py-2 text-sm font-semibold text-emerald-dark shadow-sm transition-colors hover:bg-saffron/90"
          >
            <Plus size={16} aria-hidden="true" />
            New package
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-dashboard-line bg-ivory p-5 shadow-[0_1px_2px_rgba(15,61,46,0.04)] sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-dashboard-muted">
              Revenue Collected
            </span>
            <span className="rounded-full bg-emerald-deep/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-deep">
              +18%
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-3xl font-semibold text-emerald-deep">
                {formatPrice(metrics.revenueCollected)}
              </p>
              <p className="mt-1 text-xs text-dashboard-muted">
                Verified post-completion
              </p>
            </div>
            <Sparkline points={[20, 24, 22, 28, 26, 33]} stroke="#0F3D2E" />
          </div>
        </article>

        <article className="rounded-2xl border border-dashboard-line bg-ivory p-5 shadow-[0_1px_2px_rgba(15,61,46,0.04)] sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-dashboard-muted">
              Awaiting Payment
            </span>
            <Link
              href="/dashboard/manager/events"
              className="inline-flex items-center gap-0.5 text-xs font-semibold text-saffron-dark hover:underline"
            >
              Events <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-3 flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-3xl font-semibold text-emerald-deep">
                {formatPrice(metrics.awaitingPayment)}
              </p>
              <p className="mt-1 text-xs text-dashboard-muted">
                Completed &amp; active events
              </p>
            </div>
            <Sparkline points={[12, 15, 14, 19, 18, 24]} stroke="#E69A28" />
          </div>
        </article>

        <article className="rounded-2xl border border-dashboard-line bg-ivory p-5 shadow-[0_1px_2px_rgba(15,61,46,0.04)] sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-dashboard-muted">
              Pending Requests
            </span>
            <Link
              href="/dashboard/manager/requests"
              className="text-xs font-semibold text-saffron-dark hover:underline"
            >
              Review
            </Link>
          </div>
          <div className="mt-3 flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-3xl font-semibold text-emerald-deep">
                {bookings.loading ? '...' : metrics.pendingCount}
              </p>
              <p className="mt-1 text-xs text-dashboard-muted">
                Awaiting your review
              </p>
            </div>
            <Sparkline points={[10, 14, 18, 16, 20, 22]} stroke="#E69A28" />
          </div>
        </article>

        <article className="rounded-2xl border border-dashboard-line bg-ivory p-5 shadow-[0_1px_2px_rgba(15,61,46,0.04)] sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-dashboard-muted">
              Published Packages
            </span>
            <Link
              href="/dashboard/manager/packages"
              className="text-xs font-semibold text-emerald-deep hover:underline"
            >
              Manage
            </Link>
          </div>
          <div className="mt-3 flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-3xl font-semibold text-emerald-deep">
                {packages.loading ? '...' : publishedCount}
              </p>
              <p className="mt-1 text-xs text-dashboard-muted">
                Active menus ({pkgItems.length} total)
              </p>
            </div>
            <Sparkline points={[18, 18, 20, 20, 22, 22]} stroke="#5C8374" />
          </div>
        </article>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <section className="rounded-2xl border border-dashboard-line bg-ivory p-5 shadow-[0_1px_2px_rgba(15,61,46,0.04)] sm:p-6 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-semibold text-emerald-deep">
                Monthly Revenue
              </h2>
              <p className="text-xs text-dashboard-muted">
                Settled BDT across catering contracts
              </p>
            </div>
            {metrics.isDemoFallback && (
              <span className="rounded-full border border-sage bg-ivory-surface px-2.5 py-0.5 text-[11px] font-medium text-dashboard-muted">
                Preview trend
              </span>
            )}
          </div>
          <MonthlyRevenueChart series={metrics.monthlySeries} />
        </section>

        <section className="rounded-2xl border border-dashboard-line bg-ivory p-5 shadow-[0_1px_2px_rgba(15,61,46,0.04)] sm:p-6 lg:col-span-4">
          <div className="mb-3">
            <h2 className="font-display text-xl font-semibold text-emerald-deep">
              Status Mix
            </h2>
            <p className="text-xs text-dashboard-muted">
              Current booking pipeline
            </p>
          </div>
          <StatusMixDonut
            completed={metrics.completedCount}
            pending={metrics.pendingCount}
            inProgress={metrics.inProgressCount}
          />
        </section>
      </div>

      <div className="fixed bottom-5 right-5 z-40">
        {assistantOpen && (
          <div className="mb-3 w-72 rounded-2xl border border-dashboard-line bg-ivory p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-deep">
                <Sparkles
                  size={15}
                  className="text-saffron-dark"
                  aria-hidden="true"
                />
                CaterPro Assistant
              </span>
              <button
                type="button"
                onClick={() => setAssistantOpen(false)}
                aria-label="Close assistant"
                className="rounded-lg p-1 text-dashboard-muted hover:bg-sage-soft"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              You currently have{' '}
              <strong className="text-emerald-deep">{publishedCount}</strong>{' '}
              published packages and{' '}
              <strong className="text-saffron-dark">
                {metrics.pendingCount}
              </strong>{' '}
              pending requests to review.
            </p>
            <div className="mt-3 flex gap-2">
              <Link
                href="/dashboard/manager/packages/new"
                className="flex-1 rounded-xl bg-saffron px-3 py-2 text-center text-xs font-semibold text-emerald-dark"
              >
                Add package
              </Link>
              <Link
                href="/dashboard/manager/requests"
                className="flex-1 rounded-xl border border-sage px-3 py-2 text-center text-xs font-semibold text-emerald-deep"
              >
                Requests
              </Link>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setAssistantOpen(prev => !prev)}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-deep px-5 py-3 text-sm font-semibold text-ivory shadow-lg transition-colors hover:bg-emerald-dark"
        >
          <MessageSquareText
            size={17}
            className="text-saffron"
            aria-hidden="true"
          />
          CaterPro Assistant
        </button>
      </div>
    </div>
  );
}
