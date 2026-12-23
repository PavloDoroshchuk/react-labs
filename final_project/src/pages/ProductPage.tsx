import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { deleteProduct } from '../api/products'
import { DataState } from '../components/DataState'
import { useProduct } from '../hooks/useProduct'
import { useCartStore } from '../stores/cartStore'
import { useProductChangesStore } from '../stores/productChangesStore'

function ProductPage() {
  const { id } = useParams()
  const { product, status, error, retry } = useProduct(id ?? '')
  const added = useProductChangesStore((store) => store.added)
  const deleteStoredProduct = useProductChangesStore(
    (store) => store.deleteProduct,
  )
  const addToCart = useCartStore((store) => store.addProduct)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [deleted, setDeleted] = useState(false)
  const isLocalProduct = added.some(
    (addedProduct) => String(addedProduct.id) === id,
  )

  useEffect(() => {
    document.title = product ? `${product.title} | Каталог` : 'Товар | Каталог'
  }, [product])

  const handleDelete = async () => {
    if (!id) return

    setDeleteError('')
    setDeleting(true)
    const controller = new AbortController()

    try {
      if (!isLocalProduct) {
        await deleteProduct(id, controller.signal)
      }

      deleteStoredProduct(id)
      setDeleted(true)
      setConfirmDelete(false)
    } catch (requestError) {
      setDeleteError(
        requestError instanceof Error
          ? requestError.message
          : 'Не вдалося видалити товар',
      )
    } finally {
      setDeleting(false)
    }
  }

  if (status !== 'success') {
    return (
      <section>
        <h1>Товар #{id}</h1>
        <DataState status={status} error={error} onRetry={retry} />
      </section>
    )
  }

  if (!product) {
    if (deleted) {
      return (
        <section className="product-page">
          <h1>Товар видалено</h1>
          <Link to="/">Повернутися до каталогу</Link>
        </section>
      )
    }

    return (
      <section className="product-page">
        <h1>Товар не знайдено</h1>
        <Link to="/">До каталогу</Link>
      </section>
    )
  }

  return (
    <section className="product-page">
      <Link className="back-link" to="/">
        До каталогу
      </Link>
      <div className="product-detail-layout">
        <div className="product-detail-media">
          {product.thumbnail && (
            <img
              className="product-detail-image"
              src={product.thumbnail}
              alt={product.title}
            />
          )}
        </div>
        <div className="product-detail-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="product-description">{product.description}</p>
          <p className="product-detail-price">{product.price} $</p>
          <dl className="product-facts">
            {product.brand && (
              <>
                <dt>Бренд</dt>
                <dd>{product.brand}</dd>
              </>
            )}
            <dt>Наявність</dt>
            <dd>{product.stock} шт.</dd>
          </dl>
          {deleteError && (
            <p className="notice-error" role="alert">
              {deleteError}
            </p>
          )}
          {deleted ? (
            <p className="notice-success" role="status">
              Товар видалено
            </p>
          ) : (
            <div className="product-actions">
              <Link
                className="button button-primary"
                to={`/products/${id}/edit`}
              >
                Редагувати товар
              </Link>
              <button
                className="button-secondary"
                type="button"
                onClick={() => addToCart(product)}
              >
                Додати в кошик
              </button>
              {confirmDelete ? (
                <div
                  className="delete-confirmation"
                  role="group"
                  aria-label="Підтвердження видалення"
                >
                  <p>Видалити цей товар?</p>
                  <button
                    className="button-danger"
                    type="button"
                    onClick={handleDelete}
                    disabled={deleting}
                  >
                    {deleting ? 'Видалення' : 'Так, видалити'}
                  </button>
                  <button
                    className="button-secondary"
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    disabled={deleting}
                  >
                    Скасувати
                  </button>
                </div>
              ) : (
                <button
                  className="button-danger"
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                >
                  Видалити товар
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ProductPage
