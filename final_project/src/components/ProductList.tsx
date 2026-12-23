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
          <div className="product-card-media">
            {product.thumbnail && (
              <img src={product.thumbnail} alt={product.title} />
            )}
          </div>
          <div className="product-card-content">
            <p className="product-category">{product.category}</p>
            <h2>
              <Link to={`/products/${product.id}`}>{product.title}</Link>
            </h2>
            <p className="product-card-description">{product.description}</p>
            <strong className="product-card-price">{product.price} $</strong>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default ProductList
