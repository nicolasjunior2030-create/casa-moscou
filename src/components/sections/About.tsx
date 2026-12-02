import { motion, useScroll, useTransform } from 'motion/react'
import { ClipboardList, MessageCircle, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { assetUrl } from '../../lib/assets'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

/*
 * Texto institucional NEUTRO. Substitua pela apresentação oficial
 * (história, endereço, data de fundação etc.) quando for fornecida.
 * Nenhuma dessas informações foi inventada.
 */
const pillars = [
  { icon: ClipboardList, title: 'Cardápio atualizado', text: 'Produtos, preços e disponibilidade vêm direto do nosso sistema.' },
  { icon: Sparkles, title: 'Escolha com calma', text: 'Navegue pelas categorias, pesquise e monte o seu pedido no carrinho.' },
  { icon: MessageCircle, title: 'Pedido direto', text: 'Finalize pelo WhatsApp com a lista completa e o total já calculado.' },
]

export function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['-4%', '18%'])

  return (
    <section id="sobre" ref={ref} className="paper relative overflow-hidden bg-cream-2 py-24 sm:py-32">
      <div className="container-luxe grid items-center gap-16 md:grid-cols-2">
        <div className="relative order-2 mx-auto w-full max-w-md md:order-1">
          <motion.div style={{ y: y1 }} className="relative ml-auto aspect-[3/4] w-[78%] overflow-hidden rounded-t-full shadow-[var(--shadow-lift)]">
            <motion.div
              className="h-full w-full bg-espresso"
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
            >
              <img
                src={assetUrl('/images/products/banana-caramelizada.svg')}
                alt="Ilustração da Banana Caramelizada"
                className="h-full w-full scale-125 object-cover"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute -bottom-6 left-0 w-[48%] overflow-hidden rounded-2xl border-[6px] border-cream-2 shadow-[var(--shadow-lift)]">
            <img src={assetUrl('/images/products/iscas-de-frango.svg')} alt="Ilustração das Iscas de Frango" className="aspect-square w-full scale-125 object-cover" loading="lazy" />
          </motion.div>
          <span aria-hidden="true" className="absolute -left-4 top-6 font-display text-[7rem] leading-none text-gold/20">
            “
          </span>
        </div>

        <div className="order-1 flex flex-col gap-10 md:order-2">
          <SectionHeading
            align="left"
            eyebrow="A Casa"
            title="Casa Moscou"
            intro="Um cardápio pensado para ser apreciado sem pressa. Aqui você encontra nossas sobremesas, proteínas e bebidas, com preços claros e pedido simples."
          />
          <ul className="flex flex-col gap-6">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.1 * i}>
                <li className="flex gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/40 text-gold-dark">
                    <p.icon size={20} strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-espresso">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-brown">{p.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
