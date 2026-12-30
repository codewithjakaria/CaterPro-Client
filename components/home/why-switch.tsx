'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import firniImage from '@/app/public/assets/hero_catering_banquet_1798204116018.jpg';
import { Container } from '@/components/ui';

const PILLARS = [
  {
    number: '01',
    title: 'Published per-guest rates',
    description:
      'No vague quotes over WhatsApp or surprise fuel surcharges after the reception. Every menu shows one fixed BDT price per plate.',
  },
  {
    number: '02',
    title: 'Zero advance required',
    description:
      'Reserve your date for a walima, corporate summit, or home dawat with 0 BDT upfront. Payment only opens after the kitchen completes service.',
  },
  {
    number: '03',
    title: 'Vetted Bangladeshi kitchens',
    description:
      'Every house is reviewed for food hygiene, steward-to-guest ratios, copper-vessel presentation, and on-time arrival before appearing here.',
  },
  {
    number: '04',
    title: 'One calm workspace from inquiry to receipt',
    description:
      'Keep your locked menu snapshot, special spice notes, preparation updates, and printable PDF quotation in one place.',
  },
] as const;

export default function WhySwitchSection({
  imageSrc,
  caption = 'Chilled terracotta firni, Bogra mishti doi, and spiced mint borhani served with every traditional dawat booking.',
}: {
  imageSrc?: string;
  caption?: string;
}) {
  const [imgSrc, setImgSrc] = useState<string | StaticImageData>(
    imageSrc || firniImage,
  );
  const isRemote = typeof imgSrc === 'string';

  return (
    <section className="relative overflow-hidden bg-emerald-dark py-20 text-ivory sm:py-28">
      <Container>
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Large Editorial Image */}
          <div className="lg:col-span-6">
            <div className="group relative h-[480px] w-full overflow-hidden rounded-[28px] border border-ivory/15 bg-emerald-deep shadow-[0_24px_60px_rgba(0,0,0,0.38)] sm:h-[600px] lg:h-full lg:min-h-[700px]">
              <Image
                src={imgSrc}
                alt={caption}
                fill
                unoptimized={isRemote}
                onError={() => setImgSrc(firniImage)}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071e16]/90 via-[#071e16]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8">
                <span className="inline-block rounded-full border border-saffron/40 bg-emerald-dark/80 px-3 py-1 text-[11px] font-medium tracking-wider text-saffron backdrop-blur-sm">
                  Signature Service
                </span>
                <p className="mt-3 max-w-md text-sm leading-6 text-ivory/90">
                  {caption}
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Copy + 01-04 Pillars */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
              Why hosts switch to us
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-ivory sm:text-5xl lg:text-[3.4rem]">
              Catering in Bangladesh shouldn&apos;t feel like a{' '}
              <span className="italic font-normal text-saffron">
                gamble on the wedding night.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ivory/80 sm:text-base">
              Most families still book caterers from forwarded PDFs and hand
              over half the fee months before tasting the kacchi. We built a
              quieter, more accountable standard.
            </p>

            <div className="mt-8 divide-y divide-ivory/15 border-y border-ivory/15">
              {PILLARS.map(item => (
                <div
                  key={item.number}
                  className="grid gap-2.5 py-5 sm:grid-cols-12 sm:items-start sm:gap-5"
                >
                  <div className="flex items-baseline gap-3.5 sm:col-span-5">
                    <span className="font-mono text-xs font-semibold text-saffron">
                      {item.number}
                    </span>
                    <h3 className="font-display text-lg font-semibold leading-snug text-ivory sm:text-xl">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-6 text-ivory/75 sm:col-span-7">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
