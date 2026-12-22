import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type CartState = {
  items: unknown[]
}

export const useCartStore = create<CartState>()(
  persist(
    () => ({
      items: [],
    }),
    {
      name: 'cart',
      merge: (persistedState, currentState) =>
        persistedState &&
        typeof persistedState === 'object' &&
        Array.isArray((persistedState as Partial<CartState>).items)
          ? (persistedState as CartState)
          : currentState,
    },
  ),
)
