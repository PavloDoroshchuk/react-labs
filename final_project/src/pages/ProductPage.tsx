import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DataState } from '../components/DataState'
import { useProduct } from '../hooks/useProduct'

function ProductPage() {
  const { id } = useParams()
  const { product, status, error, retry } = useProduct(id ?? '')

  useEffect(() => {
    document.title = product ? `${product.title} | Каталог` : 'Товар | Каталог'
  }, [product])

  if (status !== 'success') {
    return (
      <section>
        <h1>Товар #{id}</h1>
        <DataState status={status} error={error} onRetry={retry} />
      </section>
    )
  }

  if (!product) {
    return (
      <section>
        <h1>Товар не знайдено</h1>
        <Link to="/">До каталогу</Link>
      </section>
    )
  }

  return (
    <section>
      <h1>{product.title}</h1>
      {product.thumbnail && (
        <img
          className="product-detail-image"
          src={product.thumbnail}
          alt={product.title}
        />
      )}
      <p>{product.description}</p>
      <dl>
        <dt>Ціна</dt>
        <dd>{product.price} $</dd>
        <dt>Категорія</dt>
        <dd>{product.category}</dd>
        {product.brand && (
          <>
            <dt>Бренд</dt>
            <dd>{product.brand}</dd>
          </>
        )}
        <dt>Наявність</dt>
        <dd>{product.stock} шт.</dd>
      </dl>
      <Link to={`/products/${id}/edit`}>Редагувати товар</Link>
    </section>
  )
}

export default ProductPage
