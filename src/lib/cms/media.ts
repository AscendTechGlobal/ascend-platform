import 'server-only'

import { cache } from 'react'
import { createCmsClient } from './client'

export const CMS_MEDIA_BUCKET = 'cms-media'
export const CMS_MEDIA_URL_TTL_SECONDS = 60 * 60

/**
 * Produces a short-lived URL for private CMS media.
 * React's request cache deduplicates repeated paths while rendering an RSC tree.
 */
export const getMediaUrl = cache(async (storagePath: string | null | undefined): Promise<string | null> => {
  if (!storagePath) return null

  const client = createCmsClient()
  if (!client) return null

  try {
    const { data, error } = await client.storage
      .from(CMS_MEDIA_BUCKET)
      .createSignedUrl(storagePath, CMS_MEDIA_URL_TTL_SECONDS)

    if (error) {
      console.error('CMS media URL unavailable:', error.message)
      return null
    }

    return data?.signedUrl ?? null
  } catch (error) {
    console.error('CMS media URL unavailable:', error)
    return null
  }
})
