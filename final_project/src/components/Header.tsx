import { NavLink } from 'react-router-dom'
import { useCartStore } from '../stores/cartStore'
import './Header.css'

function Header() {
  const itemCount = useCartStore((store) =>
    store.items.reduce((total, item) => total + item.quantity, 0),
  )

  return (
    <header className="header">
      <nav className="header-nav" aria-label="Основна навігація">
        <NavLink className="brand" to="/">
          Каталог товарів
        </NavLink>
        <NavLink to="/cart">
          Кошик
          <span
            className="cart-count"
            aria-label={`Кількість товарів у кошику: ${itemCount}`}
          >
            {itemCount}
          </span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
