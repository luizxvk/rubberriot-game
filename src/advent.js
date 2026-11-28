// Calendario do Advento do Rubber Riot (27/11 b, pedido dele: Natal N12). Uma porta por dia de 1 a 25/12 (horario de Brasilia);
// dia perdido abre depois (ate 6/1). Portas abertas vao no save da conta (progress.js advMark). Presentes: Touca de Noel (porta 1),
// Cachecol Listrado (12), fichas de XP em dobro (conta e arma) e XP. No vite dev as 25 portas abrem (pedido dele: acompanhar no localhost); ?advento=N finge que hoje e o dia N.
import { t } from './i18n.js';
import { audio } from './audio.js';
import { addXp, advHas, advMark, boostGive, wboostGive } from './progress.js';

// [tipo, valor]: look = [slot, id]; xp = pontos; boost/wboost = fichas de 1 hora
export const ADVENT = [
  ['look', ['hat', 'noel']], ['xp', 1500], ['boost', 1], ['xp', 1500], ['wboost', 1],
  ['xp', 2000], ['boost', 1], ['xp', 2000], ['wboost', 1], ['xp', 2500],
  ['boost', 1], ['look', ['face', 'cachecol']], ['xp', 2500], ['wboost', 1], ['boost', 1],
  ['xp', 3000], ['wboost', 1], ['boost', 2], ['xp', 3000], ['wboost', 2],
  ['xp', 3500], ['boost', 2], ['xp', 4000], ['wboost', 2], ['xp', 5000],
];
const Y = 2026, LAST_CATCH = Date.UTC(2027, 0, 7, 3); // ate 6/1 (Brasilia) ainda da pra abrir as que faltaram

// dia de hoje no calendario: 0 = ainda nao comecou (ou ja acabou o prazo), 1..25
export function advToday(now = Date.now()) {
  if (import.meta.env.DEV) { const f = +new URLSearchParams(location.search).get('advento'); return f >= 1 && f <= 25 ? f : 25; } // 27/11 b (pedido dele): no localhost tudo de Natal aberto pra acompanhar (?advento=N simula o dia N)
  if (now >= LAST_CATCH) return 0;
  const d = new Date(now - 3 * 3600 * 1000);
  if (d.getUTCFullYear() === Y && d.getUTCMonth() === 11) return Math.min(25, d.getUTCDate());
  return d.getUTCFullYear() === Y + 1 ? 25 : 0;
}
export const advLive = () => advToday() > 0;

export function advLabel(i) {
  const [k, v] = ADVENT[i - 1];
  if (k === 'look') return t('lk_' + v[0] + '_' + v[1]);
  if (k === 'xp') return t('advXp', { n: v.toLocaleString() });
  return t(k === 'boost' ? 'advBoost' : 'advWboost', { n: v });
}
function grant(i) {
  const [k, v] = ADVENT[i - 1];
  if (k === 'xp') addXp('advent', v);
  else if (k === 'boost') boostGive(v);
  else if (k === 'wboost') wboostGive(v);
  // look: a liberacao sai do proprio advHas (lookstore.js)
}
// abre a porta (so ate o dia de hoje e uma vez so); devolve o texto do presente ou null
export function advOpen(i) {
  if (i < 1 || i > 25 || i > advToday() || advHas(i)) return null;
  if (!advMark(i)) return null;
  grant(i); return advLabel(i);
}

// ---------- tela: carimbo na tela inicial + nota com as 25 portas ----------
export function mountAdvent($) {
  const stamp = $('advStamp'), note = $('advNote'), grid = $('advGrid'), msg = $('advMsg');
  if (!stamp) return;
  const fill = () => {
    const today = advToday();
    grid.innerHTML = ADVENT.map((_, k) => {
      const i = k + 1, open = advHas(i), can = !open && i <= today;
      return `<button type="button" class="adv-door${open ? ' open' : can ? ' ready' : ''}" data-d="${i}" ${!open && !can ? 'aria-disabled="true"' : ''} aria-label="${t('advDoor', { n: i })}"><b>${i}</b>${open ? `<small>${advLabel(i)}</small>` : ''}</button>`;
    }).join('');
  };
  const badge = () => {
    const today = advToday(); stamp.hidden = !today; if (!today) { note.hidden = true; return; }
    let left = 0; for (let i = 1; i <= today; i++) if (!advHas(i)) left++;
    $('advStampN').textContent = left ? t('advLeft', { n: left }) : t('advDone');
    stamp.classList.toggle('has', left > 0);
  };
  stamp.onclick = (e) => { e.stopPropagation(); if (note.hidden) { fill(); msg.textContent = ''; } note.hidden = !note.hidden; stamp.setAttribute('aria-expanded', String(!note.hidden)); };
  grid.onclick = (e) => {
    const b = e.target.closest('[data-d]'); if (!b) return; e.stopPropagation();
    const got = advOpen(+b.dataset.d);
    if (!got) { audio.play('empty', { ui: true, vol: 0.4 }); return; }
    audio.play('adv_open', { ui: true, vol: 0.8, jitter: 0 }); // ElevenLabs (scripts/gen-sfx.mjs) msg.textContent = t('advGot', { g: got }); fill(); badge();
  };
  document.addEventListener('click', (e) => { if (!note.hidden && !e.target.closest('#advNote')) { note.hidden = true; stamp.setAttribute('aria-expanded', 'false'); } });
  badge(); setInterval(badge, 60000);
}
