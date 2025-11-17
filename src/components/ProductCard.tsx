import { Link } from 'react-router-dom'
import type { Product } from '../types/Product'

type ProductCardProps = {
  product: Product
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article
      className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200"
      aria-labelledby={`product-${product.id}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
            {product.category}
          </p>
          <h3
            id={`product-${product.id}`}
            className="mt-1 text-lg font-semibold text-slate-900"
          >
            {product.name}
          </h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            product.inStock
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-rose-50 text-rose-600'
          }`}
        >
          {product.inStock ? 'In stock' : 'Out of stock'}
        </span>
      </div>

      <p className="mt-6 text-2xl font-semibold text-slate-900">
        {currencyFormatter.format(product.price)}
      </p>

      {product.description ? (
        <p className="mt-2 text-sm text-slate-500">{product.description}</p>
      ) : null}

      <Link
        to={`/products/${product.id}`}
        className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-brand-600 hover:text-brand-700"
        aria-label={`View details for ${product.name}`}
      >
        View details
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  )
}

