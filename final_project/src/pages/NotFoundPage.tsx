import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  useEffect(() => {
    document.title = 'Сторінку не знайдено | Каталог'
  }, [])

  return (
    <section className="not-found-page">
      <p className="eyebrow">Помилка 404</p>
      <h1>Сторінку не знайдено</h1>
      <p>Перевірте адресу або поверніться до каталогу</p>
      <Link className="button" to="/">
        Повернутися до каталогу
      </Link>
    </section>
  )
}

export default NotFoundPage
