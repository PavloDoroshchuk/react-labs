import { NavLink } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <nav className="header-nav" aria-label="Основна навігація">
        <NavLink className="brand" to="/">
          Каталог товарів
        </NavLink>
        <NavLink to="/cart">Кошик</NavLink>
      </nav>
    </header>
  )
}

export default Header
