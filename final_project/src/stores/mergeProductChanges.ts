import type { Product } from '../api/products'

export type ProductChanges = {
  added: Product[]
  updated: Product[]
  deletedIds: Array<number | string>
}

export function mergeProductChanges(
  apiProducts: Product[],
  changes: ProductChanges,
): Product[] {
  const deleted = new Set(changes.deletedIds.map(String))
  const updated = new Map(
    changes.updated.map((product) => [String(product.id), product]),
  )

  const mergedApiProducts = apiProducts
    .filter((product) => !deleted.has(String(product.id)))
    .map((product) => updated.get(String(product.id)) ?? product)

  const added = changes.added
    .filter((product) => !deleted.has(String(product.id)))
    .map((product) => updated.get(String(product.id)) ?? product)

  return [...added, ...mergedApiProducts]
}
