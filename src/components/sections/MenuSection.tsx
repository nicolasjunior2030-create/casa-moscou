import { AnimatePresence } from 'motion/react'
import { RefreshCw, Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useCart } from '../../context/cart-context'
import { useMenu } from '../../hooks/useMenu'
import { normalize } from '../../lib/format'
import { MenuItem } from '../menu/MenuItem'
import { Button } from '../ui/Button'

const ALL = 'all'

export function MenuSection() {
  const { state, retry } = useMenu()
  const { sync } = useCart()
  const [active, setActive] = useState<string>(ALL)
  const [query, setQuery] = useState('')

  // Atualiza o carrinho salvo com preços e disponibilidade atuais do banco.
  useEffect(() => {
    if (state.status === 'ready') sync(state.products)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const groups = useMemo(() => {
    if (state.status !== 'ready') return []
    const q = normalize(query)
    return state.categories
      .filter((c) => active === ALL || c.id === active)
      .map((c) => ({
        category: c,
        products: state.products
          .filter((p) => p.category_id === c.id)
          .filter((p) => !q || normalize(`${p.name} ${p.description ?? ''} ${c.name}`).includes(q))
          .sort((a, b) => a.display_order - b.display_order),
      }))
      .filter((g) => g.products.length > 0)
  }, [state, active, query])

  const total = groups.reduce((n, g) => n + g.products.length, 0)

  return (
    <section id="cardapio" className="bg-cream pb-16 pt-6 sm:pb-24 sm:pt-10">
      <div className="mx-auto w-full max-w-2xl px-5 sm:px-8">
        <h2 className="serif text-center text-5xl sm:text-6xl">Cardápio</h2>

        <div className="mt-10 flex flex-col gap-6">
          <label className="relative block">
            <span className="sr-only">Pesquisar produtos</span>
            <Search size={18} className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-taupe" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value.slice(0, 60))}
              placeholder="Pesquisar no cardápio"
              className="h-12 w-full border-b border-espresso/30 bg-transparent pl-8 pr-10 text-base outline-none transition-colors placeholder:text-taupe focus:border-espresso [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Limpar pesquisa" className="absolute right-0 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-taupe hover:text-espresso">
                <X size={17} />
              </button>
            )}
          </label>

          <div role="tablist" aria-label="Categorias" className="-mx-5 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:justify-center sm:px-0">
            {[{ id: ALL, name: 'Todos' }, ...(state.status === 'ready' ? state.categories : [])].map((c) => {
              const selected = active === c.id
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(c.id)}
                  className={`h-11 shrink-0 rounded-full px-4 text-[0.92rem] transition-colors ${
                    selected ? 'bg-espresso text-cream' : 'text-cocoa hover:bg-cream-2'
                  }`}
                >
                  {c.name}
                </button>
              )
            })}
          </div>
        </div>

        {state.status === 'loading' && (
          <div className="mt-12 flex flex-col gap-8" aria-busy="true" aria-label="Carregando cardápio">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="h-6 animate-pulse rounded-[3px] bg-sand/60 motion-reduce:animate-none" />
            ))}
          </div>
        )}

        {state.status === 'error' && (
          <div role="alert" className="mt-12 flex flex-col items-center gap-3 text-center">
            <p className="serif text-2xl">Cardápio indisponível</p>
            <p className="text-sm text-brown">{state.message}</p>
            {state.kind !== 'config' && (
              <Button variant="outline" onClick={retry} className="mt-2">
                <RefreshCw size={15} /> Tentar novamente
              </Button>
            )}
          </div>
        )}

        {state.status === 'ready' && (
          <div className="mt-6">
            <p className="sr-only" aria-live="polite">
              {total} {total === 1 ? 'produto' : 'produtos'}
            </p>
            <AnimatePresence mode="popLayout" initial={false}>
              {groups.map(({ category, products }) => (
                <section key={category.id} aria-labelledby={`cat-${category.slug}`} className="pt-10">
                  <div className="flex items-center gap-4">
                    <h3 id={`cat-${category.slug}`} className="serif text-[2rem] italic">
                      {category.name}
                    </h3>
                    <span className="h-px flex-1 bg-espresso/25" />
                  </div>
                  <div className="divide-y divide-sand">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {products.map((p) => (
                        <MenuItem key={p.id} product={p} />
                      ))}
                    </AnimatePresence>
                  </div>
                </section>
              ))}
            </AnimatePresence>
            {total === 0 && (
              <div className="flex flex-col items-center gap-4 py-12 text-center">
                <p className="serif text-2xl">Nenhum produto encontrado</p>
                <Button variant="outline" onClick={() => { setQuery(''); setActive(ALL) }}>
                  Ver todo o cardápio
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
