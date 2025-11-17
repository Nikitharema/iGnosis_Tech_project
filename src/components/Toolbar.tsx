import type { ProductSort } from '../types/Product'

type ToolbarProps = {
  query: string
  category: string
  sort: ProductSort
  categories: string[]
  onQueryChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onSortChange: (value: ProductSort) => void
  onReset: () => void
}

export function Toolbar({
  query,
  category,
  sort,
  categories,
  onQueryChange,
  onCategoryChange,
  onSortChange,
  onReset,
}: ToolbarProps) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row">
        <label className="flex flex-1 flex-col text-sm font-semibold text-slate-600">
          Search
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className="mt-1 rounded-xl border border-slate-200 px-3 py-2 text-base text-slate-900 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            placeholder="Search by name"
            type="search"
            aria-label="Search products by name"
          />
        </label>

        <label className="flex flex-col text-sm font-semibold text-slate-600">
          Category
          <select
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="mt-1 rounded-xl border border-slate-200 px-3 py-2 text-base text-slate-900 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            aria-label="Filter products by category"
          >
            <option value="">All categories</option>
            {categories.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col text-sm font-semibold text-slate-600">
          Sort by
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value as ProductSort)}
            className="mt-1 rounded-xl border border-slate-200 px-3 py-2 text-base text-slate-900 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            aria-label="Sort products"
          >
            <option value="default">Featured</option>
            <option value="name-asc">Name A → Z</option>
            <option value="price-asc">Price low → high</option>
          </select>
        </label>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
      >
        Reset
      </button>
    </section>
  )
}

