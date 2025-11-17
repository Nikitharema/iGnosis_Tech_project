import type {
  Product,
  ProductListResponse,
  ProductSort,
} from '../types/Product'

export type FetchProductsParams = {
  query?: string
  category?: string
  page?: number
  limit?: number
  sort?: ProductSort
  signal?: AbortSignal
}

const BASE_URL = '/products'

export async function fetchProducts({
  query = '',
  category = '',
  page = 1,
  limit = 10,
  sort = 'default',
  signal,
}: FetchProductsParams): Promise<ProductListResponse> {
  const params = new URLSearchParams({
    query,
    category,
    page: String(page),
    limit: String(limit),
    sort,
  })

  const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal })
  if (!response.ok) {
    throw new Error('Unable to load products')
  }
  return response.json()
}

export async function fetchProductById(
  id: string,
  signal?: AbortSignal,
): Promise<Product> {
  const response = await fetch(`${BASE_URL}/${id}`, { signal })
  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? 'Product not found'
        : 'Unable to load product details',
    )
  }
  return response.json()
}

