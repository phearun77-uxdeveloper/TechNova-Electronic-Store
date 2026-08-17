import SectionHeader from "./SectionHeader";
import ProductGrid from "../product/ProductGrid";
import LoadingSpinner from "../ui/LoadingSpinner";
import { fetchNewArrivals } from "../../services/productsApi";
import { useAsyncData } from "../../hooks/useAsyncData";

export default function NewArrivals() {
  const { data: products, loading } = useAsyncData(() => fetchNewArrivals(8), []);

  return (
    <section className="bg-white dark:bg-slate-900/40 py-14 sm:py-16">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Just landed"
          title="New Arrivals"
          description="Fresh releases from our favorite brands, in stock now."
          linkTo="/shop?sort=newest"
        />
        {loading ? <LoadingSpinner label="Loading new arrivals..." /> : <ProductGrid products={products} />}
      </div>
    </section>
  );
}
