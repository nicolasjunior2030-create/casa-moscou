import { AnimatePresence, motion } from 'motion/react'
import { Check, Plus } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../../context/cart-context'
import { formatBRL } from '../../lib/format'
import type { Category, Product } from '../../types/menu'
import { ProductVisual } from './ProductVisual'

export function ProductCard({ product, category }: { product: Product; category?: Category }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const unavailable = !product.available

  const handleAdd = () => {
    if (unavailable) return
    add(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1300)
  }

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35 }}
      aria-label={product.name}
      className="group flex overflow-hidden rounded-2xl border border-sand bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-lift)] sm:flex-col"
    >
      <div className="relative w-[38%] shrink-0 sm:w-full">
        <ProductVisual
          name={product.name}
          categorySlug={category?.slug}
          categoryName={category?.name}
          imageUrl={product.image_url}
          size="card"
          className={`h-full min-h-36 w-full sm:aspect-[4/3] sm:h-auto ${unavailable ? 'grayscale' : ''}`}
        />
        {unavailable && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-espresso">
            Indisponível
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <p className="label text-[0.62rem]">{category?.name}</p>
        <h3 className="serif mt-1 text-[1.45rem] leading-tight sm:text-[1.6rem]">{product.name}</h3>
        {product.description && <p className="mt-1.5 line-clamp-3 text-[0.86rem] leading-relaxed text-taupe">{product.description}</p>}

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          {product.price === null ? (
            <span className="serif text-lg italic text-gold-dark">Consultar preço</span>
          ) : (
            <span className="text-[1.35rem] font-extrabold tracking-tight">{formatBRL(product.price)}</span>
          )}
          <motion.button
            type="button"
            onClick={handleAdd}
            disabled={unavailable}
            whileTap={unavailable ? undefined : { scale: 0.92 }}
            aria-label={unavailable ? `${product.name} indisponível` : `Adicionar ${product.name} ao carrinho`}
            className={`flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3 text-[0.82rem] font-bold transition-colors sm:px-4 ${
              added ? 'bg-espresso text-cream' : 'bg-caramel text-white hover:bg-gold-dark'
            } disabled:bg-sand disabled:text-taupe`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={added ? 'ok' : 'add'}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5"
              >
                {added ? <Check size={17} /> : <Plus size={17} />}
                <span className="hidden sm:inline">{added ? 'Adicionado' : 'Adicionar'}</span>
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}
