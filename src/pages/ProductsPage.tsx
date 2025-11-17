import { useMemo, useState } from 'react'
import { Toolbar } from '../components/Toolbar'
import { ProductCard } from '../components/ProductCard'
import { Pagination } from '../components/Pagination'
import { useProducts } from '../hooks/useProducts'
import type { ProductSort } from '../types/Product'

const CATEGORY_OPTIONS = ['Electronics', 'Home', 'Clothing', 'Books']
const PAGE_SIZE = 8

export function ProductsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState<ProductSort>('default')
  const [page, setPage] = useState(1)
  const { data, total, loading, error, refetch } = useProducts({
    query,
    category,
    sort,
    page,
    limit: PAGE_SIZE,
  })

  const hasResults = data.length > 0
  const showEmpty = !loading && !error && !hasResults
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  const toolbarCategories = useMemo(() => {
    const merged = new Set([...CATEGORY_OPTIONS, category].filter(Boolean))
    return Array.from(merged)
  }, [category])

  const handleReset = () => {
    setQuery('')
    setCategory('')
    setSort('default')
    setPage(1)
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:p-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-500">
          Listings Manager
        </p>
        <h1 className="text-3xl font-bold text-slate-900">Products</h1>
        <p className="text-base text-slate-500">
          Search, filter, and sort through the catalog powered by the mocked API.
        </p>
      </header>

      <Toolbar
        query={query}
        category={category}
        sort={sort}
        categories={toolbarCategories}
        onQueryChange={(value) => {
          setPage(1)
          setQuery(value)
        }}
        onCategoryChange={(value) => {
          setPage(1)
          setCategory(value)
        }}
        onSortChange={(value) => {
          setPage(1)
          setSort(value)
        }}
        onReset={handleReset}
      />

      <section
        aria-live="polite"
        className="min-h-[300px] rounded-3xl border border-dashed border-slate-200 bg-white/60 p-4 md:p-6"
      >
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: PAGE_SIZE }).map((_, index) => (
              <div
                key={index}
                className="h-48 animate-pulse rounded-2xl bg-slate-100"
                data-testid="product-skeleton"
              />
            ))}
          </div>
        ) : null}

        {error ? (
          <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <p className="text-lg font-semibold text-rose-600">
              Something went wrong.
            </p>
            <p className="text-slate-500">{error}</p>
            <button
              type="button"
              onClick={refetch}
              className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-brand-500"
            >
              Retry
            </button>
          </div>
        ) : null}

        {showEmpty ? (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
            <p className="text-lg font-semibold text-slate-900">
              No products found
            </p>
            <p className="text-slate-500">
              Try adjusting your filters or search query.
            </p>
          </div>
        ) : null}

        {hasResults && !loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : null}
      </section>

      {total > 0 ? (
        <Pagination
          page={page}
          limit={PAGE_SIZE}
          total={total}
          onPageChange={(nextPage) => {
            if (nextPage < 1 || nextPage > totalPages) return
            setPage(nextPage)
          }}
        />
      ) : null}
    </div>
  )
}

