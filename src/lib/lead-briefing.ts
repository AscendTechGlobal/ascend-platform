export type LeadBriefing = {
  name: string
  email: string
  company: string
  service: string
  challenge: string
}

export function formatLeadBriefing(briefing: LeadBriefing) {
  return [
    'Solicitação de Diagnóstico Inicial',
    '',
    `Nome: ${briefing.name}`,
    `Empresa: ${briefing.company}`,
    `E-mail: ${briefing.email}`,
    `Prioridade: ${briefing.service}`,
    '',
    'Desafio:',
    briefing.challenge,
  ].join('\n')
}
