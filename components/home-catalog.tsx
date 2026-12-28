"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import weddingImage from "@/app/public/assets/pkg_wedding_feast_1798204115816.jpg";
import corporateImage from "@/app/public/assets/pkg_corporate_dining_1798204116290.jpg";
import birthdayImage from "@/app/public/assets/pkg_birthday_soiree_1798204117806.jpg";
import outdoorImage from "@/app/public/assets/pkg_outdoor_bbq_1798204118287.jpg";
import familyImage from "@/app/public/assets/pkg_family_gathering_1798204118536.jpg";
import defaultImage from "@/app/public/assets/hero_catering_banquet_1798204116018.jpg";
import { Container } from "@/components/ui";
import { ApiErrorState, EmptyState } from "@/components/ui/async-states";
import { useHomeData } from "@/lib/use-home-data";
import { type CateringCategory, isWebImage } from "@/types/catalog";

function categoryPhoto(name: string) {
  const photos = [
    { word: "wedding", image: weddingImage },
    { word: "corporate", image: corporateImage },
    { word: "birthday", image: birthdayImage },
    { word: "outdoor", image: outdoorImage },
    { word: "family", image: familyImage },
  ];
  return photos.find((photo) => name.toLowerCase().includes(photo.word))?.image || defaultImage;
}

export default function HomeCatalog() {
  const { data, retry } = useHomeData<CateringCategory>("/api/categories?sort=popular");

  return (
    <section className="pb-20 pt-16 sm:pb-28 sm:pt-20">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className="text-sm font-semibold text-saffron-dark">Catering styles</p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.02em] text-emerald-deep sm:text-4xl lg:text-5xl">
              From holud courtyards to boardroom lunches
            </h2>
          </div>
          <Link href="/packages" className="inline-flex items-center gap-2 font-semibold text-emerald-deep hover:underline">
            Explore catalog <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        {data.state === "loading" && (
          <div role="status" aria-label="Loading catering styles" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 5 }, (_, index) => (
              <div key={index} className="h-64 animate-pulse rounded-lg bg-sage-soft motion-reduce:animate-none" />
            ))}
          </div>
        )}
        {data.state === "error" && <ApiErrorState message="Catering styles could not be loaded." onRetry={retry} />}
        {data.state === "success" && (data.items.length === 0 ? (
          <EmptyState title="No catering styles yet" message="Active catering categories will appear here." />
        ) : (
          <div className={data.items.length === 5 ? "grid gap-4 sm:grid-cols-2 lg:h-[560px] lg:grid-cols-4 lg:grid-rows-2" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
            {data.items.map((category, index) => {
              const featured = index === 0 && data.items.length === 5;
              return (
                <Link
                  key={category._id}
                  href={"/packages?category=" + encodeURIComponent(category._id)}
                  className={`group relative isolate flex min-h-64 items-end overflow-hidden rounded-lg bg-emerald-dark text-ivory lg:min-h-0 ${featured ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""}`}
                >
                  <Image
                    src={isWebImage(category.imageUrl) ? category.imageUrl : categoryPhoto(category.name)}
                    alt=""
                    fill
                    unoptimized={isWebImage(category.imageUrl)}
                    sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                    className="-z-20 object-cover object-center transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald-dark/95 via-emerald-dark/30 to-transparent" />
                  <div className={featured ? "w-full p-6 sm:p-8" : "w-full p-5 sm:p-6"}>
                    <p className="text-sm font-medium text-saffron">
                      {category.packageCount ?? 0} {category.packageCount === 1 ? "menu" : "menus"}
                    </p>
                    <div className="mt-2 flex items-end justify-between gap-3">
                      <h3 className={featured ? "text-4xl font-medium sm:text-5xl" : "text-2xl font-medium sm:text-3xl"}>{category.name}</h3>
                      <ArrowUpRight className="shrink-0 text-saffron" size={24} aria-hidden="true" />
                    </div>
                    {featured && category.description && <p className="mt-3 max-w-lg text-sm leading-6 text-ivory/90 sm:text-base">{category.description}</p>}
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </Container>
    </section>
  );
}
