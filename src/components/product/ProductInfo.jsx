import { useState, useCallback } from "react";
import { Heart, ShoppingCart, Scale, CheckCircle2, XCircle, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import StarRating from "../ui/StarRating";
import QuantityStepper from "../ui/QuantityStepper";
import { formatPrice } from "../../utils/format";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useToast } from "../../context/ToastContext";
import { useCompareList } from "../../hooks/useCompareList";

export default function ProductInfo({ product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toggle: toggleCompare, isSelected, isFull } = useCompareList();
  const { showToast } = useToast();

  const inWishlist = isInWishlist(product.id);
  const inCompare = isSelected(product.id);
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  const handleAddToCart = useCallback(() => {
    addToCart(product, quantity);
    showToast(`${quantity} × ${product.name} added to cart`, "success");
  }, [addToCart, product, quantity, showToast]);

  const handleWishlist = useCallback(() => {
    toggleWishlist(product);
    showToast(inWishlist ? "Removed from wishlist" : "Added to wishlist", "info");
  }, [toggleWishlist, product, inWishlist, showToast]);

  const handleCompare = useCallback(() => {
    if (!inCompare && isFull) {
      showToast("You can compare up to 4 products", "warning");
      return;
    }
    toggleCompare(product.id);
  }, [inCompare, isFull, toggleCompare, product.id, showToast]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2">
        <Badge variant="blue">{product.brand}</Badge>
        {product.isNew && <Badge variant="emerald">New Arrival</Badge>}
        {product.isBestSeller && <Badge variant="orange">Best Seller</Badge>}
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink dark:text-white">{product.name}</h1>

      <StarRating rating={product.rating} reviewCount={product.reviewCount} size={16} />

      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-ink dark:text-white">{formatPrice(product.price)}</span>
        {product.oldPrice && (
          <>
            <span className="text-lg text-slate line-through">{formatPrice(product.oldPrice)}</span>
            <Badge variant="orange">Save {product.discount}%</Badge>
          </>
        )}
      </div>

      <p className="text-sm leading-relaxed text-slate">{product.description}</p>

      <div className="flex items-center gap-2 text-sm font-medium">
        {outOfStock ? (
          <span className="flex items-center gap-1.5 text-red-500">
            <XCircle size={16} /> Out of stock
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-emerald">
            <CheckCircle2 size={16} />
            {lowStock ? `Only ${product.stock} left in stock` : "In stock"}
          </span>
        )}
      </div>

      {!outOfStock && (
        <div className="flex flex-wrap items-center gap-3">
          <QuantityStepper quantity={quantity} onChange={setQuantity} max={product.stock} />
          <Button icon={ShoppingCart} onClick={handleAddToCart} size="lg" className="flex-1 min-w-[160px]">
            Add to Cart
          </Button>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <Button variant={inWishlist ? "accent" : "outline"} icon={Heart} onClick={handleWishlist}>
          {inWishlist ? "In Wishlist" : "Add to Wishlist"}
        </Button>
        <Button variant={inCompare ? "accent" : "outline"} icon={Scale} onClick={handleCompare}>
          {inCompare ? "In Compare" : "Add to Compare"}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-200 dark:border-slate-800 pt-5">
        {[
          { icon: Truck, label: "Free shipping over $100" },
          { icon: ShieldCheck, label: "2-year warranty included" },
          { icon: RotateCcw, label: "30-day easy returns" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2 text-xs text-slate">
            <Icon size={16} className="text-blue shrink-0" />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
