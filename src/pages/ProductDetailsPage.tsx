import { Link, useParams } from 'react-router-dom'
import { useProductDetails } from '../hooks/useProductDetails'

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const { data, loading, error } = useProductDetails(id)

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 p-4 md:p-8">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
      >
        ← Back to products
      </Link>

      <article className="rounded-3xl border border-slate-100 bg-white p-6 shadow-lg md:p-10">
        {loading ? (
          <div
            className="space-y-4"
            role="status"
            aria-live="polite"
            data-testid="details-loading"
          >
            <div className="h-6 w-1/3 animate-pulse rounded bg-slate-100" />
            <div className="h-10 w-2/3 animate-pulse rounded bg-slate-100" />
            <div className="h-40 animate-pulse rounded bg-slate-100" />
          </div>
        ) : null}

        {error ? (
          <div className="space-y-3 text-center">
            <p className="text-lg font-semibold text-rose-600">
              Failed to load product.
            </p>
            <p className="text-slate-500">{error}</p>
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white"
            >
              Go back
            </Link>
          </div>
        ) : null}

        {data && !loading ? (
          <div className="space-y-6">
            <header className="space-y-2">
              <span className="text-sm font-medium uppercase tracking-wide text-brand-500">
                {data.category}
              </span>
              <h1 className="text-4xl font-bold text-slate-900">{data.name}</h1>
              <p className="text-2xl font-semibold text-slate-900">
                {currencyFormatter.format(data.price)}
              </p>
            </header>

            {data.description ? (
              <p className="text-lg text-slate-600">{data.description}</p>
            ) : (
              <p className="text-lg text-slate-400">
                No description available for this product.
              </p>
            )}

            <dl className="grid gap-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-slate-500">Category</dt>
                <dd className="text-base text-slate-900">{data.category}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Stock status</dt>
                <dd
                  className={`text-base font-semibold ${
                    data.inStock ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {data.inStock ? 'Available' : 'Out of stock'}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Product ID</dt>
                <dd className="text-base text-slate-900">{data.id}</dd>
              </div>
            </dl>
          </div>
        ) : null}
      </article>
    </div>
  )
}

