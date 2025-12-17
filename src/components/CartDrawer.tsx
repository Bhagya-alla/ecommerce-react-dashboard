
import React, { useEffect } from 'react'
import { useCartStore } from '@/store/cartStore'
import { Link } from 'react-router-dom'

export default function CartDrawer({ open, onClose }: { open: boolean, onClose: () => void }) {
  const items = useCartStore(s => s.items)
  const remove = useCartStore(s => s.removeItem)
  const increment = useCartStore(s => s.incrementItem)
  const decrement = useCartStore(s => s.decrementItem)
  const total = useCartStore(s => s.total)

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose() }
    if (open) {
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = 'unset'
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className={`drawerOverlay ${open ? 'open' : ''}`} role="presentation" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <aside role="dialog" aria-modal="true" aria-labelledby="cart-title" className={`drawer ${open ? 'open' : ''}`}>
        <header className="drawerHeader">
          <h2 id="cart-title">Your Cart ({items.reduce((sum, i) => sum + i.qty, 0)})</h2>
          <button className="btn btn--ghost closeBtn" aria-label="Close cart" onClick={onClose}>✕</button>
        </header>
        <div className="drawerBody">
          {items.length === 0 ? (
            <div className="emptyCart">
              <p>🛒</p>
              <p>Your cart is empty.</p>
              <Link to="/" className="btn btn--primary" onClick={onClose}>Start Shopping</Link>
            </div>
          ) : (
            <ul className="cartList">
              {items.map(it => (
                <li key={it.product.id} className="cartItem">
                  <img src={it.product.image} alt="" />
                  <div className="cartItemInfo">
                    <strong>{it.product.name}</strong>
                    <p className="cartItemPrice">${it.product.price.toFixed(2)}</p>
                  </div>
                  <div className="qtyControls">
                    <button 
                      className="qtyBtn" 
                      onClick={() => decrement(it.product.id)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="qty">{it.qty}</span>
                    <button 
                      className="qtyBtn" 
                      onClick={() => increment(it.product.id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button 
                    className="btn btn--ghost removeBtn" 
                    onClick={() => remove(it.product.id)}
                    aria-label={`Remove ${it.product.name}`}
                  >
                    🗑️
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <footer className="drawerFooter">
            <div className="totalSection">
              <span className="totalLabel">Subtotal</span>
              <strong className="totalAmount">${total().toFixed(2)}</strong>
            </div>
            <Link to="/checkout" className="btn btn--primary checkoutBtn" onClick={onClose}>
              Proceed to Checkout →
            </Link>
          </footer>
        )}
      </aside>
    </div>
  )
}
