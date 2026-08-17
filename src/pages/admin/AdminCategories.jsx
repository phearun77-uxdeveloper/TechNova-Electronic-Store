import { useEffect, useState, useCallback } from "react";
import * as Icons from "lucide-react";
import { Plus, Pencil, Trash2, FolderTree } from "lucide-react";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import EmptyState from "../../components/ui/EmptyState";
import { fetchCategoriesWithCounts, createCategory, updateCategory, deleteCategory } from "../../services/productsApi";
import { slugify } from "../../utils/format";
import { useToast } from "../../context/ToastContext";

const EMPTY = { id: "", label: "", icon: "Package" };

export default function AdminCategories() {
  const [categories, setCategories] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const { showToast } = useToast();

  const load = useCallback(async () => {
    setCategories(await fetchCategoriesWithCounts());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY);
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({ id: cat.id, label: cat.label, icon: cat.icon || "Package" });
    setModalOpen(true);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateCategory(editing.id, { label: form.label, icon: form.icon });
        showToast("Category updated", "success");
      } else {
        const id = slugify(form.id || form.label);
        await createCategory({ id, label: form.label, icon: form.icon });
        showToast("Category created", "success");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(err.message || "Failed to save category", "warning");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat) => {
    if (cat.productCount > 0) {
      showToast(`Move or delete the ${cat.productCount} product(s) in this category first`, "warning");
      return;
    }
    if (!window.confirm(`Delete category "${cat.label}"?`)) return;
    try {
      await deleteCategory(cat.id);
      showToast("Category deleted", "info");
      load();
    } catch (err) {
      showToast(err.message || "Failed to delete category", "warning");
    }
  };

  if (!categories) return <LoadingSpinner label="Loading categories..." />;

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-sm text-slate">{categories.length} categories</p>
        <Button icon={Plus} size="sm" onClick={openCreate}>
          Add Category
        </Button>
      </div>

      {categories.length === 0 ? (
        <EmptyState icon={FolderTree} title="No categories yet" actionLabel="Add your first category" onAction={openCreate} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = Icons[cat.icon] || Icons.Package;
            return (
              <div key={cat.id} className="card-surface flex items-center gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue/10 text-blue">
                  <Icon size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink dark:text-white">{cat.label}</p>
                  <p className="text-xs text-slate">
                    {cat.id} · {cat.productCount} products
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    onClick={() => openEdit(cat)}
                    aria-label={`Edit ${cat.label}`}
                    className="rounded-lg p-1.5 text-slate hover:bg-blue/10 hover:text-blue"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(cat)}
                    aria-label={`Delete ${cat.label}`}
                    className="rounded-lg p-1.5 text-slate hover:bg-red-500/10 hover:text-red-500"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Category" : "New Category"}>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {!editing && (
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate">Slug (id)</span>
              <input
                required
                placeholder="e.g. laptops"
                value={form.id}
                onChange={(e) => setForm((f) => ({ ...f, id: e.target.value }))}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
              />
            </label>
          )}
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate">Label</span>
            <input
              required
              value={form.label}
              onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate">Icon (Lucide icon name)</span>
            <input
              required
              placeholder="e.g. Laptop"
              value={form.icon}
              onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
            />
            <span className="text-xs text-slate">Browse names at lucide.dev/icons — use exact PascalCase name.</span>
          </label>
          <Button type="submit" isLoading={saving}>
            {editing ? "Save Changes" : "Create Category"}
          </Button>
        </form>
      </Modal>
    </div>
  );
}
