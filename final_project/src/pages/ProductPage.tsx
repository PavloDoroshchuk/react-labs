import { Link, useParams } from 'react-router-dom'

function ProductPage() {
  const { id } = useParams()

  return (
    <section>
      <h1>Товар #{id}</h1>
      <p>Сторінка деталей товару.</p>
      <Link to={`/products/${id}/edit`}>Редагувати</Link>
    </section>
  )
}

export default ProductPage
