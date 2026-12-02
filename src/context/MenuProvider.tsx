import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useMenu } from '../hooks/useMenu'
import { useCart } from './cart-context'
import { ALL, MenuContext } from './menu-context'

/** Carrega o cardápio uma única vez e compartilha com todas as seções. */
export function MenuProvider({ children }: { children: ReactNode }) {
  const menu = useMenu()
  const { sync } = useCart()
  const [activeCategory, setActiveCategory] = useState(ALL)

  // Atualiza o carrinho salvo com preços e disponibilidade atuais do banco.
  useEffect(() => {
    if (menu.state.status === 'ready') sync(menu.state.products)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menu.state])

  const value = useMemo(() => ({ menu, activeCategory, setActiveCategory }), [menu, activeCategory])
  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>
}
