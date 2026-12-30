'use client';

import { useCallback, useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { ApiError, apiRequest } from '@/lib/api';

type Category = {
  id?: string;
  _id?: string;
  name: string;
  slug?: string;
  description?: string;
  image?: string;
  isActive?: boolean;
};

type CategoriesResponse = {
  categories?: Category[];
  data?: Category[];
};

const EMPTY_FORM = {
  name: '',
  description: '',
  image: '',
  isActive: true,
};

function getCategoryId(cat: Category) {
  return cat.id ?? cat._id ?? '';
}

function toSlug(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const loadCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiRequest<CategoriesResponse | Category[]>(
        '/api/categories',
      );
      const list = Array.isArray(res)
        ? res
        : (res.categories ?? res.data ?? []);
      setCategories(list);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Could not load categories.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  function startEdit(cat: Category) {
    setEditingId(getCategoryId(cat));
    setNotice(null);
    setError(null);
    setForm({
      name: cat.name ?? '',
      description: cat.description ?? '',
      image: cat.image ?? '',
      isActive: cat.isActive ?? true,
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) {
      setError('Category name is required.');
      return;
    }

    setSubmitting(true);
    setError(null);
    setNotice(null);

    const payload = {
      name,
      slug: toSlug(name),
      description: form.description.trim(),
      image: form.image.trim(),
      isActive: form.isActive,
    };

    try {
      if (editingId) {
        await apiRequest(`/api/categories/${editingId}`, {
          method: 'PATCH',
          body: payload,
        });
        setNotice('Category updated.');
      } else {
        await apiRequest('/api/categories', {
          method: 'POST',
          body: payload,
        });
        setNotice('Category added.');
      }
      resetForm();
      await loadCategories();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Failed to save category.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(cat: Category) {
    const id = getCategoryId(cat);
    if (!id) return;

    setError(null);
    setNotice(null);
    try {
      await apiRequest(`/api/categories/${id}`, { method: 'DELETE' });
      if (editingId === id) resetForm();
      setNotice('Category removed.');
      await loadCategories();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Failed to delete category.',
      );
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-wider text-saffron">
          Admin workspace
        </p>
        <h1 className="font-display text-3xl text-ink">Catering Categories</h1>
        <p className="text-sm text-ink/70">
          Add, edit, or toggle categories used across the storefront and package
          forms.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {notice && (
        <div className="rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {notice}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="ui-card grid gap-4 p-5 md:grid-cols-2"
      >
        <div>
          <label className="mb-1 block text-sm font-medium">
            Category name
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Wedding Catering"
            value={form.name}
            onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
            className="w-full rounded-md border border-sage bg-ivory px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Image URL (optional)
          </label>
          <input
            type="url"
            placeholder="https://..."
            value={form.image}
            onChange={e =>
              setForm(prev => ({ ...prev, image: e.target.value }))
            }
            className="w-full rounded-md border border-sage bg-ivory px-3 py-2 text-sm"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium">Description</label>
          <textarea
            rows={2}
            placeholder="Short summary for this catering category"
            value={form.description}
            onChange={e =>
              setForm(prev => ({ ...prev, description: e.target.value }))
            }
            className="w-full rounded-md border border-sage bg-ivory px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-2">
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={e =>
                setForm(prev => ({ ...prev, isActive: e.target.checked }))
              }
            />
            Active (visible on storefront &amp; filters)
          </label>

          <div className="flex items-center gap-2">
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-md border border-sage px-4 py-2 text-sm"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="ui-button ui-button--saffron inline-flex items-center gap-2"
            >
              <Plus size={16} />
              {submitting
                ? 'Saving...'
                : editingId
                  ? 'Update category'
                  : 'Add category'}
            </button>
          </div>
        </div>
      </form>

      <div className="ui-card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-sage bg-sage-soft/50">
            <tr>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-ink/60">
                  Loading categories...
                </td>
              </tr>
            ) : categories.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-ink/60">
                  No categories found yet. Add one above.
                </td>
              </tr>
            ) : (
              categories.map(cat => {
                const id = getCategoryId(cat);
                return (
                  <tr key={id || cat.name} className="border-b border-sage/50">
                    <td className="px-4 py-3">
                      <div className="font-semibold">{cat.name}</div>
                      {cat.description && (
                        <div className="text-xs text-ink/65">
                          {cat.description}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">
                      {cat.slug || toSlug(cat.name)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          cat.isActive !== false
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {cat.isActive !== false ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(cat)}
                          className="rounded-md border border-sage p-2 hover:bg-sage-soft"
                          aria-label={`Edit ${cat.name}`}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(cat)}
                          className="rounded-md border border-red-200 p-2 text-red-700 hover:bg-red-50"
                          aria-label={`Delete ${cat.name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
