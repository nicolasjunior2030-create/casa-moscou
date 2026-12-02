import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { getWhatsappNumber, siteConfig } from '../../config/site'
import { useCart } from '../../context/cart-context'
import { useLockBody } from '../../hooks/useLockBody'
import { cartSummary, lineTotal, MAX_QTY } from '../../lib/cart'
import { formatBRL } from '../../lib/format'
import { buildOrderMessage, buildWhatsAppUrl } from '../../lib/whatsapp'
import { ProductImage } from '../menu/ProductImage'
import { Button } from '../ui/Button'

export function CartDrawer() {
  const cart = useCart()
  const { items, isOpen, close } = cart
  const summary = cartSummary(items)
  const phone = getWhatsappNumber()
  const panelRef = useRef<HTMLDivElement>(null)
  useLockBody(isOpen)

  useEffect(() => {
    if (!isOpen) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    panelRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previouslyFocused?.focus?.()
    }
  }, [isOpen, close])

  const checkout = () => {
    if (!phone || !summary.canCheckout) return
    const url = buildWhatsAppUrl(phone, buildOrderMessage(items, siteConfig.name))
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream shadow-2xl outline-none"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36 }}
          >
            <header className="flex items-center justify-between border-b border-sand px-6 py-5">
              <div>
                <p className="eyebrow">Seu pedido</p>
                <h2 id="cart-title" className="font-display text-3xl text-espresso">
                  Carrinho <span className="text-lg text-taupe">({summary.count})</span>
                </h2>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={close}
                aria-label="Fechar carrinho"
                className="grid h-12 w-12 place-items-center rounded-full border border-sand text-espresso hover:border-gold"
              >
                <X size={20} />
              </motion.button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full border border-gold/40 text-gold-dark">
                  <ShoppingBag size={28} strokeWidth={1.4} />
                </span>
                <p className="font-display text-2xl text-espresso">Seu carrinho está vazio</p>
                <p className="text-sm text-brown">Explore o cardápio e adicione seus favoritos.</p>
                <Button
                  variant="dark"
                  onClick={() => {
                    close()
                    document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Ver cardápio
                </Button>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto overscroll-contain px-6 py-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const sub = lineTotal(item)
                      return (
                        <motion.li
                          key={item.productId}
                          layout
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -30, height: 0, paddingTop: 0, paddingBottom: 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex gap-4 overflow-hidden border-b border-sand/70 py-4"
                          data-testid="cart-item"
                        >
                          <ProductImage src={item.imageUrl} alt="" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                          <div className="flex min-w-0 flex-1 flex-col gap-2">
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-display text-xl leading-tight text-espresso">{item.name}</p>
                              <button
                                onClick={() => cart.remove(item.productId)}
                                aria-label={`Remover ${item.name}`}
                                className="-mr-2 -mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full text-taupe hover:text-red-800"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <p className="text-xs text-taupe">
                              {item.unitPrice === null ? 'Consultar preço' : `${formatBRL(item.unitPrice)} cada`}
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center rounded-full border border-sand">
                                <QtyButton label={`Diminuir ${item.name}`} onClick={() => cart.decrement(item.productId)}>
                                  <Minus size={14} />
                                </QtyButton>
                                <motion.span
                                  key={item.quantity}
                                  initial={{ y: -8, opacity: 0 }}
                                  animate={{ y: 0, opacity: 1 }}
                                  className="w-8 text-center text-sm font-semibold text-espresso"
                                  aria-label={`Quantidade: ${item.quantity}`}
                                  data-testid="qty"
                                >
                                  {item.quantity}
                                </motion.span>
                                <QtyButton
                                  label={`Aumentar ${item.name}`}
                                  onClick={() => cart.increment(item.productId)}
                                  disabled={item.quantity >= MAX_QTY}
                                >
                                  <Plus size={14} />
                                </QtyButton>
                              </div>
                              <span className="font-display text-xl text-espresso" data-testid="line-total">
                                {sub === null ? '—' : formatBRL(sub)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      )
                    })}
                  </AnimatePresence>
                </ul>

                <footer className="flex flex-col gap-4 border-t border-sand bg-cream-2/60 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
                  <dl className="flex flex-col gap-1.5 text-sm">
                    <div className="flex justify-between text-brown">
                      <dt>Itens</dt>
                      <dd>{summary.count}</dd>
                    </div>
                    <div className="flex justify-between text-brown">
                      <dt>Subtotal</dt>
                      <dd data-testid="subtotal">{formatBRL(summary.subtotal)}</dd>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <dt className="eyebrow">Total</dt>
                      <dd className="font-display text-3xl text-espresso" data-testid="total">
                        {formatBRL(summary.total)}
                      </dd>
                    </div>
                  </dl>

                  {summary.hasUnpriced && (
                    <Notice>
                      {summary.unpricedNames.join(', ')} ainda não {summary.unpricedNames.length > 1 ? 'têm' : 'tem'} preço informado.
                      Remova {summary.unpricedNames.length > 1 ? 'esses itens' : 'o item'} para finalizar o pedido.
                    </Notice>
                  )}
                  {!phone && (
                    <Notice>
                      O WhatsApp da Casa Moscou ainda não foi configurado. A finalização do pedido ficará disponível em breve.
                    </Notice>
                  )}

                  <Button
                    variant="gold"
                    className="w-full"
                    onClick={checkout}
                    disabled={!phone || !summary.canCheckout}
                    data-testid="checkout"
                  >
                    Finalizar pelo WhatsApp
                  </Button>
                  <button onClick={cart.clear} className="mx-auto py-2 text-xs uppercase tracking-[0.2em] text-taupe hover:text-espresso">
                    Esvaziar carrinho
                  </button>
                </footer>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function QtyButton({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full text-espresso hover:bg-sand/60 disabled:opacity-40"
    >
      {children}
    </motion.button>
  )
}

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p role="status" className="flex gap-2 rounded-xl border border-gold/40 bg-gold/10 p-3 text-xs leading-relaxed text-cocoa">
      <AlertCircle size={16} className="mt-0.5 shrink-0 text-gold-dark" />
      <span>{children}</span>
    </p>
  )
}
