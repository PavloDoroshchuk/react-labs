import { Link } from 'react-router-dom'

function ProductsPage() {
  return (
    <section>
      <h1>Список товарів</h1>
      <p>Сторінка каталогу.</p>
      <Link to="/products/new">Додати товар</Link>
    </section>
  )
}

export default ProductsPage
