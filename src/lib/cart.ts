import { toCents } from './format'
import type { Product } from '../types/menu'

export interface CartItem {
  productId: string
  name: string
  /** null = preço não informado: bloqueia a finalização do pedido */
  unitPrice: number | null
  quantity: number
  imageUrl: string | null
}

export type CartAction =
  | { type: 'add'; product: Pick<Product, 'id' | 'name' | 'price' | 'image_url' | 'available'> }
  | { type: 'increment'; productId: string }
  | { type: 'decrement'; productId: string }
  | { type: 'remove'; productId: string }
  | { type: 'clear' }
  | { type: 'sync'; products: Pick<Product, 'id' | 'name' | 'price' | 'available'>[] }

export const MAX_QTY = 99

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const { product } = action
      if (!product.available) return state
      const existing = state.find((i) => i.productId === product.id)
      if (existing) {
        return state.map((i) =>
          i.productId === product.id ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + 1) } : i,
        )
      }
      return [
        ...state,
        { productId: product.id, name: product.name, unitPrice: product.price, quantity: 1, imageUrl: product.image_url },
      ]
    }
    case 'increment':
      return state.map((i) =>
        i.productId === action.productId ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + 1) } : i,
      )
    case 'decrement':
      return state
        .map((i) => (i.productId === action.productId ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    case 'remove':
      return state.filter((i) => i.productId !== action.productId)
    case 'clear':
      return []
    case 'sync': {
      // Atualiza nome/preço com os dados do banco e remove itens indisponíveis ou excluídos.
      const byId = new Map(action.products.map((p) => [p.id, p]))
      return state.flatMap((i) => {
        const p = byId.get(i.productId)
        if (!p || !p.available) return []
        return [{ ...i, name: p.name, unitPrice: p.price }]
      })
    }
  }
}

export function lineTotal(item: CartItem): number | null {
  return item.unitPrice === null ? null : toCents(item.unitPrice) * item.quantity / 100
}

export function cartSummary(items: CartItem[]) {
  const count = items.reduce((n, i) => n + i.quantity, 0)
  const pricedCents = items.reduce(
    (sum, i) => (i.unitPrice === null ? sum : sum + toCents(i.unitPrice) * i.quantity),
    0,
  )
  const unpriced = items.filter((i) => i.unitPrice === null)
  return {
    count,
    subtotal: pricedCents / 100,
    total: pricedCents / 100,
    hasUnpriced: unpriced.length > 0,
    unpricedNames: unpriced.map((i) => i.name),
    canCheckout: items.length > 0 && unpriced.length === 0,
  }
}

/** Valida dados restaurados do localStorage. */
export function sanitizeStoredCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return []
  return raw.flatMap((x) => {
    if (
      x && typeof x === 'object' &&
      typeof x.productId === 'string' && typeof x.name === 'string' &&
      (x.unitPrice === null || (typeof x.unitPrice === 'number' && x.unitPrice > 0)) &&
      Number.isInteger(x.quantity) && x.quantity > 0 && x.quantity <= MAX_QTY
    ) {
      return [{
        productId: x.productId, name: x.name, unitPrice: x.unitPrice, quantity: x.quantity,
        imageUrl: typeof x.imageUrl === 'string' ? x.imageUrl : null,
      }]
    }
    return []
  })
}
