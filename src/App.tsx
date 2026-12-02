import { MotionConfig } from 'motion/react'
import { CartDrawer } from './components/cart/CartDrawer'
import { CartFeedback } from './components/cart/CartFeedback'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { IntroLoader } from './components/layout/IntroLoader'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Hero } from './components/sections/Hero'
import { MenuSection } from './components/sections/MenuSection'
import { Shortcuts } from './components/sections/Shortcuts'
import { CartProvider } from './context/CartProvider'
import { MenuProvider } from './context/MenuProvider'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <MenuProvider>
          <IntroLoader />
          <a href="#cardapio" className="sr-only z-[60] rounded-full bg-espresso px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
            Pular para o cardápio
          </a>
          <Header />
          <main>
            <Hero />
            <Shortcuts />
            <MenuSection />
            <About />
            <Contact />
          </main>
          <Footer />
          <CartDrawer />
          <CartFeedback />
        </MenuProvider>
      </CartProvider>
    </MotionConfig>
  )
}
