import { describe, expect, it } from 'vitest'
import { productSchema } from './menuApi'

const base = {
  id: '6f1c1f43-8d2b-4a49-9a4e-0c9a3a0b7f11',
  slug: 'churros',
  name: 'Churros',
  description: 'Doce de leite da Dona Gertrudes.',
  price: '20.00',
  category_id: '0b6d2c8e-1f3a-4c5d-8e9f-a1b2c3d4e5f6',
  image_url: '/images/products/churros.svg',
  available: true,
  display_order: 2,
  created_at: '2026-12-02T00:00:00Z',
}

describe('validação de produtos', () => {
  it('converte preço numeric (string) em número', () => {
    expect(productSchema.parse(base).price).toBe(20)
  })
  it('mantém preço nulo como "não informado"', () => {
    expect(productSchema.parse({ ...base, price: null }).price).toBeNull()
  })
  it('rejeita preço zero/negativo e id inválido', () => {
    expect(productSchema.safeParse({ ...base, price: 0 }).success).toBe(false)
    expect(productSchema.safeParse({ ...base, id: '1' }).success).toBe(false)
  })
  it('descarta image_url não segura', () => {
    expect(productSchema.parse({ ...base, image_url: 'javascript:alert(1)' }).image_url).toBeNull()
    expect(productSchema.parse({ ...base, image_url: 'http://inseguro.com/a.jpg' }).image_url).toBeNull()
  })
})
