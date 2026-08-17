import { PackageSearch } from "lucide-react";
import ProductCard from "./ProductCard";
import EmptyState from "../ui/EmptyState";

export default function ProductGrid({ products, columns = "grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4" }) {
  if (!products || products.length === 0) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="No products found"
        description="Try adjusting your filters or search term to find what you're looking for."
      />
    );
  }

  return (
    <div className={`grid ${columns} gap-4 sm:gap-5`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
