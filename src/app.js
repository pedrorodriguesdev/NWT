import { brand, navigation, labels } from './config.js';
import { seedData, revenueTrend, funnelStages } from './data.js';
import { store } from './store.js';

const root = document.querySelector('#app');
const toastRoot = document.querySelector('#toast-root');
const state = { collapsed: false, mobileNav: false, modal: null, search: '', leadView: 'kanban', reportPeriod: '30 dias', chatPending: false };

const iconPaths = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  rotate: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.55-2.6L20 12M4 12l2.85 5.6A7 7 0 0 0 18.4 15"/>',
  sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z"/>',
  orbit: '<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9" ry="4.7" transform="rotate(-35 12 12)"/><path d="M20 6a1 1 0 1 0 0 .01"/>',
  chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/><path d="M16 9h3v3"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  plug: '<path d="M12 22v-5"/><path d="M9 8V2M15 8V2M6 8h12v4a6 6 0 0 1-12 0V8Z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4L7.2 15a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4L19.4 13a7 7 0 0 1 0 2Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m7 10 5 5 5-5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
  arrowRight: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  filter: '<path d="M4 6h16M7 12h10m-7 6h4"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/>',
};

function ico(name, size = 18) {
  return '<svg class="icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (iconPaths[name] || iconPaths.sparkles) + '</svg>';
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function money(value = 0) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(Number(value) || 0);
}
function shortMoney(value = 0) {
  const n = Number(value) || 0;
  return n >= 1000 ? 'R$ ' + new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(n / 1000) + 'k' : money(n);
}
function dateText(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(new Date(value + 'T12:00:00')).replace('.', '');
}
function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}
function route() {
  const path = (location.hash || '#/').replace(/^#\/?/, '');
  return path || '';
}
function go(path) {
  location.hash = path;
}
function applyTheme() {
  document.documentElement.dataset.theme = store.getSettings().theme || 'dark';
}
function currentUser() {
  return store.getSession() || { name: brand.demoUser.name, company: brand.demoUser.company, username: brand.demoUser.username };
}
function data() { return store.getData(); }
function persist(next) { store.saveData(next); }
function toast(message, tone = 'success') {
  const item = document.createElement('div');
  item.className = 'toast toast-' + tone;
  item.innerHTML = '<span class="toast-mark">' + (tone === 'error' ? ico('close', 15) : ico('check', 15)) + '</span><span>' + esc(message) + '</span>';
  toastRoot.append(item);
  requestAnimationFrame(() => item.classList.add('visible'));
  setTimeout(() => { item.classList.remove('visible'); setTimeout(() => item.remove(), 220); }, 3000);
}
function recordActivity(title, detail, type = 'opportunity', actor = 'Alex Morgan') {
  const next = data();
  next.activities.unshift({ id: 'AC-' + Date.now(), type, title, detail, date: new Date().toISOString(), actor });
  persist(next);
}
function addNotification(title, detail, type = 'info') {
  const next = data();
  next.notifications.unshift({ id: 'NT-' + Date.now(), type, title, detail, time: 'Agora', read: false });
  persist(next);
}
function openModal(content) {
  state.modal = content;
  drawModal();
}
function closeModal() {
  const host = document.querySelector('#modal-root');
  if (host) host.remove();
  state.modal = null;
}
function drawModal() {
  const old = document.querySelector('#modal-root');
  if (old) old.remove();
  if (!state.modal) return;
  const host = document.createElement('div');
  host.id = 'modal-root';
  host.className = 'modal-backdrop';
  host.innerHTML = state.modal;
  document.body.append(host);
  requestAnimationFrame(() => host.classList.add('open'));
}

function render() {
  applyTheme();
  const path = route();
  if (!path || path === '/') {
    root.innerHTML = landingPage();
    bindHeroDepth();
    return;
  }
  if (path.startsWith('login')) { root.innerHTML = authPage('login'); return; }
  if (path.startsWith('register')) { root.innerHTML = authPage('register'); return; }
  if (path.startsWith('app')) {
    if (!store.getSession()) { go('/login'); return; }
    const module = path.split('/')[1] || 'overview';
    root.innerHTML = appShell(module);
    return;
  }
  root.innerHTML = landingPage();
}

function landingPage() {
  const features = [
    ['rotate', 'Recuperação de receita', 'Encontre orçamentos parados e oportunidades no momento certo de agir.'],
    ['target', 'Radar de oportunidades', 'Uma visão viva das negociações que merecem sua atenção hoje.'],
    ['sparkles', 'Inteligência comercial', 'Transforme sinais dispersos em decisões mais claras para o seu time.'],
    ['activity', 'Acompanhamento contínuo', 'Cada conversa, recomendação e próximo passo no mesmo contexto.'],
  ];
  return '<div class="landing">' +
    '<header class="public-header"><a class="brand-lockup" href="#/" aria-label="' + brand.name + ' início"><span class="brand-mark">' + brand.mark + '</span><span>' + brand.name + '<small>REVENUE INTELLIGENCE</small></span></a><nav class="public-nav"><a href="#product">Produto</a><a href="#how">Como funciona</a><a href="#features">Recursos</a><a href="#business">Para empresas</a></nav><div class="public-actions"><a class="login-link" href="#/login">Entrar</a><a class="btn btn-primary btn-small" href="#/register">Começar agora ' + ico('arrowRight', 15) + '</a><button class="icon-button mobile-menu-trigger" data-act="public-menu" aria-label="Abrir menu">' + ico('menu') + '</button></div></header>' +
    '<main><section class="hero-section" id="product"><div class="hero-grid"></div><div class="hero-glow hero-glow-a"></div><div class="hero-glow hero-glow-b"></div><div class="hero-copy"><div class="eyebrow"><span class="eyebrow-dot"></span> INTELIGÊNCIA DE RECEITA, EM TEMPO REAL</div><h1>Receita esquecida.<br><span>De volta ao movimento.</span></h1><p class="hero-description">A Revora encontra oportunidades comerciais paradas, reconecta seu time ao contexto certo e transforma o que quase se perdeu em receita recuperada.</p><div class="hero-actions"><a class="btn btn-primary btn-large" href="#/register">Começar a recuperar receita ' + ico('arrowRight', 17) + '</a><a class="btn btn-ghost btn-large" href="#how">' + ico('play', 17) + ' Conhecer a plataforma</a></div><div class="hero-proof"><div class="avatar-stack"><i>AR</i><i>FM</i><i>JS</i><i>+8</i></div><span>Feita para times que não deixam<br>boas conversas terminarem cedo.</span><span class="proof-divider"></span><span class="proof-mark">' + ico('check', 14) + ' Modo demonstrativo</span></div></div>' +
    '<div class="hero-visual" aria-label="Visualização abstrata da inteligência comercial"><div class="visual-ambient ambient-one"></div><div class="visual-ambient ambient-two"></div><div class="orbit-ring ring-one"></div><div class="orbit-ring ring-two"></div><div class="orbit-ring ring-three"></div><svg class="orbit-lines" viewBox="0 0 600 520" aria-hidden="true"><path d="M75 260 C130 130 210 130 280 260 S430 390 520 210"/><path d="M100 395 C170 340 230 310 300 260 S440 155 520 115"/><path d="M75 155 C170 190 200 220 300 260 S400 315 530 350"/></svg><div class="core-orb"><div class="orb-inner"><span class="orb-glyph">R</span><i class="orb-wave wave-a"></i><i class="orb-wave wave-b"></i></div><span class="core-label">REVENUE<br>INTELLIGENCE</span></div><div class="signal signal-a"><i></i><span>Proposta sem retorno</span><b>R$ 48,6k</b></div><div class="signal signal-b"><i></i><span>Retomada provável</span><b>86%</b></div><div class="signal signal-c"><i></i><span>Novo sinal detectado</span><b>há 2 min</b></div><div class="data-ping ping-a"></div><div class="data-ping ping-b"></div><div class="data-ping ping-c"></div><div class="visual-caption"><span class="caption-live"></span> RADAR COMERCIAL <span>●</span> ATIVO</div></div>' +
    '<div class="hero-bottom"><span>UM NOVO JEITO DE ENXERGAR RECEITA</span><div><span>Identificar</span><b>→</b><span>Compreender</span><b>→</b><span>Retomar</span><b>→</b><span>Recuperar</span></div><span class="scroll-cue">' + ico('down', 15) + ' ROLE PARA DESCOBRIR</span></div></section>' +
    '<section class="trust-strip"><span>INTELIGÊNCIA QUE SE CONECTA À SUA OPERAÇÃO</span><div><i>◒</i> crm</div><div><i>✳</i> hubspot</div><div><i>◈</i> salesforce</div><div><i>◉</i> pipedrive</div><small>conectores demonstrativos</small></section>' +
    '<section class="story-section problem-section"><div class="section-kicker"><span>01 / O DESAFIO</span><i></i><span>O QUE PASSA DESPERCEBIDO</span></div><div class="story-heading"><h2>Boas oportunidades raramente<br><em>desaparecem de uma vez.</em></h2><p>Elas ficam presas entre uma reunião e outra, escondidas em planilhas, inboxes e lembretes que nunca chegam.</p></div><div class="problem-grid"><article class="problem-card"><div class="problem-index">01</div><div class="problem-symbol">' + ico('file', 19) + '</div><h3>Orçamentos esquecidos</h3><p>Uma proposta enviada. Nenhuma resposta. O contexto começa a se perder.</p><span class="problem-line"></span><small>R$ 48.600 <b>sem retorno · 9 dias</b></small></article><article class="problem-card"><div class="problem-index">02</div><div class="problem-symbol">' + ico('clock', 19) + '</div><h3>Negociações em pausa</h3><p>O interesse continua ali. Mas o próximo passo nunca entra na agenda.</p><span class="problem-line"></span><small>+ 12 dias <b>desde o último contato</b></small></article><article class="problem-card"><div class="problem-index">03</div><div class="problem-symbol">' + ico('activity', 19) + '</div><h3>Sinais espalhados</h3><p>Informações importantes ficam divididas entre sistemas e conversas.</p><span class="problem-line"></span><small>4 sistemas <b>sem visão unificada</b></small></article></div></section>' +
    '<section class="story-section solution-section" id="how"><div class="solution-glow"></div><div class="solution-copy"><div class="section-kicker"><span>02 / A RESPOSTA</span><i></i><span>UMA OPERAÇÃO MAIS ATENTA</span></div><h2>Seu próximo melhor passo<br><em>está mais perto do que parece.</em></h2><p>A Revora acompanha a jornada comercial e organiza os sinais que ajudam seu time a agir com contexto, prioridade e timing.</p><a class="text-link" href="#/register">Explore o workspace <span>' + ico('arrowRight', 16) + '</span></a></div><div class="solution-visual"><div class="solution-circuit"><svg viewBox="0 0 600 480"><path d="M65 240h140c55 0 55-130 110-130h50"/><path d="M65 240h140c55 0 55 130 110 130h50"/><path d="M365 110h70c48 0 55 55 105 55"/><path d="M365 370h70c48 0 55-55 105-55"/><path d="M365 240h175"/></svg><div class="circuit-node node-in"><i>' + ico('target', 17) + '</i><span>Oportunidade<br><b>identificada</b></span></div><div class="circuit-node node-core"><i>' + ico('sparkles', 21) + '</i><span>Contexto<br><b>conectado</b></span></div><div class="circuit-node node-out node-top"><i>' + ico('send', 16) + '</i><span>Próxima ação<br><b>preparada</b></span></div><div class="circuit-node node-out node-bottom"><i>' + ico('check', 16) + '</i><span>Receita<br><b>recuperada</b></span></div><div class="circuit-tag">01 <span>·</span> SINAL DETECTADO</div><div class="circuit-tag circuit-tag-right">AÇÃO COM CONTEXTO <span>·</span> 04</div></div></div></section>' +
    '<section class="story-section process-section"><div class="section-kicker"><span>03 / COMO FUNCIONA</span><i></i><span>UM FLUXO, UMA VISÃO</span></div><div class="story-heading"><h2>Da oportunidade esquecida<br>ao <em>próximo passo certo.</em></h2><p>Uma sequência clara para que nenhuma retomada aconteça sem contexto ou sem a aprovação do seu time.</p></div><div class="process-track"><div class="process-line"><span></span></div><article><b>01</b><i>' + ico('search', 18) + '</i><h3>Identificar</h3><p>Encontre sinais no que já está parado.</p></article><article><b>02</b><i>' + ico('sparkles', 18) + '</i><h3>Compreender</h3><p>Conecte histórico, valor e momento.</p></article><article><b>03</b><i>' + ico('file', 18) + '</i><h3>Preparar</h3><p>Monte uma abordagem com contexto.</p></article><article><b>04</b><i>' + ico('check', 18) + '</i><h3>Aprovar</h3><p>O time decide antes de qualquer ação.</p></article><article><b>05</b><i>' + ico('activity', 18) + '</i><h3>Acompanhar</h3><p>Registre cada passo e aprenda com ele.</p></article></div></section>' +
    '<section class="story-section feature-section" id="features"><div class="section-kicker"><span>04 / CAPACIDADES</span><i></i><span>INTELIGÊNCIA EM CADA CAMADA</span></div><div class="feature-heading"><h2>Mais atenção para o que<br><em>ainda pode acontecer.</em></h2><a href="#/register" class="text-link">Ver todos os recursos ' + ico('arrowRight', 16) + '</a></div><div class="feature-grid">' + features.map((feature, index) => '<article class="feature-card"><span class="feature-number">0' + (index + 1) + '</span><div class="feature-icon feature-icon-' + index + '">' + ico(feature[0], 21) + '</div><h3>' + feature[1] + '</h3><p>' + feature[2] + '</p><a href="#/register" aria-label="Conhecer ' + feature[1] + '">' + ico('arrow', 16) + '</a></article>').join('') + '</div></section>' +
    '<section class="story-section preview-section" id="business"><div class="section-kicker"><span>05 / NO DIA A DIA</span><i></i><span>UMA VISÃO DO SEU PRÓXIMO DIA</span></div><div class="preview-heading"><h2>Seu time começa o dia<br><em>sabendo onde agir.</em></h2><p>O workspace conecta oportunidades, recomendações e atividade em uma única leitura — sem perder o contexto de cada negociação.</p></div><div class="preview-window"><div class="preview-top"><div class="preview-dots"><i></i><i></i><i></i></div><span>REVORA / WORKSPACE</span><div class="preview-live"><i></i> LIVE OVERVIEW</div></div><div class="preview-body"><div class="preview-side"><div class="preview-logo">R</div><i class="active">' + ico('grid', 14) + '</i><i>' + ico('target', 14) + '</i><i>' + ico('users', 14) + '</i><i>' + ico('rotate', 14) + '</i></div><div class="preview-main"><div class="preview-title"><div><small>QUINTA-FEIRA, 17 DE DEZEMBRO</small><h3>Bom dia, Alex <span>✳</span></h3><p>Aqui está o que merece sua atenção hoje.</p></div><span class="preview-chip">● Workspace demonstrativo</span></div><div class="preview-metrics"><div><small>POTENCIAL RECUPERÁVEL</small><b>R$ 154,2k</b><span>↑ 18,4% <i>vs. período anterior</i></span></div><div><small>OPORTUNIDADES ATIVAS</small><b>05</b><span>+ 2 <i>esta semana</i></span></div><div><small>RETOMADAS</small><b>12,5%</b><span>↑ 3,1 pp <i>vs. período anterior</i></span></div></div><div class="preview-chart-box"><div><b>Receita em movimento</b><small>Recuperada ao longo do tempo</small></div><svg viewBox="0 0 740 170" preserveAspectRatio="none"><defs><linearGradient id="prevfill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9977ff" stop-opacity=".32"/><stop offset="1" stop-color="#9977ff" stop-opacity="0"/></linearGradient></defs><path d="M0 130 C55 122 70 136 125 105 S190 112 250 87 S335 103 390 67 S480 83 530 53 S635 75 740 23 L740 170 L0 170Z" fill="url(#prevfill)"/><path d="M0 130 C55 122 70 136 125 105 S190 112 250 87 S335 103 390 67 S480 83 530 53 S635 75 740 23" fill="none" stroke="#a18aff" stroke-width="2.5"/></svg><div class="preview-chart-labels"><span>JUL</span><span>AGO</span><span>SET</span><span>OUT</span><span>NOV</span><span>DEZ</span></div></div></div><div class="preview-insight"><div class="insight-orb">' + ico('sparkles', 20) + '</div><small>LEITURA DO SISTEMA <span>AGORA</span></small><h4>3 negociações mostram<br>forte sinal de retomada.</h4><p>O histórico recente sugere reabrir a conversa com um contexto de ROI.</p><button data-route="#/login">Ver oportunidades ' + ico('arrowRight', 15) + '</button><div class="insight-graph"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div></div></section>' +
    '<section class="final-cta"><div class="cta-orbit cta-orbit-a"></div><div class="cta-orbit cta-orbit-b"></div><div class="cta-copy"><span class="eyebrow"><i class="eyebrow-dot"></i> O PRÓXIMO CAPÍTULO COMEÇA AQUI</span><h2>Tem receita esperando<br><em>para voltar.</em></h2><p>Conheça um workspace que ajuda seu time a enxergar o que ainda pode acontecer.</p><a class="btn btn-primary btn-large" href="#/register">Conhecer a Revora ' + ico('arrowRight', 17) + '</a><span class="cta-note">' + ico('check', 14) + ' Experiência demonstrativa · Sem integração externa</span></div><div class="cta-mark">' + brand.mark + '<span>REVENUE<br>INTELLIGENCE</span></div></section></main>' +
    '<footer class="public-footer"><a class="brand-lockup" href="#/"><span class="brand-mark">' + brand.mark + '</span><span>' + brand.name + '<small>REVENUE INTELLIGENCE</small></span></a><span>© 2026 ' + brand.name + ' Technologies</span><div><a href="#product">Produto</a><a href="#features">Recursos</a><a href="#/login">Entrar</a><a href="#/register">Criar conta</a></div></footer></div>';
}

function bindHeroDepth() {
  const visual = document.querySelector('.hero-visual');
  if (!visual || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const move = (event) => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    visual.style.setProperty('--mx', (x * 12) + 'px');
    visual.style.setProperty('--my', (y * 12) + 'px');
  };
  visual.addEventListener('pointermove', move);
  visual.addEventListener('pointerleave', () => { visual.style.setProperty('--mx', '0px'); visual.style.setProperty('--my', '0px'); });
}

function authPage(mode) {
  const register = mode === 'register';
  return '<div class="auth-screen"><div class="auth-backdrop"></div><div class="auth-top"><a class="brand-lockup" href="#/"><span class="brand-mark">' + brand.mark + '</span><span>' + brand.name + '<small>REVENUE INTELLIGENCE</small></span></a><a href="#/" class="back-link">' + ico('arrowRight', 15) + ' Voltar ao site</a></div><main class="auth-layout"><section class="auth-aside"><span class="eyebrow"><i class="eyebrow-dot"></i> ' + (register ? 'UM NOVO JEITO DE VER SUA OPERAÇÃO' : 'BEM-VINDO DE VOLTA') + '</span><h1>' + (register ? 'Toda oportunidade<br><em>merece um próximo passo.</em>' : 'Seu pipeline,<br><em>em movimento.</em>') + '</h1><p>' + (register ? 'Crie seu workspace e comece a explorar uma visão mais inteligente da sua receita.' : 'Entre no workspace Revora e descubra onde a atenção do seu time pode fazer diferença hoje.') + '</p><div class="auth-stat"><span class="auth-stat-orb">' + ico('sparkles', 20) + '</span><div><b>Inteligência com contexto.</b><small>Seus dados demonstrativos permanecem no navegador.</small></div></div><div class="auth-lines"><i></i><i></i><i></i></div></section><section class="auth-card-wrap"><div class="auth-card"><div class="auth-card-head"><span class="auth-card-symbol">' + brand.mark + '</span><div><small>' + (register ? 'COMECE EM ALGUNS PASSOS' : 'ACESSE SEU WORKSPACE') + '</small><h2>' + (register ? 'Criar sua conta' : 'Entrar na Revora') + '</h2></div></div><p class="auth-intro">' + (register ? 'Configure seu espaço demonstrativo.' : 'Use sua conta de demonstração para continuar.') + '</p><form data-form="' + mode + '">' + (register ? '<label>Nome completo<input name="name" autocomplete="name" placeholder="Ex.: Alex Morgan" required></label><label>Nome da empresa<input name="company" autocomplete="organization" placeholder="Ex.: Northstar Studio" required></label><label>E-mail corporativo<input name="email" type="email" autocomplete="email" placeholder="voce@empresa.com" required></label>' : '<label>Usuário ou e-mail<input name="username" autocomplete="username" placeholder="Seu usuário" required></label>') + '<label>Senha<div class="password-field"><input name="password" type="password" autocomplete="' + (register ? 'new-password' : 'current-password') + '" placeholder="' + (register ? 'Mínimo de 8 caracteres' : 'Sua senha') + '" required><button type="button" class="password-toggle" data-act="toggle-password" aria-label="Mostrar senha">' + ico('sun', 16) + '</button></div></label>' + (register ? '<label>Confirmar senha<input name="confirm" type="password" autocomplete="new-password" placeholder="Digite novamente" required><small class="field-help">Use 8+ caracteres, com letras maiúsculas, minúsculas e números.</small></label><label class="terms-check"><input type="checkbox" name="terms" required><span>Li e aceito os <a href="#terms">termos de uso</a> e a política de privacidade demonstrativa.</span></label>' : '<div class="auth-options"><label class="check-row"><input type="checkbox" name="remember" checked><span>Manter sessão neste navegador</span></label><a href="#/login" data-act="demo-help">Precisa de acesso?</a></div>') + '<div class="form-feedback" data-feedback></div><button class="btn btn-primary auth-submit" type="submit"><span>' + (register ? 'Criar workspace' : 'Entrar no workspace') + '</span>' + ico('arrowRight', 16) + '</button></form>' + (register ? '' : '<button class="demo-credential" data-act="demo-login"><span>' + ico('sparkles', 16) + '</span><span><small>ACESSO DE DEMONSTRAÇÃO</small><b>Entrar como TESTE1</b></span><span class="demo-shortcut">↵</span></button>') + '<p class="auth-switch">' + (register ? 'Já tem uma conta?' : 'Novo por aqui?') + ' <a href="#/' + (register ? 'login' : 'register') + '">' + (register ? 'Entrar' : 'Criar uma conta') + '</a></p><div class="demo-notice">' + ico('file', 13) + ' Modo demonstrativo. Nenhum dado é enviado a um servidor.</div></div><div class="auth-ambient-label"><span>01</span> REVORA · REVENUE INTELLIGENCE</div></section></main></div>';
}

function appShell(module) {
  const session = currentUser();
  const unread = data().notifications.filter((item) => !item.read).length;
  const activeLabel = navigation.flatMap((group) => group.items).find((item) => item.id === module)?.label || (module === 'assistant' ? 'Assistente inteligente' : module === 'notifications' ? 'Notificações' : 'Workspace');
  const navMarkup = navigation.map((group) => '<div class="nav-group"><span class="nav-group-title">' + group.group + '</span>' + group.items.map((item) => '<a href="#/app/' + item.id + '" class="nav-item ' + (module === item.id ? 'active' : '') + (item.accent ? ' nav-accent' : '') + '" title="' + item.label + '"><span class="nav-icon">' + ico(item.icon, 17) + '</span><span class="nav-label">' + item.label + '</span>' + (item.badge ? '<span class="nav-badge">' + item.badge + '</span>' : '') + (item.tag ? '<span class="nav-tag">' + item.tag + '</span>' : '') + '</a>').join('') + '</div>').join('');
  return '<div class="app-frame ' + (state.collapsed ? 'sidebar-collapsed ' : '') + (state.mobileNav ? 'mobile-nav-open' : '') + '">' +
    '<aside class="sidebar"><div class="sidebar-head"><a href="#/app/overview" class="brand-lockup"><span class="brand-mark">' + brand.mark + '</span><span class="brand-name">' + brand.name + '<small>REVENUE INTELLIGENCE</small></span></a><button class="icon-button collapse-button" data-act="collapse" aria-label="Recolher menu">' + ico('menu', 17) + '</button></div><button class="workspace-switch"><span class="workspace-avatar">N</span><span class="workspace-info"><b>' + esc(store.getSettings().workspace || 'Meu workspace') + '</b><small>Workspace demonstrativo</small></span><span class="workspace-caret">' + ico('down', 14) + '</span></button><nav class="side-nav">' + navMarkup + '</nav><div class="sidebar-bottom"><div class="sidebar-plan"><div class="plan-top"><span>' + ico('orbit', 15) + ' REVORA SIGNAL</span><small>DEMO</small></div><b>Seu radar está ativo.</b><div class="plan-progress"><i></i></div><small>8 oportunidades no workspace</small></div><button class="profile-button" data-act="profile-menu"><span class="user-avatar">' + initials(session.name) + '</span><span class="profile-copy"><b>' + esc(session.name) + '</b><small>' + esc(session.company || session.email || 'Conta demonstrativa') + '</small></span><span class="profile-more">' + ico('more', 17) + '</span></button></div></aside><div class="mobile-scrim" data-act="mobile-close"></div>' +
    '<div class="main-column"><header class="topbar"><button class="icon-button mobile-nav-button" data-act="mobile-nav" aria-label="Abrir navegação">' + ico('menu', 18) + '</button><div class="breadcrumbs"><span>Workspace</span>' + ico('chevron', 14) + '<b>' + activeLabel + '</b></div><div class="topbar-actions"><button class="global-search" data-act="search"><span>' + ico('search', 16) + ' Buscar em tudo</span><kbd>⌘ K</kbd></button><span class="system-status"><i></i> Sistema operacional</span><button class="icon-button top-icon" data-route="#/app/notifications" aria-label="Notificações">' + ico('bell', 18) + (unread ? '<i class="notification-dot"></i>' : '') + '</button><button class="assistant-shortcut" data-route="#/app/assistant"><span class="assistant-shortcut-icon">' + ico('sparkles', 16) + '</span><span>Assistente</span></button><button class="top-user" data-act="profile-menu"><span class="user-avatar">' + initials(session.name) + '</span>' + ico('down', 13) + '</button></div></header><main class="app-content">' + renderModule(module) + '</main><footer class="app-footer"><span>REVORA <i>·</i> Revenue intelligence demonstrativa</span><span>Seus dados ficam salvos neste navegador <i>·</i> <button data-act="reset-data">Restaurar demonstração</button></span></footer></div><div id="modal-root"></div></div>';
}

function pageHeader(eyebrow, title, description, action = '') {
  return '<div class="page-heading"><div><div class="page-eyebrow">' + eyebrow + '</div><h1>' + title + '</h1><p>' + description + '</p></div><div class="page-heading-actions">' + action + '</div></div>';
}
function renderModule(module) {
  const pages = {
    overview: overviewPage, opportunities: opportunitiesPage, leads: leadsPage, recovery: recoveryPage,
    insights: insightsPage, agents: agentsPage, assistant: assistantPage, reports: reportsPage,
    activities: activitiesPage, notifications: notificationsPage, integrations: integrationsPage, settings: settingsPage,
  };
  return (pages[module] || overviewPage)();
}

function computeMetrics() {
  const items = data().opportunities;
  const open = items.filter((item) => !['Recuperada', 'Convertida', 'Perdida'].includes(item.status));
  const recovered = items.filter((item) => item.status === 'Recuperada' || item.status === 'Convertida');
  return {
    potential: open.reduce((sum, item) => sum + Number(item.value || 0), 0),
    openCount: open.length,
    waiting: items.filter((item) => item.status === 'Aguardando contato').length,
    recoveredCount: items.filter((item) => item.status === 'Recuperada').length,
    convertedCount: items.filter((item) => item.status === 'Convertida').length,
    recoveryRate: items.length ? Math.round((recovered.length / items.length) * 100) : 0,
  };
}
function lineChart() {
  const values = revenueTrend.map((point) => point.value);
  const w = 680; const h = 224; const pad = 12; const max = 80;
  const pts = values.map((value, index) => [pad + index * ((w - pad * 2) / (values.length - 1)), h - pad - (value / max) * (h - pad * 2)]);
  const path = pts.map((point, index) => (index ? 'L ' : 'M ') + point[0] + ' ' + point[1]).join(' ');
  const area = path + ' L ' + pts[pts.length - 1][0] + ' ' + h + ' L ' + pts[0][0] + ' ' + h + ' Z';
  return '<svg class="line-chart" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none"><defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--chart-accent)" stop-opacity=".24"/><stop offset="1" stop-color="var(--chart-accent)" stop-opacity="0"/></linearGradient></defs><path class="chart-gridline" d="M0 45H680M0 95H680M0 145H680M0 195H680"/><path d="' + area + '" fill="url(#chart-fill)"/><path class="chart-stroke" d="' + path + '"/>' + pts.map((point, index) => '<circle class="chart-point" cx="' + point[0] + '" cy="' + point[1] + '" r="4"><title>' + revenueTrend[index].month + ' · R$ ' + revenueTrend[index].value + ' mil</title></circle>').join('') + '</svg>';
}
function activityIcon(type) {
  return type === 'recovery' ? 'rotate' : type === 'lead' ? 'users' : type === 'report' ? 'chart' : 'target';
}
function activityTime(value) {
  const elapsed = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 60000));
  if (elapsed < 1) return 'Agora';
  if (elapsed < 60) return 'Há ' + elapsed + ' min';
  if (elapsed < 1440) return 'Há ' + Math.floor(elapsed / 60) + ' h';
  return 'Ontem';
}
function opportunityRow(item) {
  return '<tr data-searchable="' + esc((item.name + ' ' + item.company + ' ' + item.status).toLowerCase()) + '"><td><button class="table-person" data-act="opportunity-detail" data-id="' + item.id + '"><span class="avatar avatar-' + (item.id.slice(-1).charCodeAt(0) % 5) + '">' + initials(item.name) + '</span><span><b>' + esc(item.name) + '</b><small>' + esc(item.company) + '</small></span></button></td><td><b class="table-value">' + money(item.value) + '</b><small class="table-sub">' + esc(item.source) + '</small></td><td><span class="status-pill status-' + slug(item.status) + '"><i></i>' + esc(item.status) + '</span></td><td>' + dateText(item.lastContact) + '</td><td><span class="priority priority-' + item.priority.toLowerCase() + '"><i></i>' + item.priority + '</span></td><td><button class="icon-button row-more" data-act="opportunity-detail" data-id="' + item.id + '" aria-label="Ver detalhes">' + ico('arrow', 15) + '</button></td></tr>';
}
function slug(value) { return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, '-'); }

function overviewPage() {
  const metrics = computeMetrics();
  const all = data();
  const attention = all.opportunities.filter((item) => ['Aguardando contato', 'Em acompanhamento', 'Em análise'].includes(item.status)).sort((a, b) => (a.priority === 'Alta' ? -1 : 1) - (b.priority === 'Alta' ? -1 : 1)).slice(0, 4);
  const recent = all.activities.slice(0, 4);
  return '<section class="overview-page"><div class="welcome-row"><div><div class="page-eyebrow"><span class="live-pulse"></span> QUINTA-FEIRA, ' + new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date()) + '</div><h1>Bom dia, ' + esc(currentUser().name.split(' ')[0]) + '<span class="wave-emoji">✳</span></h1><p>Há sinais importantes esperando para virar próximo passo.</p></div><div class="welcome-actions"><button class="btn btn-secondary" data-act="search">' + ico('search', 16) + ' Encontrar algo</button><button class="btn btn-primary" data-act="new-opportunity">' + ico('plus', 16) + ' Nova oportunidade</button></div></div><div class="signal-banner"><div class="signal-banner-mark">' + ico('sparkles', 19) + '</div><div><span>LEITURA DA REVORA <i>·</i> AGORA</span><b>' + metrics.waiting + ' negociações aguardam um próximo contato.</b><small>Duas negociações merecem atenção pelo tempo sem retorno.</small></div><button data-route="#/app/recovery">Ver recomendações ' + ico('arrowRight', 15) + '</button><div class="signal-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="metrics-grid"><article class="metric-card metric-highlight"><div class="metric-top"><span>Potencial recuperável</span><span class="metric-symbol">' + ico('orbit', 17) + '</span></div><b class="metric-main">' + shortMoney(metrics.potential) + '</b><div class="metric-bottom"><span class="metric-trend">' + ico('arrow', 12) + ' 18,4%</span><span>em oportunidades abertas</span><div class="sparkline spark-violet"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></article><article class="metric-card"><div class="metric-top"><span>Oportunidades abertas</span><span class="metric-symbol blue">' + ico('target', 17) + '</span></div><b class="metric-main">' + String(metrics.openCount).padStart(2, '0') + '</b><div class="metric-bottom"><span class="metric-trend">' + ico('arrow', 12) + ' 2</span><span>novas nesta semana</span><div class="metric-bar"><i style="width:65%"></i></div></div></article><article class="metric-card"><div class="metric-top"><span>Aguardando retorno</span><span class="metric-symbol orange">' + ico('clock', 17) + '</span></div><b class="metric-main">' + String(metrics.waiting).padStart(2, '0') + '</b><div class="metric-bottom"><span class="metric-alert">' + metrics.waiting + ' precisam de atenção</span><div class="mini-dots">' + '<i></i>'.repeat(6) + '</div></div></article><article class="metric-card"><div class="metric-top"><span>Taxa de retomada</span><span class="metric-symbol cyan">' + ico('rotate', 17) + '</span></div><b class="metric-main">' + metrics.recoveryRate + '<small>%</small></b><div class="metric-bottom"><span class="metric-trend">' + ico('arrow', 12) + ' 3,1 pp</span><span>recuperadas ou convertidas</span><div class="metric-bar cyan"><i style="width:' + Math.max(18, metrics.recoveryRate) + '%"></i></div></div></article></div><div class="dashboard-grid"><section class="panel revenue-panel"><div class="panel-heading"><div><span class="panel-kicker">RECUPERAÇÃO DE RECEITA</span><h2>Oportunidades em movimento</h2><p>Valor recuperado por mês</p></div><div class="chart-period"><button class="selected">6 meses</button><button>12 meses</button><button>' + ico('more', 15) + '</button></div></div><div class="chart-total"><b>R$ ' + new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1 }).format(96.4 + metrics.recoveredCount * 12) + 'k</b><span class="metric-trend">' + ico('arrow', 11) + ' 12,8%</span><small>receita recuperada no período</small></div><div class="chart-wrap">' + lineChart() + '<div class="chart-y-labels"><span>80k</span><span>60k</span><span>40k</span><span>20k</span><span>0</span></div></div><div class="chart-x-labels">' + revenueTrend.map((point) => '<span>' + point.month + '</span>').join('') + '</div></section><section class="panel funnel-panel"><div class="panel-heading"><div><span class="panel-kicker">PIPELINE DE RECUPERAÇÃO</span><h2>Do sinal ao resultado</h2></div><button class="icon-button" data-route="#/app/recovery" aria-label="Abrir recuperação">' + ico('arrow', 15) + '</button></div><div class="funnel-stack">' + funnelStages.map((stage) => '<div class="funnel-row"><div><span>' + stage.label + '</span><b>' + stage.count + '</b></div><div class="funnel-track"><i class="funnel-' + stage.color + '" style="width:' + (stage.count / funnelStages[0].count * 100) + '%"></i></div></div>').join('') + '</div><div class="funnel-foot"><span><i></i> <b>' + (metrics.recoveredCount + metrics.convertedCount) + '</b> convertidas ou recuperadas neste workspace</span><a href="#/app/opportunities">Ver pipeline ' + ico('arrowRight', 13) + '</a></div></section><section class="panel attention-panel"><div class="panel-heading"><div><span class="panel-kicker">PRECISAM DE ATENÇÃO</span><h2>Oportunidades prioritárias</h2></div><a class="panel-link" href="#/app/opportunities">Ver todas ' + ico('arrowRight', 13) + '</a></div><div class="attention-list">' + attention.map((item) => '<button class="attention-item" data-act="opportunity-detail" data-id="' + item.id + '"><span class="attention-avatar">' + initials(item.name) + '</span><span class="attention-person"><b>' + esc(item.name) + '</b><small>' + esc(item.company) + ' · ' + item.status + '</small></span><span class="attention-value">' + shortMoney(item.value) + '<small>' + (item.priority === 'Alta' ? 'Prioridade alta' : 'Em acompanhamento') + '</small></span><span class="attention-arrow">' + ico('chevron', 15) + '</span></button>').join('') + '</div></section><section class="panel activity-panel"><div class="panel-heading"><div><span class="panel-kicker">AGORA NO WORKSPACE</span><h2>Atividade recente</h2></div><a class="panel-link" href="#/app/activities">Ver atividade ' + ico('arrowRight', 13) + '</a></div><div class="activity-list">' + recent.map((item) => '<div class="activity-item"><span class="activity-symbol activity-' + item.type + '">' + ico(activityIcon(item.type), 15) + '</span><span class="activity-copy"><b>' + esc(item.title) + '</b><small>' + esc(item.detail) + '</small></span><time>' + activityTime(item.date) + '</time></div>').join('') + '</div></section></div></section>';
}

function opportunitiesPage() {
  const records = data().opportunities.slice().sort((a, b) => b.id.localeCompare(a.id));
  return pageHeader('PIPELINE COMERCIAL', 'Oportunidades', 'Acompanhe conversas, valores e próximos passos em um só lugar.', '<button class="btn btn-primary" data-act="new-opportunity">' + ico('plus', 16) + ' Nova oportunidade</button>') +
    '<div class="module-toolbar"><div class="search-field">' + ico('search', 16) + '<input data-filter-table placeholder="Buscar pessoa, empresa ou status..." aria-label="Buscar oportunidades"></div><div class="toolbar-filters"><label class="select-wrap">' + ico('filter', 15) + '<select data-filter-status><option value="">Todos os status</option>' + labels.opportunityStatus.map((item) => '<option>' + item + '</option>').join('') + '</select>' + ico('down', 13) + '</label><button class="btn btn-secondary btn-filter" data-act="reset-filters">' + ico('filter', 15) + ' Filtros</button></div></div><section class="panel table-panel"><div class="table-summary"><span><b>' + records.length + '</b> oportunidades no workspace</span><span class="table-legend"><i></i> sincronizado neste navegador</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>CLIENTE</th><th>VALOR ESTIMADO</th><th>STATUS</th><th>ÚLTIMO CONTATO</th><th>PRIORIDADE</th><th></th></tr></thead><tbody>' + records.map(opportunityRow).join('') + '</tbody></table></div><div class="table-footer"><span>Exibindo <b>' + records.length + '</b> registros demonstrativos</span><div><button disabled>' + ico('chevron', 14) + '</button><button class="current">1</button><button disabled>' + ico('chevron', 14) + '</button></div></div></section><div class="module-note">' + ico('sparkles', 15) + ' <span>As alterações feitas neste módulo atualizam os indicadores do workspace.</span></div>';
}

function leadsPage() {
  const records = data().leads;
  const stages = labels.leadStage;
  const columns = stages.map((stage) => {
    const items = records.filter((lead) => lead.stage === stage);
    return '<section class="kanban-column" data-stage="' + esc(stage) + '" data-dropzone><div class="kanban-column-head"><div><span class="stage-dot stage-' + slug(stage) + '"></span><b>' + stage + '</b><small>' + String(items.length).padStart(2, '0') + '</small></div><button class="icon-button" data-act="new-lead" aria-label="Adicionar lead">' + ico('plus', 15) + '</button></div><div class="kanban-stack">' + (items.map((lead) => '<article class="lead-card" draggable="true" data-lead-id="' + lead.id + '"><div class="lead-card-top"><span class="lead-id">' + lead.id + '</span><button class="icon-button" data-act="lead-detail" data-id="' + lead.id + '" aria-label="Detalhes">' + ico('more', 15) + '</button></div><h3>' + esc(lead.name) + '</h3><p>' + esc(lead.company) + '</p><div class="lead-value">' + money(lead.value) + '<span class="priority priority-' + lead.priority.toLowerCase() + '"><i></i>' + lead.priority + '</span></div><div class="lead-card-foot"><span class="avatar avatar-2">' + initials(lead.owner) + '</span><small>' + esc(lead.owner.split(' ')[0]) + '</small><time>' + dateText(lead.updatedAt) + '</time></div></article>').join('')) + '<button class="kanban-add" data-act="new-lead">' + ico('plus', 14) + ' Adicionar lead</button></div></section>';
  }).join('');
  return pageHeader('INTELIGÊNCIA DE LEADS', 'Leads', 'Organize os relacionamentos que podem se tornar suas próximas oportunidades.', '<button class="btn btn-primary" data-act="new-lead">' + ico('plus', 16) + ' Novo lead</button>') +
    '<div class="module-toolbar lead-toolbar"><div class="search-field">' + ico('search', 16) + '<input data-filter-cards placeholder="Buscar lead ou empresa..." aria-label="Buscar leads"></div><div class="toolbar-filters"><div class="view-toggle"><button class="' + (state.leadView === 'kanban' ? 'selected' : '') + '" data-act="lead-view" data-view="kanban">Kanban</button><button class="' + (state.leadView === 'list' ? 'selected' : '') + '" data-act="lead-view" data-view="list">Lista</button></div><button class="btn btn-secondary" data-act="lead-sort">' + ico('filter', 15) + ' Prioridade</button></div></div>' +
    '<div class="lead-stats"><span><i class="stat-dot stat-violet"></i><b>' + records.length + '</b> leads no pipeline</span><span><i class="stat-dot stat-cyan"></i><b>' + records.filter((lead) => lead.priority === 'Alta').length + '</b> prioridade alta</span><span><i class="stat-dot stat-blue"></i><b>' + money(records.reduce((sum, lead) => sum + lead.value, 0)) + '</b> em potencial</span></div>' +
    (state.leadView === 'kanban' ? '<div class="kanban-board">' + columns + '</div>' : '<section class="panel table-panel"><div class="table-scroll"><table class="data-table"><thead><tr><th>LEAD</th><th>VALOR POTENCIAL</th><th>ETAPA</th><th>PRIORIDADE</th><th>RESPONSÁVEL</th><th></th></tr></thead><tbody>' + records.map((lead) => '<tr data-searchable="' + esc((lead.name + ' ' + lead.company).toLowerCase()) + '"><td><button class="table-person" data-act="lead-detail" data-id="' + lead.id + '"><span class="avatar">' + initials(lead.name) + '</span><span><b>' + esc(lead.name) + '</b><small>' + esc(lead.company) + '</small></span></button></td><td>' + money(lead.value) + '</td><td><span class="status-pill status-nova"><i></i>' + lead.stage + '</span></td><td><span class="priority priority-' + lead.priority.toLowerCase() + '"><i></i>' + lead.priority + '</span></td><td>' + esc(lead.owner) + '</td><td><button class="icon-button row-more" data-act="lead-detail" data-id="' + lead.id + '">' + ico('arrow', 15) + '</button></td></tr>').join('') + '</tbody></table></div></section>');
}

function recoveryPage() {
  const list = data().opportunities.filter((item) => ['Aguardando contato', 'Em acompanhamento', 'Em análise'].includes(item.status)).sort((a, b) => Number(b.priority === 'Alta') - Number(a.priority === 'Alta'));
  const steps = ['Sinal identificado', 'Contexto analisado', 'Abordagem preparada', 'Aprovação do time', 'Acompanhamento registrado'];
  return pageHeader('CENTRAL DE RECUPERAÇÃO', 'Receita em aberto', 'Oportunidades pausadas, contexto organizado e ações prontas para revisão.', '<span class="demo-chip">' + ico('sparkles', 14) + ' MODO DEMONSTRATIVO</span>') +
    '<div class="recovery-hero"><div class="recovery-hero-copy"><span>RADAR DE RECEITA <i></i> ATIVO</span><h2>Há valor nas conversas<br>que ainda não terminaram.</h2><p>A Revora sinaliza negociações que perderam ritmo e organiza o contexto para seu time decidir o próximo passo.</p><button class="btn btn-primary" data-act="run-scan">' + ico('orbit', 16) + ' Atualizar leitura demonstrativa</button></div><div class="recovery-hero-orbit"><div class="recovery-orbit ring-a"></div><div class="recovery-orbit ring-b"></div><div class="recovery-orbit ring-c"></div><div class="recovery-orb">' + ico('sparkles', 23) + '</div><span class="orbit-label orbit-label-a">SINAL <b>03</b></span><span class="orbit-label orbit-label-b">VALOR <b>' + shortMoney(computeMetrics().potential) + '</b></span><span class="orbit-label orbit-label-c">JANELA <b>ABERTA</b></span></div></div><div class="recovery-steps">' + steps.map((step, i) => '<div class="recovery-step"><span class="' + (i < 2 ? 'step-done' : i === 2 ? 'step-current' : '') + '">' + (i < 2 ? ico('check', 13) : String(i + 1).padStart(2, '0')) + '</span><b>' + step + '</b>' + (i < steps.length - 1 ? '<i></i>' : '') + '</div>').join('') + '</div><div class="recovery-list-heading"><div><span class="panel-kicker">OPORTUNIDADES SINALIZADAS</span><h2>Revisar próximo passo</h2></div><span class="recovery-count"><i></i>' + list.length + ' para revisar</span></div><div class="recovery-list">' + list.map((item, index) => '<article class="recovery-card"><div class="recovery-card-main"><div class="recovery-person"><span class="avatar avatar-' + (index + 1) + '">' + initials(item.name) + '</span><span><b>' + esc(item.name) + '</b><small>' + esc(item.company) + ' <i>·</i> ' + item.id + '</small></span></div><span class="priority priority-' + item.priority.toLowerCase() + '"><i></i>' + item.priority + ' prioridade</span><span class="recovery-value">' + money(item.value) + '<small>valor estimado</small></span></div><div class="recovery-card-context"><div><small>POR QUE ESTÁ PARADA</small><b>' + esc(item.reason) + '</b></div><div><small>ÚLTIMA INTERAÇÃO</small><b>' + dateText(item.lastContact) + ' <span>·</span> ' + daysSince(item.lastContact) + ' dias atrás</b></div><div><small>PRÓXIMA AÇÃO SUGERIDA</small><b>' + recoverySuggestion(item) + '</b></div></div><div class="recovery-card-foot"><span>' + ico('sparkles', 15) + ' <span><b>Contexto Revora</b><small>Recomendação demonstrativa, revisar antes de usar.</small></span></span><div><button class="btn btn-secondary btn-small" data-act="draft-message" data-id="' + item.id + '">' + ico('file', 14) + ' Preparar abordagem</button><button class="btn btn-primary btn-small" data-act="approve-recovery" data-id="' + item.id + '">' + ico('check', 14) + ' Aprovar próximo passo</button></div></div></article>').join('') + '</div>';
}
function daysSince(value) {
  const ms = new Date('2026-12-17T12:00:00').getTime() - new Date(value + 'T12:00:00').getTime();
  return Math.max(1, Math.round(ms / 86400000));
}
function recoverySuggestion(item) {
  if (item.value >= 40000) return 'Retomar com um resumo de valor e pergunta objetiva.';
  if (item.status === 'Em análise') return 'Oferecer uma conversa curta para validar o escopo.';
  return 'Enviar um follow-up contextual e confirmar o melhor momento.';
}

function insightsPage() {
  const metrics = computeMetrics();
  const all = data();
  const sources = ['Indicação', 'Site', 'LinkedIn', 'Evento', 'Parceiro', 'Outbound'];
  const sourceValues = sources.map((name, index) => ({ name, count: all.opportunities.filter((item) => item.source === name).length, color: ['violet', 'blue', 'cyan', 'pink', 'violet', 'blue'][index] })).sort((a, b) => b.count - a.count);
  return pageHeader('INTELIGÊNCIA COMERCIAL', 'Entenda o que move seu pipeline', 'Padrões de atividade e contexto para decisões comerciais mais conscientes.', '<button class="btn btn-secondary" data-route="#/app/reports">' + ico('chart', 16) + ' Abrir relatórios</button>') +
    '<div class="insights-intro"><div class="insight-orb">' + ico('sparkles', 20) + '</div><div><span>LEITURA DA REVORA <i>·</i> DEZEMBRO</span><h2>As retomadas mais promissoras têm um ponto em comum.</h2><p>Negociações com proposta personalizada e contato nos primeiros 7 dias mostram maior sinal de avanço neste workspace demonstrativo.</p></div><span class="insight-confidence">PADRÃO OBSERVADO <b>82%</b></span></div><div class="insights-grid"><section class="panel insight-chart-panel"><div class="panel-heading"><div><span class="panel-kicker">EVOLUÇÃO POR PERÍODO</span><h2>Sinais de recuperação</h2></div><span class="demo-chip subtle">DADOS DEMONSTRATIVOS</span></div><div class="chart-legend"><span><i class="legend-violet"></i> Recuperadas</span><span><i class="legend-cyan"></i> Convertidas</span></div><div class="large-chart">' + lineChart() + '<div class="chart-y-labels"><span>80k</span><span>60k</span><span>40k</span><span>20k</span><span>0</span></div></div><div class="chart-x-labels">' + revenueTrend.map((point) => '<span>' + point.month + '</span>').join('') + '</div></section><section class="panel source-panel"><div class="panel-heading"><div><span class="panel-kicker">ORIGEM DAS OPORTUNIDADES</span><h2>Onde as conversas começam</h2></div></div><div class="source-list">' + sourceValues.map((item) => '<div class="source-row"><span>' + esc(item.name) + '</span><div><i class="source-' + item.color + '" style="width:' + Math.max(8, item.count / Math.max(1, all.opportunities.length) * 100) + '%"></i></div><b>' + item.count + '</b></div>').join('') + '</div><p class="source-note">' + ico('sparkles', 14) + ' Indicações representam ' + Math.round((sourceValues[0].count / Math.max(1, all.opportunities.length)) * 100) + '% dos registros no workspace.</p></section><section class="panel reason-panel"><div class="panel-heading"><div><span class="panel-kicker">MOTIVOS DE PAUSA</span><h2>O que atrasa uma conversa</h2></div><button class="icon-button" data-act="info-reasons">' + ico('more', 15) + '</button></div><div class="reason-bars"><div><span><i>01</i> Validação interna</span><b>34%</b><div><i style="width:34%"></i></div></div><div><span><i>02</i> Falta de timing</span><b>27%</b><div><i style="width:27%"></i></div></div><div><span><i>03</i> Escopo em revisão</span><b>22%</b><div><i style="width:22%"></i></div></div><div><span><i>04</i> Orçamento congelado</span><b>17%</b><div><i style="width:17%"></i></div></div></div></section><section class="panel pulse-panel"><div class="panel-heading"><div><span class="panel-kicker">PULSO DO PIPELINE</span><h2>Uma leitura do agora</h2></div></div><div class="pulse-metric"><span class="pulse-donut"><b>' + metrics.recoveryRate + '<small>%</small></b></span><div><b>Retomadas no pipeline</b><p>' + metrics.recoveredCount + ' recuperadas e ' + metrics.convertedCount + ' convertidas entre as oportunidades.</p></div></div><div class="pulse-foot"><span>Potencial aberto</span><b>' + money(metrics.potential) + '</b></div><div class="pulse-foot"><span>Leads de alta prioridade</span><b>' + all.leads.filter((lead) => lead.priority === 'Alta').length + '</b></div></section></div>';
}

function agentsPage() {
  const agents = data().agents;
  return pageHeader('AUTOMAÇÃO COM CONTEXTO', 'Agentes de inteligência', 'Conheça os agentes demonstrativos que vão apoiar cada camada da operação.', '<span class="demo-chip">' + ico('sparkles', 14) + ' TODOS EM MODO DEMONSTRATIVO</span>') +
    '<div class="agent-banner"><div class="agent-banner-symbol">' + ico('orbit', 22) + '</div><div><b>Uma equipe inteligente, sempre sob aprovação do seu time.</b><p>Os agentes desta versão apresentam fluxos simulados. Nenhuma mensagem é enviada e nenhuma IA externa está conectada.</p></div><button class="btn btn-secondary btn-small" data-act="agent-info">Como funciona ' + ico('arrowRight', 14) + '</button></div><div class="agent-grid">' + agents.map((agent) => '<article class="agent-card agent-' + agent.color + '"><div class="agent-card-head"><span class="agent-icon">' + ico(agent.icon, 22) + '</span><span class="agent-status"><i></i>' + agent.status + '</span><button class="icon-button" data-act="agent-menu" data-id="' + agent.id + '">' + ico('more', 16) + '</button></div><span class="agent-role">' + agent.role.toUpperCase() + '</span><h2>' + agent.name + '</h2><p>' + agentDescription(agent.id) + '</p><div class="agent-performance"><div><small>ATIVIDADE RECENTE</small><b>' + agent.performance + '</b></div><div><small>INDICADOR</small><b>' + agent.metric + '</b><i>' + agent.metricLabel + '</i></div></div><div class="agent-card-foot"><button class="text-link" data-act="agent-detail" data-id="' + agent.id + '">Ver atividade ' + ico('arrowRight', 14) + '</button><button class="btn btn-secondary btn-small" data-act="agent-toggle" data-id="' + agent.id + '">' + (agent.status.startsWith('Pausado') ? 'Ativar demo' : 'Configurar') + '</button></div></article>').join('') + '</div><div class="agent-footnote">' + ico('file', 14) + ' A integração com Grok e a execução de ações reais estão fora desta versão.</div>';
}
function agentDescription(id) {
  return {
    recovery: 'Identifica negociações esquecidas e organiza o potencial de retomada por prioridade.',
    lead: 'Organiza os sinais dos leads para destacar quem pode avançar no pipeline.',
    followup: 'Prepara sugestões de acompanhamento para revisão e aprovação do time.',
    market: 'Agrupa tendências e sinais de mercado em leituras acessíveis para sua equipe.',
  }[id] || '';
}

function assistantPage() {
  const chats = store.getChats();
  const chat = chats[chats.length - 1] || { id: 'chat-1', title: 'Nova conversa', messages: [] };
  const suggestions = ['Quais oportunidades precisam de atenção hoje?', 'Quais orçamentos estão parados?', 'Qual foi o desempenho comercial desta semana?', 'Quais clientes têm maior potencial de recuperação?'];
  const messages = chat.messages.map((message) => '<div class="chat-message message-' + message.role + '"><span class="chat-avatar ' + (message.role === 'assistant' ? 'assistant-avatar' : '') + '">' + (message.role === 'assistant' ? brand.mark : initials(currentUser().name)) + '</span><div><small>' + (message.role === 'assistant' ? 'REVORA ASSISTANT' : 'VOCÊ') + '</small><p>' + esc(message.content).replace(/\n/g, '<br>') + '</p></div></div>').join('');
  return '<div class="assistant-layout"><aside class="chat-history"><div class="chat-history-head"><span class="page-eyebrow">ASSISTENTE REVORA</span><button class="btn btn-primary btn-small" data-act="new-chat">' + ico('plus', 15) + ' Nova conversa</button></div><div class="chat-demo-note">' + ico('sparkles', 16) + '<span>Assistente em modo demonstrativo. Respostas baseadas nos dados locais.</span></div><span class="history-label">RECENTES</span>' + chats.slice().reverse().map((item) => '<button class="history-item ' + (item.id === chat.id ? 'selected' : '') + '" data-act="select-chat" data-id="' + item.id + '">' + ico('activity', 15) + '<span>' + esc(item.title) + '</span>' + (item.id === chat.id ? '<i></i>' : '') + '</button>').join('') + '<div class="chat-history-footer"><span class="agent-online"><i></i> Demo local ativa</span><small>Sem conexão com APIs externas</small></div></aside><section class="chat-workspace"><div class="chat-topline"><div><span class="assistant-shortcut-icon">' + ico('sparkles', 15) + '</span><b>Assistente comercial</b><span class="demo-chip subtle">DEMO</span></div><button class="icon-button" data-act="clear-chat" aria-label="Limpar conversa">' + ico('more', 17) + '</button></div><div class="chat-scroll"><div class="chat-intro"><div class="chat-logo-orbit"><i></i><span>' + brand.mark + '</span></div><span class="page-eyebrow">SEU CONTEXTO COMERCIAL, EM UMA CONVERSA</span><h2>Como posso ajudar<br>seu time hoje?</h2><p>Faça uma pergunta sobre oportunidades, leads ou atividade recente.</p></div><div class="chat-messages">' + messages + (state.chatPending ? '<div class="chat-message message-assistant"><span class="chat-avatar assistant-avatar">' + brand.mark + '</span><div><small>REVORA ASSISTANT</small><p class="typing-dots"><i></i><i></i><i></i></p></div></div>' : '') + '</div>' + (!messages ? '<div class="chat-suggestions">' + suggestions.map((item) => '<button data-act="suggest-question" data-question="' + esc(item) + '">' + ico('arrowRight', 13) + item + '</button>').join('') + '</div>' : '') + '</div><form class="chat-composer" data-form="chat"><div class="composer-tools"><button type="button" data-act="attach-file" aria-label="Anexar arquivo">' + ico('plus', 16) + '</button><span>' + ico('sparkles', 14) + ' Usa os dados deste workspace demonstrativo</span></div><div class="composer-input"><textarea name="message" rows="1" placeholder="Pergunte sobre seu pipeline..." required></textarea><button type="submit" class="send-button" aria-label="Enviar mensagem">' + ico('arrowRight', 17) + '</button></div><div class="composer-foot"><span>ENTER para enviar <i>·</i> Nenhuma chamada externa é realizada</span><span class="composer-model">' + ico('orbit', 13) + ' REVORA DEMO</span></div></form></section></div>';
}

function reportsPage() {
  return pageHeader('ANÁLISE DE PERFORMANCE', 'Relatórios', 'Uma leitura clara da receita recuperada, conversão e atividade do time.', '<button class="btn btn-secondary" data-act="export-csv">' + ico('download', 15) + ' Exportar CSV</button><button class="btn btn-primary" data-act="generate-report">' + ico('file', 15) + ' Gerar relatório</button>') +
    '<div class="report-filter-row"><div><span class="report-period-label">PERÍODO DE ANÁLISE</span><div class="period-switch">' + ['7 dias', '30 dias', '90 dias'].map((period) => '<button class="' + (state.reportPeriod === period ? 'selected' : '') + '" data-act="report-period" data-period="' + period + '">' + period + '</button>').join('') + '</div></div><span class="report-demo-label">' + ico('clock', 14) + ' Dados demonstrativos · atualização local</span></div><div class="report-kpis"><div><small>RECEITA RECUPERADA</small><b>R$ 93,4k</b><span>↑ 12,8% neste período</span></div><div><small>OPORTUNIDADES RETOMADAS</small><b>' + computeMetrics().recoveredCount + '</b><span>entre as oportunidades abertas</span></div><div><small>TAXA DE CONVERSÃO</small><b>' + computeMetrics().recoveryRate + '%</b><span>recuperadas ou convertidas</span></div><div><small>AÇÕES REGISTRADAS</small><b>' + data().activities.length + '</b><span>no workspace</span></div></div><div class="reports-grid"><section class="panel report-chart-panel"><div class="panel-heading"><div><span class="panel-kicker">RESULTADO AO LONGO DO TEMPO</span><h2>Receita recuperada</h2></div><button class="select-like" data-act="report-period-menu">' + state.reportPeriod + ' ' + ico('down', 13) + '</button></div><div class="report-chart-total"><b>R$ 93.400</b><span>+12,8% <small>vs. período anterior</small></span></div><div class="large-chart">' + lineChart() + '<div class="chart-y-labels"><span>80k</span><span>60k</span><span>40k</span><span>20k</span><span>0</span></div></div><div class="chart-x-labels">' + revenueTrend.map((point) => '<span>' + point.month + '</span>').join('') + '</div></section><section class="panel report-agents"><div class="panel-heading"><div><span class="panel-kicker">ATIVIDADE ASSISTIDA</span><h2>Leituras dos agentes</h2></div><span class="demo-chip subtle">DEMO</span></div>' + data().agents.slice(0, 3).map((agent) => '<div class="agent-report-row"><span class="agent-icon mini">' + ico(agent.icon, 15) + '</span><div><b>' + agent.name + '</b><small>' + agent.performance + '</small></div><strong>' + agent.metric + '</strong></div>').join('') + '<button class="text-link" data-route="#/app/agents">Ver todos os agentes ' + ico('arrowRight', 14) + '</button></section><section class="panel report-table"><div class="panel-heading"><div><span class="panel-kicker">ÚLTIMAS RETOMADAS</span><h2>Atividade comercial</h2></div><a class="panel-link" href="#/app/activities">Ver tudo ' + ico('arrowRight', 13) + '</a></div><div class="report-activity-list">' + data().activities.filter((item) => item.type === 'recovery' || item.type === 'opportunity').slice(0, 4).map((item) => '<div><span class="activity-symbol activity-' + item.type + '">' + ico(activityIcon(item.type), 14) + '</span><span><b>' + esc(item.title) + '</b><small>' + esc(item.detail) + '</small></span><time>' + activityTime(item.date) + '</time></div>').join('') + '</div></section></div>';
}

function activitiesPage() {
  const entries = data().activities;
  return pageHeader('HISTÓRICO DO WORKSPACE', 'Atividades', 'Uma linha do tempo compartilhada entre pessoas, oportunidades e automações.', '<button class="btn btn-secondary" data-act="activity-export">' + ico('download', 15) + ' Exportar atividade</button>') +
    '<div class="module-toolbar"><div class="search-field">' + ico('search', 16) + '<input data-filter-activities placeholder="Buscar atividade..." aria-label="Buscar atividades"></div><div class="toolbar-filters"><label class="select-wrap">' + ico('filter', 15) + '<select data-activity-type><option value="">Todos os tipos</option><option value="recovery">Recuperação</option><option value="lead">Leads</option><option value="opportunity">Oportunidades</option><option value="report">Relatórios</option></select>' + ico('down', 13) + '</label></div></div><section class="panel timeline-panel"><div class="timeline-date-heading"><i></i><b>Hoje · ' + dateText('2026-12-17') + '</b><span>' + entries.length + ' registros</span></div><div class="timeline">' + entries.map((item) => '<article class="timeline-item" data-type="' + item.type + '" data-searchable="' + esc((item.title + ' ' + item.detail + ' ' + item.actor).toLowerCase()) + '"><span class="timeline-icon activity-' + item.type + '">' + ico(activityIcon(item.type), 15) + '</span><div><b>' + esc(item.title) + '</b><p>' + esc(item.detail) + '</p><small>' + esc(item.actor) + ' <i>·</i> ' + activityTime(item.date) + '</small></div><button class="icon-button" data-act="activity-info" data-id="' + item.id + '">' + ico('more', 15) + '</button></article>').join('') + '</div><div class="timeline-end"><span>Fim da atividade recente</span></div></section>';
}

function notificationsPage() {
  const items = data().notifications;
  return pageHeader('CENTRAL DE ATUALIZAÇÕES', 'Notificações', 'Sinais importantes da sua operação em um só lugar.', '<button class="btn btn-secondary" data-act="mark-all-read">' + ico('check', 15) + ' Marcar todas como lidas</button>') +
    '<div class="notification-filters"><button class="selected" data-notif-filter="all">Todas <span>' + items.length + '</span></button><button data-notif-filter="unread">Não lidas <span>' + items.filter((item) => !item.read).length + '</span></button><button data-notif-filter="urgent">Prioridade <span>' + items.filter((item) => item.type === 'urgent').length + '</span></button></div><section class="panel notifications-panel">' + items.map((item) => '<article class="notification-row ' + (!item.read ? 'unread' : '') + '" data-notification-type="' + item.type + '" data-read="' + item.read + '"><span class="notification-symbol notification-' + item.type + '">' + ico(item.type === 'success' ? 'check' : item.type === 'urgent' ? 'clock' : 'bell', 16) + '</span><div><b>' + esc(item.title) + '</b><p>' + esc(item.detail) + '</p><small>' + item.time + '</small></div><button class="notification-read" data-act="mark-read" data-id="' + item.id + '">' + (!item.read ? '<i></i> Marcar como lida' : 'Lida') + '</button></article>').join('') + '</section>';
}

function integrationsPage() {
  const integrations = [
    { id: 'hubspot', name: 'HubSpot', category: 'CRM', symbol: '◉', description: 'Conecte conversas, empresas e negociações.' },
    { id: 'salesforce', name: 'Salesforce', category: 'CRM', symbol: '☁', description: 'Uma visão unificada do pipeline comercial.' },
    { id: 'pipedrive', name: 'Pipedrive', category: 'CRM', symbol: '◈', description: 'Acompanhe negócios e atividades do time.' },
    { id: 'sheets', name: 'Google Sheets', category: 'DADOS', symbol: '▦', description: 'Importe bases e relatórios demonstrativos.' },
    { id: 'slack', name: 'Slack', category: 'COMUNICAÇÃO', symbol: '✳', description: 'Receba alertas e sinais importantes.' },
    { id: 'grok', name: 'Grok', category: 'INTELIGÊNCIA', symbol: '𝕏', description: 'Conector planejado para uma próxima versão.' },
  ];
  const saved = store.getSettings().integrations || {};
  return pageHeader('ECOSSISTEMA REVORA', 'Integrações', 'Veja como a Revora pode se conectar às ferramentas da sua operação.', '<span class="demo-chip subtle">' + ico('plug', 14) + ' CONECTORES SIMULADOS</span>') +
    '<div class="integration-banner"><div class="integration-banner-icon">' + ico('plug', 21) + '</div><div><b>Seu stack, conectado por contexto.</b><p>As conexões abaixo são demonstrativas. Nenhum dado é enviado a serviços externos.</p></div><span class="integration-status"><i></i> 0 conexões reais</span></div><div class="integration-grid">' + integrations.map((item) => '<article class="integration-card"><div class="integration-card-top"><span class="integration-logo logo-' + item.id + '">' + item.symbol + '</span><span class="integration-category">' + item.category + '</span></div><h2>' + item.name + '</h2><p>' + item.description + '</p><div class="integration-card-foot"><span class="' + (saved[item.id] ? 'connected-demo' : '') + '"><i></i>' + (saved[item.id] ? 'Modo de demonstração ativo' : 'Não conectado') + '</span><button class="btn ' + (saved[item.id] ? 'btn-connected' : 'btn-secondary') + ' btn-small" data-act="toggle-integration" data-id="' + item.id + '">' + (saved[item.id] ? 'Desativar demo' : 'Explorar') + '</button></div></article>').join('') + '</div>';
}

function settingsPage() {
  const settings = store.getSettings();
  const session = currentUser();
  return pageHeader('SEU ESPAÇO DE TRABALHO', 'Configurações', 'Ajuste as preferências locais do seu workspace demonstrativo.', '<button class="btn btn-secondary" data-act="toggle-theme">' + ico(settings.theme === 'dark' ? 'sun' : 'moon', 15) + ' Usar tema ' + (settings.theme === 'dark' ? 'claro' : 'escuro') + '</button>') +
    '<div class="settings-layout"><nav class="settings-nav"><a class="selected" href="#profile">Perfil e empresa</a><a href="#preferences">Preferências</a><a href="#notifications-settings">Notificações</a><a href="#security">Segurança demonstrativa</a></nav><div class="settings-content"><form data-form="settings"><section class="panel settings-panel" id="profile"><div class="settings-section-head"><div><span class="panel-kicker">01 / PERFIL</span><h2>Perfil e empresa</h2><p>Estas informações ficam salvas somente neste navegador.</p></div><span class="user-avatar large">' + initials(session.name) + '</span></div><div class="settings-fields"><label>Nome completo<input name="name" value="' + esc(session.name) + '" required></label><label>E-mail<input type="email" name="email" value="' + esc(session.email || 'demo@revora.local') + '"></label><label>Empresa<input name="company" value="' + esc(settings.company || session.company || '') + '" required></label><label>Nome do workspace<input name="workspace" value="' + esc(settings.workspace || 'Meu workspace') + '" required></label></div><div class="settings-section-head subsection" id="preferences"><div><span class="panel-kicker">02 / PREFERÊNCIAS</span><h2>Como você trabalha</h2><p>Personalize sua experiência neste dispositivo.</p></div></div><div class="preference-row"><div><b>Aparência</b><small>Defina o contraste do workspace.</small></div><div class="theme-options"><button type="button" class="' + (settings.theme === 'dark' ? 'selected' : '') + '" data-act="set-theme" data-theme="dark">' + ico('moon', 15) + ' Escuro</button><button type="button" class="' + (settings.theme === 'light' ? 'selected' : '') + '" data-act="set-theme" data-theme="light">' + ico('sun', 15) + ' Claro</button></div></div><div class="preference-row" id="notifications-settings"><div><b>Resumo semanal</b><small>Receba um resumo local de performance.</small></div><label class="switch"><input type="checkbox" name="weeklyDigest" ' + (settings.weeklyDigest ? 'checked' : '') + '><span></span></label></div><div class="preference-row"><div><b>Alertas de atividade</b><small>Mostre avisos sobre oportunidades e leads.</small></div><label class="switch"><input type="checkbox" name="emailAlerts" ' + (settings.emailAlerts ? 'checked' : '') + '><span></span></label></div><div class="settings-section-head subsection" id="security"><div><span class="panel-kicker">03 / SEGURANÇA</span><h2>Ambiente de demonstração</h2><p>A autenticação desta versão não é segurança real.</p></div></div><div class="security-notice">' + ico('file', 16) + '<div><b>Seus dados são locais.</b><p>Cadastro, senha, preferências e registros são armazenados no localStorage do navegador. Não use informações sensíveis. Uma versão real precisará de autenticação e persistência seguras no backend.</p></div></div><div class="settings-footer"><button type="button" class="btn btn-danger-ghost" data-act="logout">' + ico('logout', 15) + ' Sair</button><button type="submit" class="btn btn-primary">Salvar preferências ' + ico('check', 15) + '</button></div></section></form><section class="panel users-panel"><div><span class="panel-kicker">04 / ACESSO AO WORKSPACE</span><h2>Usuários demonstrativos</h2><p>O gerenciamento de equipe será conectado ao backend em uma próxima versão.</p></div><div class="demo-user-row"><span class="user-avatar">AM</span><span><b>' + esc(session.name) + '</b><small>Proprietário · sessão local</small></span><span class="demo-chip subtle">ATIVO</span></div><button class="btn btn-secondary btn-small" data-act="users-demo">' + ico('plus', 14) + ' Convidar usuário (demo)</button></section><section class="panel reset-panel"><div><span class="panel-kicker">REINICIAR O WORKSPACE</span><h3>Voltar aos dados originais</h3><p>Remove as alterações locais e restaura os registros demonstrativos.</p></div><button class="btn btn-danger-ghost" data-act="reset-data">' + ico('rotate', 15) + ' Restaurar dados</button></section></div></div>';
}

function authFeedback(form, message, type = 'error') {
  const feedback = form.querySelector('[data-feedback]');
  if (feedback) { feedback.textContent = message; feedback.className = 'form-feedback show ' + type; }
}
function setBusy(form, busy) {
  const button = form.querySelector('[type="submit"]');
  if (!button) return;
  button.disabled = busy;
  button.classList.toggle('is-loading', busy);
  if (busy) button.innerHTML = '<span class="spinner"></span> Verificando workspace...';
  else button.innerHTML = '<span>Entrar no workspace</span>' + ico('arrowRight', 16);
}
function csvEscape(value) { return '"' + String(value ?? '').replace(/"/g, '""') + '"'; }
function exportCSV() {
  const rows = [['ID', 'Cliente', 'Empresa', 'E-mail', 'Valor estimado', 'Origem', 'Último contato', 'Próximo acompanhamento', 'Status', 'Prioridade']];
  data().opportunities.forEach((item) => rows.push([item.id, item.name, item.company, item.email, item.value, item.source, item.lastContact, item.nextFollowUp, item.status, item.priority]));
  const csv = '\ufeff' + rows.map((row) => row.map(csvEscape).join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url; anchor.download = 'revora-oportunidades.csv'; anchor.click(); URL.revokeObjectURL(url);
  toast('CSV demonstrativo exportado.');
}

function openOpportunityForm(record = null) {
  const item = record || {};
  openModal('<div class="modal-card"><div class="modal-head"><div><span class="panel-kicker">' + (record ? 'EDITAR REGISTRO' : 'NOVO REGISTRO') + '</span><h2>' + (record ? 'Editar oportunidade' : 'Adicionar oportunidade') + '</h2><p>Os dados serão salvos neste navegador.</p></div><button class="icon-button" data-act="close-modal">' + ico('close', 18) + '</button></div><form class="modal-form" data-form="opportunity">' + (record ? '<input type="hidden" name="id" value="' + item.id + '">' : '') + '<div class="form-grid"><label>Nome do cliente<input name="name" value="' + esc(item.name || '') + '" required placeholder="Nome completo"></label><label>Empresa<input name="company" value="' + esc(item.company || '') + '" required placeholder="Empresa"></label><label>E-mail<input name="email" type="email" value="' + esc(item.email || '') + '" placeholder="nome@empresa.com"></label><label>Telefone<input name="phone" value="' + esc(item.phone || '') + '" placeholder="+55 11 00000-0000"></label><label>Valor estimado (R$)<input name="value" type="number" min="0" value="' + (item.value || '') + '" required placeholder="25000"></label><label>Origem<input name="source" value="' + esc(item.source || 'Indicação') + '" placeholder="Indicação, site..."></label><label>Status<select name="status">' + labels.opportunityStatus.map((status) => '<option ' + (item.status === status ? 'selected' : '') + '>' + status + '</option>').join('') + '</select></label><label>Prioridade<select name="priority">' + ['Alta', 'Média', 'Baixa'].map((priority) => '<option ' + (item.priority === priority ? 'selected' : '') + '>' + priority + '</option>').join('') + '</select></label><label>Último contato<input name="lastContact" type="date" value="' + esc(item.lastContact || '2026-12-17') + '"></label><label>Próximo acompanhamento<input name="nextFollowUp" type="date" value="' + esc(item.nextFollowUp || '') + '"></label><label class="full-width">Contexto da oportunidade<textarea name="note" rows="3" placeholder="O que o time precisa saber?">' + esc(item.note || '') + '</textarea></label></div><div class="modal-footer"><button type="button" class="btn btn-secondary" data-act="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">' + (record ? 'Salvar alterações' : 'Criar oportunidade') + ' ' + ico('check', 15) + '</button></div></form></div>');
}
function openLeadForm(record = null) {
  const item = record || {};
  openModal('<div class="modal-card"><div class="modal-head"><div><span class="panel-kicker">' + (record ? 'ATUALIZAR LEAD' : 'NOVO LEAD') + '</span><h2>' + (record ? 'Editar lead' : 'Adicionar lead') + '</h2><p>Organize o próximo relacionamento do seu time.</p></div><button class="icon-button" data-act="close-modal">' + ico('close', 18) + '</button></div><form class="modal-form" data-form="lead">' + (record ? '<input type="hidden" name="id" value="' + item.id + '">' : '') + '<div class="form-grid"><label>Nome completo<input name="name" required value="' + esc(item.name || '') + '"></label><label>Empresa<input name="company" required value="' + esc(item.company || '') + '"></label><label>E-mail<input name="email" type="email" value="' + esc(item.email || '') + '"></label><label>Valor potencial (R$)<input name="value" type="number" min="0" required value="' + (item.value || '') + '"></label><label>Etapa<select name="stage">' + labels.leadStage.map((stage) => '<option ' + (stage === item.stage ? 'selected' : '') + '>' + stage + '</option>').join('') + '</select></label><label>Prioridade<select name="priority">' + ['Alta', 'Média', 'Baixa'].map((priority) => '<option ' + (priority === item.priority ? 'selected' : '') + '>' + priority + '</option>').join('') + '</select></label><label>Origem<input name="source" value="' + esc(item.source || 'Site') + '"></label><label>Responsável<input name="owner" value="' + esc(item.owner || currentUser().name) + '"></label></div><div class="modal-footer"><button type="button" class="btn btn-secondary" data-act="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">' + (record ? 'Salvar alterações' : 'Criar lead') + ' ' + ico('check', 15) + '</button></div></form></div>');
}
function openOpportunityDetail(id) {
  const item = data().opportunities.find((row) => row.id === id);
  if (!item) return;
  openModal('<div class="modal-card detail-modal"><div class="modal-head"><div><span class="panel-kicker">OPORTUNIDADE · ' + item.id + '</span><h2>' + esc(item.name) + '</h2><p>' + esc(item.company) + ' <i>·</i> ' + esc(item.email) + '</p></div><button class="icon-button" data-act="close-modal">' + ico('close', 18) + '</button></div><div class="detail-hero"><span class="detail-label">VALOR ESTIMADO</span><b>' + money(item.value) + '</b><span class="status-pill status-' + slug(item.status) + '"><i></i>' + esc(item.status) + '</span><span class="priority priority-' + item.priority.toLowerCase() + '"><i></i>' + item.priority + ' prioridade</span></div><div class="detail-grid"><div><small>ÚLTIMO CONTATO</small><b>' + dateText(item.lastContact) + '</b></div><div><small>PRÓXIMO PASSO</small><b>' + dateText(item.nextFollowUp) + '</b></div><div><small>ORIGEM</small><b>' + esc(item.source) + '</b></div><div><small>TELEFONE</small><b>' + esc(item.phone || 'Não informado') + '</b></div></div><div class="detail-note"><span class="panel-kicker">CONTEXTO COMERCIAL</span><p>' + esc(item.note || 'Sem contexto adicional registrado.') + '</p></div><div class="detail-history"><span class="panel-kicker">HISTÓRICO</span>' + (item.history || []).map((event) => '<div><i></i><span><b>' + esc(event.title) + '</b><small>' + esc(event.detail) + ' · ' + dateText(event.date) + '</small></span></div>').join('') + '</div><div class="modal-footer"><button class="btn btn-danger-ghost" data-act="delete-opportunity" data-id="' + item.id + '">' + ico('close', 15) + ' Excluir</button><button class="btn btn-secondary" data-act="edit-opportunity" data-id="' + item.id + '">' + ico('settings', 15) + ' Editar</button><button class="btn btn-primary" data-act="close-modal">Concluído</button></div></div>');
}
function openLeadDetail(id) {
  const item = data().leads.find((row) => row.id === id);
  if (!item) return;
  openModal('<div class="modal-card"><div class="modal-head"><div><span class="panel-kicker">LEAD · ' + item.id + '</span><h2>' + esc(item.name) + '</h2><p>' + esc(item.company) + '</p></div><button class="icon-button" data-act="close-modal">' + ico('close', 18) + '</button></div><div class="detail-hero"><span class="detail-label">VALOR POTENCIAL</span><b>' + money(item.value) + '</b><span class="priority priority-' + item.priority.toLowerCase() + '"><i></i>' + item.priority + ' prioridade</span></div><div class="detail-grid"><div><small>E-MAIL</small><b>' + esc(item.email || 'Não informado') + '</b></div><div><small>ETAPA</small><b>' + item.stage + '</b></div><div><small>ORIGEM</small><b>' + item.source + '</b></div><div><small>RESPONSÁVEL</small><b>' + esc(item.owner) + '</b></div></div><div class="modal-footer"><button class="btn btn-danger-ghost" data-act="delete-lead" data-id="' + item.id + '">' + ico('close', 15) + ' Excluir</button><button class="btn btn-secondary" data-act="edit-lead" data-id="' + item.id + '">' + ico('settings', 15) + ' Editar</button><button class="btn btn-primary" data-act="close-modal">Concluído</button></div></div>');
}
function openSearch() {
  const links = navigation.flatMap((group) => group.items).map((item) => '<button class="search-result" data-route="#/app/' + item.id + '">' + ico(item.icon, 16) + '<span>' + item.label + '</span><small>Workspace</small></button>').join('');
  const opportunities = data().opportunities.slice(0, 5).map((item) => '<button class="search-result" data-act="opportunity-detail" data-id="' + item.id + '">' + ico('target', 16) + '<span>' + esc(item.name) + ' <small>· ' + esc(item.company) + '</small></span><small>' + shortMoney(item.value) + '</small></button>').join('');
  openModal('<div class="modal-card search-modal"><div class="global-search-input">' + ico('search', 19) + '<input autofocus data-global-search placeholder="Buscar oportunidades, pessoas e páginas..." aria-label="Busca global"><kbd>ESC</kbd></div><div class="search-results"><span class="panel-kicker">PÁGINAS</span>' + links + '<span class="panel-kicker">OPORTUNIDADES RECENTES</span>' + opportunities + '</div><div class="search-modal-foot"><span>Use a busca para navegar no workspace</span><span><kbd>↵</kbd> abrir <kbd>ESC</kbd> fechar</span></div></div>');
  setTimeout(() => document.querySelector('[data-global-search]')?.focus(), 30);
}
function draftModal(item) {
  const text = 'Oi, ' + item.name.split(' ')[0] + '! Tudo bem?\\n\\nRetomando nossa conversa sobre ' + item.company + '. Organizei um resumo com os pontos que alinhamos e acredito que podemos avançar no próximo passo quando fizer sentido para vocês.\\n\\nFaz sentido marcarmos 20 minutos nesta semana para revisar juntos?\\n\\nAbraço,\\n' + currentUser().name.split(' ')[0];
  openModal('<div class="modal-card draft-modal"><div class="modal-head"><div><span class="panel-kicker">RASCUNHO DE ACOMPANHAMENTO · DEMO</span><h2>Uma conversa com contexto.</h2><p>Sugestão preparada a partir das informações da oportunidade. Revise antes de usar.</p></div><button class="icon-button" data-act="close-modal">' + ico('close', 18) + '</button></div><div class="draft-context"><span class="avatar">' + initials(item.name) + '</span><span><b>' + esc(item.name) + ' · ' + esc(item.company) + '</b><small>' + money(item.value) + ' <i>·</i> ' + daysSince(item.lastContact) + ' dias sem contato</small></span></div><textarea class="draft-copy" readonly>' + esc(text.replace(/\\n/g, '\n')) + '</textarea><div class="draft-disclaimer">' + ico('sparkles', 15) + ' A mensagem não foi enviada. O envio real depende de aprovação e integração.</div><div class="modal-footer"><button class="btn btn-secondary" data-act="copy-draft">' + ico('file', 15) + ' Copiar texto</button><button class="btn btn-primary" data-act="approve-recovery" data-id="' + item.id + '">Registrar próximo passo ' + ico('arrowRight', 15) + '</button></div></div>');
}
function agentModal(agent) {
  openModal('<div class="modal-card"><div class="modal-head"><div><span class="panel-kicker">AGENTE DEMONSTRATIVO</span><h2>' + agent.name + '</h2><p>' + agent.role + '</p></div><button class="icon-button" data-act="close-modal">' + ico('close', 18) + '</button></div><div class="agent-detail-state"><span class="agent-icon">' + ico(agent.icon, 22) + '</span><div><b>' + agent.status + '</b><small>Nenhuma IA externa conectada</small></div></div><div class="detail-grid"><div><small>ATIVIDADE</small><b>' + agent.performance + '</b></div><div><small>INDICADOR</small><b>' + agent.metric + ' · ' + agent.metricLabel + '</b></div></div><div class="detail-note"><span class="panel-kicker">ESCOPO DEMONSTRATIVO</span><p>' + agentDescription(agent.id) + ' As ações reais estão desativadas nesta versão e exigirão configuração de backend.</p></div><div class="modal-footer"><button class="btn btn-secondary" data-act="close-modal">Fechar</button><button class="btn btn-primary" data-act="agent-toggle" data-id="' + agent.id + '">Atualizar estado demo</button></div></div>');
}
function profileModal() {
  const user = currentUser();
  openModal('<div class="modal-card profile-modal"><div class="modal-head"><div><span class="panel-kicker">SEU PERFIL</span><h2>' + esc(user.name) + '</h2><p>' + esc(user.company || 'Workspace demonstrativo') + '</p></div><button class="icon-button" data-act="close-modal">' + ico('close', 18) + '</button></div><div class="profile-menu-row"><span class="user-avatar large">' + initials(user.name) + '</span><span><b>' + esc(user.name) + '</b><small>Sessão local · modo demonstrativo</small></span></div><a class="profile-menu-link" href="#/app/settings" data-act="close-modal">' + ico('settings', 15) + ' Configurações</a><button class="profile-menu-link danger" data-act="logout">' + ico('logout', 15) + ' Encerrar sessão</button></div>');
}

function getAssistantResponse(question) {
  const items = data().opportunities;
  const low = question.toLowerCase();
  const waiting = items.filter((item) => item.status === 'Aguardando contato').sort((a, b) => b.value - a.value);
  const high = items.filter((item) => item.priority === 'Alta' && !['Perdida', 'Convertida'].includes(item.status));
  if (low.includes('atenção') || low.includes('hoje')) {
    return 'Encontrei ' + waiting.length + ' negociações aguardando contato. As mais prioritárias são ' + waiting.slice(0, 2).map((item) => item.name + ' (' + money(item.value) + ')').join(' e ') + '.\\n\\nSugestão: revisar o histórico e preparar um follow-up contextual. As ações permanecem sob aprovação do seu time.';
  }
  if (low.includes('parad') || low.includes('orçamento') || low.includes('orcamento')) {
    return 'No workspace, ' + waiting.length + ' oportunidades estão com status “Aguardando contato”, somando ' + money(waiting.reduce((sum, item) => sum + item.value, 0)) + '.\\n\\n' + waiting.map((item) => '• ' + item.company + ' — ' + daysSince(item.lastContact) + ' dias desde o último contato').join('\\n') + '\\n\\nEsses valores são demonstrativos e podem ser alterados no módulo de oportunidades.';
  }
  if (low.includes('desempenho') || low.includes('semana') || low.includes('resultado')) {
    const metrics = computeMetrics();
    return 'Leitura demonstrativa desta semana:\\n• ' + items.length + ' oportunidades registradas\\n• ' + metrics.recoveredCount + ' oportunidade recuperada e ' + metrics.convertedCount + ' convertida\\n• ' + money(metrics.potential) + ' em potencial aberto\\n\\nA taxa de retomada do workspace está em ' + metrics.recoveryRate + '%. A série do gráfico usa dados fixos de exemplo.';
  }
  if (low.includes('potencial') || low.includes('cliente') || low.includes('recupera')) {
    return 'Encontrei ' + high.length + ' oportunidades abertas de prioridade alta, somando ' + money(high.reduce((sum, item) => sum + item.value, 0)) + '.\\n\\n' + high.slice(0, 3).map((item) => '• ' + item.name + ' · ' + item.company + ' — ' + money(item.value) + ' (' + item.status + ')').join('\\n') + '\\n\\nRevise cada contexto antes de definir uma abordagem.';
  }
  return 'Posso ajudar a organizar a leitura do seu workspace. Neste modo demonstrativo, consigo resumir oportunidades que precisam de atenção, orçamentos parados, desempenho da semana e clientes com maior potencial de recuperação.\\n\\nOs dados usados vêm do navegador e nenhuma IA externa está conectada.';
}

async function handleSubmit(event) {
  const form = event.target.closest('form[data-form]');
  if (!form) return;
  event.preventDefault();
  const kind = form.dataset.form;
  const fd = new FormData(form);
  if (kind === 'login') {
    const username = String(fd.get('username') || '').trim();
    const password = String(fd.get('password') || '');
    setBusy(form, true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const users = store.getUsers();
    const registered = users.find((user) => user.email.toLowerCase() === username.toLowerCase() || user.username?.toLowerCase() === username.toLowerCase());
    const isDemo = username.toUpperCase() === brand.demoUser.username && password.toUpperCase() === brand.demoUser.password;
    if (isDemo) {
      store.setSession({ username: brand.demoUser.username, name: brand.demoUser.name, company: brand.demoUser.company, demo: true });
      document.body.classList.add('entering-app');
      setTimeout(() => { document.body.classList.remove('entering-app'); go('/app/overview'); toast('Bem-vindo ao workspace Revora.'); }, 430);
    } else if (registered && registered.password === password) {
      store.setSession({ username: registered.email, email: registered.email, name: registered.name, company: registered.company, demo: false });
      go('/app/overview');
      toast('Acesso local iniciado.');
    } else {
      setBusy(form, false);
      authFeedback(form, 'Usuário ou senha inválidos. Tente TESTE1 / TESTE1.');
    }
  }
  if (kind === 'register') {
    const name = String(fd.get('name') || '').trim();
    const company = String(fd.get('company') || '').trim();
    const email = String(fd.get('email') || '').trim().toLowerCase();
    const password = String(fd.get('password') || '');
    const confirm = String(fd.get('confirm') || '');
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) { authFeedback(form, 'Use pelo menos 8 caracteres, com letras maiúsculas, minúsculas e números.'); return; }
    if (password !== confirm) { authFeedback(form, 'As senhas não coincidem.'); return; }
    const users = store.getUsers();
    if (email === brand.demoUser.username.toLowerCase() || users.some((user) => user.email === email)) { authFeedback(form, 'Este e-mail já está em uso.'); return; }
    if (!fd.get('terms')) { authFeedback(form, 'Aceite os termos demonstrativos para continuar.'); return; }
    users.push({ name, company, email, password, createdAt: new Date().toISOString() });
    store.saveUsers(users);
    store.setSession({ username: email, email, name, company, demo: false });
    go('/app/overview');
    toast('Workspace criado neste navegador.');
  }
  if (kind === 'opportunity') {
    const next = data();
    const id = String(fd.get('id') || '');
    const now = new Date().toISOString().slice(0, 10);
    const values = { name: fd.get('name'), company: fd.get('company'), email: fd.get('email'), phone: fd.get('phone'), value: Number(fd.get('value')), source: fd.get('source') || 'Site', status: fd.get('status'), priority: fd.get('priority'), lastContact: fd.get('lastContact') || now, nextFollowUp: fd.get('nextFollowUp') || now, note: fd.get('note') || '' };
    if (id) {
      const index = next.opportunities.findIndex((item) => item.id === id);
      if (index > -1) next.opportunities[index] = { ...next.opportunities[index], ...values };
      toast('Oportunidade atualizada.');
    } else {
      const newId = 'OP-' + (Math.max(...next.opportunities.map((item) => Number(item.id.replace(/\D/g, '')) || 2400), 2400) + 1);
      next.opportunities.unshift({ id: newId, ...values, history: [{ date: now, title: 'Oportunidade criada', detail: 'Registro adicionado ao workspace.' }] });
      toast('Oportunidade adicionada ao workspace.');
    }
    persist(next);
    recordActivity(id ? 'Oportunidade atualizada' : 'Nova oportunidade adicionada', values.name + ' · ' + (id ? values.company : money(values.value)), 'opportunity');
    if (!id) addNotification('Nova oportunidade identificada', values.name + ' · ' + money(values.value), 'info');
    closeModal(); render();
  }
  if (kind === 'lead') {
    const next = data();
    const id = String(fd.get('id') || '');
    const values = { name: fd.get('name'), company: fd.get('company'), email: fd.get('email'), value: Number(fd.get('value')), source: fd.get('source') || 'Site', stage: fd.get('stage'), priority: fd.get('priority'), owner: fd.get('owner') || currentUser().name, updatedAt: new Date().toISOString().slice(0, 10) };
    if (id) {
      const index = next.leads.findIndex((item) => item.id === id);
      if (index > -1) next.leads[index] = { ...next.leads[index], ...values };
      toast('Lead atualizado.');
    } else {
      const newId = 'LD-' + (Math.max(...next.leads.map((item) => Number(item.id.replace(/\D/g, '')) || 1000), 1000) + 1);
      next.leads.unshift({ id: newId, ...values });
      toast('Lead adicionado ao pipeline.');
    }
    persist(next); recordActivity(id ? 'Lead atualizado' : 'Novo lead adicionado', values.name + ' · ' + values.company, 'lead'); closeModal(); render();
  }
  if (kind === 'settings') {
    const settings = store.getSettings();
    const user = currentUser();
    settings.company = String(fd.get('company') || '').trim();
    settings.workspace = String(fd.get('workspace') || '').trim();
    settings.weeklyDigest = Boolean(fd.get('weeklyDigest'));
    settings.emailAlerts = Boolean(fd.get('emailAlerts'));
    store.saveSettings(settings);
    const session = { ...user, name: String(fd.get('name') || '').trim(), company: settings.company, email: String(fd.get('email') || '').trim() };
    store.setSession(session);
    render(); toast('Preferências salvas neste navegador.');
  }
  if (kind === 'chat') {
    const question = String(fd.get('message') || '').trim();
    if (!question || state.chatPending) return;
    const chats = store.getChats();
    const chat = chats[chats.length - 1] || { id: 'chat-' + Date.now(), title: question.slice(0, 26), messages: [] };
    if (chat.messages.length === 0 && chat.title.startsWith('Nova')) chat.title = question.slice(0, 26) + (question.length > 26 ? '…' : '');
    chat.messages.push({ role: 'user', content: question });
    store.saveChats(chats);
    state.chatPending = true; render();
    setTimeout(() => {
      const latest = store.getChats();
      const active = latest.find((item) => item.id === chat.id);
      if (active) active.messages.push({ role: 'assistant', content: getAssistantResponse(question).replace(/\\n/g, '\n') });
      store.saveChats(latest); state.chatPending = false; render();
    }, 850);
  }
}

function handleClick(event) {
  const termsLink = event.target.closest('a[href="#terms"]');
  if (termsLink) {
    event.preventDefault();
    openModal('<div class="modal-card"><div class="modal-head"><div><span class="panel-kicker">TERMOS DEMONSTRATIVOS</span><h2>Uma experiência local.</h2></div><button class="icon-button" data-act="close-modal">' + ico('close', 18) + '</button></div><div class="detail-note"><p>Esta versão é uma demonstração frontend. O cadastro, a autenticação e as preferências são armazenados apenas no navegador e não representam um serviço seguro ou contrato de uso real.</p></div><div class="modal-footer"><button class="btn btn-primary" data-act="close-modal">Entendi</button></div></div>');
    return;
  }
  const notificationFilter = event.target.closest('[data-notif-filter]');
  if (notificationFilter) {
    const type = notificationFilter.dataset.notifFilter;
    document.querySelectorAll('[data-notif-filter]').forEach((item) => item.classList.toggle('selected', item === notificationFilter));
    document.querySelectorAll('.notification-row').forEach((row) => { row.hidden = (type === 'unread' && row.dataset.read === 'true') || (type === 'urgent' && row.dataset.notificationType !== 'urgent'); });
    return;
  }
  const routeTarget = event.target.closest('[data-route]');
  if (routeTarget) { closeModal(); go(routeTarget.dataset.route); return; }
  const actionTarget = event.target.closest('[data-act]');
  if (!actionTarget) return;
  const action = actionTarget.dataset.act;
  const id = actionTarget.dataset.id;
  if (action === 'close-modal' || (event.target.id === 'modal-root' && action === undefined)) { closeModal(); return; }
  if (action === 'collapse') { state.collapsed = !state.collapsed; root.querySelector('.app-frame')?.classList.toggle('sidebar-collapsed', state.collapsed); return; }
  if (action === 'mobile-nav') { state.mobileNav = true; root.querySelector('.app-frame')?.classList.add('mobile-nav-open'); return; }
  if (action === 'mobile-close') { state.mobileNav = false; root.querySelector('.app-frame')?.classList.remove('mobile-nav-open'); return; }
  if (action === 'search') { openSearch(); return; }
  if (action === 'new-opportunity') { openOpportunityForm(); return; }
  if (action === 'new-lead') { openLeadForm(); return; }
  if (action === 'opportunity-detail') { openOpportunityDetail(id); return; }
  if (action === 'lead-detail') { openLeadDetail(id); return; }
  if (action === 'edit-opportunity') { const item = data().opportunities.find((row) => row.id === id); closeModal(); openOpportunityForm(item); return; }
  if (action === 'edit-lead') { const item = data().leads.find((row) => row.id === id); closeModal(); openLeadForm(item); return; }
  if (action === 'delete-opportunity') {
    const item = data().opportunities.find((row) => row.id === id);
    openModal('<div class="modal-card confirm-modal"><span class="confirm-icon">' + ico('close', 20) + '</span><h2>Excluir oportunidade?</h2><p>O registro de ' + esc(item?.name || 'cliente') + ' será removido deste navegador.</p><div class="modal-footer"><button class="btn btn-secondary" data-act="opportunity-detail" data-id="' + id + '">Cancelar</button><button class="btn btn-danger" data-act="confirm-delete-opportunity" data-id="' + id + '">Excluir registro</button></div></div>');
    return;
  }
  if (action === 'confirm-delete-opportunity') { const next = data(); next.opportunities = next.opportunities.filter((item) => item.id !== id); persist(next); closeModal(); render(); toast('Oportunidade removida.'); return; }
  if (action === 'delete-lead') {
    const next = data(); next.leads = next.leads.filter((item) => item.id !== id); persist(next); closeModal(); render(); toast('Lead removido.'); return;
  }
  if (action === 'lead-view') { state.leadView = actionTarget.dataset.view; render(); return; }
  if (action === 'lead-sort') {
    const next = data(); const order = { Alta: 0, Média: 1, Baixa: 2 };
    next.leads.sort((a, b) => order[a.priority] - order[b.priority]); persist(next); render(); toast('Leads ordenados por prioridade.'); return;
  }
  if (action === 'draft-message') { const item = data().opportunities.find((row) => row.id === id); if (item) draftModal(item); return; }
  if (action === 'approve-recovery') {
    const next = data(); const item = next.opportunities.find((row) => row.id === id);
    if (item) { item.status = 'Aguardando contato'; item.nextFollowUp = item.nextFollowUp || new Date().toISOString().slice(0, 10); item.history.unshift({ date: new Date().toISOString().slice(0, 10), title: 'Próximo passo aprovado', detail: 'Acompanhamento registrado pelo time.' }); persist(next); recordActivity('Próximo passo aprovado', item.name + ' · ' + item.company, 'recovery'); addNotification('Acompanhamento registrado', item.name + ' · ' + item.company, 'success'); closeModal(); render(); toast('Próximo passo registrado.'); }
    return;
  }
  if (action === 'run-scan') { recordActivity('Leitura de recuperação atualizada', 'Oportunidades demonstrativas reavaliadas.', 'recovery', 'Revenue Recovery Agent'); addNotification('Radar de receita atualizado', 'A leitura demonstrativa foi atualizada.', 'info'); render(); toast('Leitura demonstrativa atualizada.'); return; }
  if (action === 'agent-detail' || action === 'agent-menu') { const agent = data().agents.find((item) => item.id === id); if (agent) agentModal(agent); return; }
  if (action === 'agent-info') { openModal('<div class="modal-card"><div class="modal-head"><div><span class="panel-kicker">COMO FUNCIONA</span><h2>Agentes sob revisão do time.</h2></div><button class="icon-button" data-act="close-modal">' + ico('close', 18) + '</button></div><div class="detail-note"><p>Os agentes listados exibem a estrutura da experiência futura. Nesta versão, métricas e tarefas usam dados simulados; nenhuma chamada a modelos ou ação externa acontece.</p></div><div class="modal-footer"><button class="btn btn-primary" data-act="close-modal">Entendi</button></div></div>'); return; }
  if (action === 'agent-toggle') {
    const next = data(); const agent = next.agents.find((item) => item.id === id);
    if (agent) { agent.status = agent.status.startsWith('Pausado') ? 'Ativo · demonstração' : 'Pausado · demonstração'; persist(next); recordActivity('Estado demonstrativo de agente alterado', agent.name + ' · ' + agent.status, 'opportunity'); closeModal(); render(); toast('Estado demonstrativo atualizado.'); }
    return;
  }
  if (action === 'new-chat') {
    const chats = store.getChats(); chats.push({ id: 'chat-' + Date.now(), title: 'Nova conversa', messages: [] }); store.saveChats(chats); render(); toast('Nova conversa iniciada.'); return;
  }
  if (action === 'select-chat') {
    const chats = store.getChats(); const selected = chats.find((item) => item.id === id);
    if (selected) { chats.splice(chats.indexOf(selected), 1); chats.push(selected); store.saveChats(chats); render(); }
    return;
  }
  if (action === 'suggest-question') {
    const form = document.querySelector('[data-form="chat"] textarea'); if (form) { form.value = actionTarget.dataset.question; form.closest('form').requestSubmit(); }
    return;
  }
  if (action === 'clear-chat') { const chats = store.getChats(); if (chats.length) chats[chats.length - 1].messages = []; store.saveChats(chats); render(); return; }
  if (action === 'attach-file') { toast('Anexo demonstrativo: nenhum arquivo será enviado.', 'info'); return; }
  if (action === 'export-csv' || action === 'activity-export') { exportCSV(); return; }
  if (action === 'generate-report') { toast('Relatório demonstrativo atualizado.'); recordActivity('Relatório demonstrativo gerado', 'Resumo de receita e conversão.', 'report'); return; }
  if (action === 'report-period') { state.reportPeriod = actionTarget.dataset.period; render(); return; }
  if (action === 'report-period-menu') { state.reportPeriod = state.reportPeriod === '30 dias' ? '90 dias' : '30 dias'; render(); return; }
  if (action === 'mark-all-read') { const next = data(); next.notifications = next.notifications.map((item) => ({ ...item, read: true })); persist(next); render(); toast('Notificações marcadas como lidas.'); return; }
  if (action === 'mark-read') { const next = data(); next.notifications = next.notifications.map((item) => item.id === id ? { ...item, read: true } : item); persist(next); render(); return; }
  if (action === 'toggle-theme') { const settings = store.getSettings(); settings.theme = settings.theme === 'dark' ? 'light' : 'dark'; store.saveSettings(settings); render(); return; }
  if (action === 'set-theme') { const settings = store.getSettings(); settings.theme = actionTarget.dataset.theme; store.saveSettings(settings); render(); return; }
  if (action === 'toggle-integration') {
    const settings = store.getSettings(); settings.integrations = settings.integrations || {}; settings.integrations[id] = !settings.integrations[id]; store.saveSettings(settings); render(); toast(settings.integrations[id] ? 'Conector demonstrativo ativado.' : 'Conector demonstrativo desativado.', 'info'); return;
  }
  if (action === 'profile-menu') { profileModal(); return; }
  if (action === 'logout') { store.clearSession(); closeModal(); go('/'); toast('Sessão encerrada.'); return; }
  if (action === 'reset-data') {
    openModal('<div class="modal-card confirm-modal"><span class="confirm-icon">' + ico('rotate', 20) + '</span><h2>Restaurar dados demonstrativos?</h2><p>As oportunidades, leads, notificações e atividades voltarão ao estado inicial.</p><div class="modal-footer"><button class="btn btn-secondary" data-act="close-modal">Cancelar</button><button class="btn btn-primary" data-act="confirm-reset">Restaurar workspace</button></div></div>'); return;
  }
  if (action === 'confirm-reset') { store.resetData(); closeModal(); render(); toast('Dados demonstrativos restaurados.'); return; }
  if (action === 'toggle-password') {
    const input = actionTarget.parentElement.querySelector('input');
    if (input) input.type = input.type === 'password' ? 'text' : 'password';
    return;
  }
  if (action === 'demo-login') {
    const form = document.querySelector('[data-form="login"]');
    if (form) { form.querySelector('[name="username"]').value = brand.demoUser.username; form.querySelector('[name="password"]').value = brand.demoUser.password; form.requestSubmit(); }
    return;
  }
  if (action === 'demo-help') { toast('Acesso demo: TESTE1 / TESTE1', 'info'); return; }
  if (action === 'copy-draft') {
    const text = document.querySelector('.draft-copy')?.value || '';
    navigator.clipboard?.writeText(text).then(() => toast('Texto copiado para a área de transferência.')).catch(() => toast('Selecione e copie o texto do rascunho.', 'info'));
    return;
  }
  if (action === 'users-demo') { toast('Convites serão habilitados quando o backend estiver conectado.', 'info'); return; }
  if (action === 'info-reasons') { toast('Motivos calculados a partir de dados demonstrativos.', 'info'); return; }
  if (action === 'public-menu') { document.querySelector('.public-nav')?.classList.toggle('open'); return; }
}

function handleInput(event) {
  const filterTable = event.target.closest('[data-filter-table]');
  const filterCards = event.target.closest('[data-filter-cards]');
  const filterActivities = event.target.closest('[data-filter-activities]');
  if (filterTable || filterCards || filterActivities) {
    const term = event.target.value.toLowerCase().trim();
    document.querySelectorAll('[data-searchable]').forEach((item) => { item.hidden = !item.dataset.searchable.includes(term); });
  }
  const global = event.target.closest('[data-global-search]');
  if (global) {
    const term = global.value.toLowerCase().trim();
    document.querySelectorAll('.search-result').forEach((item) => { item.hidden = !item.textContent.toLowerCase().includes(term); });
  }
}
function handleChange(event) {
  if (event.target.matches('[data-filter-status]')) {
    const status = event.target.value;
    document.querySelectorAll('.data-table tbody tr').forEach((row) => { row.hidden = Boolean(status) && !row.textContent.includes(status); });
  }
  if (event.target.matches('[data-activity-type]')) {
    const type = event.target.value;
    document.querySelectorAll('.timeline-item').forEach((row) => { row.hidden = Boolean(type) && row.dataset.type !== type; });
  }
  if (event.target.matches('[data-notif-filter]')) {
    const type = event.target.dataset.notifFilter;
    document.querySelectorAll('.notification-row').forEach((row) => { row.hidden = (type === 'unread' && row.dataset.read === 'true') || (type === 'urgent' && row.dataset.notificationType !== 'urgent'); });
  }
}
let draggingLead = null;
function handleDrag(event) {
  const card = event.target.closest('[data-lead-id]');
  const zone = event.target.closest('[data-dropzone]');
  if (event.type === 'dragstart' && card) { draggingLead = card.dataset.leadId; card.classList.add('dragging'); event.dataTransfer.setData('text/plain', draggingLead); }
  if (event.type === 'dragend' && card) { card.classList.remove('dragging'); document.querySelectorAll('.kanban-column').forEach((column) => column.classList.remove('drop-active')); }
  if (event.type === 'dragover' && zone) { event.preventDefault(); zone.classList.add('drop-active'); }
  if (event.type === 'dragleave' && zone && !zone.contains(event.relatedTarget)) zone.classList.remove('drop-active');
  if (event.type === 'drop' && zone) {
    event.preventDefault();
    const id = event.dataTransfer.getData('text/plain') || draggingLead;
    const next = data(); const item = next.leads.find((lead) => lead.id === id);
    if (item && labels.leadStage.includes(zone.dataset.stage)) {
      item.stage = zone.dataset.stage; item.updatedAt = new Date().toISOString().slice(0, 10); persist(next); recordActivity('Lead movido no pipeline', item.name + ' · ' + item.stage, 'lead'); render(); toast('Etapa do lead atualizada.');
    }
  }
}

document.addEventListener('click', handleClick);
document.addEventListener('submit', handleSubmit);
document.addEventListener('input', handleInput);
document.addEventListener('change', handleChange);
document.addEventListener('dragstart', handleDrag);
document.addEventListener('dragend', handleDrag);
document.addEventListener('dragover', handleDrag);
document.addEventListener('dragleave', handleDrag);
document.addEventListener('drop', handleDrag);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && route().startsWith('app')) { event.preventDefault(); openSearch(); }
});
document.addEventListener('click', (event) => {
  if (event.target.id === 'modal-root') closeModal();
});
window.addEventListener('hashchange', () => { if (location.hash.startsWith('#/')) render(); });
window.addEventListener('popstate', render);

if (!location.hash) history.replaceState(null, '', location.pathname + location.search + '#/');
render();

