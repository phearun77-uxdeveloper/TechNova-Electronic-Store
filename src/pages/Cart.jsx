import { ShoppingCart, Trash2 } from "lucide-react";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import EmptyState from "../components/ui/EmptyState";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-shell py-16">
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Start browsing to find your next upgrade."
          actionLabel="Start Shopping"
          actionTo="/shop"
        />
      </div>
    );
  }

  return (
    <div className="container-shell py-8 sm:py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-ink dark:text-white">Your Cart</h1>
        <button
          onClick={clearCart}
          className="flex items-center gap-1.5 text-sm font-medium text-slate hover:text-red-500"
        >
          <Trash2 size={15} /> Clear cart
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="card-surface p-5 sm:p-6">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <div>
          <CartSummary />
        </div>
      </div>
    </div>
  );
}
