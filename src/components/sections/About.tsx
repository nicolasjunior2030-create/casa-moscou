import { Reveal } from '../ui/Reveal'

/*
 * Texto institucional neutro. Substitua pela apresentação oficial
 * da Casa Moscou (história, endereço etc.) quando houver.
 */
const steps = [
  { title: 'Escolha', text: 'Navegue pelas categorias ou pesquise e adicione os itens.' },
  { title: 'Confira', text: 'Ajuste as quantidades no carrinho e veja o total.' },
  { title: 'Envie', text: 'Finalize pelo WhatsApp com o pedido já escrito.' },
]

export function About() {
  return (
    <section id="sobre" className="bg-white py-20 sm:py-28">
      <div className="wrap grid gap-14 md:grid-cols-[1fr_1.2fr] md:gap-20">
        <Reveal>
          <p className="label text-caramel">Sobre</p>
          <h2 className="serif mt-2 text-5xl leading-[1.02] sm:text-6xl">Casa Moscou</h2>
          <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-brown">
            Este é o cardápio oficial da Casa Moscou. Preços e disponibilidade são atualizados pela própria casa.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="label">Como pedir</p>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-sand bg-cream p-6">
                <span className="serif text-4xl text-caramel">{i + 1}</span>
                <p className="mt-3 text-[1.05rem] font-bold">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-taupe">{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
