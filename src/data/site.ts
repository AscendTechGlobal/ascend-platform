export interface SiteConfig {
  name: string
  url: string
  whatsappNumber: string
  whatsappDefaultMessage: string
  email: string
  phone: string
  address: string
  cnpj: string
  socialLinks: {
    linkedin?: string
    instagram?: string
    github?: string
  }
  sentinelUrl: string
  aiUrl: string
  footerText: string
}

export const siteConfig: SiteConfig = {
  name: 'Ascend Tech Global',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://ascendtechglobal.com',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5551981209954',
  whatsappDefaultMessage: 'Olá! Vim pelo site da Ascend Tech Global e gostaria de mais informações sobre suas soluções.',
  email: 'contato@ascendtechglobal.com',
  phone: process.env.NEXT_PUBLIC_PHONE || '',
  address: process.env.NEXT_PUBLIC_ADDRESS || 'Porto Alegre - RS, Brasil',
  cnpj: process.env.NEXT_PUBLIC_CNPJ || 'em atualização',
  socialLinks: {
    linkedin: 'https://linkedin.com/company/ascendtechglobal',
    instagram: 'https://instagram.com/ascendtechglobal',
  },
  sentinelUrl: 'https://sentinel.ascendtechglobal.com',
  aiUrl: 'https://ai.ascendtechglobal.com',
  footerText: '© 2026 Ascend Tech Global. Todos os direitos reservados.',
}
