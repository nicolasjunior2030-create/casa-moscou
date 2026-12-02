import { AnimatePresence, motion } from 'motion/react'
import { Check, ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useCart } from '../../context/cart-context'
import { cartSummary } from '../../lib/cart'
import { formatBRL } from '../../lib/format'

/** Aviso "adicionado ao carrinho" + barra fixa de pedido no celular. */
export function CartFeedback() {
  const cart = useCart()
  const { count, total, hasUnpriced } = cartSummary(cart.items)
  const [dismissedKey, setDismissedKey] = useState<number | null>(null)
  const toast = cart.lastAdded && cart.lastAdded.key !== dismissedKey ? cart.lastAdded : null

  useEffect(() => {
    if (!cart.lastAdded) return
    const key = cart.lastAdded.key
    const t = setTimeout(() => setDismissedKey(key), 2200)
    return () => clearTimeout(t)
  }, [cart.lastAdded])

  return (
    <>
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-40 flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.key}
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 rounded-full bg-espresso px-5 py-3 text-sm text-cream shadow-xl"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-gold text-espresso">
                <Check size={14} />
              </span>
              <span>
                <strong className="font-semibold">{toast.name}</strong> adicionado ao carrinho
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {count > 0 && !cart.isOpen && (
          <motion.div
            className="fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden"
            initial={{ y: '120%' }}
            animate={{ y: 0 }}
            exit={{ y: '120%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={cart.open}
              className="flex h-14 w-full items-center justify-between rounded-full bg-espresso pl-5 pr-2 text-cream shadow-[0_20px_40px_-12px_rgb(20_13_9/0.7)]"
              aria-label={`Ver pedido: ${count} ${count === 1 ? 'item' : 'itens'}`}
            >
              <span className="flex items-center gap-3 text-sm font-semibold">
                <ShoppingBag size={18} className="text-gold-light" />
                {count} {count === 1 ? 'item' : 'itens'}
              </span>
              <span className="flex items-center gap-3">
                <span className="font-display text-xl">{formatBRL(total)}{hasUnpriced ? '*' : ''}</span>
                <span className="rounded-full bg-gold px-4 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-espresso">
                  Ver pedido
                </span>
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
