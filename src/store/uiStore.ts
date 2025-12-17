import { create } from 'zustand'

type Toast = { id: number, message: string }

type UIState = {
  cartOpen: boolean
  toasts: Toast[]
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  showToast: (message: string) => void
  removeToast: (id: number) => void
}

export const useUIStore = create<UIState>((set, get) => ({
  cartOpen: false,
  toasts: [],
  toggleCart: () => set(s => ({ cartOpen: !s.cartOpen })),
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  showToast: (message) => {
    const id = Date.now()
    set(s => ({ toasts: [...s.toasts, { id, message }] }))
    setTimeout(() => get().removeToast(id), 3000)
  },
  removeToast: (id) => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) }))
}))
