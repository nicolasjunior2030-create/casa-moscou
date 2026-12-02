import { AnimatePresence, motion } from 'motion/react'
import { Check, Plus } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../../context/cart-context'
import { formatBRL } from '../../lib/format'
import type { Product } from '../../types/menu'
import { ProductImage } from './ProductImage'

export function MenuItem({ product }: { product: Product }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const unavailable = !product.available

  const handleAdd = () => {
    if (unavailable) return
    add(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1200)
  }

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      aria-label={product.name}
      className="flex gap-4 py-5"
    >
      <ProductImage src={product.image_url} alt={product.name} className="h-20 w-20 shrink-0 rounded-[3px] object-cover sm:h-24 sm:w-24" />

      <div className={`min-w-0 flex-1 ${unavailable ? 'opacity-55' : ''}`}>
        <div className="flex items-baseline">
          <h3 className="serif text-[1.45rem] leading-tight">{product.name}</h3>
          <span className="leader" aria-hidden="true" />
          {unavailable ? (
            <span className="whitespace-nowrap text-sm text-taupe">Indisponível</span>
          ) : product.price === null ? (
            <span className="serif whitespace-nowrap text-lg italic text-brown">Consultar preço</span>
          ) : (
            <span className="serif whitespace-nowrap text-[1.3rem]">{formatBRL(product.price)}</span>
          )}
        </div>
        {product.description && <p className="mt-1 max-w-md text-[0.92rem] leading-relaxed text-brown">{product.description}</p>}
      </div>

      <motion.button
        type="button"
        onClick={handleAdd}
        disabled={unavailable}
        whileTap={unavailable ? undefined : { scale: 0.9 }}
        aria-label={unavailable ? `${product.name} indisponível` : `Adicionar ${product.name} ao carrinho`}
        className={`mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors ${
          added ? 'border-espresso bg-espresso text-cream' : 'border-espresso/40 text-espresso hover:border-espresso hover:bg-espresso hover:text-cream'
        } disabled:border-sand disabled:text-sand disabled:hover:bg-transparent`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={added ? 'ok' : 'add'} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.15 }}>
            {added ? <Check size={18} /> : <Plus size={18} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </motion.article>
  )
}
