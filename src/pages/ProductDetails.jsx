import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import ProductSpecifications from "../components/product/ProductSpecifications";
import ProductReviews from "../components/product/ProductReviews";
import ProductGrid from "../components/product/ProductGrid";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { fetchProductById, fetchRelatedProducts } from "../services/productsApi";
import { CATEGORIES } from "../constants";
import { classNames } from "../utils/format";

const TABS = [
  { id: "specs", label: "Specifications" },
  { id: "reviews", label: "Reviews" },
];

export default function ProductDetails() {
  const { id } = useParams();
  const [tab, setTab] = useState("specs");
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    fetchProductById(id)
      .then((p) => {
        if (cancelled) return;
        setProduct(p);
        return fetchRelatedProducts(p, 4).then((r) => {
          if (!cancelled) setRelated(r);
        });
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (notFound) return <Navigate to="/shop" replace />;
  if (loading || !product) return <LoadingSpinner fullPage label="Loading product..." />;

  const categoryLabel = CATEGORIES.find((c) => c.id === product.category)?.label || product.category;

  return (
    <div className="container-shell py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate">
        <Link to="/" className="hover:text-blue">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-blue">Shop</Link>
        <ChevronRight size={12} />
        <Link to={`/shop?category=${product.category}`} className="hover:text-blue">{categoryLabel}</Link>
        <ChevronRight size={12} />
        <span className="text-ink dark:text-white line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.gallery} name={product.name} />
        <ProductInfo product={product} />
      </div>

      <div className="mt-14">
        <div className="flex gap-6 border-b border-slate-200 dark:border-slate-800" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={classNames(
                "relative pb-3 text-sm font-semibold transition-colors",
                tab === t.id ? "text-blue" : "text-slate hover:text-ink dark:hover:text-white"
              )}
            >
              {t.label}
              {tab === t.id && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-blue" />}
            </button>
          ))}
        </div>
        <div className="pt-7">
          {tab === "specs" ? (
            <ProductSpecifications specifications={product.specifications} />
          ) : (
            <ProductReviews product={product} />
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold text-ink dark:text-white">Related Products</h2>
          <ProductGrid products={related} />
        </div>
      )}
    </div>
  );
}
