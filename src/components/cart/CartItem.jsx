import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import QuantityStepper from "../ui/QuantityStepper";
import { formatPrice } from "../../utils/format";
import { useCart } from "../../context/CartContext";

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 py-5 border-b border-slate-200 dark:border-slate-800 last:border-b-0">
      <Link to={`/product/${item.id}`} className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-xl bg-mist dark:bg-slate-800">
        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium uppercase text-blue">{item.brand}</p>
            <Link to={`/product/${item.id}`} className="text-sm font-semibold text-ink dark:text-white hover:text-blue">
              {item.name}
            </Link>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            aria-label={`Remove ${item.name} from cart`}
            className="p-1.5 text-slate hover:text-red-500 shrink-0"
          >
            <Trash2 size={16} />
          </button>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <QuantityStepper quantity={item.quantity} onChange={(q) => updateQuantity(item.id, q)} max={item.stock ?? 99} />
          <div className="text-right">
            <p className="text-sm font-bold text-ink dark:text-white">{formatPrice(item.price * item.quantity)}</p>
            {item.quantity > 1 && <p className="text-xs text-slate">{formatPrice(item.price)} each</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
