const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

/** Formata em reais. Trabalha em centavos para evitar erros de ponto flutuante. */
export function formatBRL(value: number): string {
  return brl.format(Math.round(value * 100) / 100).replace(/ /g, ' ')
}

export function toCents(value: number): number {
  return Math.round(value * 100)
}

/** Remove acentos e normaliza para busca. */
export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}
