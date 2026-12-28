"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import weddingImage from "@/app/public/assets/pkg_wedding_feast_1798204115816.jpg";
import corporateImage from "@/app/public/assets/pkg_corporate_dining_1798204116290.jpg";
import birthdayImage from "@/app/public/assets/pkg_birthday_soiree_1798204117806.jpg";
import outdoorImage from "@/app/public/assets/pkg_outdoor_bbq_1798204118287.jpg";
import familyImage from "@/app/public/assets/pkg_family_gathering_1798204118536.jpg";
import { apiRequest } from "@/lib/api";
import { Container } from "@/components/ui";

type Category = { _id: string; name: string; slug: string };
type Style = { name: string; image: StaticImageData; description?: string };

export const cateringStyles: Style[] = [
  {
    name: "Wedding",
    image: weddingImage,
    description: "Royal kacchi banquets, copper-vessel service, and grand holud & reception spreads.",
  },
  { name: "Corporate", image: corporateImage },
  { name: "Birthday", image: birthdayImage },
  { name: "Outdoor", image: outdoorImage },
  { name: "Family", image: familyImage },
];

function matchingCategory(name: string, categories: Category[]) {
  return categories.find((category) =>
    category.name.toLowerCase().replace(/ catering$/, "").trim() === name.toLowerCase()
  );
}

export default function HomeCatalog() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadCounts() {
      try {
        const result = await apiRequest<{ items: Category[] }>("/api/categories", {
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        setCategories(result.items);
        const totals = await Promise.all(cateringStyles.map(async (style) => {
          const category = matchingCategory(style.name, result.items);
          if (!category) return null;
          try {
            const query = new URLSearchParams({ category: category._id, limit: "1" });
            const packages = await apiRequest<{ pagination: { total: number } }>(
              "/api/packages?" + query.toString(),
              { signal: controller.signal },
            );
            return [style.name, packages.pagination.total] as const;
          } catch {
            return null;
          }
        }));
        if (!controller.signal.aborted) {
          setCounts(Object.fromEntries(totals.filter((entry) => entry !== null)));
        }
      } catch {
        // The editorial links remain usable when the server is offline.
      }
    }

    void loadCounts();
    return () => controller.abort();
  }, []);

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
        <div className="grid gap-4 sm:grid-cols-2 lg:h-[560px] lg:grid-cols-4 lg:grid-rows-2">
          {cateringStyles.map((style, index) => {
            const category = matchingCategory(style.name, categories);
            const query = new URLSearchParams({ category: category?.slug || style.name.toLowerCase() });
            const count = counts[style.name];
            return (
              <Link
                key={style.name}
                href={"/packages?" + query.toString()}
                className={`group relative isolate flex min-h-64 items-end overflow-hidden rounded-lg bg-emerald-dark text-ivory lg:min-h-0 ${index === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""}`}
              >
                <Image
                  src={style.image}
                  alt=""
                  fill
                  sizes={index === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald-dark/95 via-emerald-dark/30 to-transparent" />
                <div className={`w-full ${index === 0 ? "p-6 sm:p-8" : "p-5 sm:p-6"}`}>
                  <p className="text-sm font-medium text-saffron">
                    {count === undefined ? "Explore menus" : `${count} ${count === 1 ? "menu" : "menus"}`}
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <h3 className={index === 0 ? "text-4xl font-medium sm:text-5xl" : "text-2xl font-medium sm:text-3xl"}>
                      {style.name}
                    </h3>
                    <ArrowUpRight className="shrink-0 text-saffron" size={24} aria-hidden="true" />
                  </div>
                  {style.description && (
                    <p className="mt-3 max-w-lg text-sm leading-6 text-ivory/90 sm:text-base">{style.description}</p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
