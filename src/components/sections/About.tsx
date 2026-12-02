import { Reveal } from '../ui/Reveal'

/*
 * Texto institucional neutro. Substitua pela apresentação oficial
 * da Casa Moscou (história, endereço etc.) quando houver.
 */
const steps = ['Escolha os itens no cardápio.', 'Confira quantidades e total no carrinho.', 'Envie o pedido pelo WhatsApp.']

export function About() {
  return (
    <section id="sobre" className="border-t border-sand bg-cream-2 py-16 sm:py-24">
      <div className="wrap grid gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <h2 className="serif text-5xl">Sobre a casa</h2>
          <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-brown">
            Este é o cardápio da Casa Moscou. Os preços e a disponibilidade dos itens são atualizados pela própria casa.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="label">Como pedir</h3>
          <ol className="mt-4 flex flex-col">
            {steps.map((s, i) => (
              <li key={s} className="flex items-baseline gap-4 border-b border-sand py-4 last:border-0">
                <span className="serif text-2xl italic text-gold-dark">{i + 1}</span>
                <span className="text-[1.02rem]">{s}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
