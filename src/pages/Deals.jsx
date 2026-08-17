import { useMemo, useState } from "react";
import { Zap, Tag } from "lucide-react";
import ProductGrid from "../components/product/ProductGrid";
import CountdownTimer from "../components/ui/CountdownTimer";
import Button from "../components/ui/Button";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { fetchDealsProducts, fetchFlashSaleProducts } from "../services/productsApi";
import { useAsyncData } from "../hooks/useAsyncData";

const MIN_DISCOUNTS = [
  { label: "All Deals", value: 0 },
  { label: "20% Off+", value: 20 },
  { label: "15% Off+", value: 15 },
  { label: "10% Off+", value: 10 },
];

export default function Deals() {
  const [minDiscount, setMinDiscount] = useState(0);
  const { data: flashProducts, loading: flashLoading } = useAsyncData(() => fetchFlashSaleProducts(6), []);
  const { data: allDeals, loading: dealsLoading } = useAsyncData(() => fetchDealsProducts(), []);

  const filtered = useMemo(
    () => (allDeals || []).filter((p) => p.discount >= minDiscount).sort((a, b) => b.discount - a.discount),
    [allDeals, minDiscount]
  );

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-ink via-ink to-blue-dark py-14 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 85% 20%, rgba(249,115,22,0.4), transparent 45%)" }}
          aria-hidden="true"
        />
        <div className="container-shell relative flex flex-col items-start gap-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange/20 px-3 py-1.5 text-xs font-semibold text-orange">
            <Zap size={13} /> Deals & Special Offers
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold">Flash Sale ends soon</h1>
          <p className="max-w-lg text-sm text-slate-300">
            Deep discounts on laptops, phones, and gear — while supplies last.
          </p>
          <CountdownTimer variant="dark" />
        </div>
      </section>

      <section className="container-shell py-12">
        <h2 className="mb-6 text-xl font-bold text-ink dark:text-white">Today's Flash Sale</h2>
        {flashLoading ? <LoadingSpinner label="Loading flash sale..." /> : <ProductGrid products={flashProducts} />}
      </section>

      <section className="container-shell pb-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="flex items-center gap-2 text-xl font-bold text-ink dark:text-white">
            <Tag className="text-blue" size={20} /> All Discounted Products
          </h2>
          <div className="flex flex-wrap gap-2">
            {MIN_DISCOUNTS.map((opt) => (
              <Button
                key={opt.value}
                size="sm"
                variant={minDiscount === opt.value ? "primary" : "outline"}
                onClick={() => setMinDiscount(opt.value)}
              >
                {opt.label}
              </Button>
            ))}
          </div>
        </div>
        {dealsLoading ? <LoadingSpinner label="Loading deals..." /> : <ProductGrid products={filtered} />}
      </section>
    </div>
  );
}
