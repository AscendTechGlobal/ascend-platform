import 'server-only'

import { createClient } from '@supabase/supabase-js'

export const ASCEND_TECH_GLOBAL_SITE_KEY = 'ascend-tech-global'

export function createCmsClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) return null

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

export const publishedAtOrBeforeNow = () => new Date().toISOString()
