import { AnimatePresence, motion } from 'motion/react'
import { Check, Plus } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../../context/cart-context'
import { formatBRL } from '../../lib/format'
import type { Product } from '../../types/menu'
import { ProductImage } from './ProductImage'

export function ProductCard({ product, categoryName, index }: { product: Product; categoryName: string; index: number }) {
  const { add } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  const unavailable = !product.available

  const handleAdd = () => {
    if (unavailable) return
    add(product)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ duration: 0.7, delay: Math.min(index, 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={unavailable ? undefined : { y: -6 }}
      className={`group flex flex-col overflow-hidden rounded-[1.4rem] border border-sand/70 bg-white/70 shadow-[var(--shadow-card)] transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] ${
        unavailable ? 'opacity-70' : ''
      }`}
      aria-label={product.name}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-espresso">
        <motion.div
          className="h-full w-full"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <ProductImage
            src={product.image_url}
            alt={`Imagem ilustrativa: ${product.name}`}
            className={`h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-[1.07] ${
              unavailable ? 'grayscale' : ''
            }`}
          />
        </motion.div>
        <span className="absolute left-4 top-4 rounded-full bg-espresso/70 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-gold-light backdrop-blur">
          {categoryName}
        </span>
        {unavailable && (
          <span className="absolute inset-x-0 bottom-0 bg-espresso/85 py-2 text-center text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-cream">
            Indisponível no momento
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-[1.75rem] leading-tight text-espresso">{product.name}</h3>
        {product.description && <p className="text-sm leading-relaxed text-brown">{product.description}</p>}

        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <div className="flex flex-col">
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-taupe">Preço</span>
            {product.price === null ? (
              <span className="font-display text-xl italic text-gold-dark">Consultar preço</span>
            ) : (
              <span className="font-display text-[1.9rem] leading-none text-espresso">{formatBRL(product.price)}</span>
            )}
          </div>

          <motion.button
            type="button"
            onClick={handleAdd}
            disabled={unavailable}
            whileTap={unavailable ? undefined : { scale: 0.9 }}
            aria-label={unavailable ? `${product.name} indisponível` : `Adicionar ${product.name} ao carrinho`}
            className={`relative flex h-12 min-w-12 items-center justify-center gap-2 overflow-hidden rounded-full px-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
              unavailable
                ? 'bg-sand text-taupe'
                : justAdded
                  ? 'bg-gold text-espresso'
                  : 'bg-espresso text-cream hover:bg-gold hover:text-espresso'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={justAdded ? 'ok' : 'add'}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="flex items-center gap-2"
              >
                {justAdded ? <Check size={16} /> : <Plus size={16} />}
                <span>{unavailable ? 'Esgotado' : justAdded ? 'Adicionado' : 'Adicionar'}</span>
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[1.4rem] border border-sand/70 bg-white/60" aria-hidden="true">
      <div className="aspect-[4/3] animate-pulse bg-sand/60 motion-reduce:animate-none" />
      <div className="flex flex-col gap-3 p-6">
        <div className="h-7 w-2/3 animate-pulse rounded bg-sand/70 motion-reduce:animate-none" />
        <div className="h-4 w-full animate-pulse rounded bg-sand/50 motion-reduce:animate-none" />
        <div className="mt-4 flex justify-between">
          <div className="h-8 w-24 animate-pulse rounded bg-sand/60 motion-reduce:animate-none" />
          <div className="h-12 w-32 animate-pulse rounded-full bg-sand/60 motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  )
}
