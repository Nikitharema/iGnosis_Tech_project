export type Product = {
  id: string
  name: string
  price: number
  category: string
  inStock: boolean
  description?: string
}

export type ProductListResponse = {
  items: Product[]
  page: number
  limit: number
  total: number
}

export type ProductSort = 'name-asc' | 'price-asc' | 'default'

export type ProductsQuery = {
  query?: string
  category?: string
  page?: number
  limit?: number
  sort?: ProductSort
}

