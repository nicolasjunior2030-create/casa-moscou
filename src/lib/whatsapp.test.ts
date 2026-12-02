import { describe, expect, it } from 'vitest'
import { cartReducer, type CartItem } from './cart'
import { buildOrderMessage, buildWhatsAppUrl } from './whatsapp'

describe('WhatsApp', () => {
  const items = [
    { type: 'add' as const, product: { id: 'c', name: 'Churros', price: 20, image_url: null, available: true } },
    { type: 'add' as const, product: { id: 'c', name: 'Churros', price: 20, image_url: null, available: true } },
    { type: 'add' as const, product: { id: 'h', name: 'Hambúrguer', price: 14, image_url: null, available: true } },
  ].reduce<CartItem[]>(cartReducer, [])

  it('gera mensagem com produtos, quantidades, preços e total', () => {
    const msg = buildOrderMessage(items)
    expect(msg).toContain('2x Churros — R$ 20,00 (subtotal R$ 40,00)')
    expect(msg).toContain('1x Hambúrguer — R$ 14,00')
    expect(msg).toContain('*Total: R$ 54,00*')
  })

  it('monta URL wa.me codificada', () => {
    const url = buildWhatsAppUrl('5511900000000', 'Olá & tchau')
    expect(url).toBe('https://wa.me/5511900000000?text=Ol%C3%A1%20%26%20tchau')
  })
})
