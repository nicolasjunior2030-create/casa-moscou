import { z } from 'zod'

const envSchema = z.object({
  VITE_SUPABASE_URL: z.url({ protocol: /^https?$/ }),
  VITE_SUPABASE_PUBLISHABLE_KEY: z.string().min(20),
})

export type EnvResult =
  | { ok: true; url: string; key: string }
  | { ok: false; message: string }

export function readEnv(source: Record<string, unknown> = import.meta.env): EnvResult {
  const parsed = envSchema.safeParse(source)
  if (!parsed.success) {
    return {
      ok: false,
      message:
        'Supabase não configurado: defina VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY em .env.local (veja .env.example).',
    }
  }
  const key = parsed.data.VITE_SUPABASE_PUBLISHABLE_KEY
  // Barreira extra: impede publicar uma chave secreta no bundle.
  if (key.startsWith('sb_secret_') || isServiceRoleJwt(key)) {
    return {
      ok: false,
      message: 'Chave secreta (service_role) detectada no frontend. Use somente a chave pública (publishable/anon).',
    }
  }
  return { ok: true, url: parsed.data.VITE_SUPABASE_URL, key }
}

function isServiceRoleJwt(key: string): boolean {
  const parts = key.split('.')
  if (parts.length !== 3) return false
  try {
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')))
    return payload?.role === 'service_role'
  } catch {
    return false
  }
}
