import { Link } from "react-router-dom";
import { Zap, ArrowRight } from "lucide-react";
import ProductGrid from "../product/ProductGrid";
import CountdownTimer from "../ui/CountdownTimer";
import LoadingSpinner from "../ui/LoadingSpinner";
import { fetchFlashSaleProducts } from "../../services/productsApi";
import { useAsyncData } from "../../hooks/useAsyncData";

export default function FlashSale() {
  const { data: products, loading } = useAsyncData(() => fetchFlashSaleProducts(6), []);

  return (
    <section className="bg-ink py-14 sm:py-16 text-white">
      <div className="container-shell">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange/20 text-orange">
              <Zap size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-orange">Limited time</p>
              <h2 className="text-2xl sm:text-3xl font-bold">Flash Sale</h2>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <CountdownTimer variant="dark" />
            <Link to="/deals" className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-cyan hover:text-white">
              All deals <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        <div className="[&_.card-surface]:bg-slate-900 [&_.card-surface]:border-white/10">
          {loading ? <LoadingSpinner label="Loading deals..." /> : <ProductGrid products={products} />}
        </div>
      </div>
    </section>
  );
}
