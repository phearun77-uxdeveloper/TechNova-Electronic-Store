import { Heart } from "lucide-react";
import WishlistItem from "../components/wishlist/WishlistItem";
import EmptyState from "../components/ui/EmptyState";
import { useWishlist } from "../context/WishlistContext";

export default function Wishlist() {
  const { items } = useWishlist();

  if (items.length === 0) {
    return (
      <div className="container-shell py-16">
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save products you love here so you can find them again later."
          actionLabel="Discover Products"
          actionTo="/shop"
        />
      </div>
    );
  }

  return (
    <div className="container-shell py-8 sm:py-10">
      <h1 className="mb-6 text-2xl sm:text-3xl font-bold text-ink dark:text-white">Your Wishlist</h1>
      <p className="mb-6 text-sm text-slate">{items.length} saved items</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((product) => (
          <WishlistItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
