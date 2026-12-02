import { useCallback, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { cartReducer, sanitizeStoredCart } from '../lib/cart'
import { CartContext, type CartContextValue } from './cart-context'

const STORAGE_KEY = 'casa-moscou:cart:v1'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? sanitizeStoredCart(JSON.parse(raw)) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)
  const [isOpen, setIsOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState<CartContextValue['lastAdded']>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* armazenamento indisponível (modo privado): o carrinho segue em memória */
    }
  }, [items])

  const add = useCallback<CartContextValue['add']>((product) => {
    if (!product.available) return
    dispatch({ type: 'add', product })
    setLastAdded({ name: product.name, key: Date.now() })
  }, [])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add,
      increment: (productId) => dispatch({ type: 'increment', productId }),
      decrement: (productId) => dispatch({ type: 'decrement', productId }),
      remove: (productId) => dispatch({ type: 'remove', productId }),
      clear: () => dispatch({ type: 'clear' }),
      sync: (products) => dispatch({ type: 'sync', products }),
      lastAdded,
    }),
    [items, isOpen, add, lastAdded],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
