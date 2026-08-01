import 'server-only'

import { ASCEND_TECH_GLOBAL_SITE_KEY, createCmsClient } from './client'
import type { CmsCategory } from './types'

export async function getPublishedCategories(): Promise<CmsCategory[]> {
  const client = createCmsClient()
  if (!client) return []
  const { data, error } = await client.from('cms_categories').select('name,slug,site:cms_sites!inner(key)').eq('site.key', ASCEND_TECH_GLOBAL_SITE_KEY).eq('is_active', true).is('deleted_at', null).order('name')
  if (error) { console.error('CMS categories unavailable:', error.message); return [] }
  return (data ?? []).flatMap((category) => typeof category.name === 'string' && typeof category.slug === 'string' ? [{ name: category.name, slug: category.slug }] : [])
}
