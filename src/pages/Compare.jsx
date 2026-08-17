import { useEffect, useState } from "react";
import { Scale, Plus } from "lucide-react";
import CompareTable from "../components/compare/CompareTable";
import EmptyState from "../components/ui/EmptyState";
import Modal from "../components/ui/Modal";
import SearchBar from "../components/filters/SearchBar";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { fetchProductById, fetchProducts } from "../services/productsApi";
import { useCompareList } from "../hooks/useCompareList";
import { useToast } from "../context/ToastContext";
import { useDebounce } from "../hooks/useDebounce";
import { formatPrice } from "../utils/format";

export default function Compare() {
  const { ids, remove, toggle, isFull, max } = useCompareList();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pickerResults, setPickerResults] = useState([]);
  const { showToast } = useToast();
  const debouncedSearch = useDebounce(search, 250);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all(ids.map((id) => fetchProductById(id).catch(() => null)))
      .then((results) => {
        if (!cancelled) setProducts(results.filter(Boolean));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [ids]);

  useEffect(() => {
    if (!pickerOpen) return;
    let cancelled = false;
    fetchProducts({ search: debouncedSearch, sort: "name-asc" }).then((data) => {
      if (!cancelled) setPickerResults(data.filter((p) => !ids.includes(p.id)).slice(0, 20));
    });
    return () => {
      cancelled = true;
    };
  }, [pickerOpen, debouncedSearch, ids]);

  const handlePick = (id) => {
    if (isFull) {
      showToast(`You can compare up to ${max} products`, "warning");
      return;
    }
    toggle(id);
  };

  return (
    <div className="container-shell py-8 sm:py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl sm:text-3xl font-bold text-ink dark:text-white">
            <Scale className="text-blue" /> Compare Products
          </h1>
          <p className="mt-1 text-sm text-slate">Compare up to {max} products side by side.</p>
        </div>
        {products.length < max && (
          <button
            onClick={() => setPickerOpen(true)}
            className="flex items-center gap-1.5 rounded-xl bg-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-dark"
          >
            <Plus size={16} /> Add Product
          </button>
        )}
      </div>

      {loading ? (
        <LoadingSpinner label="Loading comparison..." />
      ) : products.length === 0 ? (
        <EmptyState
          icon={Scale}
          title="No products to compare yet"
          description="Add products from the shop page or pick some right here to see them side by side."
          actionLabel="Browse Products"
          actionTo="/shop"
        />
      ) : (
        <CompareTable products={products} onRemove={remove} />
      )}

      <Modal isOpen={pickerOpen} onClose={() => setPickerOpen(false)} title="Add a product to compare" maxWidth="max-w-2xl">
        <SearchBar value={search} onChange={setSearch} placeholder="Search products to compare..." />
        <ul className="mt-4 max-h-96 overflow-y-auto flex flex-col divide-y divide-slate-200 dark:divide-slate-800">
          {pickerResults.map((p) => (
            <li key={p.id}>
              <button
                onClick={() => {
                  handlePick(p.id);
                  setPickerOpen(false);
                }}
                className="flex w-full items-center gap-3 py-3 text-left hover:bg-blue/5 rounded-lg px-2"
              >
                <img src={p.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink dark:text-white">{p.name}</p>
                  <p className="text-xs text-slate">{p.brand}</p>
                </div>
                <span className="text-sm font-bold text-ink dark:text-white">{formatPrice(p.price)}</span>
              </button>
            </li>
          ))}
          {pickerResults.length === 0 && <p className="py-8 text-center text-sm text-slate">No products match your search.</p>}
        </ul>
      </Modal>
    </div>
  );
}
