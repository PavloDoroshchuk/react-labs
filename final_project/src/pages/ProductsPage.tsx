import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { DataState } from '../components/DataState'
import ProductList from '../components/ProductList'
import { useProducts } from '../hooks/useProducts'

function ProductsPage() {
  const [searchInput, setSearchInput] = useState('')
  const [query, setQuery] = useState('')
  const { products, status, error, retry } = useProducts(query)

  useEffect(() => {
    document.title = 'Список товарів | Каталог'

    const timeout = window.setTimeout(() => {
      setQuery(searchInput)
    }, 300)

    return () => window.clearTimeout(timeout)
  }, [searchInput])

  return (
    <section className="catalog-page">
      <header className="catalog-heading">
        <div className="catalog-heading-copy">
          <h1>Список товарів</h1>
          <p>Переглядайте й редагуйте товари, додавайте їх до кошика</p>
        </div>
        <Link className="button button-primary" to="/products/new">
          Додати товар
        </Link>
      </header>
      <div className="catalog-toolbar">
        <div className="search-field">
          <label htmlFor="product-search">Пошук товарів</label>
          <input
            id="product-search"
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Назва товару"
          />
        </div>
        {status === 'success' && (
          <p className="result-count">Знайдено: {products.length}</p>
        )}
      </div>
      {status !== 'success' ? (
        <DataState status={status} error={error} onRetry={retry} />
      ) : products.length === 0 ? (
        <p className="state-panel empty-state" role="status">
          Товарів не знайдено
        </p>
      ) : (
        <ProductList products={products} />
      )}
    </section>
  )
}

export default ProductsPage
