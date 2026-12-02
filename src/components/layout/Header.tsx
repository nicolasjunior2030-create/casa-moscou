import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useCart } from '../../context/cart-context'
import { cartSummary } from '../../lib/cart'
import { Logo } from '../ui/Logo'
import { navLinks } from './nav'

export function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const cart = useCart()
  const { count } = cartSummary(cart.items)

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8))

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // Fecha o menu e só então rola até a seção (evita que a animação cancele a rolagem).
  const goTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
      history.replaceState(null, '', href)
    }, 260)
  }

  return (
    <header className={`sticky top-0 z-40 bg-cream/95 backdrop-blur transition-shadow ${scrolled || menuOpen ? 'shadow-[0_1px_0_var(--color-sand)]' : ''}`}>
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#inicio" aria-label="Casa Moscou, início" onClick={() => setMenuOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="py-2 text-[0.95rem] text-cocoa underline-offset-[6px] hover:underline">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={cart.open}
            aria-label={`Abrir carrinho, ${count} ${count === 1 ? 'item' : 'itens'}`}
            className="flex h-11 items-center gap-2 rounded-[3px] px-3 text-[0.95rem] text-espresso hover:bg-cream-2"
          >
            <ShoppingBag size={19} strokeWidth={1.7} />
            <span className="hidden sm:inline">Pedido</span>
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="grid h-6 min-w-6 place-items-center rounded-full bg-espresso px-1.5 text-xs font-semibold text-cream"
              >
                {count}
              </motion.span>
            )}
          </motion.button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center text-espresso md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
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
            className="absolute inset-x-0 top-full overflow-hidden border-y border-sand bg-cream shadow-lg md:hidden"
          >
            <ul className="wrap flex flex-col py-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => goTo(e, l.href)} className="serif block border-b border-sand/70 py-4 text-2xl last:border-0">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
