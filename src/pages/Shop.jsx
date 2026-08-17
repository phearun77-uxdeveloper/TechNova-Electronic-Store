import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import Sidebar from "../components/layout/Sidebar";
import SearchBar from "../components/filters/SearchBar";
import CategoryFilter from "../components/filters/CategoryFilter";
import BrandFilter from "../components/filters/BrandFilter";
import PriceFilter, { PRICE_MAX } from "../components/filters/PriceFilter";
import RatingFilter from "../components/filters/RatingFilter";
import SortDropdown from "../components/filters/SortDropdown";
import ProductGrid from "../components/product/ProductGrid";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { fetchProducts } from "../services/productsApi";
import { useDebounce } from "../hooks/useDebounce";

const PAGE_SIZE = 12;

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [brands, setBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState(searchParams.get("sort") || "featured");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(search, 250);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, brands, maxPrice, minRating, sort]);

  useEffect(() => {
    const params = {};
    if (category !== "all") params.category = category;
    if (search) params.search = search;
    if (sort !== "featured") params.sort = sort;
    setSearchParams(params, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, sort]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchProducts({ category, brands, maxPrice, minRating, search: debouncedSearch, sort })
      .then((data) => {
        if (!cancelled) setFiltered(data);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [category, brands, maxPrice, minRating, debouncedSearch, sort]);

  const toggleBrand = (brand) => {
    setBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]));
  };

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const activeFilterCount =
    (category !== "all" ? 1 : 0) + brands.length + (maxPrice < PRICE_MAX ? 1 : 0) + (minRating > 0 ? 1 : 0);

  const clearFilters = () => {
    setCategory("all");
    setBrands([]);
    setMaxPrice(PRICE_MAX);
    setMinRating(0);
  };

  const FilterContent = (
    <div className="flex flex-col gap-7">
      <CategoryFilter selected={category} onChange={setCategory} />
      <BrandFilter selected={brands} onToggle={toggleBrand} />
      <PriceFilter value={maxPrice} onChange={setMaxPrice} />
      <RatingFilter selected={minRating} onChange={setMinRating} />
      {activeFilterCount > 0 && (
        <Button variant="outline" size="sm" onClick={clearFilters}>
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="container-shell py-8 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-ink dark:text-white">Shop All Products</h1>
        <p className="mt-1 text-sm text-slate">{filtered.length} products found</p>
      </div>

      <div className="mb-6">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      <div className="flex gap-8">
        <Sidebar>{FilterContent}</Sidebar>

        <div className="flex-1 min-w-0">
          <div className="mb-5 flex items-center justify-between gap-3">
            <Button
              variant="outline"
              size="sm"
              icon={SlidersHorizontal}
              onClick={() => setFiltersOpen(true)}
              className="lg:hidden"
            >
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </Button>
            <div className="ml-auto">
              <SortDropdown value={sort} onChange={setSort} />
            </div>
          </div>

          {loading ? (
            <LoadingSpinner label="Loading products..." />
          ) : (
            <>
              <ProductGrid products={paginated} />

              {totalPages > 1 && (
                <nav className="mt-10 flex items-center justify-center gap-1.5" aria-label="Pagination">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Prev
                  </Button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      aria-current={page === i + 1 ? "page" : undefined}
                      className={`h-9 w-9 rounded-lg text-sm font-medium ${
                        page === i + 1 ? "bg-blue text-white" : "text-slate hover:bg-blue/10"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                  </Button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>

      <Modal isOpen={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filters">
        {FilterContent}
        <Button className="mt-6 w-full" onClick={() => setFiltersOpen(false)}>
          Show {filtered.length} results
        </Button>
      </Modal>
    </div>
  );
}
