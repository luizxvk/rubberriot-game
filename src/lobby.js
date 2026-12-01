// Lobby antes da partida (o mapa gira atras) e a tela de carregamento com dicas.
import { rotFilter, rotLeft, rotResting, weeklyModes, weekendModes, isWeekend } from '../shared/rotation.js'; // 25/11: rotacao semanal de mapas
import { divChip } from './divview.js'; // divisoes (16/11)
import { t, modeName, modeDesc, eliteTag } from './i18n.js';
import { badgeSvg } from './rank.js';
import { audio } from './audio.js';
import * as rovex from './rovex.js';
import { TEAM_MAX, TEAM_MAX_BLITZ, MODES, BR } from '../shared/weapons.js';
import { LIMIT_MODES, TIME_MODES, MAP_IDS, RANKED_MODES } from '../shared/core.js';
import { HEIST_ONLY, PVE_ONLY, BIG_OBJ_ONLY, BIG_OBJ_MODES, mapAllows, mapFitsMode, SMUGGLE_MAPS, TRAIN_MAPS, DEV_MAPS } from '../shared/map.js';
import { HEIST_MAPS } from '../shared/heist.js';
import { BLITZ_BASE, BLITZ_MAPS, SOON_MODES } from '../shared/weapons.js';
import { currentEvent } from '../shared/events.js';
import { modeSvg } from './modeicons.js';
import { natalOn } from './lookglb.js';
import { NATAL_MAPS } from './world.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TIPS = 18; // 25/11: +6 dicas das novidades
// categorias da tela de modos (03/11, pedido dele): ordem das abas e dos cartoes dentro de cada uma
const MODE_CATS = [
  ['especial', ['pnb', 'bhop']], // 27/11 b (pedido dele): Preto no Branco = UM cartao; a variante escolhe na linha 'Variante' da partida // 25/11 (pedido dele): playlist Hardcore (P&B, XP em dobro) + Pulo do Gato (XP em dobro)
  ['blitz', ['blitz', 'blitz_ctf', 'blitz_dom']], // 25/11 (pedido dele): categoria propria
  ['casual', ['tdm', 'ffa', 'gungame', 'infect']],
  ['competitivo', ['escort', 'heist', 'trem', 'smuggle', 'ctf', 'dom', 'bomb']],
  ['br', ['br', 'bounce', 'duo']],
  ['pve', ['galinheiro']], // 27/11 (pedido dele): so o Galinheiro no PvE (Rascunho e Arte-Final sairam da lista)
];
// Preto no Branco (27/11 b): as 4 variantes viram uma linha da partida; o nome de cada uma e o do modo base
// 27/11 b: fotos de Natal (neve, pisca-pisca) dos mapas que viram de neve em dezembro (tools/fotos-*.mjs com NATAL=1)
const photoDir = (id) => natalOn() && NATAL_MAPS.includes(id) ? 'maps/natal/' : 'maps/';
export const PNB_V = ['pnb', 'pnb_ffa', 'pnb_ctf', 'pnb_dom'];
const PNB_BASE = { pnb: 'tdm', pnb_ffa: 'ffa', pnb_ctf: 'ctf', pnb_dom: 'dom' };
// selo do rodizio embaixo do nome (o do canto sobrepunha): especial da semana ou do fim de semana
const rotPillOf = (k) => weeklyModes().includes(k) ? `<i class="blitz-pill rot-pill">${esc(t('rotPill'))}</i>` : (k === 'pnb' ? PNB_V.some(v => weekendModes().includes(v)) : weekendModes().includes(k)) && isWeekend() ? `<i class="blitz-pill rot-pill wk">${esc(t('rotPillWk'))}</i>` : '';
const HOT_MODES = ['ctf']; // selo "HOT" no cartao

// linhas de opcao da partida: as mesmas no lobby e no "Alterar partida" (matchvote.js)
export function cfgRows(c, mapNow = c.map) {
    const raw = c.mode === 'duo' ? 'br' : c.mode, br = raw === 'br' || raw === 'bounce', night = raw === 'borroes' || raw === 'arte' || raw === 'galinheiro', bh = raw === 'bhop'; // 19/11: Pulo do Gato sem bot (sem linha de jogadores/dificuldade)
    const mins = (s) => t('cfgMin', { n: Math.round(s / 60) });
    const pnb = PNB_V.includes(raw);
    const limits = [0, ...[0.5, 0.75, 1.5, 2, 3].map(k => Math.max(1, Math.round(c.defLimit * k / (c.defLimit >= 20 ? 5 : 1)) * (c.defLimit >= 20 ? 5 : 1)))].filter((v, i, a) => a.indexOf(v) === i).sort((x, y) => x - y);
    return [
      ['mode', Object.keys(MODES).filter(k => !SOON_MODES.includes(k)), c.mode, (v) => modeName(v)],
      ...(pnb ? [['pnbv', PNB_V, raw, (v) => modeName(PNB_BASE[v])]] : []), // 27/11 b: variante do Preto no Branco
      ['map', br ? ['ilha'] : night ? ['tinteiro'] : raw === 'escort' ? ['auto', 'bonde', 'apito', 'cortejo'] : raw === 'heist' ? ['auto', ...HEIST_MAPS] : raw === 'smuggle' ? ['auto', ...SMUGGLE_MAPS] : raw === 'trem' ? ['auto', ...TRAIN_MAPS] /* 26/11 (pedido dele J5): Roubo ao Trem escolhe o mapa */ : BLITZ_BASE[raw] ? ['auto', ...BLITZ_MAPS.filter(x => !BIG_OBJ_ONLY.includes(x) || BIG_OBJ_MODES.includes(BLITZ_BASE[raw]))] : ['auto', ...rotFilter(MAP_IDS.filter(x => mapFitsMode(x, MODES[raw]?.base || raw))), ...(import.meta.env.DEV ? DEV_MAPS : [])] /* 25/11: rotacao da semana. 27/11: laboratorio so no dev */, br ? 'ilha' : raw === 'heist' ? (HEIST_MAPS.includes(c.map) ? c.map : 'auto') : raw === 'trem' ? (TRAIN_MAPS.includes(c.map) ? c.map : 'auto') : raw === 'smuggle' ? (SMUGGLE_MAPS.includes(c.map) ? c.map : 'auto') /* 13/11: marcava o Cais mesmo com o Trapiche escolhido */ : raw === 'escort' ? (['bonde', 'apito', 'cortejo'].includes(c.map) ? c.map : 'auto') : c.map, (v) => v === 'auto' ? `${esc(t('map_' + mapNow))} <small>${esc(t('cfgAutoTag'))}</small>` : esc(t('map_' + v)), true],
      // battle royale (os 3): sempre BR.field na ilha, travado (bots saem conforme entra gente)
      // horario (07/11, pedido dele): Roubo ao Cofre de dia ou de noite
      ...(!night && raw !== 'infect' ? [['tod', ['dyn', 'day', 'night'], c.tod || 'dyn', (v) => t(v === 'night' ? 'todNight' : v === 'dyn' ? 'todDyn' : 'todDay')]] : []), // 26/11 noite: Dinamico (padrao); Infectado e sempre noite
      ...(bh ? [] : [br ? ['players', [BR.field], BR.field, (v) => String(v)] : ['players', Array.from({ length: (c.cap || 16) - 1 }, (_, i) => i + 2), c.bots + 1, (v) => String(v)]]), // blitz: ate 24
      ...(LIMIT_MODES.includes(raw) ? [['limit', limits, c.limit || 0, (v) => v ? String(v) : t('cfgDef', { n: c.defLimit })]] : []),
      // Arte-Final: onda que vence a noite (10 a 50)
      ...(raw === 'arte' ? [['wave', [10, 15, 20, 25, 30, 40, 50], Math.max(10, Math.min(50, c.limit || MODES.arte.limit)), (v) => String(v)]] : []),
      ...(TIME_MODES.includes(raw) ? [['time', [0, 300, 600, 900, 1200, 1800], c.time || 0, (v) => v ? mins(v) : t('cfgDef', { n: mins(c.defTime) })]] : []),
      ...(bh ? [] : [['difficulty', [0.7, 1, 1.35], c.difficulty, (v) => t(v < 0.9 ? 'easy' : v > 1.2 ? 'hard' : 'mid')]]),
      // rankeada na sala de amigos (02/11): linha SEMPRE a vista; nos modos sem rankeada fica travada e diz onde vale
      RANKED_MODES.includes(raw) ? ['ranked', [false, true], !!c.ranked, (v) => t(v ? 'cfgRkOn' : 'cfgRkOff')] : ['ranked', [false], false, () => t('cfgRkNo')],
      // evento de fim de semana: o host liga/desliga (so aparece quando tem evento no ar ou a sala ja esta nele)
      ...((currentEvent() || c.mut) && !night ? [['mut', ['', currentEvent() || c.mut], c.mut || '', (v) => v ? t('ev_' + v) : t('evOff')]] : []),
    ];
}

export class Lobby {
  constructor({ onReady, onLeave, onStart, onTeam, onCfg, onKick, onGiveHost }) {
    this.onKick = onKick; this.onGiveHost = onGiveHost;
    this.onCfg = onCfg; this.cfgPrev = null;
    $('lbModesClose').onclick = () => this.closeModes();
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('lbModes').hidden) this.closeModes(); });
    $('lbVer').textContent = 'Rubber Riot v' + (typeof __APP_VERSION__ === 'string' ? __APP_VERSION__ : 'dev'); // versao: so aqui no lobby
    this.ready = false;
    this.isHost = false;
    this.lastCount = -1;
    this.okIds = new Set();
    // host solta a contagem; os outros so marcam pronto
    $('lbReady').onclick = () => {
      if (this.isHost) { if (!this.counting) { audio.play('ui_click', { ui: true }); onStart(); } return; }
      this.tapT = performance.now(); this.setReady(!this.ready); onReady(this.ready);
    };
    $('lbLeave').onclick = () => { this.closeFriends(); onLeave(); };
    // celular deitado (10/11, pedido dele): o Elenco fica fechado num botao; tocar abre por cima, tocar fora fecha
    $('lbCastBtn').onclick = (e) => { e.stopPropagation(); this.cast(!$('lobby').classList.contains('cast-open')); };
    addEventListener('pointerdown', (e) => { if ($('lobby').classList.contains('cast-open') && !e.target.closest('#lbBill, #lbCastBtn')) this.cast(false); }, true);
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('lobby').classList.contains('cast-open')) this.cast(false); });
    $('lbCopy').onclick = async () => {
      try { await navigator.clipboard.writeText($('lbRoomCode').textContent); } catch { /* sem clipboard */ }
      audio.play('ui_click', { ui: true });
      $('lbStatus').textContent = t('copied');
    };
    $('lbInvite').onclick = () => (this.friendsOpen ? this.closeFriends() : this.openFriends());
    $('lbFriendsClose').onclick = () => this.closeFriends();
    // bomba: tocar num lado manda pro servidor e fecha; "Trocar lado" abre de novo
    for (const b of $('lbSide').querySelectorAll('[data-side]')) b.onclick = () => {
      audio.play('ui_click', { ui: true });
      this.sideOpen = false; $('lbSide').hidden = true;
      onTeam(b.dataset.side);
    };
    // trocar time direto (01/11, pedido dele): sem popup, vai pro outro lado se tiver vaga
    $('lbSwap').onclick = () => {
      this.closeFriends(); audio.play('ui_click', { ui: true });
      const m = this.lastMsg, me = m?.players.find(p => p.id === this.myId); if (!me) return;
      const to = me.team === 'red' ? 'blue' : 'red', n = m.players.filter(p => !p.bot && p.id !== this.myId && p.team === to).length;
      if (n < (m.blitz ? TEAM_MAX_BLITZ : TEAM_MAX)) onTeam(to);
    };
  }

  // sala com codigo (multiplayer): mostra o codigo e libera o convite
  setRoom(code, canInvite) {
    $('lbRoom').hidden = !code;
    $('lbRoomCode').textContent = code || '';
    $('lbInvite').hidden = !(code && canInvite);
  }

  // amigos da conta Rovex; o convite vira notificacao na Rovex com o link da sala
  async openFriends() {
    this.friendsOpen = true;
    const ul = $('lbFriendList');
    $('lbFriends').hidden = false;
    $('lbInvite').setAttribute('aria-expanded', 'true');
    ul.innerHTML = `<li class="lf-msg">${t('inviteLoading')}</li>`;
    let list;
    try { list = await rovex.friends(); } catch { ul.innerHTML = `<li class="lf-msg">${t('inviteErr')}</li>`; return; }
    if (!list.length) { ul.innerHTML = `<li class="lf-msg">${t('inviteNone')}</li>`; return; }
    list.sort((a, b) => (b.online - a.online) || a.name.localeCompare(b.name));
    ul.innerHTML = list.map(f => `<li><span class="lf-av">${f.avatar ? `<img alt="" src="${esc(f.avatar)}">` : esc(f.name.slice(0, 1))}</span><span class="lf-nm">${esc(f.name)}${f.online ? `<small>${t('online')}</small>` : ''}</span><button data-f="${esc(f.id)}">${t('inviteBtn')}</button></li>`).join('');
    ul.querySelectorAll('[data-f]').forEach(b => b.onclick = async () => {
      b.disabled = true;
      try { await rovex.invite(b.dataset.f, $('lbRoomCode').textContent); b.textContent = t('inviteSent'); b.classList.add('sent'); audio.play('ui_click', { ui: true }); }
      catch { b.disabled = false; audio.play('empty', { ui: true }); }
    });
  }
  closeFriends() {
    this.friendsOpen = false;
    $('lbFriends').hidden = true;
    $('lbInvite').setAttribute('aria-expanded', 'false');
  }

  show() {
    this.isHost = false; this.counting = false;
    this.setReady(false);
    this.lastCount = -1;
    this.okIds.clear();
    this.cfgPrev = null; this.cfgSig = null; this.hostSeen = null; this.hostNote = null;
    this.sideOpen = false; // o popup de time nao abre mais (01/11): o Trocar time do elenco troca direto
    $('lbLeader').hidden = true;
    $('lobby').hidden = false;
  }
  cast(on) {
    audio.play(on ? 'ui_click' : 'ui_back', { ui: true });
    const L = $('lobby'); clearTimeout(this.castT); $('lbCastBtn').setAttribute('aria-expanded', String(on));
    if (on) { L.classList.remove('cast-closing'); L.classList.add('cast-open'); }
    else if (L.classList.contains('cast-open')) { L.classList.remove('cast-open'); L.classList.add('cast-closing'); this.castT = setTimeout(() => L.classList.remove('cast-closing'), 190); } // fecha encolhendo pro botao
  }
  hide() { $('lobby').classList.remove('cast-open'); this.closeFriends(); this.closeModes(); $('lbSide').hidden = true; $('lobby').hidden = true; }
  get open() { return !$('lobby').hidden; }

  setReady(v) {
    this.ready = v;
    const b = $('lbReady');
    b.setAttribute('aria-pressed', String(v));
    b.textContent = this.isHost ? (this.waitN ? t('lbWaitReady', { n: this.waitN }) : t('lbStart')) : t(v ? 'lbUnready' : 'lbReady');
    if (v) audio.play('ui_click', { ui: true });
  }

  // plantar a bomba: popup com os dois lados e quanta gente tem em cada; lado cheio some
  renderSide(m, myId) {
    // todo modo de time deixa trocar de lado (infectado sorteia; dupla e BR montam as duplas)
    const pick = m.phase === 'lobby' && MODES[m.mode]?.teams && m.mode !== 'infect' && m.mode !== 'br' && !m.duo;
    const bomb = m.mode === 'bomb';
    $('lbSwap').hidden = !pick;
    $('lbSwap').querySelector('span').textContent = t(bomb ? 'sideSwap' : 'teamSwap');
    const on = pick && this.sideOpen;
    $('lbSide').hidden = !on;
    if (!on) return;
    $('lbSideTitle').textContent = t(bomb ? 'sideTitle' : 'teamTitle');
    $('lbSide').querySelector('.lb-side-note').hidden = !bomb; // troca de lado no intervalo e so da bomba
    const side = $('lbSide');
    side.querySelector('[data-side="red"] b').textContent = t(bomb ? 'sideAtk' : 'h_red');
    side.querySelector('[data-side="red"] small').textContent = t(bomb ? 'sideAtkTip' : 'teamRedTip');
    side.querySelector('[data-side="blue"] b').textContent = t(bomb ? 'sideDef' : 'h_blue');
    side.querySelector('[data-side="blue"] small').textContent = t(bomb ? 'sideDefTip' : 'teamBlueTip');
    for (const b of side.querySelectorAll('[data-side]')) b.setAttribute('aria-pressed', String(m.players.find(p => p.id === myId)?.team === b.dataset.side));
    const n = { red: 0, blue: 0 };
    for (const p of m.players) if (!p.bot && p.id !== myId && p.team in n) n[p.team]++;
    for (const b of $('lbSide').querySelectorAll('[data-side]')) {
      const k = b.dataset.side;
      const max = m.blitz ? TEAM_MAX_BLITZ : TEAM_MAX; // blitz: 12 por lado
      b.hidden = n[k] >= max;
      b.querySelector('.n').textContent = t('sideCount', { n: n[k], max });
    }
  }

  // popup de modos (so o host): abas por categoria (03/11 pedido dele) e cartoes; tocar num cartao troca o modo
  openModes(c) {
    const g = $('lbModesGrid'), tabs = $('lbModesTabs');
    const catOf = (k) => MODE_CATS.find(([, list]) => list.includes(k))?.[0] || 'casual';
    let cur = catOf(c.mode);
    const show = (cat) => {
      cur = cat;
      for (const b of tabs.querySelectorAll('[data-cat]')) { const on = b.dataset.cat === cat; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }
      $('lbModes').dataset.cat = cat;
      $('lbModesSub').textContent = t('mcatd_' + cat);
      const list = MODE_CATS.find(([k]) => k === cat)[1].filter(k => MODES[k]);
      g.innerHTML = list.map(k => `<button role="radio" aria-checked="${k === c.mode || (k === 'pnb' && PNB_V.includes(c.mode))}" data-m="${k}"${SOON_MODES.includes(k) ? ' class="soon" aria-disabled="true"' : ''}>${SOON_MODES.includes(k) ? `<i class="soon-pill">${esc(t('soonPill'))}</i>` : ''}${HOT_MODES.includes(k) ? `<i class="hot-pill">${esc(t('hotPill'))}</i>` : ''}<span class="md-head"><svg class="md-ico" viewBox="0 0 48 48" aria-hidden="true">${modeSvg(k)}</svg><span class="md-t"><b>${esc(modeName(k))}</b><em>${t(MODES[k].teams ? 'teams' : 'solo')}</em></span></span>${BLITZ_BASE[k] ? `<i class="blitz-pill">${esc(t('blitzPill'))}</i>` : ''}${rotPillOf(k)}<small class="md-desc">${esc(modeDesc(k))}</small></button>`).join('');
      this.autoDesc(g);
      // 27/11 b (pedido dele): quantos estao jogando cada modo agora (so humanos). Sem resposta da Rovex = cartao sem numero
      rovex.playingNow().then(P => { if (cur !== cat || !g.isConnected) return; for (const b of g.querySelectorAll('[data-m]')) { const n = P?.[b.dataset.m] | 0; b.querySelector('.md-live')?.remove(); if (n > 0) b.querySelector('.md-t')?.insertAdjacentHTML('beforeend', '<small class="md-live">' + esc(t('mdLive', { n })) + '</small>'); } });
      for (const b of g.querySelectorAll('[data-m]')) b.onclick = () => {
        if (b.classList.contains('soon')) { audio.play('empty', { ui: true, vol: 0.4 }); return; } // PvE em breve
        const v = b.dataset.m; this.closeModes();
        if (v === c.mode) return;
        audio.play('ui_click', { ui: true });
        this.onCfg?.({ mode: v, map: v === 'br' || v === 'duo' ? 'auto' : c.map, bots: c.bots, difficulty: c.difficulty, limit: 0, time: 0 }); // meta e tempo de outro modo nao servem
      };
    };
    tabs.innerHTML = MODE_CATS.map(([cat, list]) => `<button role="tab" data-cat="${cat}"><span>${esc(t('mcat_' + cat))}</span><i>${list.filter(k => MODES[k]).length}</i></button>`).join('');
    for (const b of tabs.querySelectorAll('[data-cat]')) b.onclick = () => { if (b.dataset.cat !== cur) { audio.play('ui_hover', { ui: true, vol: 0.5 }); show(b.dataset.cat); } };
    tabs.onkeydown = (e) => { // setas trocam de aba (teclado/controle)
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const ids = MODE_CATS.map(([k]) => k), i = (ids.indexOf(cur) + (e.key === 'ArrowRight' ? 1 : ids.length - 1)) % ids.length;
      show(ids[i]); tabs.querySelector(`[data-cat="${ids[i]}"]`)?.focus(); e.preventDefault();
    };
    show(cur);
    $('lbModes').hidden = false;
    audio.play('ui_click', { ui: true, vol: 0.6 });
    g.querySelector('[aria-checked="true"]')?.focus();
  }
  closeModes() { $('lbModes').hidden = true; this.closeMaps(); cancelAnimationFrame(this.descRaf); this.descRaf = 0; }
  // 19/11 (pedido dele): descricao que nao cabe no cartao rola sozinha devagar: para no topo pra ler, desce no ritmo de
  // leitura, para no fim e volta. Mouse/dedo em cima pausa. So roda com o popup aberto
  autoDesc(g) {
    cancelAnimationFrame(this.descRaf);
    const PX = 10, HOLD = 3000, ds = [...g.querySelectorAll('.md-desc')].map(el => ({ el, y: 0, wait: HOLD, hold: false }));
    for (const d of ds) { d.el.onpointerenter = () => (d.hold = true); d.el.onpointerleave = () => (d.hold = false); d.el.onwheel = () => (d.wait = HOLD * 2); }
    let last = performance.now();
    const tick = (now) => {
      if (!g.isConnected || $('lbModes').hidden) { this.descRaf = 0; return; }
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      for (const d of ds) {
        const el = d.el, max = el.scrollHeight - el.clientHeight;
        el.classList.toggle('more', max > 2 && el.scrollTop < max - 2);
        if (max <= 2 || d.hold) continue;
        if (d.wait > 0) { d.wait -= dt * 1000; if (d.wait <= 0 && d.y >= max) { d.y = 0; el.scrollTo({ top: 0, behavior: 'smooth' }); d.wait = HOLD; } continue; }
        d.y = Math.min(max, Math.max(d.y, el.scrollTop) + PX * dt); el.scrollTop = d.y;
        if (d.y >= max) d.wait = HOLD;
      }
      this.descRaf = requestAnimationFrame(tick);
    };
    this.descRaf = requestAnimationFrame(tick);
  }
  // seletor de mapas (08/11, pedido dele): fotos em slide; a lista e a mesma da linha Mapa (respeita modo, blitz, escolta)
  openMaps(c, row) {
    audio.play('ui_click', { ui: true, vol: 0.6 });
    const [, list, cur] = row;
    let el = $('lbMaps');
    if (!el) { el = document.createElement('div'); el.id = 'lbMaps'; el.className = 'lb-maps'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'lbMapsT'); document.body.appendChild(el); el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.closeMaps(true); return; } if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return; /* 09/11 (pedido dele): teclado anda pelos cartoes; o controle ja anda pelo foco do gamepad.js */ const cards = [...el.querySelectorAll('.lm-card')], i = cards.indexOf(document.activeElement), n = e.key === 'Home' ? 0 : e.key === 'End' ? cards.length - 1 : i < 0 ? 0 : Math.max(0, Math.min(cards.length - 1, i + (e.key === 'ArrowRight' ? 1 : -1))); e.preventDefault(); e.stopPropagation(); if (n === i) return; cards[n].focus({ preventScroll: true }); cards[n].scrollIntoView({ inline: 'center', block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); audio.play('ui_hover', { ui: true, vol: 0.5 }); }); el.addEventListener('click', (e) => { if (e.target === el) this.closeMaps(true); }); }
    el.innerHTML = `<div class="lm-box"><header><h3 id="lbMapsT">${t('cfgPickMap')}</h3><p class="lm-rot">${esc(t('rotNote', { d: Math.max(1, Math.ceil(rotLeft() / 864e5)), m: rotResting().map(id => t('map_' + id)).join(', ') }))}</p><button class="lb-x" id="lbMapsClose" aria-label="${t('close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button></header><div class="lm-track" role="radiogroup" aria-labelledby="lbMapsT">${list.map(v => `<button role="radio" class="lm-card" aria-checked="${v === cur}" data-v="${v}">${v === 'auto' ? `<span class="lm-ph lm-auto"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg></span>` : `<img class="lm-ph" src="${import.meta.env.BASE_URL}${photoDir(v)}${v}.jpg" alt="" width="640" height="360" loading="lazy">`}<b>${v === 'auto' ? esc(t('cfgAutoTag')) : esc(t('map_' + v))}</b></button>`).join('')}</div></div>`;
    el.hidden = false;
    $('lbMapsClose').onclick = () => this.closeMaps(true);
    for (const b of el.querySelectorAll('.lm-card')) b.onclick = () => {
      const v = b.dataset.v; this.closeMaps(); $('lbMapBtn')?.focus();
      if (v === c.map) return;
      audio.play('ui_click', { ui: true, vol: 0.6 });
      this.onCfg?.({ mode: c.mode, map: v, bots: c.bots, difficulty: c.difficulty, limit: c.limit || 0, time: c.time || 0, mut: c.mut || '', ranked: !!c.ranked, tod: c.tod || 'dyn' });
    };
    const on = el.querySelector('.lm-card[aria-checked="true"]') || el.querySelector('.lm-card');
    const tr = el.querySelector('.lm-track'); tr.scrollLeft = on.offsetLeft - (tr.clientWidth - on.offsetWidth) / 2; on.focus({ preventScroll: true });
  }
  closeMaps(back) { const el = $('lbMaps'); if (!el || el.hidden) return; el.hidden = true; if (back) $('lbMapBtn')?.focus(); }

  // painel da partida (estilo lista de opcoes com setas): host muda, a sala toda ve na hora
  renderCfg(m, host) {
    const c = m.cfg, el = $('lbCfg');
    el.hidden = !c || m.phase !== 'lobby';
    if (el.hidden) return;
    const rows = cfgRows(c, m.map); // m.map: o mapa sorteado, mostrado na linha quando a escolha e Automatico
    // so redesenha quando muda alguma coisa (o lobby chega 4x/s; redesenhar sempre cortava o carimbo)
    const sig = JSON.stringify(c) + host + m.map;
    if (sig === this.cfgSig) return;
    this.cfgSig = sig;
    const prev = this.cfgPrev; this.cfgPrev = { ...c };
    // virou Plantar a Bomba: o popup de escolher o lado abre pra todo mundo da sala
    if (prev && prev.mode !== c.mode && c.mode === 'bomb') queueMicrotask(() => this.lastMsg && this.renderSide(this.lastMsg, this.myId));
    if (!host) this.closeModes(); else this.closeMaps();
    $('lbCfgWho').textContent = host ? t('cfgYouHost') : t('cfgHostOnly');
    el.classList.toggle('host', host);
    $('lbCfgList').innerHTML = rows.map(([k, list, cur, fmt, html]) => {
      const i = Math.max(0, list.indexOf(cur)), lock = !host || list.length < 2;
      const chg = prev && !host && (k === 'players' ? prev.bots !== c.bots : prev[k] !== c[k]);
      const val = html ? fmt(list[i]) : esc(fmt(list[i]));
      // modo: o valor e um botao que abre o popup com todos (sem setas)
      if (k === 'mode' && host) return `<li class="${chg ? 'chg' : ''} wide" data-k="mode"><span class="k">${t('cfg_mode')}</span><button class="v pick" id="lbModeBtn" aria-haspopup="dialog">${val}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5z"/></svg></button></li>`;
      // mapa (08/11, pedido dele): o valor abre o popup com a foto de cada mapa
      if (k === 'map' && host && list.length > 1) return `<li class="${chg ? 'chg' : ''} wide" data-k="map"><span class="k">${t('cfg_map')}</span><button class="v pick" id="lbMapBtn" aria-haspopup="dialog" aria-label="${t('cfgPickMap')}: ${val}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4l2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z"/></svg>${val}</button></li>`;
      // travado (sem setas): o valor ocupa a linha toda (antes caia na coluna da seta e quebrava letra por letra)
      if (lock) return `<li class="${chg ? 'chg' : ''} wide" data-k="${k}"><span class="k">${t('cfg_' + k)}</span><b class="v" aria-live="polite">${val}</b></li>`;
      return `<li class="${chg ? 'chg' : ''}" data-k="${k}"><span class="k">${t('cfg_' + k)}</span>`
        + `<button class="ar" data-d="-1" aria-label="${t('cfgPrev')} ${t('cfg_' + k)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z"/></svg></button>`
        + `<b class="v" aria-live="polite">${val}</b>`
        + `<button class="ar" data-d="1" aria-label="${t('cfgNext')} ${t('cfg_' + k)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 16.6 10 18l6-6-6-6-1.4 1.4 4.6 4.6z"/></svg></button></li>`;
    }).join('');
    if (!host) return;
    $('lbModeBtn').onclick = () => this.openModes(c);
    const mapRow = rows.find(r => r[0] === 'map');
    if ($('lbMapBtn')) $('lbMapBtn').onclick = () => this.openMaps(c, mapRow);
    for (const b of $('lbCfgList').querySelectorAll('.ar')) b.onclick = () => {
      const k = b.closest('li').dataset.k, row = rows.find(r => r[0] === k), list = row[1];
      const v = list[(Math.max(0, list.indexOf(row[2])) + Number(b.dataset.d) + list.length) % list.length];
      const next = { mode: c.mode, map: c.map, bots: c.bots, difficulty: c.difficulty, limit: c.limit || 0, time: c.time || 0, mut: c.mut || '', ranked: !!c.ranked, tod: c.tod || 'dyn' };
      if (k === 'players') next.bots = v - 1; else if (k === 'wave') next.limit = v; else if (k === 'pnbv') { next.mode = v; next.limit = 0; next.time = 0; } else next[k] = v;
      if (k === 'mode') { next.limit = 0; next.time = 0; if (v === 'br' || v === 'duo') next.map = 'auto'; } // meta e tempo de outro modo nao servem
      audio.play('ui_click', { ui: true, vol: 0.6 });
      this.onCfg?.(next);
    };
  }

  render(m, myId) {
    this.lastMsg = m; this.myId = myId;
    // host saiu: o cargo foi pro proximo
    if (this.hostSeen && m.host && m.host !== this.hostSeen) { const h = m.players.find(p => p.id === m.host); if (h) this.hostNote = t(m.host === myId ? 'newHostYou' : 'newHost', { n: h.name }); }
    this.hostSeen = m.host;
    this.renderSide(m, myId);
    this.renderCfg(m, m.host === myId);
    $('lbMap').textContent = t('map_' + m.map);
    $('lbMode').textContent = modeName(m.duo ? 'duo' : m.bounce ? 'bounce' : m.blitz || m.mode);
    $('lbBlitz').hidden = !(m.blitz || m.hc || m.mode === 'bhop'); // 25/11: P&B e Pulo do Gato tambem dao XP em dobro; // blitz = evento fixo com XP em dobro: selo ao lado do modo
    // evento de fim de semana ligado na sala: etiqueta propria ao lado do modo (toda a sala ve)
    const mut = m.cfg?.mut; $('lbEv').hidden = !mut; if (mut) $('lbEv').textContent = t('ev_' + mut);
    const host = m.host === myId;
    this.counting = m.phase === 'count';
    if (host !== this.isHost) { this.isHost = host; this.setReady(this.ready); }
    // o servidor zera o pronto quando o host muda a partida ou ela acaba: o botao segue o servidor (antes ficava
    // "pronto" so na tela e o 1o toque desmarcava, 01/11)
    const mine = m.players.find(p => p.id === myId);
    if (mine && !host && !!mine.ready !== this.ready && performance.now() - (this.tapT || 0) > 1500) { this.ready = !!mine.ready; this.setReady(this.ready); }
    // host so inicia com todo humano pronto (regra dele 30/10): o botao conta quem falta
    const waitN = m.players.filter(p => !p.bot && !p.ready && p.id !== m.host).length;
    if (waitN !== this.waitN) { this.waitN = waitN; this.setReady(this.ready); }
    $('lbReady').disabled = host && (this.counting || waitN > 0);
    $('lbCastN').textContent = String(m.players.length); // botao do Elenco no celular: quantos tem na sala
    const list = [...m.players].sort((a, b) => (a.team || '').localeCompare(b.team || '') || (a.bot - b.bot));
    const html = list.map(p => {
      const me = p.id === myId;
      const tag = [me ? t('lbYou') : p.bot ? t('lbBot') : '', p.id === m.host ? t('lbHost') : ''].filter(Boolean).join(' · ');
      return `<li class="${p.team || ''} ${p.ready ? 'ok' : ''} ${me ? 'me' : ''}" data-id="${esc(p.id)}"><span class="nm"><span class="nm1">${p.rk >= 0 ? badgeSvg(p.rk, 16) : ''}${p.dt ? divChip(p.dt) : ''}<b class="nmt" title="${esc(p.name)}">${esc(p.name)}</b></span>${p.elite || tag ? `<span class="nm2">${p.elite ? eliteTag() : ''}${tag ? `<small>${tag}</small>` : ''}</span>` : ''}</span><span class="dots"></span><span class="stamp">${t('lbReadyStamp')}</span><span class="lv">${p.pr ? `<em class="prest">★${p.pr > 1 ? p.pr : ''}</em> ` : ''}${t('lvlShort', { n: p.lvl })}</span><span class="lb-acts">${host && !me && !p.bot ? `<button class="lb-host" data-host="${esc(p.id)}" aria-label="${esc(t('lbGiveHost', { n: p.name }))}" title="${esc(t('lbGiveHost', { n: p.name }))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16 3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z"/></svg></button>` : ''}${host && !me && !p.bot ? `<button class="lb-kick" data-kick="${esc(p.id)}" aria-label="${esc(t('lbKick', { n: p.name }))}" title="${esc(t('lbKick', { n: p.name }))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>` : ''}</span></li>`;
    }).join('');
    // 10/11 (pedido dele: "host" piscando e o nome sumindo): a lista vinha inteira de novo 4x/s e reiniciava o selo do
    // Elite e o carimbo. Agora so redesenha quando algo muda
    const now = new Set(list.filter(p => p.ready).map(p => p.id));
    if (html !== this.listHtml) {
    this.listHtml = html; $('lbPlayers').innerHTML = html;
    for (const b of $('lbPlayers').querySelectorAll('.lb-host')) b.onclick = () => { audio.play('ui_click', { ui: true }); this.onGiveHost?.(b.dataset.host); };
    // host tira alguem (02/11): sai na hora e pode voltar pelo codigo (a lista redesenha 4x/s, entao um toque so)
    for (const b of $('lbPlayers').querySelectorAll('.lb-kick')) b.onclick = () => { audio.play('ui_back', { ui: true }); this.onKick?.(b.dataset.kick); };
    // carimbo so anima em quem acabou de ficar pronto
    for (const li of $('lbPlayers').children) if (this.okIds.has(li.dataset.id)) li.querySelector('.stamp').style.animation = 'none';
    }
    for (const id of now) if (!this.okIds.has(id) && this.okIds.size) audio.play('ui_hover', { ui: true, vol: 0.4 });
    this.okIds = now;

    const waiting = list.filter(p => !p.bot && !p.ready).length;
    const counting = m.phase === 'count';
    $('lbLeader').hidden = !counting;
    if (counting) {
      const n = Math.ceil(m.countT);
      $('lbCount').textContent = n;
      $('lbStatus').textContent = t('lbGo', { n });
      if (n !== this.lastCount) { this.lastCount = n; audio.play('ui_click', { ui: true, vol: 0.7, rate: 0.8 + (5 - n) * 0.06, jitter: 0 }); }
      this.countEnd = performance.now() + m.countT * 1000;
    } else {
      this.lastCount = -1;
      $('lbStatus').textContent = this.hostNote || (host ? t(waiting ? 'lbHostWait' : 'lbHostHint', { n: waiting }) : t(this.ready ? (waiting ? 'lbWaitOthers' : 'lbWaitHost') : 'lbTapReady', { n: waiting }));
    }
  }

  // setor da contagem de pelicula: varre uma volta por segundo
  frame() {
    if ($('lbLeader').hidden) return;
    const left = Math.max(0, (this.countEnd - performance.now()) / 1000);
    const f = 1 - (left % 1);
    const a = f * Math.PI * 2, r = 92;
    const x = 100 + Math.sin(a) * r, y = 100 - Math.cos(a) * r;
    $('lbSweep').setAttribute('d', f <= 0.001 ? '' : `M100 100 L100 ${100 - r} A${r} ${r} 0 ${f > 0.5 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z`);
  }
}

// intertitulo de cinema mudo: mapa, modo, dica e a tira de filme enchendo (minimo ~1,6 s)
// 19/11 (pedido dele: "a barra vai ate o fim e fica parada, como se algo carregasse"): a barra segue as ETAPAS de verdade
// (loadProgress(k) em main.js: cortina, mapa, armas e bonecos, shaders). Entre uma etapa e outra ela anda devagar rumo a proxima
// sem chegar nela; so enche de vez no hideLoading
let ldGoal = 0, ldNext = 0, ldShown = 0, ldRaf = 0;
export function loadProgress(k, next = k) { ldGoal = Math.max(ldGoal, k); ldNext = Math.max(ldNext, next, ldGoal); }
// 25/11 (pedido dele): foto do mapa ao fundo andando devagar (zoom e deslize, como camera de cinema), dicas trocando sozinhas e
// carregamento proprio do Campo de tiro e do Tutorial (o Tutorial mostra os passos do treino no lugar das dicas)
const PHOTO_OF = { tutorial: 'vila' }; // 25/11: o Estande tem as fotos dele (antes caia na Vila)
// 25/11 b (pedido dele: "foto em baixa, varios takes de cada mapa, do chao; trocar de tela trava"): tomadas 1920x1080 de
// tools/fotos-loading.mjs (maps/load/<id>_<n>.jpg + index.json). Cada foto e DECODIFICADA antes de entrar (decode()) e anda so
// com transform na placa de video (sem filter animado): a troca pra tela de carregamento nao engasga mais
let shotIdx = null;
const shotIndex = () => (shotIdx ||= fetch('maps/load/index.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})));
let natIdx = null; const natIndex = () => (natIdx ||= fetch('maps/natal/load/index.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})));
async function shotList(map) { const id = PHOTO_OF[map] || map; if (photoDir(id) !== 'maps/') { const k = (await natIndex())[id] || 0; if (k) return Array.from({ length: k }, (_, i) => 'maps/natal/load/' + id + '_' + i + '.jpg'); } const n = (await shotIndex())[id] || 0; return n ? Array.from({ length: n }, (_, i) => 'maps/load/' + id + '_' + i + '.jpg') : ['maps/' + id + '.jpg']; }
export function preloadShots(map) { shotList(map).then(L => L.forEach(u => { const im = new Image(); im.src = u; im.decode?.().catch(() => {}); })).catch(() => {}); } // lobby chama com o mapa ja escolhido
let shotTimer = 0;
function runShots(map) {
  clearInterval(shotTimer);
  const box = $('ldPhoto'), imgs = box.querySelectorAll('img'); let layer = 0, i = 0, list = [];
  for (const im of imgs) { im.classList.remove('on', 'pan'); im.removeAttribute('src'); }
  const show = async (u) => {
    const im = imgs[layer]; im.src = u;
    try { await im.decode(); } catch { return; }
    if ($('loading').hidden) return;
    im.classList.remove('pan'); void im.offsetWidth; im.classList.add('on', 'pan');
    imgs[1 - layer].classList.remove('on'); layer = 1 - layer;
  };
  shotList(map).then(L => { list = L; show(list[0]); if (list.length > 1) shotTimer = setInterval(() => { if ($('loading').hidden) { clearInterval(shotTimer); return; } i = (i + 1) % list.length; show(list[i]); }, 3200); });
}
export function runLoading({ map, mode, join = false, min = 1600, range = false, tut = false }) {
  $('ldMap').textContent = tut ? t('ldTutTitle') : t('map_' + map);
  $('ldMode').textContent = tut ? t('ldTutMode') : range ? t('ldRangeMode') : join ? t('lbJoin') : modeName(mode);
  runShots(map);
  const tips = tut ? [1, 2, 3, 4, 5].map(i => t('ldTut' + i)) : range ? [1, 2, 3].map(i => t('ldRange' + i)) : Array.from({ length: TIPS }, (_, i) => t('tip' + (i + 1)));
  let tipI = tut ? 0 : Math.floor(Math.random() * tips.length), tipAt = 0;
  const showTip = () => { const el = $('ldTip'); el.classList.remove('in'); void el.offsetWidth; el.textContent = tips[tipI % tips.length]; el.classList.add('in'); $('ldTipN').textContent = (tipI % tips.length + 1) + ' / ' + tips.length; };
  showTip();
  const bar = $('ldBar');
  bar.style.width = '0%'; ldGoal = 0; ldNext = 0.15; ldShown = 0;
  $('loading').hidden = false;
  const t0 = performance.now(); let last = t0;
  cancelAnimationFrame(ldRaf);
  const step = (now = performance.now()) => {
    if ($('loading').hidden) return;
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (now - t0 < min) loadProgress(0.15 * Math.min(1, (now - t0) / min), 0.45); // a cortina e a 1a etapa
    if ((tipAt += dt) > (tut ? 3.2 : 4.5)) { tipAt = 0; tipI++; showTip(); } // dica nova (so mexe no DOM quando troca)
    const cap = ldGoal + (ldNext - ldGoal) * 0.85; // ate a proxima etapa chegar, para antes dela
    const want = Math.max(ldGoal, Math.min(cap, ldShown + dt * 0.06));
    ldShown += (want - ldShown) * Math.min(1, dt * 8);
    bar.style.width = (ldShown * 100).toFixed(1) + '%';
    ldRaf = requestAnimationFrame(step);
  };
  step();
  return new Promise(res => setTimeout(res, min + 120));
}
export function hideLoading() { cancelAnimationFrame(ldRaf); const bar = $('ldBar'); if (bar) bar.style.width = '100%'; $('loading').hidden = true; }
