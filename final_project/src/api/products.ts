export type Product = {
  id: number | string
  title: string
  description: string
  price: number
  thumbnail: string
  category: string
  brand?: string
  stock: number
  rating: number
}

type ProductsResponse = {
  products: Product[]
  total: number
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Помилка сервера: ${response.status}`)
  }

  return response.json() as Promise<T>
}

export async function getProducts(
  query: string,
  signal: AbortSignal,
): Promise<Product[]> {
  const search = query.trim()
  const url = search
    ? `${apiBaseUrl}/products/search?q=${encodeURIComponent(search)}`
    : `${apiBaseUrl}/products`

  const response = await fetch(url, { signal })
  const data = await readJson<ProductsResponse>(response)
  return data.products
}

export async function getProduct(
  id: string,
  signal: AbortSignal,
): Promise<Product> {
  const response = await fetch(`${apiBaseUrl}/products/${id}`, { signal })
  return readJson<Product>(response)
}
