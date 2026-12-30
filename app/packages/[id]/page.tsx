import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui';
import BookingForm from '@/components/forms/booking-form';
import { ApiError, apiRequest } from '@/lib/api';
import { type CateringPackage, formatPrice, isWebImage } from '@/types/catalog';

type Business = {
  name: string;
  description?: string | null;
  address?: string | null;
};
type PackageDetails = { package: CateringPackage; business: Business | null };

type MenuEntry = string | { name?: string; description?: string | null };

function normalizeMenuItem(menu: MenuEntry, index: number) {
  if (typeof menu === 'object' && menu !== null) {
    return {
      key: `${menu.name || 'item'}-${index}`,
      name: menu.name || `Item ${index + 1}`,
      description: menu.description || undefined,
    };
  }
  const text = String(menu ?? '').trim() || `Item ${index + 1}`;
  return {
    key: `${text}-${index}`,
    name: text,
    description: undefined,
  };
}

export default async function PackageDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let details: PackageDetails | null = null;

  try {
    details = await apiRequest<PackageDetails>(
      '/api/packages/' + encodeURIComponent(id),
      {
        cache: 'no-store',
      },
    );
  } catch (error) {
    if (
      error instanceof ApiError &&
      (error.status === 404 || error.status === 400)
    ) {
      notFound();
    }
  }

  if (!details?.package) {
    return (
      <Container className="py-20">
        <div className="mx-auto max-w-lg rounded-3xl border border-dashboard-line bg-ivory p-8 text-center">
          <h1 className="font-display text-3xl font-semibold text-emerald-deep">
            Package details are unavailable
          </h1>
          <p className="mt-3 text-sm text-ink-secondary">
            Please try again when the server is reachable.
          </p>
          <Link
            href="/packages"
            className="ui-button ui-button--secondary mt-6"
          >
            Back to packages
          </Link>
        </div>
      </Container>
    );
  }

  const { package: item, business } = details;
  const menuList = Array.isArray(item.menuItems) ? item.menuItems : [];
  const menuCount = menuList.length;

  return (
    <main className="bg-ivory-surface/40 pb-20 pt-8 sm:pt-12">
      <Container>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-deep hover:underline"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All packages
          </Link>
          <span className="rounded-full bg-saffron/15 px-3 py-1 text-xs font-semibold text-saffron-dark">
            {item.categoryName || 'Catering'}
          </span>
        </div>

        <div className="flex flex-col gap-5 border-b border-dashboard-line pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            {business?.name && (
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-saffron-dark">
                {business.name}
              </p>
            )}
            <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-emerald-deep sm:text-5xl">
              {item.name}
            </h1>
            <p className="mt-3 text-base leading-7 text-ink-secondary">
              {item.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-6 rounded-2xl border border-dashboard-line bg-ivory px-5 py-4">
            <div>
              <p className="text-xs text-dashboard-muted">Price per person</p>
              <p className="mt-0.5 font-display text-2xl font-semibold text-emerald-deep">
                {formatPrice(item.pricePerPerson)}
              </p>
            </div>
            <div className="h-9 w-px bg-dashboard-line" aria-hidden="true" />
            <div>
              <p className="text-xs text-dashboard-muted">Minimum guests</p>
              <p className="mt-0.5 font-display text-2xl font-semibold text-emerald-deep">
                {item.minimumGuests}
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-7 aspect-[16/9] max-h-[460px] w-full overflow-hidden rounded-3xl border border-dashboard-line bg-sage-soft shadow-[0_2px_12px_rgba(15,61,46,0.06)]">
          {isWebImage(item.imageUrl) ? (
            <Image
              src={item.imageUrl}
              alt={item.name}
              fill
              unoptimized
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover object-center"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-dashboard-muted">
              No image available
            </div>
          )}
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-dashboard-line bg-ivory p-4">
                <Users
                  size={18}
                  className="text-saffron-dark"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs text-dashboard-muted">Min Group</p>
                <p className="font-semibold text-emerald-deep">
                  {item.minimumGuests} guests
                </p>
              </div>
              <div className="rounded-2xl border border-dashboard-line bg-ivory p-4">
                <UtensilsCrossed
                  size={18}
                  className="text-saffron-dark"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs text-dashboard-muted">Menu Spread</p>
                <p className="font-semibold text-emerald-deep">
                  {menuCount} dishes
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-dashboard-line bg-ivory p-4 sm:col-span-1">
                <ShieldCheck
                  size={18}
                  className="text-saffron-dark"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs text-dashboard-muted">Payment</p>
                <p className="font-semibold text-emerald-deep">0 BDT upfront</p>
              </div>
            </div>

            {menuCount > 0 && (
              <section className="rounded-3xl border border-dashboard-line bg-ivory p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-dashboard-line pb-4">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-emerald-deep">
                      Banquet Menu
                    </h2>
                    <p className="mt-0.5 text-xs text-dashboard-muted">
                      {menuCount} curated items ·{' '}
                      {formatPrice(item.pricePerPerson)} per guest
                    </p>
                  </div>
                  <Sparkles
                    size={18}
                    className="text-saffron-dark"
                    aria-hidden="true"
                  />
                </div>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {menuList.map((menu, index) => {
                    const entry = normalizeMenuItem(menu as MenuEntry, index);
                    return (
                      <li
                        key={entry.key}
                        className="flex items-start gap-3 rounded-2xl border border-dashboard-line/80 bg-ivory-surface/70 p-4"
                      >
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-deep/10 text-[11px] font-semibold text-emerald-deep">
                          {index + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-emerald-deep">
                            {entry.name}
                          </p>
                          {entry.description && (
                            <p className="mt-1 text-xs leading-5 text-ink-secondary">
                              {entry.description}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {item.additionalInfo && (
              <section className="rounded-3xl border border-dashboard-line bg-ivory p-6 sm:p-7">
                <h2 className="font-display text-xl font-semibold text-emerald-deep">
                  What&apos;s Included
                </h2>
                <p className="mt-2.5 text-sm leading-7 text-ink-secondary">
                  {item.additionalInfo}
                </p>
              </section>
            )}

            {business && (
              <section className="rounded-3xl border border-dashboard-line bg-ivory p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-saffron-dark">
                  Catering Partner
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-emerald-deep">
                  {business.name}
                </h2>
                {business.description && (
                  <p className="mt-2 text-sm leading-6 text-ink-secondary">
                    {business.description}
                  </p>
                )}
                {business.address && (
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-dashboard-muted">
                    <MapPin size={14} aria-hidden="true" />
                    {business.address}
                  </p>
                )}
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-3xl border border-dashboard-line bg-ivory p-6 shadow-[0_8px_28px_rgba(15,61,46,0.08)] sm:p-7">
              <div className="flex items-baseline justify-between border-b border-dashboard-line pb-4">
                <div>
                  <p className="font-display text-2xl font-semibold text-emerald-deep">
                    {formatPrice(item.pricePerPerson)}
                  </p>
                  <p className="text-xs text-dashboard-muted">
                    Fixed rate per guest
                  </p>
                </div>
                <span className="rounded-full bg-emerald-deep/10 px-3 py-1 text-xs font-semibold text-emerald-deep">
                  Min {item.minimumGuests} guests
                </span>
              </div>

              <div className="mt-5">
                <BookingForm
                  packageId={item._id}
                  minimumGuests={item.minimumGuests}
                  pricePerPerson={item.pricePerPerson}
                />
              </div>

              <p className="mt-4 flex items-center gap-2 rounded-xl bg-sage-soft/60 px-3.5 py-2.5 text-xs text-ink-secondary">
                <ShieldCheck
                  size={15}
                  className="shrink-0 text-emerald-deep"
                  aria-hidden="true"
                />
                Pay after your event — no advance deposit charged today.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </main>
  );
}
