import { useEffect, useState } from 'react'
import { fetchProductById } from '../api/products'
import type { Product } from '../types/Product'

export function useProductDetails(id?: string) {
  const [data, setData] = useState<Product | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    const controller = new AbortController()
    let isMounted = true
    setLoading(true)
    setError(null)

    fetchProductById(id, controller.signal)
      .then((response) => {
        if (!isMounted) return
        setData(response)
      })
      .catch((err) => {
        if (!isMounted || err.name === 'AbortError') return
        setError(err.message ?? 'Unable to load product')
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })

    return () => {
      isMounted = false
      controller.abort()
    }
  }, [id])

  return { data, loading, error }
}

