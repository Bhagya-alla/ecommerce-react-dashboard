
import { useState } from 'react'
import ProductGrid from '@/routes/components/ProductGrid'
import { products } from '@/data/products'

export default function Shop() {
  const [query, setQuery] = useState('')
  const filtered = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <section>
      <header className="pageHeader">
        <h1>Shop</h1>
        <input aria-label="Search products" className="input" placeholder="Search…" value={query} onChange={e => setQuery(e.target.value)} />
      </header>
      <ProductGrid items={filtered} />
    </section>
  )
}
