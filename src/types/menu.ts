export interface Category {
  id: string
  slug: string
  name: string
  description: string | null
  display_order: number
}

export interface Product {
  id: string
  slug: string
  name: string
  description: string | null
  /** null = preço ainda não informado ("Consultar preço") */
  price: number | null
  category_id: string
  image_url: string | null
  available: boolean
  display_order: number
  created_at: string
}

export interface ProductPrice {
  id: string
  name: string
  price: number | null
}

export interface ProductAvailability {
  id: string
  name: string
  available: boolean
}
