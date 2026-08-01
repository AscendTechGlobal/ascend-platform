import 'server-only'

import { ASCEND_TECH_GLOBAL_SITE_KEY, createCmsClient } from './client'
import type { CmsTag } from './types'

export async function getPublishedTags(): Promise<CmsTag[]> {
  const client = createCmsClient()
  if (!client) return []
  const { data, error } = await client.from('cms_tags').select('name,slug,site:cms_sites!inner(key)').eq('site.key', ASCEND_TECH_GLOBAL_SITE_KEY).eq('is_active', true).is('deleted_at', null).order('name')
  if (error) { console.error('CMS tags unavailable:', error.message); return [] }
  return (data ?? []).flatMap((tag) => typeof tag.name === 'string' && typeof tag.slug === 'string' ? [{ name: tag.name, slug: tag.slug }] : [])
}
