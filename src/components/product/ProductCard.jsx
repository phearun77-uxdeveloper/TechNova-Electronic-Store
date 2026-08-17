import { memo, useCallback } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Scale, Eye } from "lucide-react";
import Badge from "../ui/Badge";
import StarRating from "../ui/StarRating";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useToast } from "../../context/ToastContext";
import { useCompareList } from "../../hooks/useCompareList";
import { formatPrice } from "../../utils/format";
import { classNames } from "../../utils/format";

function ProductCard({ product }) {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toggle: toggleCompare, isSelected, isFull } = useCompareList();
  const { showToast } = useToast();

  const inWishlist = isInWishlist(product.id);
  const inCompare = isSelected(product.id);
  const outOfStock = product.stock === 0;

  const handleAddToCart = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      addToCart(product, 1);
      showToast(`${product.name} added to cart`, "success");
    },
    [addToCart, product, showToast]
  );

  const handleWishlist = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist(product);
      showToast(inWishlist ? `Removed from wishlist` : `Added to wishlist`, "info");
    },
    [toggleWishlist, product, inWishlist, showToast]
  );

  const handleCompare = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!inCompare && isFull) {
        showToast("You can compare up to 4 products", "warning");
        return;
      }
      toggleCompare(product.id);
    },
    [inCompare, isFull, toggleCompare, product.id, showToast]
  );

  return (
    <div className="group card-surface relative flex flex-col overflow-hidden transition-shadow hover:shadow-lg hover:shadow-ink/5">
      <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-mist dark:bg-slate-800">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && <Badge variant="emerald">New</Badge>}
          {product.discount > 0 && <Badge variant="orange">-{product.discount}%</Badge>}
          {outOfStock && <Badge variant="slate">Out of Stock</Badge>}
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
          <button
            onClick={handleWishlist}
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={inWishlist}
            className={classNames(
              "flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur",
              inWishlist ? "bg-orange text-white" : "bg-white/90 dark:bg-slate-900/90 text-ink dark:text-white hover:text-orange"
            )}
          >
            <Heart size={16} fill={inWishlist ? "currentColor" : "none"} />
          </button>
          <button
            onClick={handleCompare}
            aria-label={inCompare ? "Remove from compare" : "Add to compare"}
            aria-pressed={inCompare}
            className={classNames(
              "flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur",
              inCompare ? "bg-cyan text-white" : "bg-white/90 dark:bg-slate-900/90 text-ink dark:text-white hover:text-cyan"
            )}
          >
            <Scale size={16} />
          </button>
        </div>
        <span className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-1.5 rounded-lg bg-ink/80 py-2 text-xs font-medium text-white opacity-0 backdrop-blur transition-all duration-200 group-hover:opacity-100">
          <Eye size={14} /> Quick View
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-blue">{product.brand}</span>
        <Link to={`/product/${product.id}`} className="line-clamp-2 text-sm font-semibold text-ink dark:text-white hover:text-blue">
          {product.name}
        </Link>
        <StarRating rating={product.rating} reviewCount={product.reviewCount} size={12} />
        <div className="mt-auto flex items-end justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-ink dark:text-white">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-xs text-slate line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={outOfStock}
            aria-label={`Add ${product.name} to cart`}
            className={classNames(
              "flex h-9 w-9 items-center justify-center rounded-full transition-colors disabled:opacity-40 disabled:cursor-not-allowed",
              isInCart(product.id) ? "bg-emerald text-white" : "bg-blue/10 text-blue hover:bg-blue hover:text-white"
            )}
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(ProductCard);
