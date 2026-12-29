import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, UtensilsCrossed } from "lucide-react";
import SavedPackageButton from "@/components/packages/saved-package-button";
import { type CateringPackage, isWebImage } from "@/types/catalog";

export default function PackageCard({ item }: { item: CateringPackage }) {
  const courses = new Set(item.menuItems?.map((menu) => menu.category).filter(Boolean)).size;

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sage-soft">
        {isWebImage(item.imageUrl) ? (
          <Image src={item.imageUrl} alt="" fill unoptimized sizes="(min-width: 1280px) 25vw, (min-width: 768px) 40vw, 100vw" className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
        ) : (
          <div className="grid h-full place-items-center text-emerald-mid"><UtensilsCrossed size={32} aria-hidden="true" /></div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-1 bg-gradient-to-t from-emerald-dark/90 via-emerald-dark/55 to-transparent px-4 pb-3 pt-10 text-ivory">
          <span className="text-sm font-medium">{item.businessName || "Catering partner"}</span>
          <span className="font-mono text-sm font-medium text-saffron">{item.pricePerPerson.toLocaleString("en-BD")} BDT/head</span>
        </div>
        <SavedPackageButton id={item._id} name={item.name} />
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-sm leading-5 text-ink-muted">
          {item.categoryName || "Catering"} · Min {item.minimumGuests} guests{courses > 0 && <> · {courses} {courses === 1 ? "course" : "courses"}</>}
        </p>
        <h3 className="mt-2 min-h-16 line-clamp-2 text-[1.4rem] font-medium leading-7 text-ink">{item.name}</h3>
        <p className="mt-2 min-h-12 line-clamp-2 text-sm leading-6 text-ink-secondary">{item.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-sage pt-4">
          <p className="text-xs text-ink-muted">Fixed BDT pricing · 0 upfront</p>
          <Link href={"/packages/" + encodeURIComponent(item._id)} aria-label={`View menu for ${item.name}`} className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-deep hover:underline">
            View menu <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
