import { cartSummary, lineTotal, type CartItem } from './cart'
import { formatBRL } from './format'

export function buildOrderMessage(items: CartItem[], storeName = 'CASA MOSCOU'): string {
  const { total } = cartSummary(items)
  const lines = items.map((i) => {
    const unit = i.unitPrice === null ? 'Consultar preço' : formatBRL(i.unitPrice)
    const sub = lineTotal(i)
    return `• ${i.quantity}x ${i.name} — ${unit}${sub !== null && i.quantity > 1 ? ` (subtotal ${formatBRL(sub)})` : ''}`
  })
  return [
    `Olá, ${storeName}! Gostaria de fazer um pedido:`,
    '',
    ...lines,
    '',
    `*Total: ${formatBRL(total)}*`,
  ].join('\n')
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`
}
