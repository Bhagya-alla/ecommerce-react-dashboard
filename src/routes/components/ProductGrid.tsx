
import ProductCard from '@/components/ProductCard'
import type { Product } from '@/data/products'
export default function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid">
      {items.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}
