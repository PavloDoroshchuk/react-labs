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
    <section>
      <div className="page-heading">
        <h1>Список товарів</h1>
        <Link to="/products/new">Додати товар</Link>
      </div>
      <label htmlFor="product-search">Пошук товарів</label>
      <input
        id="product-search"
        type="search"
        value={searchInput}
        onChange={(event) => setSearchInput(event.target.value)}
        placeholder="Назва товару"
      />
      {status !== 'success' ? (
        <DataState status={status} error={error} onRetry={() => retry()} />
      ) : products.length === 0 ? (
        <p role="status">Товарів не знайдено.</p>
      ) : (
        <ProductList products={products} />
      )}
    </section>
  )
}

export default ProductsPage
