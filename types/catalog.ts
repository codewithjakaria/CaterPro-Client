export type CateringCategory = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string | null;
  packageCount?: number;
};

export type MenuItem = {
  name: string;
  description?: string;
  category?: string;
};

export type CateringPackage = {
  _id: string;
  name: string;
  description: string;
  imageUrl?: string | null;
  pricePerPerson: number;
  minimumGuests: number;
  categoryName?: string;
  businessName?: string | null;
  menuItems?: MenuItem[];
  additionalInfo?: string;
};

export function formatPrice(price: number) {
  return "৳" + price.toLocaleString("en-BD");
}

export function isWebImage(url?: string | null): url is string {
  return typeof url === "string" && /^https?:\/\//i.test(url);
}
