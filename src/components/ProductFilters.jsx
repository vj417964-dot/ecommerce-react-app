export default function ProductFilters({
  categories,
  filters,
  onFilterChange,
  sortOption,
  onSortChange,
  searchTerm,
  onSearchChange,
}) {
  return (
    <section className="rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Filters</p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <label className="block text-sm text-slate-200">
              Search
              <input
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products"
                className="mt-2 w-full rounded-3xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
              />
            </label>
            <label className="block text-sm text-slate-200">
              Category
              <select
                value={filters.category}
                onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
              >
                <option value="">All categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm text-slate-200">
              Min price
              <input
                type="number"
                min={0}
                value={filters.minPrice}
                onChange={(e) => onFilterChange({ ...filters, minPrice: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
              />
            </label>
            <label className="block text-sm text-slate-200">
              Max price
              <input
                type="number"
                min={0}
                value={filters.maxPrice}
                onChange={(e) => onFilterChange({ ...filters, maxPrice: e.target.value })}
                className="mt-2 w-full rounded-3xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
              />
            </label>
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-sm text-slate-200">
            Rating
            <select
              value={filters.rating}
              onChange={(e) => onFilterChange({ ...filters, rating: e.target.value })}
              className="mt-2 w-full rounded-3xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
            >
              <option value="">Any rating</option>
              <option value="4">4 stars & up</option>
              <option value="3">3 stars & up</option>
              <option value="2">2 stars & up</option>
              <option value="1">1 star & up</option>
            </select>
          </label>

          <label className="block text-sm text-slate-200">
            Sort by
            <select
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value)}
              className="mt-2 w-full rounded-3xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating: High to Low</option>
            </select>
          </label>
        </div>
      </div>
    </section>
  );
}
