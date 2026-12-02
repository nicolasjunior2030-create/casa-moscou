import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useCart } from '../../context/cart-context'
import { useLockBody } from '../../hooks/useLockBody'
import { cartSummary } from '../../lib/cart'
import { Logo } from '../ui/Logo'
import { navLinks } from './nav'

export function Header() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const cart = useCart()
  const { count } = cartSummary(cart.items)

  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 40))
  useLockBody(menuOpen)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const light = !solid && !menuOpen

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid && !menuOpen ? 'bg-cream/85 shadow-[0_1px_0_rgb(184_147_90/0.25)] backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="container-luxe flex h-[4.5rem] items-center justify-between">
          <a href="#inicio" aria-label="CASA MOSCOU — início" className="relative z-50" onClick={() => setMenuOpen(false)}>
            <Logo tone={light || menuOpen ? 'light' : 'dark'} />
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-9 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`group relative py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] transition-colors ${
                  light ? 'text-cream/85 hover:text-cream' : 'text-cocoa hover:text-espresso'
                }`}
              >
                {l.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="relative z-50 flex items-center gap-2">
            <CartButton count={count} light={light || menuOpen} onClick={cart.open} />
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={`grid h-12 w-12 place-items-center rounded-full md:hidden ${
                light || menuOpen ? 'text-cream' : 'text-espresso'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? 'x' : 'm'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  )
}

function CartButton({ count, light, onClick }: { count: number; light: boolean; onClick: () => void }) {
  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      whileHover={{ y: -1 }}
      onClick={onClick}
      aria-label={`Abrir carrinho, ${count} ${count === 1 ? 'item' : 'itens'}`}
      className={`relative grid h-12 w-12 place-items-center rounded-full border transition-colors ${
        light ? 'border-cream/30 text-cream hover:border-gold-light' : 'border-espresso/15 text-espresso hover:border-gold'
      }`}
    >
      <ShoppingBag size={20} strokeWidth={1.6} />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.65rem] font-bold text-espresso"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[35] flex flex-col bg-espresso md:hidden"
      initial={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.25rem)' }}
      animate={{ clipPath: 'circle(150% at calc(100% - 2.75rem) 2.25rem)' }}
      exit={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.25rem)' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav aria-label="Menu mobile" className="container-luxe flex flex-1 flex-col justify-center gap-2">
        {navLinks.map((l, i) => (
          <motion.a
            key={l.href}
            href={l.href}
            onClick={onClose}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ delay: 0.18 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group flex items-baseline gap-4 border-b border-cream/10 py-5"
          >
            <span className="font-sans text-xs font-semibold tracking-[0.3em] text-gold">0{i + 1}</span>
            <span className="display text-5xl text-cream transition-colors group-active:text-gold-light">{l.label}</span>
          </motion.a>
        ))}
      </nav>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="container-luxe pb-10 text-xs uppercase tracking-[0.3em] text-sand/50"
      >
        Casa Moscou
      </motion.p>
    </motion.div>
  )
}
