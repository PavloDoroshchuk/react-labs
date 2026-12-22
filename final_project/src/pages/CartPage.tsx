import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../stores/cartStore'

function CartPage() {
  const items = useCartStore((store) => store.items)
  const setQuantity = useCartStore((store) => store.setQuantity)
  const removeProduct = useCartStore((store) => store.removeProduct)
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )

  useEffect(() => {
    document.title = 'Кошик | Каталог'
  }, [])

  return (
    <section>
      <h1>Кошик</h1>
      {items.length === 0 ? (
        <p role="status">Кошик порожній.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li className="cart-item" key={item.product.id}>
                <div>
                  <h2>
                    <Link to={`/products/${item.product.id}`}>
                      {item.product.title}
                    </Link>
                  </h2>
                  <p>{item.product.price} $ за одиницю</p>
                </div>
                <label htmlFor={`quantity-${item.product.id}`}>Кількість</label>
                <input
                  id={`quantity-${item.product.id}`}
                  type="number"
                  min="1"
                  step="1"
                  value={item.quantity}
                  onChange={(event) => {
                    const quantity = Math.floor(Number(event.target.value))
                    setQuantity(item.product.id, quantity)
                  }}
                />
                <strong>{item.product.price * item.quantity} $</strong>
                <button
                  type="button"
                  onClick={() => removeProduct(item.product.id)}
                >
                  Видалити
                </button>
              </li>
            ))}
          </ul>
          <p className="cart-total">
            <strong>Разом: {total.toFixed(2)} $</strong>
          </p>
        </>
      )}
    </section>
  )
}

export default CartPage
