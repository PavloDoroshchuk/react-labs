import { useEffect, useState } from 'react'
import { getProducts, type Product } from '../api/products'
import { mergeProductChanges } from '../stores/mergeProductChanges'
import { useProductChangesStore } from '../stores/productChangesStore'

type ProductsState = {
  query: string
  products: Product[]
  status: 'loading' | 'success' | 'error'
  error: string
}

export function useProducts(query: string) {
  const [retry, setRetry] = useState(0)
  const added = useProductChangesStore((store) => store.added)
  const updated = useProductChangesStore((store) => store.updated)
  const deletedIds = useProductChangesStore((store) => store.deletedIds)
  const [state, setState] = useState<ProductsState>({
    query,
    products: [],
    status: 'loading',
    error: '',
  })

  useEffect(() => {
    const controller = new AbortController()

    getProducts(query, controller.signal)
      .then((products) => {
        setState({
          query,
          products,
          status: 'success',
          error: '',
        })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return

        setState({
          query,
          products: [],
          status: 'error',
          error:
            error instanceof Error
              ? error.message
              : 'Не вдалося завантажити товари',
        })
      })

    return () => controller.abort()
  }, [query, retry, added, updated, deletedIds])

  const isCurrentQuery = state.query === query
  const mergedProducts = mergeProductChanges(
    isCurrentQuery ? state.products : [],
    { added, updated, deletedIds },
  )

  return {
    products: isCurrentQuery ? mergedProducts : [],
    status: isCurrentQuery ? state.status : ('loading' as const),
    error: isCurrentQuery ? state.error : '',
    retry: () => {
      setState({
        query,
        products: [],
        status: 'loading',
        error: '',
      })
      setRetry((value) => value + 1)
    },
  }
}
