type PaginationProps = {
  page: number
  limit: number
  total: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, limit, total, onPageChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const isFirstPage = page <= 1
  const isLastPage = page * limit >= total

  return (
    <nav
      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white px-5 py-3 text-sm shadow-sm"
      aria-label="Pagination"
    >
      <p className="text-slate-600">
        Showing{' '}
        <span className="font-semibold text-slate-900">
          {total === 0 ? 0 : (page - 1) * limit + 1}-
          {Math.min(page * limit, total)}
        </span>{' '}
        of <span className="font-semibold text-slate-900">{total}</span> products
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={isFirstPage}
          className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-40 hover:border-slate-300 hover:text-slate-900"
        >
          Prev
        </button>
        <span className="text-slate-500">
          Page <span className="font-semibold text-slate-900">{page}</span> of{' '}
          <span className="font-semibold text-slate-900">{totalPages}</span>
        </span>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={isLastPage || total === 0}
          className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-40 hover:border-slate-300 hover:text-slate-900"
        >
          Next
        </button>
      </div>
    </nav>
  )
}

