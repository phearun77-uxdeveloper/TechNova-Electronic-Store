import { Link } from "react-router-dom";
import { X, ShoppingCart } from "lucide-react";
import StarRating from "../ui/StarRating";
import { formatPrice } from "../../utils/format";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

const SPEC_ROWS = ["CPU", "RAM", "Storage", "Display", "Battery"];

export default function CompareTable({ products, onRemove }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAdd = (product) => {
    addToCart(product, 1);
    showToast(`${product.name} added to cart`, "success");
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-separate border-spacing-0">
        <thead>
          <tr>
            <th className="w-40 text-left align-bottom pb-4 text-sm font-semibold text-slate">Product</th>
            {products.map((p) => (
              <th key={p.id} className="w-56 px-3 pb-4 align-bottom">
                <div className="card-surface relative flex flex-col items-center gap-2 p-4">
                  <button
                    onClick={() => onRemove(p.id)}
                    aria-label={`Remove ${p.name} from comparison`}
                    className="absolute right-2 top-2 rounded-full bg-slate-100 dark:bg-slate-800 p-1 text-slate hover:text-red-500"
                  >
                    <X size={14} />
                  </button>
                  <Link to={`/product/${p.id}`} className="h-24 w-24 overflow-hidden rounded-lg bg-mist dark:bg-slate-800">
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                  </Link>
                  <Link to={`/product/${p.id}`} className="line-clamp-2 text-center text-sm font-semibold text-ink dark:text-white hover:text-blue">
                    {p.name}
                  </Link>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm">
          {[
            ["Brand", (p) => p.brand],
            ["Price", (p) => <span className="font-bold text-ink dark:text-white">{formatPrice(p.price)}</span>],
            ["Rating", (p) => <StarRating rating={p.rating} size={12} />],
            ...SPEC_ROWS.map((key) => [key, (p) => p.specifications?.[key] || "—"]),
          ].map(([label, render], i) => (
            <tr key={label} className={i % 2 === 0 ? "bg-mist/60 dark:bg-slate-800/40" : ""}>
              <th scope="row" className="px-3 py-3 text-left font-medium text-slate whitespace-nowrap">
                {label}
              </th>
              {products.map((p) => (
                <td key={p.id} className="px-3 py-3 text-center text-ink dark:text-white">
                  <div className="flex justify-center">{render(p)}</div>
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <th scope="row" className="px-3 py-4"></th>
            {products.map((p) => (
              <td key={p.id} className="px-3 py-4 text-center">
                <button
                  onClick={() => handleAdd(p)}
                  disabled={p.stock === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue px-3 py-2 text-xs font-semibold text-white hover:bg-blue-dark disabled:opacity-40"
                >
                  <ShoppingCart size={13} /> Add to Cart
                </button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
