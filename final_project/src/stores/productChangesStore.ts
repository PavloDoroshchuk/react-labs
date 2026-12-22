import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../api/products'

type ProductChangesState = {
  added: Product[]
  updated: Product[]
  deletedIds: Array<number | string>
  addProduct: (product: Product) => void
  updateProduct: (product: Product) => void
  deleteProduct: (id: number | string) => void
}

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== 'object') return false

  const product = value as Partial<Product>
  return (
    (typeof product.id === 'number' || typeof product.id === 'string') &&
    typeof product.title === 'string' &&
    typeof product.description === 'string' &&
    typeof product.price === 'number' &&
    typeof product.thumbnail === 'string' &&
    typeof product.category === 'string' &&
    typeof product.stock === 'number' &&
    typeof product.rating === 'number'
  )
}

function isValidPersistedState(value: unknown) {
  if (!value || typeof value !== 'object') return false

  const state = value as {
    added?: unknown
    updated?: unknown
    deletedIds?: unknown
  }

  return (
    Array.isArray(state.added) &&
    state.added.every(isProduct) &&
    Array.isArray(state.updated) &&
    state.updated.every(isProduct) &&
    Array.isArray(state.deletedIds) &&
    state.deletedIds.every(
      (id) => typeof id === 'number' || typeof id === 'string',
    )
  )
}

export const useProductChangesStore = create<ProductChangesState>()(
  persist(
    (set) => ({
      added: [],
      updated: [],
      deletedIds: [],
      addProduct: (product) =>
        set((state) => ({
          added: [...state.added, product],
          deletedIds: state.deletedIds.filter(
            (id) => String(id) !== String(product.id),
          ),
        })),
      updateProduct: (product) =>
        set((state) => ({
          updated: [
            ...state.updated.filter(
              (item) => String(item.id) !== String(product.id),
            ),
            product,
          ],
        })),
      deleteProduct: (id) =>
        set((state) => ({
          added: state.added.filter(
            (product) => String(product.id) !== String(id),
          ),
          updated: state.updated.filter(
            (product) => String(product.id) !== String(id),
          ),
          deletedIds: state.deletedIds.some(
            (deletedId) => String(deletedId) === String(id),
          )
            ? state.deletedIds
            : [...state.deletedIds, id],
        })),
    }),
    {
      name: 'product-changes',
      merge: (persistedState, currentState) =>
        isValidPersistedState(persistedState)
          ? {
              ...currentState,
              ...(persistedState as Pick<
                ProductChangesState,
                'added' | 'updated' | 'deletedIds'
              >),
            }
          : currentState,
    },
  ),
)
