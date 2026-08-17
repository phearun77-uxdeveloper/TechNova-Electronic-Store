import { Link } from "react-router-dom";
import { Trash2, ShoppingCart } from "lucide-react";
import Badge from "../ui/Badge";
import StarRating from "../ui/StarRating";
import { formatPrice } from "../../utils/format";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

export default function WishlistItem({ product }) {
  const { removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const outOfStock = product.stock === 0;

  const moveToCart = () => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
    showToast(`${product.name} moved to cart`, "success");
  };

  return (
    <div className="card-surface flex gap-4 p-4">
      <Link to={`/product/${product.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-mist dark:bg-slate-800">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium uppercase text-blue">{product.brand}</p>
            <Link to={`/product/${product.id}`} className="text-sm font-semibold text-ink dark:text-white hover:text-blue">
              {product.name}
            </Link>
          </div>
          <button
            onClick={() => removeFromWishlist(product.id)}
            aria-label={`Remove ${product.name} from wishlist`}
            className="p-1.5 text-slate hover:text-red-500 shrink-0"
          >
            <Trash2 size={16} />
          </button>
        </div>
        <StarRating rating={product.rating} reviewCount={product.reviewCount} size={12} />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-ink dark:text-white">{formatPrice(product.price)}</span>
            {outOfStock && <Badge variant="slate">Out of Stock</Badge>}
          </div>
          <button
            onClick={moveToCart}
            disabled={outOfStock}
            className="flex items-center gap-1.5 rounded-lg bg-blue/10 px-3 py-1.5 text-xs font-semibold text-blue hover:bg-blue hover:text-white disabled:opacity-40"
          >
            <ShoppingCart size={13} /> Move to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
