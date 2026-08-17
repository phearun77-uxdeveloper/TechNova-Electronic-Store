import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, Plus, Trash2 } from "lucide-react";
import Button from "../../components/ui/Button";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import { fetchProductById, createProduct, updateProduct, fetchCategories } from "../../services/productsApi";
import { useToast } from "../../context/ToastContext";

const EMPTY_PRODUCT = {
  name: "",
  category: "laptops",
  brand: "",
  price: "",
  oldPrice: "",
  stock: 0,
  rating: 4.5,
  reviewCount: 0,
  image: "",
  gallery: [],
  description: "",
  specifications: {},
  tags: [],
  isNew: false,
  isFeatured: false,
  isBestSeller: false,
};

export default function AdminProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [specRows, setSpecRows] = useState([{ key: "", value: "" }]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const product = await fetchProductById(id);
        setForm({
          ...product,
          price: String(product.price),
          oldPrice: product.oldPrice ? String(product.oldPrice) : "",
        });
        const rows = Object.entries(product.specifications || {}).map(([key, value]) => ({ key, value }));
        setSpecRows(rows.length ? rows : [{ key: "", value: "" }]);
      } catch {
        showToast("Failed to load product", "warning");
        navigate("/admin/products");
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const updateSpecRow = (index, field, value) => {
    setSpecRows((prev) => prev.map((row, i) => (i === index ? { ...row, [field]: value } : row)));
  };
  const addSpecRow = () => setSpecRows((prev) => [...prev, { key: "", value: "" }]);
  const removeSpecRow = (index) => setSpecRows((prev) => prev.filter((_, i) => i !== index));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const specifications = {};
      specRows.forEach(({ key, value }) => {
        if (key.trim()) specifications[key.trim()] = value;
      });

      const payload = {
        ...form,
        price: Number(form.price),
        oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
        stock: Number(form.stock),
        rating: Number(form.rating),
        reviewCount: Number(form.reviewCount),
        gallery: form.image ? [form.image] : [],
        specifications,
      };

      if (isEdit) {
        await updateProduct(id, payload);
        showToast("Product updated", "success");
      } else {
        await createProduct(payload);
        showToast("Product created", "success");
      }
      navigate("/admin/products");
    } catch (err) {
      showToast(err.message || "Failed to save product", "warning");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading product..." />;

  return (
    <form onSubmit={onSubmit} className="card-surface flex flex-col gap-5 p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-ink dark:text-white">{isEdit ? "Edit Product" : "New Product"}</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="text-xs font-medium text-slate">Product name</span>
          <input
            required
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Category</span>
          <select
            value={form.category}
            onChange={(e) => updateField("category", e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Brand</span>
          <input
            required
            value={form.brand}
            onChange={(e) => updateField("brand", e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Price ($)</span>
          <input
            required
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={(e) => updateField("price", e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Old price ($) — optional, for discount badge</span>
          <input
            type="number"
            step="0.01"
            min="0"
            value={form.oldPrice}
            onChange={(e) => updateField("oldPrice", e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Stock</span>
          <input
            required
            type="number"
            min="0"
            value={form.stock}
            onChange={(e) => updateField("stock", e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Rating (0–5)</span>
          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            value={form.rating}
            onChange={(e) => updateField("rating", e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate">Review count</span>
          <input
            type="number"
            min="0"
            value={form.reviewCount}
            onChange={(e) => updateField("reviewCount", e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="text-xs font-medium text-slate">Image URL</span>
          <input
            value={form.image}
            onChange={(e) => updateField("image", e.target.value)}
            placeholder="https://... or /images/products/your-file.jpg"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>

        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="text-xs font-medium text-slate">Description</span>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
        </label>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-slate">Specifications</span>
          <button type="button" onClick={addSpecRow} className="flex items-center gap-1 text-xs font-medium text-blue">
            <Plus size={13} /> Add row
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {specRows.map((row, i) => (
            <div key={i} className="flex gap-2">
              <input
                placeholder="Key (e.g. CPU)"
                value={row.key}
                onChange={(e) => updateSpecRow(i, "key", e.target.value)}
                className="w-1/3 rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
              />
              <input
                placeholder="Value"
                value={row.value}
                onChange={(e) => updateSpecRow(i, "value", e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
              />
              <button
                type="button"
                onClick={() => removeSpecRow(i)}
                className="rounded-lg px-2 text-slate hover:text-red-500"
                aria-label="Remove row"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        {[
          ["isNew", "New Arrival"],
          ["isFeatured", "Featured"],
          ["isBestSeller", "Best Seller"],
        ].map(([field, label]) => (
          <label key={field} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form[field]}
              onChange={(e) => updateField(field, e.target.checked)}
              className="accent-blue rounded"
            />
            {label}
          </label>
        ))}
      </div>

      <div className="flex gap-3 border-t border-slate-200 dark:border-slate-800 pt-5">
        <Button type="submit" icon={Save} isLoading={saving}>
          {isEdit ? "Save Changes" : "Create Product"}
        </Button>
        <Button type="button" variant="outline" onClick={() => navigate("/admin/products")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
