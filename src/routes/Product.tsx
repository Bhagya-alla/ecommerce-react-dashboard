
import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { products } from '@/data/products'
import Button from '@/components/Button'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'

export default function Product() {
  const { id } = useParams()
  const product = products.find(p => String(p.id) === id)
  const add = useCartStore(s => s.addItem)
  const showToast = useUIStore(s => s.showToast)
  const openCart = useUIStore(s => s.openCart)
  const [isAdding, setIsAdding] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  if (!product) return <p>Product not found.</p>

  const handleAddToCart = () => {
    setIsAdding(true)
    setTimeout(() => {
      add(product)
      setIsAdding(false)
      setIsAdded(true)
      showToast(`${product.name} added to cart!`)
      setTimeout(() => setIsAdded(false), 2000)
    }, 300)
  }

  return (
    <article className="product">
      <img className="productImg" src={product.image} alt="" />
      <div className="productInfo">
        <h1>{product.name}</h1>
        <p className="price">${product.price.toFixed(2)}</p>
        <p style={{ fontSize: '1.125rem', lineHeight: '1.7', color: 'var(--color-muted)' }}>
          {product.description}
        </p>
        <div className="actions">
          <Button 
            onClick={handleAddToCart}
            disabled={isAdding || isAdded}
            className={isAdded ? 'btn--success' : ''}
          >
            {isAdding ? '...' : isAdded ? '✓ Added to cart' : 'Add to cart'}
          </Button>
          {isAdded && (
            <Button onClick={openCart}>
              View Cart →
            </Button>
          )}
          <Link className="link" to="/">← Back to shop</Link>
        </div>
      </div>
    </article>
  )
}
