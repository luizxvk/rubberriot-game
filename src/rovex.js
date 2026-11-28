// Ponte com a Rovex. Na Rovex o jogo roda em tryrovex.com/rubber-riot-game/ (mesma origem
// do site), entao o login dela (token no localStorage) vale aqui direto. A pagina da Rovex
// passa a base da API em ?api= e o convite chega como ?sala=.
import { SS } from './ssboot.js';
const qs = new URLSearchParams(location.search);
// site proprio (rubberriot.tryrovex.com): outra origem, entao o jogo guarda a PROPRIA sessao,
// vinda da tela "autorizar app" da Rovex (cofre RUBBER_RIOT, nao derruba o login do site).
export const STANDALONE = !qs.has('api') && (/(^|\.)rubberriot\.tryrovex\.com$/.test(location.hostname) || (import.meta.env.DEV && qs.has('solto'))); // ?solto: testa o site proprio no dev
export const API = STANDALONE ? 'https://api.tryrovex.com/api' : (qs.get('api') || '/api').replace(/\/$/, '');
const OWN = 'rr_token';
if (STANDALONE && location.hash.startsWith('#token=')) {
  try { localStorage.setItem(OWN, decodeURIComponent(location.hash.slice(7))); } catch { /* */ }
  history.replaceState(null, '', location.pathname + location.search);
}
export const AUTH_URL = 'https://tryrovex.com/autorizar-app?app=rubber-riot&callback=' + encodeURIComponent('https://rubberriot.tryrovex.com/');
// guest (31/10): no site proprio da pra jogar sem conta, como guest-NNNN; o save fica so neste aparelho
// (rr_owner = 'guest'). Entrou numa conta: o progresso de guest sobe pra ela (conta com save: fica o maior).
export function guestName() {
  let n = null;
  try { n = localStorage.getItem('rr_guest'); } catch { /* */ }
  if (!n) { n = 'guest-' + String(Math.floor(1000 + Math.random() * 9000)); try { localStorage.setItem('rr_guest', n); } catch { /* */ } }
  return n;
}
export const isGuest = () => STANDALONE && !me;
export function logout() { try { localStorage.removeItem(OWN); } catch { /* */ } }
export const inviteRoom = (qs.get('sala') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || null;
export const inRovex = qs.has('api');
// conta falsa do localhost (08/11, src/devfake.js): so no `npm run dev`, sem login de verdade; ?semconta = visitante.
// Todo uso vem como `import.meta.env.DEV && FAKE`, entao o build de producao corta os desvios e nem leva o devfake.js
const FAKE = import.meta.env.DEV && !qs.has('semconta') && !qs.has('api') && !qs.has('solto') && !(() => { try { return localStorage.getItem('token') || localStorage.getItem(OWN); } catch { return null; } })();
const fk = () => import('./devfake.js');

// servidor multiplayer: dentro do backend da Rovex, no app rovex-games (Fly), em /rubber-riot/ws.
// Jogo solto no dev (vite 5197): o server.js local. Rovex no dev (api relativa): o backend local.
export const MP_URL = qs.get('mp')
  || (location.port === '5197' ? `ws://${location.hostname}:5196`
    : /^https?:/.test(API) ? 'wss://rovex-games.fly.dev/rubber-riot/ws'
      : `ws://${location.hostname}:3000/rubber-riot/ws`);

// meta da comunidade: le o contador da semana e soma os PLAFTs da partida (sem conta tambem conta; sem token vai anonimo)
export async function metaGet() {
  try { const r = await fetch(API + '/games/rubber-riot/meta', { signal: AbortSignal.timeout?.(6000) }); return r.ok ? await r.json() : null; } catch { return null; }
}
export async function metaPost(n) {
  const tk = token();
  try {
    const r = await fetch(API + '/games/rubber-riot/meta', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', ...(tk ? { Authorization: 'Bearer ' + tk } : {}) }, body: JSON.stringify({ n }) });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

export function token() {
  // tela dividida: so a sessao que a pessoa desta tela autorizou pelo QR (nunca a do dono do PC)
  try { return STANDALONE || SS ? localStorage.getItem(OWN) : (localStorage.getItem('token') || sessionStorage.getItem('token') || null); } catch { return null; }
}

async function call(path, opt = {}) {
  const ctrl = new AbortController();
  const to = setTimeout(() => ctrl.abort(), opt.timeout || 8000);
  try {
    const r = await fetch(API + path, {
      method: opt.method || 'GET', keepalive: !!opt.keepalive, signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() },
      body: opt.body ? JSON.stringify(opt.body) : undefined,
    });
    if (r.status === 401 && (STANDALONE || SS)) logout(); // sessao do jogo vencida ou revogada: volta pro "Entrar"
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(to); }
}

// conta logada (null = visitante ou sem rede)
export let me = null;
// so no localhost (10/11, pedido dele): ?semElite mostra o jogo como conta SEM Elite (banner de assinar, itens travados)
const NO_ELITE = import.meta.env.DEV && new URLSearchParams(location.search).has('semElite');
// Elite de teste (16/11, pedido dele): Ajustes > Jogo > 'Elite (teste)', igual ao 'desbloquear tudo'. So no localhost
const eliteTest = () => { if (!import.meta.env.DEV) return null; try { const v = localStorage.getItem('rr_elite_test'); return v === 'on' ? true : v === 'off' ? false : null; } catch { return null; } };
const applyEliteTest = () => { const v = eliteTest(); if (me && v !== null) me.elite = v; };
export function setEliteTest(on) { if (!import.meta.env.DEV) return; try { localStorage.setItem('rr_elite_test', on ? 'on' : 'off'); } catch { /* */ } applyEliteTest(); try { dispatchEvent(new Event('rovex-me')); } catch { /* */ } }
export async function loadMe() {
  if (import.meta.env.DEV && FAKE) { me = (await fk()).fakeMe(); if (NO_ELITE) me.elite = false; applyEliteTest(); try { dispatchEvent(new Event('rovex-me')); } catch { /* */ } loadShop(); return me; }
  if (!token()) return null;
  try {
    const u = await call('/users/me', { timeout: 5000 });
    // elite = assinatura Elite da Rovex ativa (o servidor ja confere a validade)
    me = u && u.id ? { id: String(u.id), name: ((u.displayName || '').trim() || u.name || 'Player').slice(0, 24), elite: !!u.isElite, supporter: !!u.isSupporter, email: typeof u.email === 'string' ? u.email : '', zions: Number.isFinite(u.zions) ? u.zions : null, zionsPoints: Number.isFinite(u.zionsPoints) ? u.zionsPoints : null, vaultPoints: Number.isFinite(u.vaultPoints) ? u.vaultPoints : 0 } : null; // saldo de Zions Points mostrado na loja
  } catch { me = null; }
  if (me && NO_ELITE) me.elite = false;
  applyEliteTest();
  try { dispatchEvent(new Event('rovex-me')); } catch { /* fora do navegador */ } // saldos de Zions na tela atualizam (zbal.js)
  if (me) loadShop(); // o que comprou na Loja + saldos (sem esperar: nao atrasa a entrada)
  return me;
}

export async function friends() {
  const list = await call('/social/friends');
  return (Array.isArray(list) ? list : []).map(f => ({ id: f.id, name: f.displayName || f.name || '?', avatar: f.avatarUrl || '', online: !!f.lastSeenAt && Date.now() - new Date(f.lastSeenAt).getTime() < 5 * 60000 })); // isOnline mente: vale a janela do lastSeenAt
}
// salas de amigos: a rovex-api repassa pela rede interna da Fly (nao acorda a rovex-games dormindo)
export async function friendRooms() {
  if (!token()) return [];
  const j = await call('/games/rubber-riot/salas-amigos', { timeout: 5000 });
  return Array.isArray(j?.salas) ? j.salas : [];
}
// 27/11 b (pedido dele): 'jogando agora' por modo (publico, so numeros; a Rovex guarda 15 s). Falhou = {} (cartao sem numero)
let jogT = 0, jogP = null;
export function playingNow() {
  if (jogP && Date.now() - jogT < 15000) return jogP;
  jogT = Date.now();
  return (jogP = fetch(API + '/games/rubber-riot/jogando', { signal: AbortSignal.timeout(4000) }).then(r => (r.ok ? r.json() : {})).then(j => j?.modos || {}).catch(() => ({})));
}
export const invite = (friendId, room) => call('/games/rubber-riot/invite', { method: 'POST', body: { friendId, room } });
// Loja (03/11): o que a conta comprou (me.rrOwned) e os saldos; comprar desconta Zions Points no servidor da Rovex
export async function loadShop() {
  if (import.meta.env.DEV && FAKE) { const j = await (await fk()).loja(); Object.assign(me, { rrOwned: j.itens, zionsPoints: j.zionsPoints, zions: j.zions }); dispatchEvent(new Event('rovex-me')); return j; }
  if (!token() || !me) return null;
  try {
    const j = await call('/games/rubber-riot/loja', { timeout: 6000 });
    me.rrOwned = Array.isArray(j?.itens) ? j.itens : [];
    if (Number.isFinite(j?.zionsPoints)) me.zionsPoints = j.zionsPoints;
    if (Number.isFinite(j?.zions)) me.zions = j.zions;
    dispatchEvent(new Event('rovex-me'));
    return j;
  } catch { return null; }
}
// seguir a Rovex no Instagram (10/11, pedido dele): clicou e foi pro perfil = 1000 Zions Points, uma vez por conta
// (o Instagram nao deixa conferir quem segue; vale o clique, como ele pediu)
export async function igReward() {
  if (import.meta.env.DEV && FAKE) return fakeApply(await (await fk()).instagram());
  if (!token() || !me) return { code: 'login' };
  try {
    const r = await fetch(API + '/games/rubber-riot/zions/instagram', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: '{}' });
    const j = await r.json().catch(() => ({}));
    if (Number.isFinite(j.zionsPoints)) { me.zionsPoints = j.zionsPoints; dispatchEvent(new Event('rovex-me')); }
    return r.ok ? { ok: true, total: j.total } : { code: j.code || 'erro' };
  } catch { return { code: 'erro' }; }
}
// presente do Elite (10/11): o servidor sorteia 4 variantes do Mercado Negro uma vez por mes de assinatura
export async function elitePresent() {
  if (import.meta.env.DEV && FAKE) { const f = await fk(); return f.elitePresente ? f.elitePresente() : null; }
  if (!token() || !me?.elite) return null;
  try { return await call('/games/rubber-riot/elite-presente', { method: 'POST', body: {}, timeout: 8000 }); } catch { return null; }
}
// resposta da conta falsa: mesmo formato do servidor; atualiza saldo e carteira como as rotas de verdade
const fakeApply = (j) => { if (me && j) { if (j.itens) me.rrOwned = j.itens; if (Number.isFinite(j.zionsPoints)) me.zionsPoints = j.zionsPoints; if (Number.isFinite(j.zions)) me.zions = j.zions; dispatchEvent(new Event('rovex-me')); } return j; };
// devolve { ok } ou { code: 'sem_saldo' | 'ja_tem' | 'login' | 'erro', saldo?, preco? }
export async function buyItem(sku) {
  if (import.meta.env.DEV && FAKE) return fakeApply(await (await fk()).comprar(sku));
  if (!token() || !me) return { code: 'login' };
  try {
    const r = await fetch(API + '/games/rubber-riot/loja/comprar', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: JSON.stringify({ sku }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { code: j.code || 'erro', saldo: j.saldo, preco: j.preco };
    me.rrOwned = j.itens || me.rrOwned; me.zionsPoints = j.zionsPoints; me.zions = j.zions;
    dispatchEvent(new Event('rovex-me'));
    return { ok: true };
  } catch { return { code: 'erro' }; }
}
// ranking da rankeada (05/11): mundial (qualquer um ve) e de amigos (precisa de conta)
export async function rankingBoard(tipo) {
  if (tipo === 'amigos' && (!token() || !me)) return { code: 'login' };
  try {
    const j = await call('/games/rubber-riot/ranking?tipo=' + encodeURIComponent(tipo), { timeout: 8000 });
    if (!j || !Array.isArray(j.lista)) return { code: 'erro' };
    return { lista: j.lista, eu: j.eu || null, meuId: me?.id || null };
  } catch { return { code: 'erro' }; }
}
// resgate do Elite (05/11): sem Zions, entra na conta; quem confere a assinatura e o servidor
export async function redeemItem(sku) {
  if (import.meta.env.DEV && FAKE) return fakeApply(await (await fk()).resgatar(sku));
  if (!token() || !me) return { code: 'login' };
  try {
    const r = await fetch(API + '/games/rubber-riot/loja/resgatar', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: JSON.stringify({ sku }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { code: j.code || 'erro' };
    me.rrOwned = j.itens || me.rrOwned;
    dispatchEvent(new Event('rovex-me'));
    return { ok: true };
  } catch { return { code: 'erro' }; }
}
// presente da remasterizacao (07/11, pedido dele): 1000 Zions Points uma vez por conta; valor e trava no servidor (rota /zions/presente)
export async function claimGift() {
  if (import.meta.env.DEV && FAKE) return fakeApply(await (await fk()).presente());
  if (!token() || !me) return { code: 'login' };
  try {
    const r = await fetch(API + '/games/rubber-riot/zions/presente', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: '{}' });
    const j = await r.json().catch(() => ({}));
    if (Number.isFinite(j.zionsPoints)) { me.zionsPoints = j.zionsPoints; me.zions = j.zions; dispatchEvent(new Event('rovex-me')); }
    if (r.status === 409) return { code: 'ja_resgatou' };
    if (!r.ok) return { code: 'erro' };
    return { ok: true, total: j.total };
  } catch { return { code: 'erro' }; }
}
// fim de partida: conta o que aconteceu; quem decide o valor e deposita e o servidor (zpCredit em shared/shop.js)
// Desafio Elite (09/11): progresso e pulso de 1 minuto em partida; quem conta e o servidor
export async function eliteDesafio() {
  if (!token() || !me || (import.meta.env.DEV && FAKE)) return null;
  try { const r = await fetch(API + '/games/rubber-riot/elite-desafio', { headers: { Authorization: 'Bearer ' + token() } }); return r.ok ? await r.json() : null; } catch { return null; }
}
export async function elitePulso() {
  if (!token() || !me || (import.meta.env.DEV && FAKE)) return null;
  try { const r = await fetch(API + '/games/rubber-riot/elite-desafio/pulso', { method: 'POST', headers: { Authorization: 'Bearer ' + token() } }); return r.ok ? await r.json() : null; } catch { return null; }
}
export async function claimZions(won, ch) {
  if (import.meta.env.DEV && FAKE) return fakeApply(await (await fk()).partida(won, ch));
  if (!token() || !me) return { code: 'login' };
  try {
    const r = await fetch(API + '/games/rubber-riot/zions/partida', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: JSON.stringify({ won, ch }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { code: 'erro' };
    me.zionsPoints = j.zionsPoints; me.zions = j.zions;
    dispatchEvent(new Event('rovex-me'));
    return j;
  } catch { return { code: 'erro' }; }
}
// convites que chegaram pra mim (o sininho da Rovex nao aparece com o jogo aberto)
export async function invites() {
  if (!token()) return [];
  const j = await call('/games/rubber-riot/convites', { timeout: 5000 });
  return Array.isArray(j?.convites) ? j.convites : [];
}
export const inviteSeen = (id) => call('/games/rubber-riot/convites/' + encodeURIComponent(id) + '/lido', { method: 'POST' }).catch(() => {});

// apoio do jogo (04/11): a mesma sessao de pagamento do apoio do feed da Rovex; devolve a URL da Stripe
export async function supportCheckout(amount) {
  const j = await call('/payment/stripe/support/create-session', { method: 'POST', body: { amount }, timeout: 12000 });
  return j?.url || null;
}

// pacote de Zions Points: no site proprio o Stripe volta pro jogo; dentro da Rovex, pra Rovex
export async function zionsCheckout(zions) {
  const j = await call('/payment/stripe/zions/create-session', { method: 'POST', body: { zions, type: 'points', from: STANDALONE ? 'rr' : undefined }, timeout: 12000 });
  return j?.url || null;
}

// pacote do Rovex Vault (05/11, pedido dele): o marco de 100 Vault Points (4.000 ZP; 8.000 com Elite). Quem confere o marco, o Elite e o preco e o servidor
export async function vaultCheckout(tierId) {
  const j = await call('/vault/purchase', { method: 'POST', body: { tierId }, timeout: 12000 });
  return j?.paymentUrl || null;
}

// ---------- save na conta ----------
// a conta manda: logou, o save dela entra no lugar do local. Conta sem save herda o
// progresso local, a nao ser que ele seja de OUTRA conta deste navegador.
const KEYS = ['rr_progress_v1', 'rr_loadouts_v1', 'rr_variants_v1', 'rr_challenges_v1', 'rr_settings', 'rr_lang', 'rr_look_v1', 'rr_figs_v1']; // 26/11: Figurinhas
const OWNER = 'rr_owner';
const GUEST_MIG = 'rr_guest_mig'; // 16/11: save do guest esperando o servidor aceitar a migracao
const ls = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* */ } },
  del: (k) => { try { localStorage.removeItem(k); } catch { /* */ } },
};

// desafio ganho nao volta atras (04/11, Nyx viu o banner do akimbo e nao levou): a gravacao sai no maximo a cada 30 s, entao quem
// fecha o jogo logo depois do desbloqueio fica com a nuvem atrasada, e o login seguinte apagava o que estava neste aparelho. Mesma
// conta: vale o maior progresso de cada desafio e toda variante ganha. Devolve o JSON novo, ou null se a nuvem ja esta em dia.
export function keepEarned(localRaw, cloudRaw) {
  const J = (x) => { try { return JSON.parse(x) || {}; } catch { return {}; } };
  const a = J(localRaw), b = J(cloudRaw); let changed = false;
  for (const [k, v] of Object.entries(a.career || {})) if (v > ((b.career ||= {})[k] || 0)) { b.career[k] = v; changed = true; }
  for (const [k, v] of Object.entries(a.bps || {})) if (v && !(b.bps ||= {})[k]) { b.bps[k] = v; changed = true; }
  // 27/11: desafio de camuflagem por arma (degrau i e progresso p): fica o mais adiantado
  for (const [k, v] of Object.entries(a.cg || {})) { const w = (b.cg ||= {})[k]; if (v && (!w || v.i > w.i || (v.i === w.i && v.p > w.p))) { b.cg[k] = v; changed = true; } }
  return changed ? JSON.stringify(b) : null;
}

export async function pullSave() {
  if (import.meta.env.DEV && FAKE) { await loadMe(); return; } // conta falsa: joga com o save deste navegador
  if (!(await loadMe())) {
    // sem conta no site proprio = guest: save local de outra conta deste navegador nao vira do guest
    // (a conta continua salva na nuvem e volta quando ela entrar)
    if (STANDALONE) { const owner = ls.get(OWNER); if (owner && owner !== 'guest') for (const k of KEYS) ls.del(k); ls.set(OWNER, 'guest'); }
    return;
  }
  try {
    const r = await call('/games/rubber-riot/save', { timeout: 5000 });
    const owner = ls.get(OWNER), wasGuest = owner === 'guest';
    const xpOf = (raw) => { try { return JSON.parse(raw)?.xp || 0; } catch { return 0; } };
    if (r && r.data) {
      // guest que acabou de entrar: se jogou mais como guest do que a conta tem, o dele vale e sobe
      // 16/11 (pedido dele): a subida do guest vai marcada (rr_guest_mig) ate o servidor aceitar; ele da folga pelas
      // partidas jogadas como guest (uma vez por conta), senao o teto anti-trapaca cortava o XP de conta nova
      if (wasGuest && xpOf(ls.get('rr_progress_v1')) > xpOf(r.data.rr_progress_v1)) { ls.set(GUEST_MIG, '1'); pushSave(); }
      else if (wasGuest) {
        // conta ja tem mais que o guest: fica a da conta, mas os desafios ganhos como guest entram junto
        const earned = typeof r.data.rr_challenges_v1 === 'string' ? keepEarned(ls.get('rr_challenges_v1'), r.data.rr_challenges_v1) : null;
        for (const k of KEYS) if (typeof r.data[k] === 'string') ls.set(k, r.data[k]); else if (k !== 'rr_challenges_v1') ls.del(k);
        if (earned) { ls.set('rr_challenges_v1', earned); pushSoon(); }
      } else {
        // variantes (02/11): conta que ainda nao tem as variantes na nuvem (gravadas antes da chave existir) nao apaga as
        // deste aparelho; elas sobem na proxima gravacao
        const keepVar = typeof r.data.rr_variants_v1 !== 'string' && owner === me.id && ls.get('rr_variants_v1');
        const earned = owner === me.id && typeof r.data.rr_challenges_v1 === 'string' ? keepEarned(ls.get('rr_challenges_v1'), r.data.rr_challenges_v1) : null;
        for (const k of KEYS) if (typeof r.data[k] === 'string') ls.set(k, r.data[k]); else if (!(k === 'rr_variants_v1' && keepVar)) ls.del(k);
        if (earned) ls.set('rr_challenges_v1', earned);
        if (keepVar || earned) pushSoon();
      }
    } else {
      if (owner && owner !== me.id && !wasGuest) for (const k of KEYS) ls.del(k);
      ls.set(OWNER, me.id);
      if (wasGuest) ls.set(GUEST_MIG, '1'); // conta nova herdando o guest (ver acima)
      pushSave();
    }
    ls.set(OWNER, me.id);
  } catch { /* sem rede: joga com o local e sobe depois */ }
}

// no maximo 1 gravacao a cada 30 s: com muita gente jogando, salvar a cada abate enchia o banco
// de escrita. O que mudar no meio entra na proxima; fechar a aba grava na hora (pagehide).
const GAP = 30000;
let timer = 0, lastPush = 0, lastBody = '';
export function pushSoon() {
  if (!me || timer || (import.meta.env.DEV && FAKE)) return;
  timer = setTimeout(pushSave, Math.max(3000, lastPush + GAP - Date.now()));
}
export function pushSave(keepalive = false) {
  if (!me || (import.meta.env.DEV && FAKE)) return;
  clearTimeout(timer); timer = 0;
  const data = {};
  for (const k of KEYS) { const v = ls.get(k); if (v != null) data[k] = v; }
  const body = JSON.stringify(data);
  if (body === lastBody) return; // nada mudou desde a ultima gravacao
  lastPush = Date.now();
  const guest = ls.get(GUEST_MIG) === '1';
  call('/games/rubber-riot/save', { method: 'PUT', body: guest ? { data, guest: true } : { data }, keepalive }).then(() => { lastBody = body; if (guest) ls.del(GUEST_MIG); }).catch(() => {});
}
addEventListener('pagehide', () => { if (timer) pushSave(true); });

// ---------- uma conta, um aparelho (02/11) ----------
// o jogo logado avisa a cada 60 s "estou jogando neste aparelho"; outro aparelho ativo nos ultimos 90 s = { outro: true }.
// tomar = Contestar: este aparelho passa a ser o da conta (o outro recebe o aviso no proximo toque)
function deviceId() {
  let d = ls.get('rr_dev');
  if (!d || d.length < 8) { d = Array.from(crypto.getRandomValues(new Uint8Array(9)), x => x.toString(36).padStart(2, '0')).join('').slice(0, 16); ls.set('rr_dev', d); }
  return d;
}
export async function sessionPing(tomar = false) {
  if (!me || (import.meta.env.DEV && FAKE)) return { ok: true };
  try { return await call('/games/rubber-riot/sessao', { method: 'POST', body: { dev: deviceId(), tomar }, timeout: 6000 }); } catch { return { ok: true }; } // sem rede/servidor antigo: nao trava ninguem
}
export function sessionEnd() { if (me) call('/games/rubber-riot/sessao', { method: 'POST', body: { dev: deviceId(), sair: true }, keepalive: true }).catch(() => {}); }
// recuperar senha: o mesmo fluxo da Rovex (e-mail com o link de troca)
export async function requestReset() {
  if (!me?.email) return false;
  try { const r = await fetch(API + '/auth/request-reset', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: me.email }) }); return r.ok; } catch { return false; }
}
addEventListener('pagehide', () => sessionEnd()); // fechou: libera a conta pro outro aparelho na hora
// Mercado Negro (08/11): vitrine, pecas e compra/bau. Preco, sorteio e posse sao do servidor; aqui so pede e mostra
const bmPost = async (rota, body) => {
  if (import.meta.env.DEV && FAKE) { const F = await fk(); return fakeApply(rota === '/bau' ? await F.mercadoBau() : await F.mercadoComprar(body?.id)); }
  if (!token() || !me) return { code: 'login' };
  try {
    const r = await fetch(API + '/games/rubber-riot/mercado' + rota, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: JSON.stringify(body || {}) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return { code: j.code || 'erro', saldo: j.saldo, preco: j.preco };
    if (j.itens) me.rrOwned = j.itens; if (Number.isFinite(j.zionsPoints)) me.zionsPoints = j.zionsPoints; if (Number.isFinite(j.zions)) me.zions = j.zions;
    dispatchEvent(new Event('rovex-me'));
    return { ok: true, ...j };
  } catch { return { code: 'erro' }; }
};
export async function bmLoad() {
  if (import.meta.env.DEV && FAKE) return fakeApply(await (await fk()).mercado());
  if (!token() || !me) return { code: 'login' };
  try { const j = await call('/games/rubber-riot/mercado', { timeout: 7000 }); if (j?.itens) me.rrOwned = j.itens; if (Number.isFinite(j?.zionsPoints)) me.zionsPoints = j.zionsPoints; dispatchEvent(new Event('rovex-me')); return j || { code: 'erro' }; } catch { return { code: 'erro' }; }
}
export const bmBuy = (id) => bmPost('/comprar', { id });
export const bmChest = () => bmPost('/bau');

// ---------- Divisoes (16/11, pedido dele) ----------
// painel: ranking mensal, rankeada de divisoes, duelo da semana e os melhores. Entrar: manda as 6 respostas, o servidor enquadra
export async function divLoad() {
  if (import.meta.env.DEV && FAKE) { // so no localhost: placar de exemplo pra ver a tela
    const D = await import('../shared/divisions.js'), r = (k) => Object.fromEntries(D.DIVISIONS.map((d, i) => [d.id, Math.round(((i * 37 + k * 11) % 97) * 41 + 120)]));
    let mine = null; try { mine = JSON.parse(localStorage.getItem('rr_div') || 'null'); } catch { /* */ }
    return { mes: D.divMonth(), semana: D.divWeek(), minha: mine, trocaEm: mine ? mine.at + 30 * 864e5 : 0, mensal: r(1), rankeada: r(2), duelo: { pares: D.divDuels(), pts: r(3) }, dueloAnt: { pares: D.divDuels(D.divWeek(Date.now() - 7 * 864e5)), pts: r(4) },
      melhores: Object.fromEntries(D.DIVISIONS.map(d => [d.id, ['luizxvk', 'THILASCO', 'Tangerino', 'NYX Maria Garcia', 'Visitante3679'].map((n, i) => ({ nome: n, pts: 900 - i * 140, eu: i === 0 }))])) };
  }
  if (!token() || !me) return { code: 'login' };
  // hotfix 16/11: uma falha (rede piscando, servidor trocando de maquina no deploy) tenta de novo antes de mostrar o erro
  for (let i = 0; i < 2; i++) { try { return await call('/games/rubber-riot/divisoes', { timeout: i ? 10000 : 7000 }); } catch { if (i) return { code: 'erro' }; await new Promise(r => setTimeout(r, 1200)); } }
}
export async function divJoin(respostas) {
  if (import.meta.env.DEV && FAKE) { const D = await import('../shared/divisions.js'), id = D.assignDivision(respostas, 'dev'); let was = null; try { was = JSON.parse(localStorage.getItem('rr_div') || 'null')?.id; } catch { /* */ } if (was && was !== id) { if ((me?.zionsPoints ?? 0) < D.DIV_DESERT_ZP) return { code: 'sem_saldo', preco: D.DIV_DESERT_ZP }; me.zionsPoints -= D.DIV_DESERT_ZP; dispatchEvent(new Event('rovex-me')); } return { ok: true, id, same: was === id }; } // local: desertor cobra do saldo falso
  if (!token() || !me) return { code: 'login' };
  try {
    const r = await fetch(API + '/games/rubber-riot/divisao', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: JSON.stringify({ respostas }) });
    const j = await r.json().catch(() => ({}));
    return r.ok ? j : { code: j.code || 'erro', ate: j.ate };
  } catch { return { code: 'erro' }; }
}
