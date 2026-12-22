import { Link } from 'react-router-dom'
import type { Product } from '../api/products'

type ProductListProps = {
  products: Product[]
}

function ProductList({ products }: ProductListProps) {
  return (
    <ul className="product-list">
      {products.map((product) => (
        <li className="product-card" key={product.id}>
          {product.thumbnail && (
            <img src={product.thumbnail} alt={product.title} />
          )}
          <div>
            <h2>
              <Link to={`/products/${product.id}`}>{product.title}</Link>
            </h2>
            <p>{product.description}</p>
            <strong>{product.price} $</strong>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default ProductList
