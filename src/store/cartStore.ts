
import { create } from 'zustand'
import type { Product } from '@/data/products'

type CartItem = { product: Product, qty: number }

type CartState = {
  items: CartItem[],
  addItem: (product: Product) => void,
  removeItem: (id: number) => void,
  updateQuantity: (id: number, qty: number) => void,
  incrementItem: (id: number) => void,
  decrementItem: (id: number) => void,
  total: () => number,
  itemCount: () => number,
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (product) => set(state => {
    const existing = state.items.find(i => i.product.id === product.id)
    if (existing) return { items: state.items.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i) }
    return { items: [...state.items, { product, qty: 1 }] }
  }),
  removeItem: (id) => set(state => ({ items: state.items.filter(i => i.product.id !== id) })),
  updateQuantity: (id, qty) => set(state => {
    if (qty <= 0) return { items: state.items.filter(i => i.product.id !== id) }
    return { items: state.items.map(i => i.product.id === id ? { ...i, qty } : i) }
  }),
  incrementItem: (id) => set(state => ({
    items: state.items.map(i => i.product.id === id ? { ...i, qty: i.qty + 1 } : i)
  })),
  decrementItem: (id) => set(state => {
    const item = state.items.find(i => i.product.id === id)
    if (item && item.qty <= 1) return { items: state.items.filter(i => i.product.id !== id) }
    return { items: state.items.map(i => i.product.id === id ? { ...i, qty: i.qty - 1 } : i) }
  }),
  total: () => get().items.reduce((sum, i) => sum + i.product.price * i.qty, 0),
  itemCount: () => get().items.reduce((sum, i) => sum + i.qty, 0),
}))
