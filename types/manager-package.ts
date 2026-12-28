export type ManagerMenuItem = {
  name: string;
  description: string;
  category: string;
  imageUrl?: string | null;
};

export type ManagerPackage = {
  _id: string;
  name: string;
  description: string;
  categoryId: string;
  categoryName: string;
  imageUrl: string;
  pricePerPerson: number;
  minimumGuests: number;
  menuItems: ManagerMenuItem[];
  additionalInfo?: string;
  status: string;
};

export type PackageFormValues = {
  name: string;
  description: string;
  categoryId: string;
  imageUrl: string;
  pricePerPerson: string;
  minimumGuests: string;
  menuItems: ManagerMenuItem[];
  additionalInfo: string;
};

export function emptyMenuItem(): ManagerMenuItem {
  return { name: "", description: "", category: "", imageUrl: "" };
}

export function packageFormValues(item?: ManagerPackage): PackageFormValues {
  return {
    name: item?.name || "",
    description: item?.description || "",
    categoryId: item?.categoryId || "",
    imageUrl: item?.imageUrl || "",
    pricePerPerson: item ? String(item.pricePerPerson) : "",
    minimumGuests: item ? String(item.minimumGuests) : "",
    menuItems: item?.menuItems?.length ? item.menuItems.map((menu) => ({ ...menu })) : [emptyMenuItem()],
    additionalInfo: item?.additionalInfo || "",
  };
}

function webUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function validatePackage(values: PackageFormValues) {
  const errors: Record<string, string> = {};
  const length = (value: string, min: number, max: number) => {
    const size = value.trim().length;
    return size >= min && size <= max;
  };
  if (!length(values.name, 3, 120)) errors.name = "Enter 3–120 characters.";
  if (!length(values.description, 10, 3000)) errors.description = "Enter 10–3,000 characters.";
  if (!values.categoryId) errors.categoryId = "Select a category.";
  if (!webUrl(values.imageUrl.trim())) errors.imageUrl = "Enter a valid HTTP or HTTPS image URL.";
  const price = Number(values.pricePerPerson);
  if (!Number.isFinite(price) || price <= 0 || price > 10_000_000) errors.pricePerPerson = "Enter a price above 0 and up to 10,000,000.";
  const guests = Number(values.minimumGuests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 10000) errors.minimumGuests = "Enter a whole number from 1 to 10,000.";
  if (values.additionalInfo.trim().length > 2000) errors.additionalInfo = "Keep this under 2,001 characters.";
  if (!values.menuItems.length || values.menuItems.length > 60) errors.menuItems = "Add 1–60 menu items.";
  values.menuItems.forEach((item, index) => {
    const prefix = "menu-" + index + "-";
    if (!length(item.name, 2, 100)) errors[prefix + "name"] = "Enter 2–100 characters.";
    if (!length(item.description, 5, 500)) errors[prefix + "description"] = "Enter 5–500 characters.";
    if (!length(item.category, 2, 50)) errors[prefix + "category"] = "Enter 2–50 characters.";
    if (item.imageUrl?.trim() && !webUrl(item.imageUrl.trim())) errors[prefix + "imageUrl"] = "Enter a valid HTTP or HTTPS URL.";
  });
  return errors;
}

export function packagePayload(values: PackageFormValues) {
  return {
    ...values,
    name: values.name.trim(),
    description: values.description.trim(),
    imageUrl: values.imageUrl.trim(),
    pricePerPerson: Number(values.pricePerPerson),
    minimumGuests: Number(values.minimumGuests),
    additionalInfo: values.additionalInfo.trim(),
    menuItems: values.menuItems.map((item) => ({
      name: item.name.trim(),
      description: item.description.trim(),
      category: item.category.trim(),
      imageUrl: item.imageUrl?.trim() || "",
    })),
  };
}
