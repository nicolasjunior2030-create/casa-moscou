import { AnimatePresence, motion } from 'motion/react'
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { getWhatsappNumber } from '../../config/site'
import { useCart } from '../../context/cart-context'
import { cartSummary } from '../../lib/cart'
import { Logo } from '../ui/Logo'
import { navLinks } from './nav'

function formatPhone(digits: string) {
  const m = digits.match(/^55(\d{2})(\d{4,5})(\d{4})$/)
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : `+${digits}`
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const cart = useCart()
  const { count } = cartSummary(cart.items)
  const whatsapp = getWhatsappNumber()

  const goTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
      history.replaceState(null, '', href)
    }, 220)
  }

  return (
    <header className="sticky top-0 z-40">
      {whatsapp && (
        <a
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 items-center justify-center gap-2 bg-espresso px-4 text-[0.78rem] font-semibold text-cream"
        >
          <MessageCircle size={14} className="text-gold-light" />
          Pedidos pelo WhatsApp: {formatPhone(whatsapp)}
        </a>
      )}

      <div className="relative border-b border-sand bg-white/95 backdrop-blur">
        <div className="wrap grid h-[4.25rem] grid-cols-[1fr_auto_1fr] items-center">
          <div className="flex items-center">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="-ml-2 grid h-11 w-11 place-items-center text-espresso md:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="relative py-2 text-[0.82rem] font-bold uppercase tracking-[0.1em] text-cocoa after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-caramel after:transition-transform hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          <a href="#inicio" aria-label="Casa Moscou, início" onClick={(e) => goTo(e, '#inicio')}>
            <Logo />
          </a>

          <div className="flex justify-end">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={cart.open}
              aria-label={`Abrir carrinho, ${count} ${count === 1 ? 'item' : 'itens'}`}
              className="relative flex h-11 items-center gap-2 rounded-full px-3 text-espresso transition-colors hover:bg-cream-2 md:border md:border-sand md:px-4"
            >
              <ShoppingBag size={21} strokeWidth={1.8} />
              <span className="hidden text-[0.85rem] font-bold md:inline">Meu pedido</span>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                    className="absolute -right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-caramel px-1 text-[0.7rem] font-bold text-white md:static"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-menu"
              role="dialog"
              aria-label="Menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="absolute inset-x-0 top-full overflow-hidden border-b border-sand bg-white shadow-lg md:hidden"
            >
              <ul className="wrap flex flex-col py-2">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} onClick={(e) => goTo(e, l.href)} className="block border-b border-sand/70 py-4 text-[1.05rem] font-bold text-espresso">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
