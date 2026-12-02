import { createContext, useContext } from 'react'
import type { useMenu } from '../hooks/useMenu'

export interface MenuContextValue {
  menu: ReturnType<typeof useMenu>
  activeCategory: string
  setActiveCategory: (id: string) => void
}

export const ALL = 'all'
export const MenuContext = createContext<MenuContextValue | null>(null)

export function useMenuContext(): MenuContextValue {
  const ctx = useContext(MenuContext)
  if (!ctx) throw new Error('useMenuContext precisa estar dentro de <MenuProvider>')
  return ctx
}
