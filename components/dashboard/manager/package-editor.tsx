"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type ReactNode, type FormEvent } from "react";
import { apiRequest } from "@/lib/api";
import { useDashboardData } from "@/lib/use-dashboard-data";
import { ApiErrorState, LoadingState } from "@/components/ui/async-states";
import { Button, Input } from "@/components/ui";
import { managerPackagesPath } from "@/components/dashboard/manager/package-list";
import type { CateringCategory } from "@/types/catalog";
import {
  emptyMenuItem, packageFormValues, packagePayload, validatePackage,
  type ManagerMenuItem, type ManagerPackage, type PackageFormValues,
} from "@/types/dashboard/manager-package";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink">{label}</label>
      {children}
      {error && <p id={id + "-error"} className="text-sm text-red-700">{error}</p>}
    </div>
  );
}

export function ManagerPackageEditor({ id }: { id?: string }) {
  return id ? <EditPackageLoader id={id} /> : <PackageEditorForm />;
}

function EditPackageLoader({ id }: { id: string }) {
  const result = useDashboardData<{ package: ManagerPackage }>(`/api/manager/packages/${encodeURIComponent(id)}`);
  if (result.loading) return <LoadingState message="Loading package..." />;
  if (result.error) return <ApiErrorState message={result.error} onRetry={result.reload} />;
  if (!result.data) return null;
  if (result.data.package.status === "archived") {
    return <p className="text-ink-secondary">Archived packages cannot be edited. <Link href={managerPackagesPath} className="underline">Back to packages</Link></p>;
  }
  return <PackageEditorForm id={id} initial={result.data.package} />;
}

function PackageEditorForm({ id, initial }: { id?: string; initial?: ManagerPackage }) {
  const router = useRouter();
  const categories = useDashboardData<{ items: CateringCategory[] }>("/api/categories");
  const [values, setValues] = useState<PackageFormValues>(() => packageFormValues(initial));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const sending = useRef(false);

  function update(field: Exclude<keyof PackageFormValues, "menuItems">, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
  }

  function updateMenu(index: number, field: keyof ManagerMenuItem, value: string) {
    setValues((previous) => ({
      ...previous,
      menuItems: previous.menuItems.map((item, position) => position === index ? { ...item, [field]: value } : item),
    }));
  }

  function addMenu() {
    setValues((previous) => ({ ...previous, menuItems: [...previous.menuItems, emptyMenuItem()] }));
  }

  function removeMenu(index: number) {
    setValues((previous) => ({ ...previous, menuItems: previous.menuItems.filter((_, position) => position !== index) }));
    setErrors({});
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const nextErrors = validatePackage(values);
    setErrors(nextErrors);
    setMessage("");
    if (Object.keys(nextErrors).length) return;
    sending.current = true;
    setSaving(true);
    try {
      await apiRequest(id ? `/api/manager/packages/${encodeURIComponent(id)}` : "/api/manager/packages", {
        method: id ? "PUT" : "POST", body: packagePayload(values),
      });
      router.push(managerPackagesPath);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save the package.");
    } finally {
      sending.current = false;
      setSaving(false);
    }
  }

  function fieldProps(field: string) {
    return { "aria-invalid": !!errors[field], "aria-describedby": errors[field] ? field + "-error" : undefined };
  }

  return (
    <>
      <Link href={managerPackagesPath} className="mb-4 inline-block text-sm font-semibold text-emerald-deep hover:underline">← My packages</Link>
      <h1 className="text-3xl font-medium text-emerald-deep sm:text-4xl">{id ? "Edit package" : "Create package"}</h1>
      <p className="mt-2 text-sm text-ink-secondary">Add package details and its menu items below.</p>
      <form noValidate onSubmit={submit} className="mt-7 grid max-w-4xl gap-6">
        <section className="grid gap-5 rounded-2xl border border-dashboard-line bg-dashboard-surface p-5 sm:p-7">
          <h2 className="text-2xl font-medium text-emerald-deep">Package information</h2>
          <Field id="name" label="Package name" error={errors.name}>
            <Input id="name" value={values.name} onChange={(e) => update("name", e.target.value)} maxLength={120} {...fieldProps("name")} />
          </Field>
          <Field id="description" label="Description" error={errors.description}>
            <textarea id="description" className="ui-input" rows={4} maxLength={3000} value={values.description} onChange={(e) => update("description", e.target.value)} {...fieldProps("description")} />
          </Field>
          <Field id="categoryId" label="Catering category" error={errors.categoryId}>
            {categories.loading ? <p className="text-sm text-ink-secondary">Loading categories...</p> :
              categories.error ? <ApiErrorState message={categories.error} onRetry={categories.reload} /> : (
                <select id="categoryId" className="ui-input" value={values.categoryId} onChange={(e) => update("categoryId", e.target.value)} {...fieldProps("categoryId")}>
                  <option value="">Select a category</option>
                  {categories.data?.items.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}
                </select>
              )}
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="pricePerPerson" label="Price per person (BDT)" error={errors.pricePerPerson}>
              <Input id="pricePerPerson" type="number" min="0.01" step="any" value={values.pricePerPerson} onChange={(e) => update("pricePerPerson", e.target.value)} {...fieldProps("pricePerPerson")} />
            </Field>
            <Field id="minimumGuests" label="Minimum guests" error={errors.minimumGuests}>
              <Input id="minimumGuests" type="number" min="1" max="10000" step="1" value={values.minimumGuests} onChange={(e) => update("minimumGuests", e.target.value)} {...fieldProps("minimumGuests")} />
            </Field>
          </div>
          <Field id="imageUrl" label="Package image URL" error={errors.imageUrl}>
            <Input id="imageUrl" type="url" placeholder="https://..." value={values.imageUrl} onChange={(e) => update("imageUrl", e.target.value)} {...fieldProps("imageUrl")} />
          </Field>
          <Field id="additionalInfo" label="Additional information (optional)" error={errors.additionalInfo}>
            <textarea id="additionalInfo" className="ui-input" rows={3} maxLength={2000} value={values.additionalInfo} onChange={(e) => update("additionalInfo", e.target.value)} {...fieldProps("additionalInfo")} />
          </Field>
        </section>
        <section className="grid gap-4 rounded-2xl border border-dashboard-line bg-dashboard-surface p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-medium text-emerald-deep">Menu items</h2>
            <Button variant="secondary" onClick={addMenu} disabled={values.menuItems.length >= 60}>Add menu item</Button>
          </div>
          {errors.menuItems && <p className="text-sm text-red-700">{errors.menuItems}</p>}
          {values.menuItems.map((item, index) => (
            <div key={index} className="grid gap-4 rounded-xl border border-dashboard-line p-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-emerald-deep">Item {index + 1}</h3>
                <button type="button" onClick={() => removeMenu(index)} className="text-sm font-semibold text-red-700 hover:underline">Remove</button>
              </div>
              {([
                ["name", "Item name", 100], ["category", "Item category", 50],
                ["description", "Description", 500], ["imageUrl", "Image URL (optional)", undefined],
              ] as const).map(([field, label, maxLength]) => {
                const fieldId = `menu-${index}-${field}`;
                return (
                  <Field key={field} id={fieldId} label={label} error={errors[fieldId]}>
                    <Input id={fieldId} value={item[field] || ""} maxLength={maxLength} onChange={(e) => updateMenu(index, field, e.target.value)} {...fieldProps(fieldId)} />
                  </Field>
                );
              })}
            </div>
          ))}
        </section>
        {Object.keys(errors).length > 0 && <p role="alert" className="text-sm text-red-700">Please correct the highlighted fields.</p>}
        {message && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{message}</p>}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" loading={saving} loadingText="Saving...">Save package</Button>
          <Link href={managerPackagesPath} className="ui-button ui-button--secondary">Cancel</Link>
        </div>
      </form>
    </>
  );
}
