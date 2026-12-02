import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useCart } from '../../context/cart-context'
import { useMenuContext } from '../../context/menu-context'
import { formatBRL } from '../../lib/format'
import type { Category, Product } from '../../types/menu'
import { INTRO_OFFSET } from '../layout/intro'
import { ProductVisual } from '../menu/ProductVisual'
import { Button, ButtonLink } from '../ui/Button'

type Slide = { kind: 'brand' } | { kind: 'product'; product: Product; category: Category }

const ease = [0.22, 1, 0.36, 1] as const
const AUTOPLAY_MS = 6500

export function Hero() {
  const { menu } = useMenuContext()
  const cart = useCart()
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  // Destaques: sobremesas disponíveis, direto do banco.
  const slides = useMemo<Slide[]>(() => {
    const list: Slide[] = [{ kind: 'brand' }]
    if (menu.state.status !== 'ready') return list
    const { categories, products } = menu.state
    const desserts = categories.find((c) => c.slug === 'sobremesas') ?? categories[0]
    if (!desserts) return list
    products
      .filter((p) => p.category_id === desserts.id && p.available)
      .sort((a, b) => a.display_order - b.display_order)
      .slice(0, 3)
      .forEach((product) => list.push({ kind: 'product', product, category: desserts }))
    return list
  }, [menu.state])

  const count = slides.length
  const current = Math.min(index, count - 1)
  const go = useCallback((dir: number) => setIndex((i) => (i + dir + count) % count), [count])

  useEffect(() => {
    if (reduce || paused || count < 2) return
    const t = window.setTimeout(() => go(1), AUTOPLAY_MS + (current === 0 ? INTRO_OFFSET * 1000 : 0))
    return () => window.clearTimeout(t)
  }, [current, reduce, paused, count, go])

  const startOrder = () => {
    if (cart.items.length > 0) cart.open()
    else document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' })
  }

  const slide = slides[current]

  return (
    <section
      id="inicio"
      aria-roledescription="carrossel"
      aria-label="Destaques"
      className="relative overflow-hidden bg-espresso text-cream"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: 'repeating-linear-gradient(135deg, #e2b874 0 1px, transparent 1px 16px)' }}
      />
      <motion.div
        className="relative min-h-[600px] sm:min-h-[560px] md:min-h-[520px]"
        drag={count > 1 ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) go(1)
          else if (info.offset.x > 60) go(-1)
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.kind === 'brand' ? 'brand' : slide.product.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5, ease }}
            className="wrap grid min-h-[600px] items-center gap-8 pb-20 pt-12 sm:min-h-[560px] md:min-h-[520px] md:grid-cols-2 md:gap-12"
            role="group"
            aria-roledescription="slide"
            aria-label={`${current + 1} de ${count}`}
          >
            {slide.kind === 'brand' ? (
              <BrandSlide onOrder={startOrder} />
            ) : (
              <ProductSlide product={slide.product} category={slide.category} onAdd={() => cart.add(slide.product)} />
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-3">
          <button onClick={() => go(-1)} aria-label="Destaque anterior" className="hidden h-10 w-10 place-items-center rounded-full border border-cream/30 text-cream hover:bg-cream/10 md:grid">
            <ChevronLeft size={18} />
          </button>
          <div className="flex items-center">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Ir para destaque ${i + 1}`}
                aria-current={i === current}
                className="grid h-8 w-8 place-items-center"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-7 bg-gold-light' : 'w-1.5 bg-cream/40'}`} />
              </button>
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Próximo destaque" className="hidden h-10 w-10 place-items-center rounded-full border border-cream/30 text-cream hover:bg-cream/10 md:grid">
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </section>
  )
}

function BrandSlide({ onOrder }: { onOrder: () => void }) {
  return (
    <div className="flex flex-col items-center text-center md:col-span-2">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: INTRO_OFFSET, ease }}
        className="text-[0.72rem] font-bold tracking-[0.5em] text-gold-light"
      >
        CASA MOSCOU
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: INTRO_OFFSET + 0.1, ease }}
        className="serif mt-5 max-w-3xl text-[3.1rem] leading-[0.98] sm:text-7xl"
      >
        Sobremesas, proteínas e bebidas
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: INTRO_OFFSET + 0.3 }}
        className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-cream/75"
      >
        Escolha no cardápio, confira o total e envie o pedido pelo WhatsApp.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: INTRO_OFFSET + 0.45, ease }}
        className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
      >
        <ButtonLink href="#cardapio" variant="caramel">
          Conheça nosso cardápio
        </ButtonLink>
        <Button variant="outline-light" onClick={onOrder}>
          Faça seu pedido
        </Button>
      </motion.div>
    </div>
  )
}

function ProductSlide({ product, category, onAdd }: { product: Product; category: Category; onAdd: () => void }) {
  return (
    <>
      <div className="order-2 flex flex-col items-start md:order-1">
        <p className="text-[0.72rem] font-bold uppercase tracking-[0.3em] text-gold-light">Destaque · {category.name}</p>
        <h2 className="serif mt-4 text-[2.9rem] leading-[1] sm:text-6xl">{product.name}</h2>
        {product.description && <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-cream/75">{product.description}</p>}
        <p className="mt-6 text-3xl font-bold">
          {product.price === null ? <span className="serif text-2xl italic text-gold-light">Consultar preço</span> : formatBRL(product.price)}
        </p>
        <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button variant="caramel" onClick={onAdd} aria-label={`Adicionar ${product.name} ao pedido`}>
            <Plus size={17} /> Adicionar ao pedido
          </Button>
          <ButtonLink href="#cardapio" variant="outline-light">
            Ver cardápio
          </ButtonLink>
        </div>
      </div>
      <div className="order-1 md:order-2">
        <ProductVisual
          name={product.name}
          categorySlug={category.slug}
          categoryName={category.name}
          imageUrl={product.image_url}
          size="hero"
          className="mx-auto aspect-[4/3] w-full max-w-lg rounded-[1.5rem] shadow-[0_30px_60px_-25px_rgb(0_0_0/0.7)] ring-1 ring-gold-light/20 md:aspect-square"
        />
      </div>
    </>
  )
}
