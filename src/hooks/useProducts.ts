import { useEffect, useState } from 'react'
import { fetchProducts } from '../api/products'
import type { Product, ProductSort } from '../types/Product'

export type UseProductsOptions = {
  query: string
  category: string
  page: number
  limit: number
  sort: ProductSort
}

export type UseProductsResult = {
  data: Product[]
  total: number
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useProducts({
  query,
  category,
  page,
  limit,
  sort,
}: UseProductsOptions): UseProductsResult {
  const [data, setData] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    let isMounted = true
    setLoading(true)
    setError(null)

    fetchProducts({
      query,
      category,
      page,
      limit,
      sort,
      signal: controller.signal,
    })
      .then((response) => {
        if (!isMounted) return
        setData(response.items)
        setTotal(response.total)
      })
      .catch((err) => {
        if (!isMounted || err.name === 'AbortError') return
        setError(err.message ?? 'Unexpected error')
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })

    return () => {
      isMounted = false
      controller.abort()
    }
  }, [query, category, page, limit, sort, reloadKey])

  return {
    data,
    total,
    loading,
    error,
    refetch: () => setReloadKey((key) => key + 1),
  }
}

