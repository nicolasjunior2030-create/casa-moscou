/**
 * API do cardápio — usa a API REST (PostgREST) do Supabase.
 * Toda resposta é validada com zod antes de chegar à interface.
 */
import { z } from 'zod'
import { supabase, supabaseConfigError } from '../lib/supabase'
import type { Category, Product, ProductAvailability, ProductPrice } from '../types/menu'

export class MenuApiError extends Error {
  readonly kind: 'config' | 'network' | 'validation' | 'not_found'
  constructor(kind: MenuApiError['kind'], message: string, options?: { cause?: unknown }) {
    super(message, options)
    this.name = 'MenuApiError'
    this.kind = kind
  }
}

const uuid = z.uuid()

/** PostgREST devolve numeric como number ou string; normalizamos para number | null. */
const price = z
  .union([z.number(), z.string(), z.null()])
  .transform((v, ctx) => {
    if (v === null) return null
    const n = typeof v === 'number' ? v : Number(v)
    if (!Number.isFinite(n) || n <= 0) {
      ctx.addIssue({ code: 'custom', message: 'Preço inválido' })
      return z.NEVER
    }
    return Math.round(n * 100) / 100
  })

const imageUrl = z
  .string()
  .nullable()
  .transform((v) => (v && /^(https:\/\/|\/)/.test(v) ? v : null))

export const categorySchema = z.object({
  id: uuid,
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string().nullable(),
  display_order: z.number().int(),
})

export const productSchema = z.object({
  id: uuid,
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string().nullable(),
  price,
  category_id: uuid,
  image_url: imageUrl,
  available: z.boolean(),
  display_order: z.number().int(),
  created_at: z.string(),
})

const PRODUCT_COLUMNS =
  'id, slug, name, description, price, category_id, image_url, available, display_order, created_at'
const CATEGORY_COLUMNS = 'id, slug, name, description, display_order'

function client() {
  if (!supabase) throw new MenuApiError('config', supabaseConfigError ?? 'Supabase não configurado.')
  return supabase
}

function parse<T>(schema: z.ZodType<T>, data: unknown, what: string): T {
  const result = schema.safeParse(data)
  if (!result.success) {
    throw new MenuApiError('validation', `Dados inválidos recebidos para ${what}.`, { cause: result.error })
  }
  return result.data
}

function fail(error: { message: string } | null, what: string): void {
  if (error) throw new MenuApiError('network', `Não foi possível carregar ${what}.`, { cause: error })
}

/** Consultar categorias (ordenadas). */
export async function getCategories(): Promise<Category[]> {
  const { data, error } = await client()
    .from('categories')
    .select(CATEGORY_COLUMNS)
    .order('display_order', { ascending: true })
  fail(error, 'as categorias')
  return parse(z.array(categorySchema), data, 'categorias')
}

/** Consultar todos os produtos. */
export async function getProducts(): Promise<Product[]> {
  const { data, error } = await client()
    .from('products')
    .select(PRODUCT_COLUMNS)
    .order('display_order', { ascending: true })
  fail(error, 'os produtos')
  return parse(z.array(productSchema), data, 'produtos')
}

/** Buscar produtos por categoria (id da categoria). */
export async function getProductsByCategory(categoryId: string): Promise<Product[]> {
  const id = parse(uuid, categoryId, 'id da categoria')
  const { data, error } = await client()
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('category_id', id)
    .order('display_order', { ascending: true })
  fail(error, 'os produtos da categoria')
  return parse(z.array(productSchema), data, 'produtos')
}

/** Buscar um produto pelo ID. */
export async function getProductById(productId: string): Promise<Product> {
  const id = parse(uuid, productId, 'id do produto')
  const { data, error } = await client().from('products').select(PRODUCT_COLUMNS).eq('id', id).maybeSingle()
  fail(error, 'o produto')
  if (!data) throw new MenuApiError('not_found', 'Produto não encontrado.')
  return parse(productSchema, data, 'produto')
}

/** Consultar preços (de todos ou de ids específicos). */
export async function getProductPrices(ids?: string[]): Promise<ProductPrice[]> {
  let query = client().from('products').select('id, name, price')
  if (ids?.length) query = query.in('id', parse(z.array(uuid), ids, 'ids'))
  const { data, error } = await query
  fail(error, 'os preços')
  return parse(z.array(z.object({ id: uuid, name: z.string(), price })), data, 'preços')
}

/** Consultar disponibilidade (de todos ou de ids específicos). */
export async function getProductAvailability(ids?: string[]): Promise<ProductAvailability[]> {
  let query = client().from('products').select('id, name, available')
  if (ids?.length) query = query.in('id', parse(z.array(uuid), ids, 'ids'))
  const { data, error } = await query
  fail(error, 'a disponibilidade')
  return parse(z.array(z.object({ id: uuid, name: z.string(), available: z.boolean() })), data, 'disponibilidade')
}
