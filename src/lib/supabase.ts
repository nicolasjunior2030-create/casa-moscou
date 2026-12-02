import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { readEnv } from './env'

const env = readEnv()

/** Cliente público (somente leitura via RLS). null quando não configurado. */
export const supabase: SupabaseClient | null = env.ok
  ? createClient(env.url, env.key, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  : null

export const supabaseConfigError: string | null = env.ok ? null : env.message
