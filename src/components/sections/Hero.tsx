import { motion } from 'motion/react'
import { useCart } from '../../context/cart-context'
import { INTRO_OFFSET } from '../layout/intro'
import { Button, ButtonLink } from '../ui/Button'

export function Hero() {
  const cart = useCart()
  const startOrder = () => {
    if (cart.items.length > 0) cart.open()
    else document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="inicio" className="wrap pb-14 pt-10 sm:pb-20 sm:pt-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: INTRO_OFFSET }}
        className="border border-espresso/80 p-1.5"
      >
        <div className="flex flex-col items-center border border-espresso/30 px-6 py-16 text-center sm:py-24">
          <p className="label">Cardápio</p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: INTRO_OFFSET + 0.15, ease: 'easeOut' }}
            className="serif mt-5 text-[3.6rem] leading-[0.95] sm:text-[6rem]"
          >
            Casa Moscou
          </motion.h1>
          <p className="mt-6 max-w-sm text-[1.02rem] leading-relaxed text-brown">
            Sobremesas, proteínas e bebidas. Escolha os itens e envie o pedido pelo WhatsApp.
          </p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="#cardapio">Conheça nosso cardápio</ButtonLink>
            <Button variant="outline" onClick={startOrder}>
              Faça seu pedido
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
