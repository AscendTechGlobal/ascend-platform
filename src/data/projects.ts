import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'proj-1',
    title: 'FinTech Analytics & Dashboard',
    slug: 'fintech-dashboard',
    short_description: 'Plataforma de inteligência financeira e visão consolidada de indicadores em tempo real para gestão de capital e decisões estratégicas.',
    full_description: `Desenvolvimento de plataforma de analytics financeiro voltada para consolidação de métricas operacionais, acompanhamento de margens de fluxo de caixa e geração automatizada de relatórios.

A arquitetura inclui visualização intuitiva de dados complexos, controle de acesso por perfil e integração via APIs.`,
    cover_image: null,
    gallery: null,
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'APIs Financeiras'],
    client: 'Solução sob medida',
    url: null,
    featured: true,
    published: true,
    seo_title: 'FinTech Analytics & Dashboard | Ascend Tech Global',
    seo_description: 'Plataforma de inteligência financeira e análise de indicadores em tempo real desenvolvida pela Ascend Tech Global.',
    created_at: '2024-03-15T00:00:00Z',
    updated_at: '2024-03-15T00:00:00Z',
  },
  {
    id: 'proj-2',
    title: 'Automação Operacional & CRM Integration',
    slug: 'automacao-crm',
    short_description: 'Arquitetura de automação de processos comerciais e sincronização bidirecional entre sistemas ERP e plataformas CRM.',
    full_description: `Estruturação de fluxos automatizados entre setores de vendas e expedição operando via webhooks e APIs seguras.

Solução focada em padronização de entrada de pedidos, centralização de dados de clientes e visibilidade de pipeline sem retrabalho manual.`,
    cover_image: null,
    gallery: null,
    technologies: ['TypeScript', 'Node.js', 'Webhooks', 'REST APIs', 'Docker'],
    client: 'Solução sob medida',
    url: null,
    featured: true,
    published: true,
    seo_title: 'Automação Operacional & CRM | Ascend Tech Global',
    seo_description: 'Automação de processos comerciais e integração de sistemas com foco em eficiência.',
    created_at: '2024-02-10T00:00:00Z',
    updated_at: '2024-02-10T00:00:00Z',
  },
  {
    id: 'proj-3',
    title: 'Plataforma de Atendimento Inteligente com IA',
    slug: 'atendimento-ia',
    short_description: 'Sistema de triagem e qualificação de solicitações com assistente de inteligência artificial conectado a canais digitais.',
    full_description: `Implementação de motor de inteligência artificial treinado para atendimento institucional, respostas a dúvidas frequentes e direcionamento automatizado de demandas.

Permite resposta em tempo real 24/7 e organização prévia das solicitações recebidas.`,
    cover_image: null,
    gallery: null,
    technologies: ['Python', 'OpenAI API', 'Next.js', 'Tailwind CSS', 'Websockets'],
    client: 'Solução sob medida',
    url: null,
    featured: true,
    published: true,
    seo_title: 'Atendimento Inteligente com IA | Ascend Tech Global',
    seo_description: 'Sistema de triagem e qualificação automática de solicitações impulsionado por inteligência artificial.',
    created_at: '2024-01-20T00:00:00Z',
    updated_at: '2024-01-20T00:00:00Z',
  },
]
