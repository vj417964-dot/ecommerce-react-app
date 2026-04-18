import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { fetchCategories, fetchProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import SkeletonGrid from "../components/SkeletonGrid";
import useDebounce from "../hooks/useDebounce";
import heroImg from "../assets/hero.png";

export default function Home() {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ category: "", rating: "", minPrice: "", maxPrice: "" });
  const [sortOption, setSortOption] = useState("default");
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 250);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchTerm(params.get("q") || "");
  }, [location.search]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    Promise.all([fetchProducts(), fetchCategories()])
      .then(([productData, categoryData]) => {
        if (!mounted) return;
        setProducts(productData);
        setCategories(categoryData);
      })
      .catch((err) => {
        setError(err.message || "Unable to load products.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const { category, rating, minPrice, maxPrice } = filters;
    let result = products;

    if (debouncedSearch.trim()) {
      const query = debouncedSearch.trim().toLowerCase();
      result = result.filter((product) =>
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    }

    if (category) {
      result = result.filter((product) => product.category === category);
    }

    if (rating) {
      result = result.filter((product) => product.rating?.rate >= Number(rating));
    }

    if (minPrice) {
      result = result.filter((product) => product.price >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter((product) => product.price <= Number(maxPrice));
    }

    switch (sortOption) {
      case "price-asc":
        return [...result].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...result].sort((a, b) => b.price - a.price);
      case "rating-desc":
        return [...result].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
      default:
        return result;
    }
  }, [products, filters, sortOption, debouncedSearch]);

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-emerald-500/15 px-4 py-1 text-xs uppercase tracking-[0.32em] text-emerald-200">
              New Collection
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Discover stunning products for your modern lifestyle.
            </h1>
            <p className="max-w-2xl text-slate-300">
              Browse curated favorites, shop the latest drops, and enjoy a sleek, joyful shopping experience.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#products" className="inline-flex rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                Shop now
              </a>
              <button className="inline-flex rounded-full border border-slate-700/80 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-emerald-400 hover:text-white">
                Explore new arrivals
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-4 shadow-xl shadow-slate-950/40">
            <div className="absolute inset-0 opacity-40 blur-3xl" style={{ background: "radial-gradient(circle, rgba(16,185,129,0.35), transparent 45%)" }} />
            <img
              src={heroImg}
              alt="Shop hero"
              className="relative mx-auto h-full max-h-[420px] w-full object-contain"
            />
          </div>
        </div>
      </section>

      <ProductFilters
        categories={categories}
        filters={filters}
        onFilterChange={setFilters}
        sortOption={sortOption}
        onSortChange={setSortOption}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-5 text-slate-300 shadow-2xl shadow-slate-950/30">
        <p>{filteredProducts.length} products found</p>
        <button
          type="button"
          className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-700"
          onClick={() => {
            setFilters({ category: "", rating: "", minPrice: "", maxPrice: "" });
            setSortOption("default");
            setSearchTerm("");
          }}
        >
          Reset filters
        </button>
      </div>

      {error && (
        <div className="rounded-[2rem] border border-rose-500/30 bg-rose-500/10 p-6 text-rose-200">
          {error}
        </div>
      )}

      {loading ? (
        <SkeletonGrid />
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-8 text-center text-slate-300 shadow-2xl shadow-slate-950/30">
          No products match your current filters.
        </div>
      ) : (
        <div id="products" className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
