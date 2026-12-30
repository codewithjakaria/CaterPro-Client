'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import weddingImage from '@/app/public/assets/pkg_wedding_feast_1798204115816.jpg';
import corporateImage from '@/app/public/assets/pkg_corporate_dining_1798204116290.jpg';
import birthdayImage from '@/app/public/assets/pkg_birthday_soiree_1798204117806.jpg';
import outdoorImage from '@/app/public/assets/pkg_outdoor_bbq_1798204118287.jpg';
import familyImage from '@/app/public/assets/pkg_family_gathering_1798204118536.jpg';
import defaultImage from '@/app/public/assets/hero_catering_banquet_1798204116018.jpg';
import { Container } from '@/components/ui';
import { ApiErrorState, EmptyState } from '@/components/ui/async-states';
import { useHomeData } from '@/lib/use-home-data';
import { type CateringCategory, isWebImage } from '@/types/catalog';

function categoryPhoto(name: string): StaticImageData {
  const photos: Array<{ word: string; image: StaticImageData }> = [
    { word: 'wedding', image: weddingImage },
    { word: 'corporate', image: corporateImage },
    { word: 'birthday', image: birthdayImage },
    { word: 'outdoor', image: outdoorImage },
    { word: 'family', image: familyImage },
  ];
  return (
    photos.find(photo => name.toLowerCase().includes(photo.word))?.image ||
    defaultImage
  );
}

function CategoryGridCard({
  category,
  featured,
}: {
  category: CateringCategory;
  featured: boolean;
}) {
  const fallback = categoryPhoto(category.name);
  const initialSrc: string | StaticImageData = isWebImage(category.imageUrl)
    ? category.imageUrl!
    : fallback;

  const [imgSrc, setImgSrc] = useState<string | StaticImageData>(initialSrc);
  const isRemote = typeof imgSrc === 'string';
  const count = category.packageCount ?? 0;

  return (
    <Link
      href={'/packages?category=' + encodeURIComponent(category._id)}
      className={`group relative isolate flex min-h-64 items-end overflow-hidden rounded-3xl border border-dashboard-line bg-emerald-dark text-ivory shadow-[0_6px_24px_rgba(15,61,46,0.08)] lg:min-h-0 ${
        featured ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''
      }`}
    >
      <Image
        src={imgSrc}
        alt={category.name}
        fill
        unoptimized={isRemote}
        onError={() => setImgSrc(fallback)}
        sizes={
          featured
            ? '(min-width: 1024px) 50vw, 100vw'
            : '(min-width: 1024px) 25vw, 50vw'
        }
        className="-z-20 object-cover object-center transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald-dark/95 via-emerald-dark/35 to-transparent"
      />
      <div className={featured ? 'w-full p-6 sm:p-8' : 'w-full p-5 sm:p-6'}>
        <p className="text-sm font-medium text-saffron">
          {count} {count === 1 ? 'menu' : 'menus'}
        </p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <h3
            className={
              featured
                ? 'font-display text-4xl font-semibold sm:text-5xl'
                : 'font-display text-2xl font-semibold sm:text-3xl'
            }
          >
            {category.name}
          </h3>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ivory/10 text-saffron backdrop-blur-sm transition-colors group-hover:bg-saffron group-hover:text-emerald-dark">
            <ArrowUpRight size={20} aria-hidden="true" />
          </span>
        </div>
        {featured && category.description && (
          <p className="mt-3 max-w-lg text-sm leading-6 text-ivory/90 sm:text-base">
            {category.description}
          </p>
        )}
      </div>
    </Link>
  );
}

export default function HomeCatalog() {
  const { data, retry } = useHomeData<CateringCategory>(
    '/api/categories?sort=popular',
  );
  const items = data.state === 'success' ? data.items : [];
  const useFeaturedGrid = items.length >= 5;

  return (
    <section className="pb-20 pt-16 sm:pb-28 sm:pt-20">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron-dark">
              By Occasion
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-emerald-deep sm:text-4xl lg:text-5xl">
              From holud courtyards to boardroom lunches
            </h2>
          </div>
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 font-semibold text-emerald-deep hover:underline"
          >
            Explore catalog <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>

        {data.state === 'loading' && (
          <div
            role="status"
            aria-label="Loading catering styles"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-3xl bg-sage-soft motion-reduce:animate-none"
              />
            ))}
          </div>
        )}

        {data.state === 'error' && (
          <ApiErrorState
            message="Catering styles could not be loaded."
            onRetry={retry}
          />
        )}

        {data.state === 'success' &&
          (items.length === 0 ? (
            <EmptyState
              title="No catering styles yet"
              message="Active catering categories will appear here."
            />
          ) : (
            <div
              className={
                useFeaturedGrid
                  ? 'grid gap-4 sm:grid-cols-2 lg:h-[560px] lg:grid-cols-4 lg:grid-rows-2'
                  : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
              }
            >
              {items
                .slice(0, useFeaturedGrid ? 5 : items.length)
                .map((category, index) => (
                  <CategoryGridCard
                    key={category._id}
                    category={category}
                    featured={index === 0 && useFeaturedGrid}
                  />
                ))}
            </div>
          ))}
      </Container>
    </section>
  );
}
