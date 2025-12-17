git push -u origin main
export type Product = { id: number, sku: string, name: string, description: string, price: number, image: string }
export const products: Product[] = [
  { id: 100, sku: 'SKU-100', name: 'Aurora Headphones', description: 'Wireless over-ear headphones with spatial audio.', price: 29.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop' },
  { id: 101, sku: 'SKU-101', name: 'Nebula Smartwatch', description: 'Health tracking, GPS, notifications at a glance.', price: 49.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop' },
  { id: 102, sku: 'SKU-102', name: 'Lumen Desk Lamp', description: 'Minimal LED lamp with ambient controls.', price: 19.99, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop' },
  { id: 103, sku: 'SKU-103', name: 'Pixel Backpack', description: 'Durable everyday backpack with padded laptop sleeve.', price: 29.99, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop' },
  { id: 104, sku: 'SKU-104', name: 'Echo Mug', description: 'Double-wall insulated mug for hot or cold drinks.', price: 14.99, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop' },
  { id: 105, sku: 'SKU-105', name: 'Flux Keyboard', description: 'Low-profile mechanical keyboard with RGB.', price: 69.99, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop' }
]
