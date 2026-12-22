import { useParams } from 'react-router-dom'

type ProductFormPageProps = {
  isEditing?: boolean
}

function ProductFormPage({ isEditing = false }: ProductFormPageProps) {
  const { id } = useParams()

  return (
    <section>
      <h1>{isEditing ? `Редагування товару #${id}` : 'Створення товару'}</h1>
      <p>Сторінка форми товару.</p>
    </section>
  )
}

export default ProductFormPage
