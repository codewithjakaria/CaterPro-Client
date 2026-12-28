import PackageCard from "@/components/package-card";
import type { CateringPackage } from "@/types/catalog";

export default function PackageGrid({ items }: { items: CateringPackage[] }) {
  return (
    <div className="grid items-stretch gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => <PackageCard key={item._id} item={item} />)}
    </div>
  );
}
