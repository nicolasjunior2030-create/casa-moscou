/**
 * =============================================================
 * CASA MOSCOU — CONFIGURAÇÃO DO SITE (arquivo único)
 * =============================================================
 * Todas as informações de contato e comerciais ficam AQUI.
 * Campos vazios ("" ou null) NÃO são exibidos como se existissem:
 * o site mostra "Em breve" / desativa o botão correspondente.
 *
 * Nada aqui foi inventado: preencha com os dados oficiais.
 */

export const siteConfig = {
  name: 'CASA MOSCOU',

  /**
   * WhatsApp para receber pedidos.
   * Formato internacional, só dígitos: 55 + DDD + número.
   * Exemplo de FORMATO (não é um número real): "5511999999999"
   */
  whatsappNumber: '558420303421',

  /** Instagram: apenas o usuário, sem @. Ex.: "casamoscou" */
  instagramHandle: '',

  /** Endereço completo (uma ou mais linhas). */
  address: [] as string[],

  /** Horários de funcionamento. Ex.: { days: 'Terça a domingo', hours: '12h às 23h' } */
  openingHours: [] as { days: string; hours: string }[],
} as const

/** Número só com dígitos e com tamanho plausível (10–15 dígitos, padrão E.164). */
export function getWhatsappNumber(): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 15 ? digits : null
}

export function getInstagramUrl(): string | null {
  const handle = siteConfig.instagramHandle.trim().replace(/^@/, '')
  return /^[A-Za-z0-9._]{1,30}$/.test(handle) ? `https://instagram.com/${handle}` : null
}
