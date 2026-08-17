import { useEffect, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import StarRating from "../ui/StarRating";
import LoadingSpinner from "../ui/LoadingSpinner";
import { formatPrice, classNames } from "../../utils/format";
import { fetchProducts } from "../../services/productsApi";
import { useSetupBuilder } from "../../context/SetupBuilderContext";

export default function SetupSelector({ slot }) {
  const { selections, addItem, removeItem } = useSetupBuilder();
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const selected = selections[slot.id];

  useEffect(() => {
    if (!open || options.length > 0) return;
    setLoading(true);
    fetchProducts({ category: slot.sourceCategory, sort: "rating-desc" })
      .then((pool) => {
        let filtered = pool;
        if (slot.keyword) {
          filtered = pool.filter((p) => p.name.toLowerCase().includes(slot.keyword.toLowerCase()));
        }
        setOptions((filtered.length > 0 ? filtered : pool).slice(0, 8));
      })
      .finally(() => setLoading(false));
  }, [open, slot, options.length]);

  return (
    <div className="card-surface p-5">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 text-left"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <span
            className={classNames(
              "flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold",
              selected ? "bg-emerald/15 text-emerald" : "bg-blue/10 text-blue"
            )}
          >
            {selected ? <Check size={18} /> : slot.label.charAt(0)}
          </span>
          <div>
            <p className="text-sm font-semibold text-ink dark:text-white">{slot.label}</p>
            <p className="text-xs text-slate">
              {selected ? selected.name : "No selection yet"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {selected && <span className="text-sm font-bold text-ink dark:text-white">{formatPrice(selected.price)}</span>}
          <ChevronDown size={18} className={classNames("text-slate transition-transform", open && "rotate-180")} />
        </div>
      </button>

      {open && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2 animate-fade-up">
          {selected && (
            <button
              onClick={() => removeItem(slot.id)}
              className="col-span-full text-left rounded-lg border border-dashed border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate hover:border-red-400 hover:text-red-500"
            >
              Clear selection for {slot.label}
            </button>
          )}
          {loading ? (
            <div className="col-span-full">
              <LoadingSpinner label="Loading options..." />
            </div>
          ) : (
            options.map((product) => {
              const isActive = selected?.id === product.id;
              return (
                <button
                  key={product.id}
                  onClick={() => addItem(slot.id, product)}
                  className={classNames(
                    "flex items-center gap-3 rounded-xl border p-2.5 text-left transition-colors",
                    isActive
                      ? "border-blue bg-blue/5"
                      : "border-slate-200 dark:border-slate-700 hover:border-blue/50"
                  )}
                >
                  <img src={product.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-ink dark:text-white">{product.name}</p>
                    <StarRating rating={product.rating} showValue={false} size={11} />
                  </div>
                  <span className="shrink-0 text-xs font-bold text-ink dark:text-white">{formatPrice(product.price)}</span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
