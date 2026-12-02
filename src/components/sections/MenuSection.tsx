import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { AlertTriangle, RefreshCw, Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useCart } from '../../context/cart-context'
import { useMenu } from '../../hooks/useMenu'
import { normalize } from '../../lib/format'
import { ProductCard, ProductCardSkeleton } from '../menu/ProductCard'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const ALL = 'all'

export function MenuSection() {
  const { state, retry } = useMenu()
  const { sync } = useCart()
  const [active, setActive] = useState<string>(ALL)
  const [query, setQuery] = useState('')

  // Sincroniza o carrinho salvo com preços/disponibilidade atuais do banco.
  useEffect(() => {
    if (state.status === 'ready') sync(state.products)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const categories = useMemo(() => (state.status === 'ready' ? state.categories : []), [state])
  const categoryName = useMemo(() => new Map(categories.map((c) => [c.id, c.name])), [categories])

  const filtered = useMemo(() => {
    if (state.status !== 'ready') return []
    const q = normalize(query)
    const order = new Map(state.categories.map((c) => [c.id, c.display_order]))
    return state.products
      .filter((p) => active === ALL || p.category_id === active)
      .filter((p) => !q || normalize(`${p.name} ${p.description ?? ''} ${categoryName.get(p.category_id) ?? ''}`).includes(q))
      .sort((a, b) => (order.get(a.category_id) ?? 0) - (order.get(b.category_id) ?? 0) || a.display_order - b.display_order)
  }, [state, active, query, categoryName])

  return (
    <section id="cardapio" className="paper relative bg-cream py-24 sm:py-32">
      <div className="container-luxe flex flex-col gap-12">
        <SectionHeading
          eyebrow="Cardápio"
          title="Nosso cardápio"
          intro="Escolha por categoria ou pesquise pelo nome. Adicione ao carrinho e finalize o pedido pelo WhatsApp."
        />

        <Reveal delay={0.1} className="flex flex-col items-center gap-5">
          <label className="relative w-full max-w-md">
            <span className="sr-only">Pesquisar produtos</span>
            <Search size={18} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-taupe" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value.slice(0, 60))}
              placeholder="Pesquisar no cardápio…"
              className="h-14 w-full rounded-full border border-sand bg-white/80 pl-12 pr-12 text-[0.95rem] text-espresso shadow-[var(--shadow-card)] outline-none transition-colors placeholder:text-taupe focus:border-gold"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar pesquisa"
                className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-taupe hover:text-espresso"
              >
                <X size={16} />
              </button>
            )}
          </label>

          <LayoutGroup>
            <div role="tablist" aria-label="Categorias" className="-mx-5 flex max-w-[100vw] gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
              {[{ id: ALL, name: 'Todos' }, ...categories].map((c) => {
                const selected = active === c.id
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(c.id)}
                    className={`relative h-11 shrink-0 rounded-full px-5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors ${
                      selected ? 'text-cream' : 'text-brown hover:text-espresso'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="cat-pill"
                        className="absolute inset-0 rounded-full bg-espresso"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    {!selected && <span className="absolute inset-0 rounded-full border border-sand" />}
                    <span className="relative">{c.name}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
        </Reveal>

        {state.status === 'loading' && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Carregando cardápio">
            {Array.from({ length: 6 }, (_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        )}

        {state.status === 'error' && (
          <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border border-gold/40 bg-white/70 p-8 text-center">
            <AlertTriangle className="text-gold-dark" />
            <p className="font-display text-2xl text-espresso">Cardápio indisponível</p>
            <p className="text-sm text-brown">{state.message}</p>
            {state.kind !== 'config' && (
              <Button variant="dark" onClick={retry}>
                <RefreshCw size={15} /> Tentar novamente
              </Button>
            )}
          </div>
        )}

        {state.status === 'ready' && (
          <>
            <p className="-mt-4 text-center text-xs uppercase tracking-[0.22em] text-taupe" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'produto' : 'produtos'}
            </p>
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} categoryName={categoryName.get(p.category_id) ?? ''} />
                ))}
              </AnimatePresence>
            </motion.div>
            {filtered.length === 0 && (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <p className="font-display text-2xl text-espresso">Nenhum produto encontrado</p>
                <Button variant="outline-dark" onClick={() => { setQuery(''); setActive(ALL) }}>
                  Ver todo o cardápio
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
