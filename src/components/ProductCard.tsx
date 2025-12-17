
import { Link } from 'react-router-dom'
import { useState } from 'react'
import Button from '@/components/Button'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import type { Product } from '@/data/products'

export default function ProductCard({ product }: { product: Product }) {
  const add = useCartStore(s => s.addItem)
  const showToast = useUIStore(s => s.showToast)
  const [isAdding, setIsAdding] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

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
    <article className="card" aria-label={product.name}>
      <Link to={`/product/${product.id}`} className="cardImg" aria-label={`View ${product.name}`}>
        <div className={`cardImgWrapper ${imageLoaded ? 'loaded' : ''}`}>
          <img 
            src={product.image} 
            alt="" 
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
          {!imageLoaded && <div className="imageSkeleton" />}
        </div>
      </Link>
      <div className="cardBody">
        <h3 className="cardTitle">{product.name}</h3>
        <p className="cardDesc">{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <div className="cardActions">
          <Button 
            onClick={handleAddToCart}
            disabled={isAdding || isAdded}
            className={isAdded ? 'btn--success' : ''}
          >
            {isAdding ? '...' : isAdded ? '✓ Added' : 'Add to cart'}
          </Button>
          <Link to={`/product/${product.id}`} className="link">View</Link>
        </div>
      </div>
    </article>
  )
}
