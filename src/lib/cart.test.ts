import { describe, expect, it } from 'vitest'
import { cartReducer, cartSummary, sanitizeStoredCart, type CartItem } from './cart'

const churros = { id: 'c', name: 'Churros', price: 20, image_url: null, available: true }
const brownie = { id: 'b', name: 'Brownie com Sorvete', price: 25, image_url: null, available: true }
const banana = { id: 'n', name: 'Banana Caramelizada', price: null, image_url: null, available: true }
const limao = { id: 'l', name: 'Sumo do Limão', price: 2, image_url: null, available: true }

function build(...actions: Parameters<typeof cartReducer>[1][]) {
  return actions.reduce<CartItem[]>(cartReducer, [])
}

describe('carrinho', () => {
  it('adiciona, soma quantidades e calcula total', () => {
    const s = build({ type: 'add', product: churros }, { type: 'add', product: churros }, { type: 'add', product: brownie })
    expect(s).toHaveLength(2)
    expect(s[0].quantity).toBe(2)
    const sum = cartSummary(s)
    expect(sum.count).toBe(3)
    expect(sum.total).toBe(65)
    expect(sum.canCheckout).toBe(true)
  })

  it('incrementa, decrementa e remove ao chegar a zero', () => {
    let s = build({ type: 'add', product: limao }, { type: 'increment', productId: 'l' })
    expect(s[0].quantity).toBe(2)
    s = cartReducer(s, { type: 'decrement', productId: 'l' })
    expect(s[0].quantity).toBe(1)
    s = cartReducer(s, { type: 'decrement', productId: 'l' })
    expect(s).toEqual([])
  })

  it('remove e esvazia', () => {
    let s = build({ type: 'add', product: churros }, { type: 'add', product: brownie })
    s = cartReducer(s, { type: 'remove', productId: 'c' })
    expect(s.map((i) => i.productId)).toEqual(['b'])
    expect(cartReducer(s, { type: 'clear' })).toEqual([])
  })

  it('não adiciona produto indisponível', () => {
    expect(build({ type: 'add', product: { ...churros, available: false } })).toEqual([])
  })

  it('bloqueia finalização com item sem preço e não o trata como grátis', () => {
    const s = build({ type: 'add', product: banana }, { type: 'add', product: churros })
    const sum = cartSummary(s)
    expect(sum.hasUnpriced).toBe(true)
    expect(sum.canCheckout).toBe(false)
    expect(sum.unpricedNames).toEqual(['Banana Caramelizada'])
    expect(sum.total).toBe(20)
  })

  it('evita erro de ponto flutuante', () => {
    const odd = { id: 'x', name: 'X', price: 0.1, image_url: null, available: true }
    const s = build({ type: 'add', product: odd }, { type: 'add', product: { ...odd, id: 'y', price: 0.2 } })
    expect(cartSummary(s).total).toBe(0.3)
  })

  it('sincroniza preços do banco e remove itens indisponíveis', () => {
    const s = build({ type: 'add', product: churros }, { type: 'add', product: brownie })
    const synced = cartReducer(s, {
      type: 'sync',
      products: [{ ...churros, price: 22 }, { ...brownie, available: false }],
    })
    expect(synced).toHaveLength(1)
    expect(synced[0].unitPrice).toBe(22)
  })

  it('descarta dados corrompidos do armazenamento', () => {
    expect(sanitizeStoredCart('lixo')).toEqual([])
    expect(
      sanitizeStoredCart([
        { productId: 'a', name: 'A', unitPrice: 5, quantity: 2, imageUrl: null },
        { productId: 'b', name: 'B', unitPrice: -1, quantity: 1 },
        { productId: 'c', name: 'C', unitPrice: 5, quantity: 0 },
        { productId: 'd', name: 'D', unitPrice: null, quantity: 1 },
      ]).map((i) => i.productId),
    ).toEqual(['a', 'd'])
  })
})
