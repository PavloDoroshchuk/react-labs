import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../api/products'

export type CartItem = {
  product: Product
  quantity: number
}

type CartState = {
  items: CartItem[]
  addProduct: (product: Product) => void
  setQuantity: (productId: number | string, quantity: number) => void
  removeProduct: (productId: number | string) => void
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false

  const item = value as Partial<CartItem>
  if (!item.product || typeof item.product !== 'object') return false
  if (typeof item.quantity !== 'number' || item.quantity < 1) return false

  const product = item.product as Partial<Product>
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

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addProduct: (product) =>
        set((state) => {
          const existing = state.items.find(
            (item) => String(item.product.id) === String(product.id),
          )

          if (existing) {
            return {
              items: state.items.map((item) =>
                String(item.product.id) === String(product.id)
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            }
          }

          return { items: [...state.items, { product, quantity: 1 }] }
        }),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity > 0
              ? state.items.map((item) =>
                  String(item.product.id) === String(productId)
                    ? { ...item, quantity }
                    : item,
                )
              : state.items.filter(
                  (item) => String(item.product.id) !== String(productId),
                ),
        })),
      removeProduct: (productId) =>
        set((state) => ({
          items: state.items.filter(
            (item) => String(item.product.id) !== String(productId),
          ),
        })),
    }),
    {
      name: 'cart',
      merge: (persistedState, currentState) =>
        persistedState &&
        typeof persistedState === 'object' &&
        Array.isArray((persistedState as Partial<CartState>).items) &&
        (persistedState as Partial<CartState>).items?.every(isCartItem)
          ? ({
              ...currentState,
              items: (persistedState as Partial<CartState>).items,
            } as CartState)
          : currentState,
    },
  ),
)
