import { motion } from 'motion/react'
import { ArrowRight, Calculator, MessageCircle, Smartphone } from 'lucide-react'
import { useMenuContext } from '../../context/menu-context'

const benefits = [
  { icon: MessageCircle, title: 'Pedido pelo WhatsApp', text: 'Sua lista chega pronta para a casa.' },
  { icon: Calculator, title: 'Total na hora', text: 'Quantidades e valores somados no carrinho.' },
  { icon: Smartphone, title: 'Feito para o celular', text: 'Escolha e peça em poucos toques.' },
]

const tones: Record<string, string> = {
  sobremesas: 'from-[#2c1810] to-[#5a2f1d]',
  proteinas: 'from-[#3a1a12] to-[#7a3a22]',
  outros: 'from-[#1f2e2a] to-[#3f5a50]',
}

export function Shortcuts() {
  const { menu, setActiveCategory } = useMenuContext()
  const ready = menu.state.status === 'ready' ? menu.state : null

  const open = (id: string) => {
    setActiveCategory(id)
    document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section aria-label="Categorias" className="bg-cream">
      <div className="wrap -mt-px py-12 sm:py-16">
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-5">
          {(ready?.categories ?? []).map((c, i) => {
            const n = ready!.products.filter((p) => p.category_id === c.id).length
            return (
              <motion.button
                key={c.id}
                onClick={() => open(c.id)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`group flex items-center justify-between rounded-2xl bg-gradient-to-br ${tones[c.slug] ?? tones.sobremesas} px-6 py-6 text-left text-cream shadow-[var(--shadow-card)] sm:flex-col sm:items-start sm:gap-10 sm:py-7`}
              >
                <span>
                  <span className="block text-[0.68rem] font-bold uppercase tracking-[0.25em] text-gold-light">
                    {n} {n === 1 ? 'item' : 'itens'}
                  </span>
                  <span className="serif mt-1 block text-[1.9rem] leading-tight">{c.name}</span>
                </span>
                <span className="flex items-center gap-2 text-sm font-bold text-cream/85">
                  Ver <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </motion.button>
            )
          })}
          {!ready &&
            [0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-sand/70 motion-reduce:animate-none sm:h-36" />)}
        </div>

        <ul className="mt-10 grid gap-6 border-y border-sand py-8 sm:grid-cols-3">
          {benefits.map((b) => (
            <li key={b.title} className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream-2 text-caramel">
                <b.icon size={21} strokeWidth={1.8} />
              </span>
              <span>
                <span className="block text-[0.95rem] font-bold">{b.title}</span>
                <span className="block text-sm text-taupe">{b.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
