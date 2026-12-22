import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import CartPage from './pages/CartPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductFormPage from './pages/ProductFormPage'
import ProductPage from './pages/ProductPage'
import ProductsPage from './pages/ProductsPage'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/products/new" element={<ProductFormPage />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route
            path="/products/:id/edit"
            element={<ProductFormPage isEditing />}
          />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
