// ─── Institutional Data Types ──────────────────────────────────────────────────

export interface Project {
  id: string
  title: string
  slug: string
  short_description: string
  full_description: string | null
  cover_image: string | null
  gallery: string[] | null
  technologies: string[]
  client: string | null
  url: string | null
  featured: boolean
  published: boolean
  seo_title: string | null
  seo_description: string | null
  created_at: string
  updated_at: string
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string | null
  order_index: number
  published: boolean
  created_at: string
  updated_at: string
}
