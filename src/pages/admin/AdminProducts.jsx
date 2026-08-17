import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Package } from "lucide-react";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import EmptyState from "../../components/ui/EmptyState";
import { fetchProducts, deleteProduct } from "../../services/productsApi";
import { formatPrice } from "../../utils/format";
import { useToast } from "../../context/ToastContext";

export default function AdminProducts() {
  const [products, setProducts] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const { showToast } = useToast();

  const load = useCallback(async () => {
    const data = await fetchProducts({ sort: "name-asc" });
    setProducts(data);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This can't be undone.`)) return;
    setDeletingId(product.id);
    try {
      await deleteProduct(product.id);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      showToast(`${product.name} deleted`, "info");
    } catch (err) {
      showToast(err.message || "Failed to delete product", "warning");
    } finally {
      setDeletingId(null);
    }
  };

  if (!products) return <LoadingSpinner label="Loading products..." />;

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-sm text-slate">{products.length} products</p>
        <Button as={Link} to="/admin/products/new" icon={Plus} size="sm">
          Add Product
        </Button>
      </div>

      {products.length === 0 ? (
        <EmptyState icon={Package} title="No products yet" actionLabel="Add your first product" actionTo="/admin/products/new" />
      ) : (
        <div className="card-surface overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs uppercase tracking-wider text-slate">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-ink dark:text-white">{p.name}</p>
                        <p className="text-xs text-slate">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="blue">{p.category}</Badge>
                  </td>
                  <td className="px-4 py-3 font-medium text-ink dark:text-white">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3">
                    {p.stock === 0 ? <Badge variant="slate">Out of stock</Badge> : p.stock}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/admin/products/${p.id}/edit`}
                        aria-label={`Edit ${p.name}`}
                        className="rounded-lg p-1.5 text-slate hover:bg-blue/10 hover:text-blue"
                      >
                        <Pencil size={15} />
                      </Link>
                      <button
                        onClick={() => handleDelete(p)}
                        disabled={deletingId === p.id}
                        aria-label={`Delete ${p.name}`}
                        className="rounded-lg p-1.5 text-slate hover:bg-red-500/10 hover:text-red-500 disabled:opacity-40"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
