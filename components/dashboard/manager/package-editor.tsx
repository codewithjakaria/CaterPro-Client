'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState, type ReactNode, type FormEvent } from 'react';
import { ArrowLeft, Plus, Trash2, UtensilsCrossed } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { useDashboardData } from '@/lib/use-dashboard-data';
import { ApiErrorState, LoadingState } from '@/components/ui/async-states';
import { Button, Input } from '@/components/ui';
import { managerPackagesPath } from '@/components/dashboard/manager/package-list';
import type { CateringCategory } from '@/types/catalog';
import {
  emptyMenuItem,
  packageFormValues,
  packagePayload,
  validatePackage,
  type ManagerMenuItem,
  type ManagerPackage,
  type PackageFormValues,
} from '@/types/dashboard/manager-package';

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-emerald-deep">
        {label}
      </label>
      {children}
      {error && (
        <p id={id + '-error'} className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function ManagerPackageEditor({ id }: { id?: string }) {
  return id ? <EditPackageLoader id={id} /> : <PackageEditorForm />;
}

function EditPackageLoader({ id }: { id: string }) {
  const result = useDashboardData<{ package: ManagerPackage }>(
    `/api/manager/packages/${encodeURIComponent(id)}`,
  );
  if (result.loading) return <LoadingState message="Loading package..." />;
  if (result.error)
    return <ApiErrorState message={result.error} onRetry={result.reload} />;
  if (!result.data) return null;
  if (result.data.package.status === 'archived') {
    return (
      <div className="rounded-2xl border border-dashboard-line bg-ivory-surface p-6 text-sm text-ink-secondary">
        Archived packages cannot be edited.{' '}
        <Link
          href={managerPackagesPath}
          className="font-semibold text-emerald-deep underline"
        >
          Back to packages
        </Link>
      </div>
    );
  }
  return <PackageEditorForm id={id} initial={result.data.package} />;
}

function PackageEditorForm({
  id,
  initial,
}: {
  id?: string;
  initial?: ManagerPackage;
}) {
  const router = useRouter();
  const categories = useDashboardData<{ items: CateringCategory[] }>(
    '/api/categories',
  );
  const [values, setValues] = useState<PackageFormValues>(() =>
    packageFormValues(initial),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const sending = useRef(false);

  function update(
    field: Exclude<keyof PackageFormValues, 'menuItems'>,
    value: string,
  ) {
    setValues(previous => ({ ...previous, [field]: value }));
  }

  function updateMenu(
    index: number,
    field: keyof ManagerMenuItem,
    value: string,
  ) {
    setValues(previous => ({
      ...previous,
      menuItems: previous.menuItems.map((item, position) =>
        position === index ? { ...item, [field]: value } : item,
      ),
    }));
  }

  function addMenu() {
    setValues(previous => ({
      ...previous,
      menuItems: [...previous.menuItems, emptyMenuItem()],
    }));
  }

  function removeMenu(index: number) {
    setValues(previous => ({
      ...previous,
      menuItems: previous.menuItems.filter((_, position) => position !== index),
    }));
    setErrors({});
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const nextErrors = validatePackage(values);
    setErrors(nextErrors);
    setMessage('');
    if (Object.keys(nextErrors).length) return;
    sending.current = true;
    setSaving(true);
    try {
      await apiRequest(
        id
          ? `/api/manager/packages/${encodeURIComponent(id)}`
          : '/api/manager/packages',
        {
          method: id ? 'PUT' : 'POST',
          body: packagePayload(values),
        },
      );
      router.push(managerPackagesPath);
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Could not save the package.',
      );
    } finally {
      sending.current = false;
      setSaving(false);
    }
  }

  function fieldProps(field: string) {
    return {
      'aria-invalid': !!errors[field],
      'aria-describedby': errors[field] ? field + '-error' : undefined,
    };
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-dashboard-line bg-ivory-surface p-5 sm:p-6">
        <Link
          href={managerPackagesPath}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-deep transition-colors hover:text-saffron-dark"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to My packages
        </Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-saffron-dark">
          Manager console
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-emerald-deep sm:text-4xl">
          {id ? 'Edit package' : 'Create package'}
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Configure pricing, guest minimums, imagery, and catering menu items.
        </p>
      </div>

      <form noValidate onSubmit={submit} className="grid max-w-4xl gap-6">
        <section className="grid gap-5 rounded-2xl border border-dashboard-line bg-ivory-surface p-5 sm:p-7">
          <div className="border-b border-dashboard-line pb-3">
            <h2 className="font-display text-2xl font-semibold text-emerald-deep">
              Package information
            </h2>
            <p className="text-xs text-dashboard-muted">
              Core details shown to customers on the marketplace.
            </p>
          </div>

          <Field id="name" label="Package name" error={errors.name}>
            <Input
              id="name"
              value={values.name}
              onChange={e => update('name', e.target.value)}
              maxLength={120}
              placeholder="e.g. Royal Dhaka Wedding Feast"
              {...fieldProps('name')}
            />
          </Field>

          <Field
            id="description"
            label="Description"
            error={errors.description}
          >
            <textarea
              id="description"
              className="ui-input rounded-xl bg-ivory"
              rows={4}
              maxLength={3000}
              value={values.description}
              onChange={e => update('description', e.target.value)}
              placeholder="Describe service style, courses, and hospitality highlights..."
              {...fieldProps('description')}
            />
          </Field>

          <Field
            id="categoryId"
            label="Catering category"
            error={errors.categoryId}
          >
            {categories.loading ? (
              <p className="text-sm text-ink-secondary">
                Loading categories...
              </p>
            ) : categories.error ? (
              <ApiErrorState
                message={categories.error}
                onRetry={categories.reload}
              />
            ) : (
              <select
                id="categoryId"
                className="ui-input rounded-xl bg-ivory"
                value={values.categoryId}
                onChange={e => update('categoryId', e.target.value)}
                {...fieldProps('categoryId')}
              >
                <option value="">Select a category</option>
                {categories.data?.items.map(category => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="pricePerPerson"
              label="Price per person (BDT)"
              error={errors.pricePerPerson}
            >
              <Input
                id="pricePerPerson"
                type="number"
                min="0.01"
                step="any"
                value={values.pricePerPerson}
                onChange={e => update('pricePerPerson', e.target.value)}
                {...fieldProps('pricePerPerson')}
              />
            </Field>

            <Field
              id="minimumGuests"
              label="Minimum guests"
              error={errors.minimumGuests}
            >
              <Input
                id="minimumGuests"
                type="number"
                min="1"
                max="10000"
                step="1"
                value={values.minimumGuests}
                onChange={e => update('minimumGuests', e.target.value)}
                {...fieldProps('minimumGuests')}
              />
            </Field>
          </div>

          <Field
            id="imageUrl"
            label="Package image URL"
            error={errors.imageUrl}
          >
            <Input
              id="imageUrl"
              type="url"
              placeholder="https://..."
              value={values.imageUrl}
              onChange={e => update('imageUrl', e.target.value)}
              {...fieldProps('imageUrl')}
            />
          </Field>

          <Field
            id="additionalInfo"
            label="Additional information (optional)"
            error={errors.additionalInfo}
          >
            <textarea
              id="additionalInfo"
              className="ui-input rounded-xl bg-ivory"
              rows={3}
              maxLength={2000}
              value={values.additionalInfo}
              onChange={e => update('additionalInfo', e.target.value)}
              placeholder="Setup lead time, chafing dishes, staff ratio..."
              {...fieldProps('additionalInfo')}
            />
          </Field>
        </section>

        <section className="grid gap-4 rounded-2xl border border-dashboard-line bg-ivory-surface p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashboard-line pb-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-deep/10 text-emerald-deep">
                <UtensilsCrossed size={18} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold text-emerald-deep">
                  Menu items
                </h2>
                <p className="text-xs text-dashboard-muted">
                  {values.menuItems.length} of 60 items added
                </p>
              </div>
            </div>
            <Button
              variant="secondary"
              onClick={addMenu}
              disabled={values.menuItems.length >= 60}
              className="inline-flex items-center gap-1.5 rounded-xl"
            >
              <Plus size={16} aria-hidden="true" />
              Add menu item
            </Button>
          </div>

          {errors.menuItems && (
            <p className="text-sm font-medium text-red-700">
              {errors.menuItems}
            </p>
          )}

          {values.menuItems.map((item, index) => (
            <div
              key={index}
              className="grid gap-4 rounded-2xl border border-dashboard-line bg-ivory p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-3 border-b border-dashboard-line/70 pb-2.5">
                <span className="inline-flex items-center gap-2 font-semibold text-emerald-deep">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-saffron text-xs font-bold text-emerald-dark">
                    {index + 1}
                  </span>
                  Item {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeMenu(index)}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50"
                >
                  <Trash2 size={14} aria-hidden="true" />
                  Remove
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {(
                  [
                    ['name', 'Item name', 100],
                    ['category', 'Item category', 50],
                  ] as const
                ).map(([field, label, maxLength]) => {
                  const fieldId = `menu-${index}-${field}`;
                  return (
                    <Field
                      key={field}
                      id={fieldId}
                      label={label}
                      error={errors[fieldId]}
                    >
                      <Input
                        id={fieldId}
                        value={item[field] || ''}
                        maxLength={maxLength}
                        onChange={e => updateMenu(index, field, e.target.value)}
                        {...fieldProps(fieldId)}
                      />
                    </Field>
                  );
                })}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {(
                  [
                    ['description', 'Description', 500],
                    ['imageUrl', 'Image URL (optional)', undefined],
                  ] as const
                ).map(([field, label, maxLength]) => {
                  const fieldId = `menu-${index}-${field}`;
                  return (
                    <Field
                      key={field}
                      id={fieldId}
                      label={label}
                      error={errors[fieldId]}
                    >
                      <Input
                        id={fieldId}
                        value={item[field] || ''}
                        maxLength={maxLength}
                        onChange={e => updateMenu(index, field, e.target.value)}
                        {...fieldProps(fieldId)}
                      />
                    </Field>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {Object.keys(errors).length > 0 && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          >
            Please correct the highlighted fields.
          </p>
        )}

        {message && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          >
            {message}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="submit"
            loading={saving}
            loadingText="Saving..."
            className="rounded-xl bg-saffron px-6 py-2.5 font-semibold text-emerald-dark hover:bg-saffron/90"
          >
            Save package
          </Button>
          <Link
            href={managerPackagesPath}
            className="inline-flex min-h-10 items-center rounded-xl border border-sage bg-ivory-surface px-5 py-2 text-sm font-semibold text-emerald-deep transition-colors hover:bg-sage-soft"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
