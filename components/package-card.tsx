import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, UtensilsCrossed } from "lucide-react";
import { type CateringPackage, formatPrice, isWebImage } from "@/types/catalog";

export default function PackageCard({ item }: { item: CateringPackage }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sage-soft">
        {isWebImage(item.imageUrl) ? (
          <Image src={item.imageUrl} alt="" fill unoptimized sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
        ) : (
          <div className="grid h-full place-items-center text-emerald-mid"><UtensilsCrossed size={32} aria-hidden="true" /></div>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <p className="line-clamp-1 text-sm text-ink-muted">
          {item.categoryName || "Catering"} · Min {item.minimumGuests} guests
        </p>
        <h3 className="mt-2 min-h-16 line-clamp-2 text-2xl font-medium leading-8 text-emerald-deep">{item.name}</h3>
        <p className="mt-2 min-h-12 line-clamp-2 text-sm leading-6 text-ink-secondary">{item.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-sage pt-4">
          <p className="font-semibold text-emerald-deep">{formatPrice(item.pricePerPerson)} / person</p>
          <Link href={"/packages/" + encodeURIComponent(item._id)} aria-label={`View details for ${item.name}`} className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-deep hover:underline">
            View details <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
