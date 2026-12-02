import { useCallback, useEffect, useState } from 'react'
import { getCategories, getProducts, MenuApiError } from '../services/menuApi'
import type { Category, Product } from '../types/menu'

type MenuState =
  | { status: 'loading' }
  | { status: 'error'; message: string; kind: MenuApiError['kind'] | 'unknown' }
  | { status: 'ready'; categories: Category[]; products: Product[] }

export function useMenu() {
  const [state, setState] = useState<MenuState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    Promise.all([getCategories(), getProducts()])
      .then(([categories, products]) => {
        if (!cancelled) setState({ status: 'ready', categories, products })
      })
      .catch((err: unknown) => {
        if (cancelled) return
        if (import.meta.env.DEV) console.error(err)
        if (err instanceof MenuApiError) setState({ status: 'error', message: err.message, kind: err.kind })
        else setState({ status: 'error', message: 'Não foi possível carregar o cardápio.', kind: 'unknown' })
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  const retry = useCallback(() => {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }, [])

  return { state, retry }
}
