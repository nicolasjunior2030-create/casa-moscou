import { MotionConfig } from 'motion/react'
import { CartDrawer } from './components/cart/CartDrawer'
import { CartFeedback } from './components/cart/CartFeedback'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { IntroLoader } from './components/layout/IntroLoader'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Hero } from './components/sections/Hero'
import { Marquee } from './components/sections/Marquee'
import { MenuSection } from './components/sections/MenuSection'
import { CartProvider } from './context/CartProvider'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <IntroLoader />
        <ScrollProgress />
        <a
          href="#cardapio"
          className="sr-only z-[60] rounded-full bg-espresso px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Pular para o cardápio
        </a>
        <Header />
        <main>
          <Hero />
          <Marquee />
          <MenuSection />
          <About />
          <Contact />
        </main>
        <Footer />
        <CartDrawer />
        <CartFeedback />
      </CartProvider>
    </MotionConfig>
  )
}
