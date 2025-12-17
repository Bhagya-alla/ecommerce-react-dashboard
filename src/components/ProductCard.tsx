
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
    <article 
      className="card" 
      aria-labelledby={`product-${product.id}-title`}
    >
      <Link 
        to={`/product/${product.id}`} 
        className="cardImg" 
        aria-label={`View details for ${product.name}`}
      >
        <div className={`cardImgWrapper ${imageLoaded ? 'loaded' : ''}`}>
          <img 
            src={product.image} 
            alt={product.name}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
          {!imageLoaded && <div className="imageSkeleton" aria-hidden="true" />}
        </div>
      </Link>
      <div className="cardBody">
        <h3 className="cardTitle" id={`product-${product.id}-title`}>
          {product.name}
        </h3>
        <p className="cardDesc">{product.description}</p>
        <p className="price" aria-label={`Price: ${product.price} dollars`}>
          ${product.price.toFixed(2)}
        </p>
        <div className="cardActions">
          <Button 
            onClick={handleAddToCart}
            disabled={isAdding || isAdded}
            className={isAdded ? 'btn--success' : ''}
            aria-live="polite"
            aria-label={
              isAdding 
                ? `Adding ${product.name} to cart` 
                : isAdded 
                ? `${product.name} added to cart` 
                : `Add ${product.name} to cart`
            }
          >
            {isAdding ? 'Adding...' : isAdded ? '✓ Added' : 'Add to cart'}
          </Button>
          <Link 
            to={`/product/${product.id}`} 
            className="link"
            aria-label={`View full details for ${product.name}`}
          >
            View
          </Link>
        </div>
      </div>
    </article>
  )
}
