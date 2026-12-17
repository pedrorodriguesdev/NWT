export const brand = {
  name: 'Revora',
  mark: 'R',
  product: 'Revenue Intelligence',
  tagline: 'Revenue, returned to motion.',
  colors: {
    ink: '#090a10',
    violet: '#9b7bff',
    blue: '#5b8cff',
    cyan: '#60e6df',
    magenta: '#e47bff',
  },
  demoUser: { username: 'TESTE1', password: 'TESTE1', name: 'Alex Morgan', company: 'Northstar Studio' },
};

export const navigation = [
  { group: 'Workspace', items: [
    { id: 'overview', label: 'Visão geral', icon: 'grid' },
    { id: 'opportunities', label: 'Oportunidades', icon: 'target', badge: '8' },
    { id: 'leads', label: 'Leads', icon: 'users' },
    { id: 'recovery', label: 'Recuperação', icon: 'rotate', badge: '3', accent: true },
  ] },
  { group: 'Inteligência', items: [
    { id: 'insights', label: 'Inteligência comercial', icon: 'sparkles' },
    { id: 'agents', label: 'Agentes de IA', icon: 'orbit', tag: 'DEMO' },
    { id: 'reports', label: 'Relatórios', icon: 'chart' },
  ] },
  { group: 'Sistema', items: [
    { id: 'activities', label: 'Atividades', icon: 'activity' },
    { id: 'integrations', label: 'Integrações', icon: 'plug' },
    { id: 'settings', label: 'Configurações', icon: 'settings' },
  ] },
];

export const labels = {
  opportunityStatus: ['Nova', 'Em análise', 'Aguardando contato', 'Em acompanhamento', 'Recuperada', 'Convertida', 'Perdida'],
  leadStage: ['Novo', 'Qualificação', 'Em contato', 'Convertido'],
};

