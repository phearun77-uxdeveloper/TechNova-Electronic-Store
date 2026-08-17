import SectionHeader from "./SectionHeader";
import ProductGrid from "../product/ProductGrid";
import LoadingSpinner from "../ui/LoadingSpinner";
import { fetchBestSellers } from "../../services/productsApi";
import { useAsyncData } from "../../hooks/useAsyncData";

export default function BestSellers() {
  const { data: products, loading } = useAsyncData(() => fetchBestSellers(8), []);

  return (
    <section className="container-shell py-14 sm:py-16">
      <SectionHeader
        eyebrow="Customer favorites"
        title="Best Sellers"
        description="The products our customers keep coming back for."
        linkTo="/shop?sort=rating-desc"
      />
      {loading ? <LoadingSpinner label="Loading best sellers..." /> : <ProductGrid products={products} />}
    </section>
  );
}
