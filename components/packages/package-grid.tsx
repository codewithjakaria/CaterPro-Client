import PackageCard from "@/components/packages/package-card";
import type { CateringPackage } from "@/types/catalog";

export default function PackageGrid({ items, catalog = false }: { items: CateringPackage[]; catalog?: boolean }) {
  return (
    <div className={catalog ? "grid items-stretch gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3" : "grid items-stretch gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3"}>
      {items.map((item) => <PackageCard key={item._id} item={item} />)}
    </div>
  );
}
