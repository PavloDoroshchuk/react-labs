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

export type ProductInput = {
  title: string
  description: string
  price: number
  thumbnail: string
  category: string
  brand?: string
  stock: number
}

export async function createProduct(
  input: ProductInput,
  signal: AbortSignal,
): Promise<Product> {
  const response = await fetch(`${apiBaseUrl}/products/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    signal,
  })

  const product = await readJson<Partial<Product>>(response)
  return {
    ...input,
    id: product.id ?? 0,
    rating: product.rating ?? 0,
  }
}

export async function updateProduct(
  id: string,
  input: ProductInput,
  signal: AbortSignal,
): Promise<Product> {
  const response = await fetch(`${apiBaseUrl}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    signal,
  })

  const product = await readJson<Partial<Product>>(response)
  return {
    ...input,
    id: id,
    rating: product.rating ?? 0,
  }
}

export async function deleteProduct(
  id: string,
  signal: AbortSignal,
): Promise<void> {
  const response = await fetch(`${apiBaseUrl}/products/${id}`, {
    method: 'DELETE',
    signal,
  })

  await readJson<unknown>(response)
}
