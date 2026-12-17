export const seedData = {
  opportunities: [
    { id: 'OP-2418', name: 'Contato 01', company: 'Empresa Aurora', email: 'contato-a@example.invalid', phone: '', value: 48600, source: 'Indicação', lastContact: '2026-12-08', nextFollowUp: '2026-12-18', status: 'Aguardando contato', priority: 'Alta', reason: 'Proposta sem retorno', note: 'Demonstrou interesse no plano anual e pediu alguns dias para alinhar com a diretoria.', history: [{ date: '2026-12-08', title: 'Proposta enviada', detail: 'Plano Enterprise · 12 meses' }, { date: '2026-12-05', title: 'Reunião de descoberta', detail: 'Necessidade de centralizar 4 unidades.' }] },
    { id: 'OP-2417', name: 'Contato 02', company: 'Empresa Boreal', email: 'contato-b@example.invalid', phone: '', value: 27900, source: 'Site', lastContact: '2026-12-13', nextFollowUp: '2026-12-19', status: 'Em acompanhamento', priority: 'Média', reason: 'Aguardando validação interna', note: 'Pediu um resumo de ROI para compartilhar com o CFO.', history: [{ date: '2026-12-13', title: 'Resumo de ROI enviado', detail: 'Aguardando validação interna.' }, { date: '2026-12-10', title: 'Demo realizada', detail: 'Participaram 3 pessoas do time comercial.' }] },
    { id: 'OP-2416', name: 'Contato 03', company: 'Empresa Cobalto', email: 'contato-c@example.invalid', phone: '', value: 18750, source: 'LinkedIn', lastContact: '2026-12-15', nextFollowUp: '2026-12-20', status: 'Em análise', priority: 'Média', reason: 'Escopo em revisão', note: 'Quer começar com uma unidade e expandir no segundo trimestre.', history: [{ date: '2026-12-15', title: 'Escopo atualizado', detail: 'Proposta revisada para unidade piloto.' }] },
    { id: 'OP-2415', name: 'Contato 04', company: 'Empresa Duna', email: 'contato-d@example.invalid', phone: '', value: 62000, source: 'Evento', lastContact: '2026-12-16', nextFollowUp: '2026-12-19', status: 'Recuperada', priority: 'Alta', reason: 'Retomada após pausa', note: 'Reunião de retomada confirmada para quinta-feira.', history: [{ date: '2026-12-16', title: 'Oportunidade retomada', detail: 'Contato confirmou nova reunião.' }, { date: '2026-11-30', title: 'Negociação pausada', detail: 'Prioridade mudou durante fechamento do trimestre.' }] },
    { id: 'OP-2414', name: 'Contato 05', company: 'Empresa Estuario', email: 'contato-e@example.invalid', phone: '', value: 31400, source: 'Parceiro', lastContact: '2026-12-12', nextFollowUp: '2026-12-20', status: 'Convertida', priority: 'Alta', reason: 'Contrato assinado', note: 'Onboarding agendado para a próxima semana.', history: [{ date: '2026-12-12', title: 'Contrato assinado', detail: 'Plano Growth · 12 meses' }] },
    { id: 'OP-2413', name: 'Contato 06', company: 'Empresa Farol', email: 'contato-f@example.invalid', phone: '', value: 14200, source: 'Site', lastContact: '2026-12-16', nextFollowUp: '2026-12-21', status: 'Nova', priority: 'Baixa', reason: 'Primeiro contato pendente', note: 'Lead entrou pelo formulário de demonstração.', history: [{ date: '2026-12-16', title: 'Oportunidade criada', detail: 'Origem: formulário do site.' }] },
    { id: 'OP-2412', name: 'Contato 07', company: 'Empresa Granito', email: 'contato-g@example.invalid', phone: '', value: 44800, source: 'Indicação', lastContact: '2026-12-07', nextFollowUp: '2026-12-18', status: 'Aguardando contato', priority: 'Alta', reason: 'Negociação parada há 10 dias', note: 'Avalia duas soluções. Diferencial de integração é decisivo.', history: [{ date: '2026-12-07', title: 'Proposta enviada', detail: 'Plano Scale · 6 meses' }, { date: '2026-12-04', title: 'Levantamento de requisitos', detail: 'Integração com CRM é prioridade.' }] },
    { id: 'OP-2411', name: 'Contato 08', company: 'Empresa Ipe', email: 'contato-h@example.invalid', phone: '', value: 21300, source: 'Outbound', lastContact: '2026-12-10', nextFollowUp: '2026-12-22', status: 'Perdida', priority: 'Baixa', reason: 'Orçamento congelado', note: 'Retomar no início do próximo trimestre.', history: [{ date: '2026-12-10', title: 'Oportunidade arquivada', detail: 'Orçamento congelado até março.' }] },
  ],
  leads: [
    { id: 'LD-1082', name: 'Lead 01', company: 'Organizacao A', email: 'lead-01@example.invalid', value: 35800, source: 'Conteúdo', stage: 'Qualificação', priority: 'Alta', updatedAt: '2026-12-16', owner: 'Equipe A' },
    { id: 'LD-1081', name: 'Lead 02', company: 'Organizacao B', email: 'lead-02@example.invalid', value: 22900, source: 'Indicação', stage: 'Em contato', priority: 'Média', updatedAt: '2026-12-15', owner: 'Equipe A' },
    { id: 'LD-1080', name: 'Lead 03', company: 'Organizacao C', email: 'lead-03@example.invalid', value: 16400, source: 'Evento', stage: 'Novo', priority: 'Baixa', updatedAt: '2026-12-14', owner: 'Equipe B' },
    { id: 'LD-1079', name: 'Lead 04', company: 'Organizacao D', email: 'lead-04@example.invalid', value: 52700, source: 'Outbound', stage: 'Qualificação', priority: 'Alta', updatedAt: '2026-12-13', owner: 'Equipe C' },
    { id: 'LD-1078', name: 'Lead 05', company: 'Organizacao E', email: 'lead-05@example.invalid', value: 12100, source: 'Site', stage: 'Em contato', priority: 'Média', updatedAt: '2026-12-12', owner: 'Equipe A' },
    { id: 'LD-1077', name: 'Lead 06', company: 'Organizacao F', email: 'lead-06@example.invalid', value: 28900, source: 'LinkedIn', stage: 'Convertido', priority: 'Alta', updatedAt: '2026-12-11', owner: 'Equipe B' },
  ],
  activities: [
    { id: 'AC-01', type: 'recovery', title: 'Oportunidade de Contato 01 sinalizada', detail: 'Sem retorno há 9 dias · R$ 48.600', date: '2026-12-17T09:42:00', actor: 'Revenue Recovery Agent' },
    { id: 'AC-02', type: 'lead', title: 'Lead de alta prioridade qualificado', detail: 'Lead 01 · Organizacao A', date: '2026-12-17T09:18:00', actor: 'Lead Intelligence Agent' },
    { id: 'AC-03', type: 'opportunity', title: 'Resumo de ROI enviado', detail: 'Contato 02 · Empresa Boreal', date: '2026-12-17T08:56:00', actor: 'Equipe A' },
    { id: 'AC-04', type: 'recovery', title: 'Negociação retomada', detail: 'Contato 04 · Empresa Duna · R$ 62.000', date: '2026-12-16T17:36:00', actor: 'Sales Follow-up Agent' },
    { id: 'AC-05', type: 'report', title: 'Resumo semanal atualizado', detail: 'Período de 9 a 16 dez.', date: '2026-12-16T16:02:00', actor: 'Sistema' },
    { id: 'AC-06', type: 'opportunity', title: 'Contrato convertido', detail: 'Contato 05 · Empresa Estuario · R$ 31.400', date: '2026-12-16T14:20:00', actor: 'Equipe A' },
  ],
  notifications: [
    { id: 'NT-01', type: 'urgent', title: '3 oportunidades pedem atenção', detail: 'Há negociações sem acompanhamento recente.', time: 'Agora', read: false },
    { id: 'NT-02', type: 'success', title: 'Oportunidade recuperada', detail: 'Empresa Duna retomou a negociação.', time: 'Há 22 min', read: false },
    { id: 'NT-03', type: 'info', title: 'Relatório semanal disponível', detail: 'Seu resumo de performance foi atualizado.', time: 'Há 1 h', read: false },
    { id: 'NT-04', type: 'info', title: 'Nova lead qualificada', detail: 'Lead 01 · Organizacao A', time: 'Ontem', read: true },
  ],
  agents: [
    { id: 'recovery', name: 'Revenue Recovery', role: 'Recuperação de receita', icon: 'orbit', status: 'Ativo · demonstração', performance: '32 oportunidades mapeadas', metric: 'R$ 186k', metricLabel: 'potencial sinalizado', color: 'violet' },
    { id: 'lead', name: 'Lead Intelligence', role: 'Inteligência de leads', icon: 'sparkles', status: 'Ativo · demonstração', performance: '94 leads analisadas', metric: '87%', metricLabel: 'qualificação média', color: 'blue' },
    { id: 'followup', name: 'Sales Follow-up', role: 'Acompanhamento comercial', icon: 'send', status: 'Aguardando aprovação', performance: '18 sugestões preparadas', metric: '6', metricLabel: 'ações pendentes', color: 'cyan' },
    { id: 'market', name: 'Market Intelligence', role: 'Inteligência de mercado', icon: 'globe', status: 'Em demonstração', performance: '12 sinais de mercado', metric: '4', metricLabel: 'tendências observadas', color: 'pink' },
  ],
};

export const revenueTrend = [
  { month: 'Jul', value: 28 }, { month: 'Ago', value: 35 }, { month: 'Set', value: 31 },
  { month: 'Out', value: 46 }, { month: 'Nov', value: 57 }, { month: 'Dez', value: 72 },
];

export const funnelStages = [
  { label: 'Identificadas', count: 32, color: 'violet' }, { label: 'Analisadas', count: 24, color: 'blue' },
  { label: 'Em acompanhamento', count: 16, color: 'cyan' }, { label: 'Recuperadas', count: 9, color: 'pink' },
];

