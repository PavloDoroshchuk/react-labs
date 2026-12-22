import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  useEffect(() => {
    document.title = 'Сторінку не знайдено | Каталог'
  }, [])

  return (
    <section>
      <h1>Сторінку не знайдено</h1>
      <p>Такої сторінки не існує.</p>
      <Link to="/">Повернутися до каталогу</Link>
    </section>
  )
}

export default NotFoundPage
