import { describe, expect, it } from 'vitest'
import { readEnv } from './env'

const url = 'https://abc.supabase.co'
const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '')

describe('variáveis de ambiente', () => {
  it('aceita chave publishable', () => {
    expect(readEnv({ VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_abcdefghijklmnop' }).ok).toBe(true)
  })
  it('recusa ausência de configuração', () => {
    expect(readEnv({}).ok).toBe(false)
  })
  it('recusa chave secreta e JWT service_role', () => {
    expect(readEnv({ VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_abcdefghijklmnopqrst' }).ok).toBe(false)
    const jwt = `${b64({ alg: 'HS256' })}.${b64({ role: 'service_role' })}.assinatura`
    expect(readEnv({ VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: jwt }).ok).toBe(false)
  })
})
