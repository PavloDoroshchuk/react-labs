import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  createProduct,
  updateProduct,
  type Product,
  type ProductInput,
} from '../api/products'
import ProductForm from '../components/ProductForm'
import type { ProductFormValues } from '../validation/productSchema'
import { DataState } from '../components/DataState'
import { useProduct } from '../hooks/useProduct'
import { useProductChangesStore } from '../stores/productChangesStore'

type ProductFormPageProps = {
  isEditing?: boolean
}

function ProductFormPage({ isEditing = false }: ProductFormPageProps) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const addProduct = useProductChangesStore((store) => store.addProduct)
  const updateStoredProduct = useProductChangesStore(
    (store) => store.updateProduct,
  )
  const added = useProductChangesStore((store) => store.added)
  const isLocalProduct =
    isEditing && Boolean(added.find((product) => String(product.id) === id))
  const { product, status, error, retry } = useProduct(
    isEditing ? (id ?? '') : '',
  )

  useEffect(() => {
    document.title = isEditing
      ? 'Редагування товару | Каталог'
      : 'Створення товару | Каталог'
  }, [isEditing])

  if (isEditing && status !== 'success') {
    return (
      <section>
        <h1>Редагування товару</h1>
        <DataState status={status} error={error} onRetry={retry} />
      </section>
    )
  }

  if (isEditing && !product) {
    return (
      <section>
        <h1>Товар не знайдено</h1>
      </section>
    )
  }

  const handleSubmit = async (values: ProductFormValues) => {
    setServerError('')
    setSuccessMessage('')
    const input: ProductInput = values
    const controller = new AbortController()

    try {
      if (isEditing && id) {
        if (isLocalProduct) {
          updateStoredProduct({
            ...(product as Product),
            ...input,
            id,
          })
          setSuccessMessage('Товар успішно оновлено')
          return
        }

        const updated = await updateProduct(id, input, controller.signal)
        updateStoredProduct(updated)
        setSuccessMessage('Товар успішно оновлено')
      } else {
        const created = await createProduct(input, controller.signal)
        const localProduct: Product = {
          ...created,
          id:
            typeof crypto.randomUUID === 'function'
              ? `local-${crypto.randomUUID()}`
              : `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          rating: created.rating ?? 0,
        }
        addProduct(localProduct)
        setSuccessMessage('Товар успішно створено')
      }
    } catch (requestError) {
      setServerError(
        requestError instanceof Error
          ? requestError.message
          : 'Не вдалося зберегти товар',
      )
    }
  }

  return (
    <section className="form-page">
      <header className="page-title">
        <p className="eyebrow">Керування каталогом</p>
        <h1>{isEditing ? 'Редагування товару' : 'Створення товару'}</h1>
        <p className="page-description">
          {isEditing
            ? 'Оновіть інформацію про товар'
            : 'Додайте товар до каталогу'}
        </p>
      </header>
      {serverError && (
        <p className="notice-error" role="alert">
          {serverError}
        </p>
      )}
      {successMessage && (
        <div className="notice-success" role="status">
          <p>{successMessage}</p>
          {isEditing && id && (
            <button type="button" onClick={() => navigate(`/products/${id}`)}>
              Переглянути товар
            </button>
          )}
        </div>
      )}
      <div className="form-panel">
        <ProductForm
          key={isEditing ? id : 'new-product'}
          initialValues={isEditing ? (product ?? undefined) : undefined}
          submitLabel={isEditing ? 'Зберегти зміни' : 'Створити товар'}
          onSubmit={handleSubmit}
        />
      </div>
    </section>
  )
}

export default ProductFormPage
