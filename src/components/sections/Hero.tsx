import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, ShoppingBag } from 'lucide-react'
import { useRef } from 'react'
import { useCart } from '../../context/cart-context'
import { assetUrl } from '../../lib/assets'
import { Button, ButtonLink } from '../ui/Button'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const cart = useCart()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const smallY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const startOrder = () => {
    if (cart.items.length > 0) cart.open()
    else document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative isolate overflow-hidden bg-espresso pb-20 pt-28 text-cream sm:pt-32 md:min-h-[100svh] md:pb-24"
    >
      {/* luz ambiente */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_35%,rgb(184_147_90/0.22),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgb(107_74_51/0.45),transparent_50%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-ink/60" />

      <div className="container-luxe grid items-center gap-14 md:grid-cols-[1.05fr_1fr] md:gap-10">
        <motion.div style={{ y: textY, opacity: fade }} className="flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow text-gold-light">Cardápio digital</span>
          </motion.div>

          <h1 className="display text-[3.6rem] leading-[0.9] sm:text-[5.2rem] lg:text-[6.4rem]">
            {['Sabores que', 'ficam na', 'memória.'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 2 ? 'italic text-gold-light' : ''}`}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.55 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.0, ease }}
            className="mt-7 max-w-md text-[1rem] leading-relaxed text-sand/80"
          >
            Sobremesas, proteínas e bebidas da <strong className="font-semibold text-cream">Casa Moscou</strong>.
            Escolha seus favoritos e envie o pedido pelo WhatsApp.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.15, ease }}
            className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap"
          >
            <ButtonLink href="#cardapio" variant="gold">
              Conheça nosso cardápio <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <Button variant="outline-light" onClick={startOrder}>
              <ShoppingBag size={16} /> Faça seu pedido
            </Button>
          </motion.div>
        </motion.div>

        {/* composição visual */}
        <div className="relative mx-auto w-full max-w-[26rem] md:max-w-none">
          <motion.div
            aria-hidden="true"
            className="absolute -inset-6 rounded-t-full border border-gold/25"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.7, ease }}
          />
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-t-full shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.4, delay: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.img
              src={assetUrl('/images/products/brownie-com-sorvete.svg')}
              alt="Ilustração do Brownie com Sorvete servido em prato de porcelana"
              style={{ y: imageY }}
              initial={{ scale: 1.25 }}
              animate={{ scale: 1.12 }}
              transition={{ duration: 2.2, delay: 0.45, ease }}
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            style={{ y: smallY }}
            className="absolute -bottom-8 -left-4 w-[42%] sm:-left-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 1.2, ease }}
          >
            <div className="aspect-square overflow-hidden rounded-full border-4 border-espresso shadow-2xl">
              <img
                src={assetUrl('/images/products/churros.svg')}
                alt="Ilustração de Churros com doce de leite"
                className="h-full w-full scale-[1.35] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            className="absolute -right-2 top-10 hidden rounded-full border border-gold/40 bg-espresso/80 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold-light backdrop-blur sm:block"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 1.5, ease }}
          >
            Sobremesas da casa
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#cardapio"
        aria-label="Rolar para o cardápio"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.6rem] uppercase tracking-[0.3em] text-sand/50 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        Role
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  )
}
