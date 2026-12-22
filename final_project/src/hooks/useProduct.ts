import { useEffect, useState } from 'react'
import { getProduct, type Product } from '../api/products'

type ProductState = {
  id: string
  product: Product | null
  status: 'loading' | 'success' | 'error'
  error: string
}

export function useProduct(id: string) {
  const [retry, setRetry] = useState(0)
  const [state, setState] = useState<ProductState>({
    id,
    product: null,
    status: 'loading',
    error: '',
  })

  useEffect(() => {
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
  }, [id, retry])

  const isCurrentId = state.id === id

  return {
    product: isCurrentId ? state.product : null,
    status: isCurrentId ? state.status : ('loading' as const),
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
