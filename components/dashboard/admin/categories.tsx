'use client';

import { useState, type FormEvent } from 'react';
import { apiRequest } from '@/lib/api';
import { useDashboardData } from '@/lib/use-dashboard-data';
import {
  AdminConfirm,
  AdminDataState,
  AdminHeading,
} from '@/components/dashboard/admin/ui';
import { EmptyState } from '@/components/ui/async-states';

type Category = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string | null;
  icon?: string | null;
  active: boolean;
};

type CategoryForm = {
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  icon: string;
};

function formValues(category?: Category): CategoryForm {
  return {
    name: category?.name || '',
    slug: category?.slug || '',
    description: category?.description || '',
    imageUrl: category?.imageUrl || '',
    icon: category?.icon || '',
  };
}

export function AdminCategories() {
  const categories = useDashboardData<{ items: Category[] }>(
    '/api/admin/categories',
  );
  const [editing, setEditing] = useState<Category | 'new' | null>(null);
  const [values, setValues] = useState<CategoryForm>(() => formValues());
  const [confirm, setConfirm] = useState<Category | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  function edit(category?: Category) {
    setValues(formValues(category));
    setEditing(category || 'new');
    setMessage('');
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing || busy) return;

    const name = values.name.trim();
    if (name.length < 2) {
      setMessage('Category name must be at least 2 characters.');
      return;
    }

    setBusy(true);
    setMessage('');

    try {
      const body = {
        name,
        description: values.description.trim(),
        imageUrl: values.imageUrl.trim() || null,
        icon: values.icon.trim() || null,
        ...(values.slug.trim() ? { slug: values.slug.trim() } : {}),
      };

      const targetPath =
        editing === 'new'
          ? '/api/admin/categories'
          : `/api/admin/categories/${encodeURIComponent(editing._id)}`;

      await apiRequest(targetPath, {
        method: editing === 'new' ? 'POST' : 'PUT',
        body,
      });

      setEditing(null);
      setMessage(editing === 'new' ? 'Category created.' : 'Category updated.');
      categories.reload();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Could not save the category.',
      );
    } finally {
      setBusy(false);
    }
  }

  async function toggleCategory() {
    if (!confirm || busy) return;

    setBusy(true);
    setMessage('');

    try {
      const path = `/api/admin/categories/${encodeURIComponent(confirm._id)}`;
      await apiRequest(confirm.active ? path : `${path}/activate`, {
        method: confirm.active ? 'DELETE' : 'PATCH',
      });

      if (typeof editing === 'object' && editing?._id === confirm._id) {
        setEditing(null);
      }

      setMessage(
        confirm.active ? 'Category deactivated.' : 'Category activated.',
      );
      setConfirm(null);
      categories.reload();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Could not update the category.',
      );
      setConfirm(null);
    } finally {
      setBusy(false);
    }
  }

  const items = categories.data?.items ?? [];

  return (
    <>
      <AdminHeading
        title="Categories"
        description="Create and maintain catering categories."
      />

      {!editing && (
        <button
          type="button"
          onClick={() => edit()}
          className="ui-button ui-button--primary mb-5"
        >
          Create category
        </button>
      )}

      {message && (
        <p
          role="status"
          className="mb-4 rounded-xl border border-dashboard-line bg-dashboard-surface p-4 text-sm"
        >
          {message}
        </p>
      )}

      {editing && (
        <form
          onSubmit={save}
          className="mb-6 grid max-w-2xl gap-4 rounded-2xl border border-dashboard-line bg-dashboard-surface p-5 sm:p-7"
        >
          <h2 className="text-2xl font-medium text-emerald-deep">
            {editing === 'new' ? 'Create category' : 'Edit category'}
          </h2>

          {(
            [
              ['name', 'Name', 80],
              ['slug', 'Slug (optional)', 80],
              ['description', 'Description', 500],
              ['imageUrl', 'Image URL or /path (optional)', undefined],
              ['icon', 'Icon (optional)', 64],
            ] as const
          ).map(([field, label, maxLength]) => (
            <label key={field} className="grid gap-2 text-sm font-semibold">
              {label}
              {field === 'description' ? (
                <textarea
                  className="ui-input"
                  rows={3}
                  maxLength={maxLength}
                  value={values[field]}
                  onChange={event =>
                    setValues(prev => ({
                      ...prev,
                      [field]: event.target.value,
                    }))
                  }
                />
              ) : (
                <input
                  className="ui-input"
                  required={field === 'name'}
                  minLength={field === 'name' ? 2 : undefined}
                  type="text"
                  maxLength={maxLength}
                  value={values[field]}
                  onChange={event =>
                    setValues(prev => ({
                      ...prev,
                      [field]: event.target.value,
                    }))
                  }
                />
              )}
            </label>
          ))}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={busy}
              className="ui-button ui-button--primary"
            >
              {busy ? 'Saving...' : 'Save category'}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => setEditing(null)}
              className="ui-button ui-button--secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <AdminDataState {...categories} retry={categories.reload}>
        {!items.length ? (
          <EmptyState
            title="No categories"
            message="Create a category to get started."
          />
        ) : (
          <div className="grid gap-3">
            {items.map(category => (
              <article
                key={category._id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashboard-line bg-dashboard-surface p-5"
              >
                <div className="flex items-start gap-4">
                  {category.imageUrl && (
                    <img
                      src={category.imageUrl}
                      alt={category.name}
                      className="h-14 w-14 rounded-xl object-cover"
                    />
                  )}
                  <div>
                    <p className="text-xs font-semibold text-dashboard-muted">
                      {category.active ? 'Active' : 'Inactive'} ·{' '}
                      {category.slug}
                      {category.icon ? ` · ${category.icon}` : ''}
                    </p>
                    <h2 className="mt-1 text-xl font-medium text-emerald-deep">
                      {category.name}
                    </h2>
                    {category.description && (
                      <p className="mt-1 text-sm text-ink-secondary">
                        {category.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => edit(category)}
                    className="ui-button ui-button--secondary"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirm(category)}
                    className="ui-button ui-button--secondary"
                  >
                    {category.active ? 'Deactivate' : 'Activate'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </AdminDataState>

      {confirm && (
        <AdminConfirm
          title={confirm.active ? 'Deactivate category' : 'Activate category'}
          description={`${confirm.active ? 'Deactivate' : 'Activate'} ${confirm.name}?`}
          busy={busy}
          onConfirm={toggleCategory}
          onCancel={() => setConfirm(null)}
        />
      )}
    </>
  );
}
