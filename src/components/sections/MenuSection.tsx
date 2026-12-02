import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { RefreshCw, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ALL, useMenuContext } from '../../context/menu-context'
import { normalize } from '../../lib/format'
import { ProductCard } from '../menu/ProductCard'
import { Button } from '../ui/Button'

export function MenuSection() {
  const { menu, activeCategory: active, setActiveCategory: setActive } = useMenuContext()
  const { state, retry } = menu
  const [query, setQuery] = useState('')

  const categoryById = useMemo(() => new Map(state.status === 'ready' ? state.categories.map((c) => [c.id, c]) : []), [state])

  const filtered = useMemo(() => {
    if (state.status !== 'ready') return []
    const q = normalize(query)
    return state.products
      .filter((p) => active === ALL || p.category_id === active)
      .filter((p) => !q || normalize(`${p.name} ${p.description ?? ''} ${categoryById.get(p.category_id)?.name ?? ''}`).includes(q))
      .sort(
        (a, b) =>
          (categoryById.get(a.category_id)?.display_order ?? 0) - (categoryById.get(b.category_id)?.display_order ?? 0) ||
          a.display_order - b.display_order,
      )
  }, [state, active, query, categoryById])

  return (
    <section id="cardapio" className="bg-cream pb-20 pt-4 sm:pb-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-caramel">Cardápio</p>
            <h2 className="serif mt-2 text-5xl sm:text-6xl">Escolha o seu pedido</h2>
          </div>
          <label className="relative block w-full md:max-w-xs">
            <span className="sr-only">Pesquisar produtos</span>
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-taupe" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value.slice(0, 60))}
              placeholder="Pesquisar no cardápio"
              className="h-12 w-full rounded-full border border-sand bg-white pl-11 pr-11 text-[0.95rem] outline-none transition-colors placeholder:text-taupe focus:border-caramel [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Limpar pesquisa" className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-taupe hover:text-espresso">
                <X size={17} />
              </button>
            )}
          </label>
        </div>

        <LayoutGroup>
          <div role="tablist" aria-label="Categorias" className="-mx-5 mt-8 flex gap-2 overflow-x-auto border-b border-sand px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
            {[{ id: ALL, name: 'Todos' }, ...(state.status === 'ready' ? state.categories : [])].map((c) => {
              const selected = active === c.id
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(c.id)}
                  className={`relative h-12 shrink-0 px-4 text-[0.9rem] font-bold transition-colors ${selected ? 'text-espresso' : 'text-taupe hover:text-espresso'}`}
                >
                  {c.name}
                  {selected && <motion.span layoutId="tab-line" className="absolute inset-x-2 -bottom-px h-[3px] rounded-full bg-caramel" />}
                </button>
              )
            })}
          </div>
        </LayoutGroup>

        {state.status === 'loading' && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3" aria-busy="true" aria-label="Carregando cardápio">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="h-40 animate-pulse rounded-2xl bg-sand/60 motion-reduce:animate-none sm:h-80" />
            ))}
          </div>
        )}

        {state.status === 'error' && (
          <div role="alert" className="mt-12 flex flex-col items-center gap-3 text-center">
            <p className="serif text-2xl">Cardápio indisponível</p>
            <p className="text-sm text-taupe">{state.message}</p>
            {state.kind !== 'config' && (
              <Button variant="outline" onClick={retry} className="mt-2">
                <RefreshCw size={15} /> Tentar novamente
              </Button>
            )}
          </div>
        )}

        {state.status === 'ready' && (
          <>
            <p className="mt-5 text-sm text-taupe" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'produto' : 'produtos'}
            </p>
            <motion.div layout className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} category={categoryById.get(p.category_id)} />
                ))}
              </AnimatePresence>
            </motion.div>
            {filtered.length === 0 && (
              <div className="flex flex-col items-center gap-4 py-12 text-center">
                <p className="serif text-2xl">Nenhum produto encontrado</p>
                <Button variant="outline" onClick={() => { setQuery(''); setActive(ALL) }}>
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
