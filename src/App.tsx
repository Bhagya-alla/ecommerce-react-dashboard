
import { Routes, Route, NavLink } from 'react-router-dom'
import Shop from '@/routes/Shop'
import Product from '@/routes/Product'
import Checkout from '@/routes/Checkout'
import AdminDashboard from '@/routes/AdminDashboard'
import CartDrawer from '@/components/CartDrawer'
import { useUIStore } from '@/store/uiStore'
import { useCartStore } from '@/store/cartStore'
import SkipToContent from '@/components/SkipToContent'

export default function App() {
  const open = useUIStore(s => s.cartOpen)
  const toggle = useUIStore(s => s.toggleCart)
  const toasts = useUIStore(s => s.toasts)
  const removeToast = useUIStore(s => s.removeToast)
  const itemCount = useCartStore(s => s.itemCount())

  return (
    <div>
      <SkipToContent />
      <header className="header" role="banner">
        <nav className="nav" aria-label="Main navigation">
          <NavLink to="/" className="logo" aria-label="Acme Commerce - Home">
            Acme Commerce
          </NavLink>
          <div className="navLinks">
            <NavLink to="/" end aria-current="page">
              Shop
            </NavLink>
            <NavLink to="/admin" aria-current="page">
              Admin
            </NavLink>
            <button 
              aria-haspopup="dialog" 
              aria-expanded={open} 
              className="cartBtn" 
              onClick={toggle}
              aria-label={`Shopping cart with ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
            >
              <span aria-hidden="true">🛒</span>
              <span>Cart</span>
              {itemCount > 0 && (
                <span className="cartBadge" key={itemCount} aria-label={`${itemCount} items`}>
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>
      <main id="main" role="main" className="container">
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
      <footer role="contentinfo" className="footer">
        <p>© {new Date().getFullYear()} Acme Commerce. All rights reserved.</p>
      </footer>
      <CartDrawer open={open} onClose={toggle} />
      
      {/* Toast Notifications with accessibility */}
      <div 
        className="toastContainer" 
        role="region" 
        aria-label="Notifications"
        aria-live="polite"
      >
        {toasts.map(toast => (
          <div key={toast.id} className="toast" role="status">
            <span>✓ {toast.message}</span>
            <button 
              onClick={() => removeToast(toast.id)} 
              className="toastClose"
              aria-label="Close notification"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
