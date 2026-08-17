import SectionHeader from "./SectionHeader";
import ProductGrid from "../product/ProductGrid";
import LoadingSpinner from "../ui/LoadingSpinner";
import { fetchFeaturedProducts } from "../../services/productsApi";
import { useAsyncData } from "../../hooks/useAsyncData";

export default function FeaturedProducts() {
  const { data: products, loading } = useAsyncData(() => fetchFeaturedProducts(8), []);

  return (
    <section className="container-shell py-14 sm:py-16">
      <SectionHeader
        eyebrow="Curated picks"
        title="Featured Products"
        description="Handpicked tech our team is genuinely excited about right now."
        linkTo="/shop"
      />
      {loading ? <LoadingSpinner label="Loading featured products..." /> : <ProductGrid products={products} />}
    </section>
  );
}
