import Image from 'next/image';
import Link from 'next/link';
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
      { cache: 'no-store' },
    );
  } catch (error) {
    if (
      error instanceof ApiError &&
      (error.status === 404 || error.status === 400)
    )
      notFound();
  }

  if (!details) {
    return (
      <Container className="py-20">
        <h1 className="text-3xl font-medium">
          Package details are unavailable
        </h1>
        <p className="mt-3 text-ink-secondary">
          Please try again when the server is reachable.
        </p>
        <Link href="/packages" className="ui-button ui-button--secondary mt-5">
          Back to packages
        </Link>
      </Container>
    );
  }

  const { package: item, business } = details;
  return (
    <main>
      <Container className="py-12 sm:py-16">
        <Link
          href="/packages"
          className="text-sm font-semibold text-emerald-deep hover:underline"
        >
          ← All packages
        </Link>
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sage-soft">
            {isWebImage(item.imageUrl) && (
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                unoptimized
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center"
              />
            )}
          </div>
          <div>
            <p className="text-sm font-semibold text-saffron-dark">
              {item.categoryName || 'Catering'}
            </p>
            <h1 className="mt-2 text-4xl font-medium text-emerald-deep sm:text-5xl">
              {item.name}
            </h1>
            <p className="mt-4 leading-7 text-ink-secondary">
              {item.description}
            </p>
            <p className="mt-5 font-semibold text-emerald-deep">
              {formatPrice(item.pricePerPerson)} / person
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Minimum {item.minimumGuests} guests
            </p>
            {business && (
              <div className="mt-6 border-t border-sage pt-5">
                <h2 className="text-2xl font-medium">Catering partner</h2>
                <p className="mt-2 font-semibold">{business.name}</p>
                {business.description && (
                  <p className="mt-1 text-ink-secondary">
                    {business.description}
                  </p>
                )}
                {business.address && (
                  <p className="mt-1 text-sm text-ink-muted">
                    {business.address}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
        {!!item.menuItems?.length && (
          <section className="mt-12">
            <h2 className="text-3xl font-medium text-emerald-deep">
              Menu items
            </h2>
            <ul className="mt-4 divide-y divide-sage border-y border-sage">
              {item.menuItems.map((menu, index) => {
                const isObject = typeof menu === 'object' && menu !== null;
                const name = isObject ? menu.name : String(menu);
                const description = isObject ? menu.description : undefined;

                return (
                  <li key={`${name}-${index}`} className="py-4">
                    <p className="font-semibold">{name}</p>
                    {description && (
                      <p className="mt-1 text-sm text-ink-secondary">
                        {description}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        <BookingForm packageId={item._id} minimumGuests={item.minimumGuests} />
      </Container>
    </main>
  );
}
