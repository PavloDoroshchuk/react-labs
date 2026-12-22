import { useEffect, useState } from 'react'
import { getProduct, type Product } from '../api/products'
import { useProductChangesStore } from '../stores/productChangesStore'

type ProductState = {
  id: string
  product: Product | null
  status: 'loading' | 'success' | 'error'
  error: string
}

export function useProduct(id: string) {
  const [retry, setRetry] = useState(0)
  const added = useProductChangesStore((store) => store.added)
  const updated = useProductChangesStore((store) => store.updated)
  const deletedIds = useProductChangesStore((store) => store.deletedIds)
  const localProduct =
    added.find((product) => String(product.id) === id) ??
    updated.find((product) => String(product.id) === id)
  const isDeleted = deletedIds.some((deletedId) => String(deletedId) === id)
  const [state, setState] = useState<ProductState>({
    id,
    product: null,
    status: 'loading',
    error: '',
  })

  useEffect(() => {
    if (!id || localProduct || isDeleted) return

    const controller = new AbortController()

    getProduct(id, controller.signal)
      .then((product) => {
        setState({
          id,
          product,
          status: 'success',
          error: '',
        })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return

        setState({
          id,
          product: null,
          status: 'error',
          error:
            error instanceof Error
              ? error.message
              : 'Не вдалося завантажити товар',
        })
      })

    return () => controller.abort()
  }, [id, retry, localProduct, isDeleted])

  const isCurrentId = state.id === id

  return {
    product: isDeleted
      ? null
      : localProduct
        ? localProduct
        : isCurrentId
          ? state.product
          : null,
    status: isDeleted
      ? ('success' as const)
      : localProduct
        ? ('success' as const)
        : isCurrentId
          ? state.status
          : ('loading' as const),
    error: isCurrentId ? state.error : '',
    retry: () => {
      setState({
        id,
        product: null,
        status: 'loading',
        error: '',
      })
      setRetry((value) => value + 1)
    },
  }
}
