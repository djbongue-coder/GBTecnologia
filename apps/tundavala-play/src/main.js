import { createClient } from '@supabase/supabase-js';
import './style.css';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const root = document.querySelector('#app');

function renderMessage(title, message) {
  root.innerHTML = `<main class="center"><section class="panel"><div class="logo">TP</div><h1>${title}</h1><p>${message}</p></section></main>`;
}

if (!url || !key) {
  renderMessage('Configuração necessária', 'Defina VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY no ficheiro .env.local. Nunca coloque uma chave secret ou service_role no frontend.');
} else {
  const supabase = createClient(url, key);

  async function showLogin(message = '') {
    root.innerHTML = `
      <main class="center"><section class="panel login">
        <div class="logo">TP</div><p class="eyebrow">ÁREA RESTRITA</p>
        <h1>TUNDAVALA PLAY</h1><p class="muted">Acesso ao painel administrativo</p>
        ${message ? `<div class="notice">${message}</div>` : ''}
        <form id="login-form">
          <label for="email">Email</label>
          <input id="email" type="email" autocomplete="username" value="djbongue@gmail.com" required />
          <label for="password">Palavra-passe</label>
          <input id="password" type="password" autocomplete="current-password" required />
          <button type="submit">Entrar no painel</button>
        </form>
        <p class="foot">Apenas o administrador autorizado pode entrar.</p>
      </section></main>`;
    document.querySelector('#login-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const button = event.currentTarget.querySelector('button');
      button.disabled = true; button.textContent = 'A verificar…';
      const email = document.querySelector('#email').value.trim();
      const password = document.querySelector('#password').value;
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return showLogin('Não foi possível iniciar sessão. Verifique o email e a palavra-passe.');
      await verifyAdmin();
    });
  }

  async function verifyAdmin() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return showLogin('A sessão terminou. Entre novamente.');
    const { data: role, error } = await supabase.rpc('current_app_role');
    if (error || role !== 'admin') {
      await supabase.auth.signOut();
      return showLogin('Esta conta não tem autorização de administrador.');
    }
    await showDashboard(user.email);
  }

  async function showDashboard(email) {
    root.innerHTML = `
      <div class="layout">
        <aside><div class="brand"><div class="logo small">TP</div><div><b>TUNDAVALA PLAY</b><small>Administração</small></div></div>
          <nav><a class="selected" href="#overview">▦ &nbsp; Visão geral</a><a href="#clients">♙ &nbsp; Clientes</a><a href="#resellers">♧ &nbsp; Revendedores</a><a href="#subscriptions">◷ &nbsp; Assinaturas</a><a href="#payments">◇ &nbsp; Pagamentos</a><a href="#devices">▣ &nbsp; Dispositivos</a></nav>
          <button class="secondary" id="logout">Terminar sessão</button>
        </aside>
        <main class="content"><header><div><p class="eyebrow">CENTRO DE CONTROLO</p><h1>Visão geral</h1></div><div class="account"><span class="avatar">GB</span><span><b>Administrador principal</b><small>${email}</small></span></div></header>
          <div class="notice">Painel ligado ao Supabase. Os indicadores abaixo são carregados segundo as permissões da tua conta.</div>
          <section class="stats">
            <article><span>Clientes registados</span><strong id="clients-count">—</strong><small>Perfis na plataforma</small></article>
            <article><span>Assinaturas activas</span><strong id="active-count">—</strong><small>Estado activo</small></article>
            <article><span>Pagamentos confirmados</span><strong id="revenue">—</strong><small>Receita registada em AOA</small></article>
            <article><span>Comissões pendentes</span><strong id="commissions">—</strong><small>Valores por liquidar em AOA</small></article>
          </section>
          <section class="grid">
            <article class="box"><h2>Configuração comercial</h2><div class="line"><span>Plano mensal</span><b>3.500 Kz</b></div><div class="line"><span>Comissão do revendedor</span><b>25%</b></div><div class="line"><span>Comissão por pagamento mensal</span><b>875 Kz</b></div><div class="line"><span>Dispositivos por cliente</span><b>2</b></div></article>
            <article class="box"><h2>Estado da ligação</h2><p class="connected">● Sessão autenticada e papel admin confirmado</p><p class="muted">As operações de escrita e gestão de utilizadores serão implementadas em endpoints protegidos na próxima etapa.</p></article>
          </section>
          <section class="box"><h2>Pagamentos recentes</h2><div class="table-scroll"><table><thead><tr><th>Data</th><th>Valor</th><th>Estado</th></tr></thead><tbody id="payments-list"><tr><td colspan="3">A carregar…</td></tr></tbody></table></div></section>
        </main>
      </div>`;
    document.querySelector('#logout').addEventListener('click', async () => { await supabase.auth.signOut(); showLogin(); });
    await loadMetrics();
  }

  const money = value => new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(value || 0);
  async function loadMetrics() {
    const [profiles, subscriptions, payments, commissions] = await Promise.all([
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
      supabase.from('subscriptions').select('id', { count: 'exact', head: true }).eq('status', 'active'),
      supabase.from('payments').select('amount, created_at, status').eq('status', 'paid').order('created_at', { ascending: false }).limit(8),
      supabase.from('reseller_commissions').select('commission_amount').in('status', ['pending', 'approved'])
    ]);
    document.querySelector('#clients-count').textContent = profiles.error ? '—' : profiles.count ?? 0;
    document.querySelector('#active-count').textContent = subscriptions.error ? '—' : subscriptions.count ?? 0;
    const total = (payments.data || []).reduce((sum, item) => sum + Number(item.amount || 0), 0);
    document.querySelector('#revenue').textContent = payments.error ? '—' : money(total);
    const pending = (commissions.data || []).reduce((sum, item) => sum + Number(item.commission_amount || 0), 0);
    document.querySelector('#commissions').textContent = commissions.error ? '—' : money(pending);
    const tbody = document.querySelector('#payments-list');
    if (payments.error) tbody.innerHTML = '<tr><td colspan="3">Não foi possível carregar pagamentos.</td></tr>';
    else if (!payments.data?.length) tbody.innerHTML = '<tr><td colspan="3">Ainda não existem pagamentos confirmados.</td></tr>';
    else tbody.innerHTML = payments.data.map(p => `<tr><td>${new Date(p.created_at).toLocaleDateString('pt-AO')}</td><td>${money(p.amount)}</td><td><span class="tag">Pago</span></td></tr>`).join('');
  }

  supabase.auth.getSession().then(async ({ data: { session } }) => {
    if (session) await verifyAdmin(); else await showLogin();
  });
  supabase.auth.onAuthStateChange((_event, session) => {
    if (!session) showLogin();
  });
}
