import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tag, X, ShieldCheck } from "lucide-react";
import Button from "../ui/Button";
import { formatPrice } from "../../utils/format";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";
import { placeOrder } from "../../services/ordersApi";

const VALID_COUPONS = {
  TECHNOVA10: 10,
  SAVE15: 15,
  WELCOME5: 5,
};

export default function CartSummary() {
  const { items, subtotal, discountAmount, shipping, tax, total, coupon, applyCoupon, removeCoupon, clearCart } = useCart();
  const [code, setCode] = useState("");
  const [placing, setPlacing] = useState(false);
  const { showToast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleApply = (e) => {
    e.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (VALID_COUPONS[normalized]) {
      applyCoupon(normalized, VALID_COUPONS[normalized]);
      showToast(`Coupon ${normalized} applied — ${VALID_COUPONS[normalized]}% off`, "success");
      setCode("");
    } else {
      showToast("That coupon code isn't valid", "warning");
    }
  };

  const handleCheckout = async () => {
    if (!user) {
      navigate("/login", { state: { from: "/cart" } });
      return;
    }
    setPlacing(true);
    try {
      await placeOrder({
        userId: user.id,
        items,
        subtotal,
        discountAmount,
        shipping,
        tax,
        total,
        couponCode: coupon?.code,
      });
      clearCart();
      showToast("Order placed! Check your Profile for order history.", "success");
      navigate("/profile");
    } catch (err) {
      showToast(err.message || "Failed to place order", "warning");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="card-surface p-5 sm:p-6 flex flex-col gap-5">
      <h2 className="text-lg font-semibold text-ink dark:text-white">Order Summary</h2>

      {coupon ? (
        <div className="flex items-center justify-between rounded-lg bg-emerald/10 px-3 py-2.5 text-sm text-emerald">
          <span className="flex items-center gap-1.5 font-medium">
            <Tag size={14} /> {coupon.code} applied ({coupon.discountPercent}% off)
          </span>
          <button onClick={removeCoupon} aria-label="Remove coupon">
            <X size={14} />
          </button>
        </div>
      ) : (
        <form onSubmit={handleApply} className="flex gap-2">
          <label htmlFor="coupon" className="sr-only">
            Coupon code
          </label>
          <input
            id="coupon"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Coupon code"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-mist dark:bg-slate-800 px-3 py-2 text-sm focus-visible:outline-blue"
          />
          <Button type="submit" variant="outline" size="sm">
            Apply
          </Button>
        </form>
      )}

      <div className="flex flex-col gap-2.5 text-sm">
        <div className="flex justify-between text-slate">
          <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
          <span className="text-ink dark:text-white font-medium">{formatPrice(subtotal)}</span>
        </div>
        {discountAmount > 0 && (
          <div className="flex justify-between text-emerald">
            <span>Discount</span>
            <span>-{formatPrice(discountAmount)}</span>
          </div>
        )}
        <div className="flex justify-between text-slate">
          <span>Shipping</span>
          <span className="text-ink dark:text-white font-medium">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between text-slate">
          <span>Estimated tax</span>
          <span className="text-ink dark:text-white font-medium">{formatPrice(tax)}</span>
        </div>
      </div>

      <div className="flex justify-between border-t border-slate-200 dark:border-slate-800 pt-4 text-base font-bold text-ink dark:text-white">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>

      <Button size="lg" disabled={items.length === 0} isLoading={placing} onClick={handleCheckout}>
        {user ? "Place Order" : "Sign In to Check Out"}
      </Button>
      <p className="flex items-center justify-center gap-1.5 text-xs text-slate">
        <ShieldCheck size={13} /> Secure checkout · SSL encrypted
      </p>
    </div>
  );
}
