import { createContext, useContext } from 'react'
import type { CartItem } from '../lib/cart'
import type { Product } from '../types/menu'

export interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  open: () => void
  close: () => void
  add: (product: Pick<Product, 'id' | 'name' | 'price' | 'image_url' | 'available'>) => void
  increment: (productId: string) => void
  decrement: (productId: string) => void
  remove: (productId: string) => void
  clear: () => void
  sync: (products: Product[]) => void
  lastAdded: { name: string; key: number } | null
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart precisa estar dentro de <CartProvider>')
  return ctx
}
