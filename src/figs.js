// FIGURINHAS (26/11, pedido dele: "sistema de medalhas", com nome proprio do jogo). Album de figurinhas do teatro de borracha:
// cada colecao tem degraus (10, 25, 50...) e cada degrau ganho e uma figurinha com moldura da cor do nivel. Contadores proprios
// (rr_figs_v1, sobem pra conta junto com o resto do save). O fim da partida mostra as que entraram, uma por uma.
// Ganchos: main.js chama figEvent() nos eventos da partida (chEvent e gainXp) e figCheck() no fim e ao abrir o album.
import { t } from './i18n.js';
import { STREAK_SVG } from './hud.js';
import { STREAKS } from '../shared/weapons.js';

const KEY = 'rr_figs_v1';
const INK = '#141210', PAPER = '#ece9e1';
// nivel da figurinha (indice do degrau): bronze, prata, ouro, rubi, safira, esmeralda, ametista, borracha (o ultimo, preto)
export const FIG_TIERS = ['#b87333', '#b9bcc4', '#e3c14a', '#c0392b', '#2f5b8a', '#2f8a5b', '#7a4fb3', '#2a2622'];
const s = (d) => d; // marca: svg em viewBox 48, traco de tinta e cor = currentColor (a moldura pinta)
const ICON = {
  kill: s(`<circle cx="24" cy="24" r="15" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><path d="M16 19l5 5M21 19l-5 5M27 19l5 5M32 19l-5 5" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M17 32c4-3 10-3 14 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`),
  assist: s(`<path d="M8 30l9-9 6 3 5-6 12 12-6 6-8-6-4 3z" fill="currentColor" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M17 21l7-9 5 2" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`),
  plant: s(`<circle cx="22" cy="28" r="12" fill="${INK}"/><path d="M30 18l5-5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M35 13c2-3 6-2 5 1" stroke="#e3c14a" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="18" cy="24" r="3" fill="${PAPER}"/>`),
  defuse: s(`<path d="M10 14h28v20H10z" fill="currentColor" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M14 24c6-6 14 6 20 0" stroke="#c0392b" stroke-width="3" fill="none"/><path d="M22 8l8 32" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="6" r="3" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>`),
  flag: s(`<path d="M14 42V7" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M15 8h22l-5 7 5 7H15z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>`),
  zone: s(`<circle cx="24" cy="26" r="15" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="5 4"/><path d="M24 34V13" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M25 13h11l-3 4 3 4H25z" fill="currentColor" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`),
  head: s(`<circle cx="24" cy="24" r="15" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="currentColor" stroke="${INK}" stroke-width="2.6"/><circle cx="24" cy="24" r="2.6" fill="${INK}"/><path d="M24 4v8M24 36v8M4 24h8M36 24h8" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`),
  double: s(`<text x="24" y="32" text-anchor="middle" font-family="Bowlby One, sans-serif" font-size="22" fill="currentColor" stroke="${INK}" stroke-width="2.2" paint-order="stroke">2×</text>`),
  triple: s(`<text x="24" y="32" text-anchor="middle" font-family="Bowlby One, sans-serif" font-size="22" fill="currentColor" stroke="${INK}" stroke-width="2.2" paint-order="stroke">3×</text>`),
  collat: s(`<circle cx="17" cy="24" r="8" fill="${PAPER}" stroke="${INK}" stroke-width="2.6"/><circle cx="31" cy="24" r="8" fill="${PAPER}" stroke="${INK}" stroke-width="2.6"/><path d="M4 24h38" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M38 19l6 5-6 5" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`),
  streak: s(`<path d="M27 5L12 27h10l-3 16 17-24H26z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>`),
  win: s(`<path d="M15 8h18v8c0 7-4 12-9 12s-9-5-9-12z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M15 11H9c0 6 3 9 7 9M33 11h6c0 6-3 9-7 9" fill="none" stroke="${INK}" stroke-width="2.6"/><path d="M24 28v7M16 40h16v-5H16z" fill="${PAPER}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`),
  match: s(`<path d="M7 15h34v6a4 4 0 0 0 0 7v6H7v-6a4 4 0 0 0 0-7z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M30 16v17" stroke="${INK}" stroke-width="2" stroke-dasharray="2 3"/><path d="M13 22h12M13 27h9" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`),
  down: s(`<path d="M8 12l20 10-6 3 10 14-4 2-11-13-6 5z" fill="currentColor" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M34 8l3 5 5 1-4 3 1 5-5-3-4 3 1-5-3-4 5 0z" fill="#e3c14a" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`),
  revive: s(`<path d="M24 41S8 31 8 19a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 22-16 22z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M24 20v10M19 25h10" stroke="${PAPER}" stroke-width="3.2" stroke-linecap="round"/>`),
  modes: s(`<path d="M6 10c8-3 15-3 22 0v12c0 8-5 13-11 13S6 30 6 22z" fill="currentColor" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M20 16c8-3 15-3 22 0v12c0 8-5 13-11 13s-11-5-11-13z" fill="${PAPER}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M11 18h4M19 18h4M26 22h4M34 22h4M27 33c2-2 6-2 8 0" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" fill="none"/>`),
  elite: s(`<path d="M7 34l3-20 8 9 6-13 6 13 8-9 3 20z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M7 39h34" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`),
  support: s(`<path d="M24 41S7 30 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 23-17 23z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M15 18c1-3 3-4 5-4" stroke="${PAPER}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`),
  buy: s(`<path d="M10 16h28l-3 25H13z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M17 19v-6a7 7 0 0 1 14 0v6" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`),
  daily: s(`<rect x="8" y="10" width="32" height="30" rx="3" fill="${PAPER}" stroke="${INK}" stroke-width="2.8"/><path d="M8 18h32" stroke="${INK}" stroke-width="2.8"/><path d="M16 6v8M32 6v8" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M16 29l5 5 10-10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
  level: s(`<path d="M24 5l5.6 12 13 1.4-9.7 8.8 2.8 12.8L24 33.5 12.3 40l2.8-12.8L5.4 18.4l13-1.4z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>`),
  prestige: s(`<circle cx="24" cy="24" r="16" fill="currentColor" stroke="${INK}" stroke-width="2.8"/><path d="M24 12l3.5 7.5 8 .9-6 5.6 1.7 8L24 30l-7.2 4 1.7-8-6-5.6 8-.9z" fill="${PAPER}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`),
  mastery: s(`<path d="M10 38l16-16" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M24 14a9 9 0 1 0 10 10l6 6 4-4-6-6a9 9 0 0 0-14-6z" fill="currentColor" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`),
  // 26/11 (marcos que faltavam): paiol (caixote de municao aberto), camaleao, cabide de roupa, balcao do Mercado Negro vazio
  guns: s(`<path d="M7 22h34v18H7z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M5 16l36-6 2 6-36 6z" fill="${PAPER}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M14 22v-9M22 22v-11M30 22v-12" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/><path d="M13 31h22" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`),
  camos: s(`<path d="M8 30c0-9 7-15 16-15 7 0 12 4 14 10l4 1-3 4c-2 5-7 8-15 8-9 0-16-2-16-8z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><circle cx="32" cy="22" r="3.2" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><path d="M14 26c3 2 5 2 7 0M20 32c3 2 6 2 8 0" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M8 34c-3 1-4 4-2 6 2 1 4 0 4-2" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`),
  skins: s(`<path d="M24 12a4 4 0 1 1 4 4c-2 0-4 1-4 3v2" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path d="M24 21L6 34h36z" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M13 30h22l-2 12H15z" fill="currentColor" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`),
  // 26/11 (pedido dele: "devem ser mais, seja bastante criativo"): leva grande de marcos
  slide: s(`<path d="M8 24l20-8 12 6-20 9z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M8 24v6l12 7v-6M40 22v6l-20 9" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="34" cy="10" r="4" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><circle cx="41" cy="14" r="2.5" fill="${PAPER}" stroke="${INK}" stroke-width="1.8"/>`),
  air: s(`<path d="M12 4l6 22M36 4l-6 22" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M15 26h18" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="33" r="5" fill="currentColor" stroke="${INK}" stroke-width="2.4"/><path d="M19 29l-4-3M29 29l4-3M21 38l-3 6M27 38l3 6" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`),
  far: s(`<circle cx="14" cy="28" r="9" fill="currentColor" stroke="${INK}" stroke-width="2.8"/><circle cx="34" cy="28" r="9" fill="currentColor" stroke="${INK}" stroke-width="2.8"/><circle cx="14" cy="28" r="4" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><circle cx="34" cy="28" r="4" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><path d="M22 24h4M30 19l8-12" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`),
  hip: s(`<path d="M10 8h22l6 6v26H10z" fill="${PAPER}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M15 16h14M15 22h14M15 28h9" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/><path d="M20 26l16 16M36 26L20 42" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>`),
  hooked: s(`<path d="M28 5v22a8 8 0 0 1-16 0v-3" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/><path d="M12 24l-4 5 6 1z" fill="${INK}"/><circle cx="28" cy="6" r="3" fill="currentColor" stroke="${INK}" stroke-width="2"/><path d="M30 40c4-3 8-3 12 0-4 3-8 3-12 0zM30 40l-4-3v6z" fill="currentColor" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`),
  melee: s(`<path d="M12 22c0-6 3-10 8-10h8c5 0 8 4 8 9v9c0 7-5 11-12 11s-12-4-12-11z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M12 22c3-2 6-2 8 1M20 12v9M28 12v9" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M15 41h18v4H15z" fill="${PAPER}" stroke="${INK}" stroke-width="2.4"/>`),
  frag: s(`<path d="M12 22c2-8 12-10 19-7 8 3 10 12 6 19-4 6-14 8-20 4-5-3-7-9-5-16z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><circle cx="20" cy="26" r="1.6" fill="${INK}"/><circle cx="28" cy="31" r="1.6" fill="${INK}"/><path d="M31 15c2-4 5-6 9-5" stroke="${INK}" stroke-width="2.4" fill="none"/><path d="M41 6l1 4 4 1-4 1-1 4-1-4-4-1 4-1z" fill="#e3c14a" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`),
  car: s(`<path d="M6 30v-6l6-8h18l8 8h4v6z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M15 17l-2 7h18l-5-7z" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><circle cx="14" cy="32" r="5" fill="${PAPER}" stroke="${INK}" stroke-width="2.8"/><circle cx="34" cy="32" r="5" fill="${PAPER}" stroke="${INK}" stroke-width="2.8"/><path d="M2 40h10M18 42h10" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`),
  fx: s(`<path d="M24 4l4 10 10-5-4 11 10 4-11 4 5 10-10-5-4 11-4-11-10 5 5-10-11-4 10-4-4-11 10 5z" fill="currentColor" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="24" r="6" fill="${PAPER}" stroke="${INK}" stroke-width="2.2"/>`),
  life: s(`<path d="M16 4l8 12 8-12" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="29" r="13" fill="currentColor" stroke="${INK}" stroke-width="2.8"/><circle cx="24" cy="29" r="8" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><path d="M24 24v5l3 3" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`),
  pistol: s(`<path d="M6 14h30v8H22l-2 4h-4l-3 14H6l3-14z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M36 15h6M14 22c0 3 2 4 4 4" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M40 8l2-3M43 11l3-1" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`),
  sniper: s(`<path d="M6 30l26-14 4 6-26 14z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><circle cx="36" cy="16" r="8" fill="${PAPER}" stroke="${INK}" stroke-width="2.8"/><path d="M36 10v12M30 16h12" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M14 33l4 8" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`),
  shotgun: s(`<path d="M11 18h26l-4 24H15z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M17 18l1 24M24 18v24M31 18l-1 24" stroke="${PAPER}" stroke-width="2.6"/><circle cx="16" cy="14" r="5" fill="${PAPER}" stroke="${INK}" stroke-width="2.2"/><circle cx="25" cy="11" r="5.5" fill="${PAPER}" stroke="${INK}" stroke-width="2.2"/><circle cx="33" cy="14" r="4.5" fill="${PAPER}" stroke="${INK}" stroke-width="2.2"/>`),
  special: s(`<path d="M24 6l4 5 6-1 1 6 5 4-4 5 2 6-6 1-3 5-5-3-5 3-3-5-6-1 2-6-4-5 5-4 1-6 6 1z" fill="currentColor" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="24" cy="24" r="6" fill="${PAPER}" stroke="${INK}" stroke-width="2.4"/>`),
  flawless: s(`<path d="M24 5l16 6v12c0 10-7 17-16 20-9-3-16-10-16-20V11z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M16 24l6 6 11-12" fill="none" stroke="${PAPER}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
  bigshow: s(`<path d="M4 6h40v6H4z" fill="${INK}"/><path d="M6 12c2 12 6 22 12 30H6zM42 12c-2 12-6 22-12 30h12z" fill="currentColor" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="18" cy="40" r="3" fill="${INK}"/><circle cx="24" cy="38" r="3" fill="${INK}"/><circle cx="30" cy="40" r="3" fill="${INK}"/>`),
  swiss: s(`<path d="M6 30h30a6 6 0 0 1 0 12H6a6 6 0 0 1 0-12z" fill="currentColor" stroke="${INK}" stroke-width="2.8"/><path d="M10 30L22 8l3 2-8 20M24 30l12-16 3 2-9 14M32 30l10-6 1 3-7 3" fill="${PAPER}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 36h6M17 33v6" stroke="${PAPER}" stroke-width="2.6" stroke-linecap="round"/>`),
  maps: s(`<path d="M5 11l12-4 14 4 12-4v30l-12 4-14-4-12 4z" fill="${PAPER}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M17 7v30M31 11v30" stroke="${INK}" stroke-width="2.2"/><path d="M10 30c5-2 8-10 14-8s6 8 13 4" fill="none" stroke="${INK}" stroke-width="2.2" stroke-dasharray="3 3"/><path d="M37 26c-4-4-6-7-6-10a6 6 0 0 1 12 0c0 3-2 6-6 10z" fill="currentColor" stroke="${INK}" stroke-width="2.4"/>`),
  streaks: s(`<path d="M24 4c5 4 7 10 6 17l-6 4-6-4c-1-7 1-13 6-17z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M18 21l-5 7 6-1M30 21l5 7-6-1" fill="${PAPER}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M21 30l-2 6M24 30v10M27 30l2 6" stroke="#e3c14a" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="14" r="2.6" fill="${PAPER}" stroke="${INK}" stroke-width="1.8"/>`),
  night: s(`<path d="M10 20c0-8 6-13 14-13s14 5 14 13v12c0 7-6 11-14 11S10 39 10 32z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M10 12l5 5M38 12l-5 5" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><circle cx="18" cy="22" r="5" fill="${PAPER}" stroke="${INK}" stroke-width="2.2"/><circle cx="30" cy="22" r="5" fill="${PAPER}" stroke="${INK}" stroke-width="2.2"/><circle cx="18" cy="22" r="2" fill="${INK}"/><circle cx="30" cy="22" r="2" fill="${INK}"/><path d="M22 29l2 3 2-3z" fill="#e3c14a" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`),
  sunday: s(`<circle cx="24" cy="20" r="8" fill="currentColor" stroke="${INK}" stroke-width="2.8"/><path d="M24 4v4M24 32v4M8 20h4M36 20h4M13 9l3 3M35 9l-3 3M13 31l3-3M35 31l-3-3" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M10 38h28v8H10z" fill="${PAPER}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M17 42h14" stroke="${INK}" stroke-width="2" stroke-dasharray="2 2"/>`),
  bank: s(`<path d="M12 18c-4 4-6 10-4 16 2 7 10 9 16 9s14-2 16-9c2-6 0-12-4-16z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M14 18l4-8h12l4 8z" fill="${PAPER}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 23v14M28 25c-1-2-7-2-7 1s7 2 7 5-6 3-8 1" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`),
  jewel: s(`<path d="M12 8h24l8 11-20 23L4 19z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M4 19h40M18 8l-4 11 10 23 10-23-4-11" fill="none" stroke="${INK}" stroke-width="2"/><path d="M14 13l3-3" stroke="${PAPER}" stroke-width="2.4" stroke-linecap="round"/>`),
  bh: s(`<path d="M10 40V18l6-10 5 8h6l5-8 6 10v22z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M17 25l4 2M31 25l-4 2" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path d="M22 32l2 2 2-2M6 30l8 1M6 35l8-1M42 30l-8 1M42 35l-8-1" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  bhrec: s(`<circle cx="24" cy="27" r="15" fill="${PAPER}" stroke="${INK}" stroke-width="2.8"/><path d="M20 5h8M24 5v7M37 13l3-3" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path d="M24 27l6-8" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M12 22l7 4-3 4 6 4" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><circle cx="24" cy="27" r="2.4" fill="${INK}"/>`),
  wpnup: s(`<path d="M10 22h20v18H10z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M30 26l12-8 2 3-12 9" fill="${PAPER}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M14 22v-4h12v4M18 18v-4h4v4" fill="none" stroke="${INK}" stroke-width="2.4"/><path d="M44 26c0 3-2 5-2 5s-2-2-2-5c0-2 2-4 2-4s2 2 2 4z" fill="#2a2622" stroke="${INK}" stroke-width="1.6"/>`),
  unlock: s(`<path d="M6 24h36v18H6z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M6 24l4-14 36 4-4 10z" fill="${PAPER}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M20 30h8v6h-8z" fill="${PAPER}" stroke="${INK}" stroke-width="2.2"/><path d="M14 6l2 4M24 4v5M34 6l-2 4" stroke="#e3c14a" stroke-width="2.6" stroke-linecap="round"/>`),
  death: s(`<path d="M24 3v6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M14 10h20l-1 30c0 3-4 5-9 5s-9-2-9-5z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M15 18h18M15 32h18" stroke="${INK}" stroke-width="2.2"/><path d="M20 24l3 3M23 24l-3 3M28 24l-2 2" stroke="${PAPER}" stroke-width="2.2" stroke-linecap="round"/>`),
  bmday: s(`<path d="M5 26h38v14H5z" fill="currentColor" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M8 26l3-12h26l3 12" fill="${PAPER}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M14 33h20" stroke="${INK}" stroke-width="2.6" stroke-dasharray="3 3"/><path d="M30 8l4 4 6-7" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
};
// colecoes: stat = contador; tiers = degraus. once: marco unico (1 figurinha)
export const FIGS = [
  { id: 'nuke', stat: 'nuke', tiers: [10, 25, 50, 100, 250, 500, 750, 1000], icon: () => STREAK_SVG.nuke || ICON.streak },
  { id: 'kill', stat: 'kill', tiers: [1000, 2000, 5000, 10000], icon: () => ICON.kill },
  { id: 'assist', stat: 'assist', tiers: [50, 100, 250, 500, 1000], icon: () => ICON.assist },
  { id: 'head', stat: 'head', tiers: [10, 50, 250, 500, 1000, 2500], icon: () => ICON.head },
  { id: 'double', stat: 'double', tiers: [10, 50, 100, 250], icon: () => ICON.double },
  { id: 'triple', stat: 'triple', tiers: [5, 25, 50, 100], icon: () => ICON.triple },
  { id: 'collat', stat: 'collat', tiers: [1, 10, 50, 100], icon: () => ICON.collat },
  { id: 'plant', stat: 'plant', tiers: [5, 50, 100, 250], icon: () => ICON.plant },
  { id: 'defuse', stat: 'defuse', tiers: [5, 50, 100, 250], icon: () => ICON.defuse },
  { id: 'flag', stat: 'flag', tiers: [10, 30, 50, 100], icon: () => ICON.flag },
  { id: 'zone', stat: 'zone', tiers: [10, 30, 40, 100], icon: () => ICON.zone },
  { id: 'streak', stat: 'streak', tiers: [25, 100, 250, 500], icon: () => ICON.streak },
  { id: 'down', stat: 'down', tiers: [5, 25, 100], icon: () => ICON.down },
  { id: 'revive', stat: 'revive', tiers: [10, 50, 100], icon: () => ICON.revive },
  { id: 'win', stat: 'win', tiers: [10, 50, 100, 500, 1000], icon: () => ICON.win },
  { id: 'match', stat: 'match', tiers: [10, 100, 500, 1000], icon: () => ICON.match },
  { id: 'daily', stat: 'daily', tiers: [1, 7, 30, 100], icon: () => ICON.daily },
  { id: 'buy', stat: 'buy', tiers: [1, 5, 15, 30], icon: () => ICON.buy },
  { id: 'level', stat: 'level', tiers: [10, 25, 55, 100, 250], icon: () => ICON.level },
  { id: 'prestige', stat: 'prestige', tiers: [1, 3, 5, 10], icon: () => ICON.prestige },
  { id: 'mastery', stat: 'mastery', tiers: [1, 5, 10, 25], icon: () => ICON.mastery },
  { id: 'modes', stat: 'modesAll', tiers: [1], icon: () => ICON.modes },
  { id: 'elite', stat: 'elite', tiers: [1], icon: () => ICON.elite },
  { id: 'support', stat: 'support', tiers: [1], icon: () => ICON.support },
  // 26/11 (marcos que faltavam; conferidos no fim da partida e ao abrir o album, main.js figCtx)
  { id: 'guns', stat: 'gunsAll', tiers: [1], icon: () => ICON.guns },     // todos os modelos de todas as armas abertos
  { id: 'camos', stat: 'camosAll', tiers: [1], icon: () => ICON.camos },  // toda camuflagem de progresso, desafio, conta e Loja aberta em alguma arma
  { id: 'skins', stat: 'skinsAll', tiers: [1], icon: () => ICON.skins },  // todas as skins de personagem da Loja
  // Limpa-Balcao (Mercado Negro do dia) saiu 26/11 noite: Mercado Negro fechado (volta quando ele reabrir)
  // 26/11 (pedido dele: "devem ser mais, seja bastante criativo"): jeito do abate
  { id: 'slide', stat: 'slide', tiers: [10, 50, 200, 500], icon: () => ICON.slide },    // abate deslizando
  { id: 'air', stat: 'air', tiers: [10, 50, 200, 500], icon: () => ICON.air },          // abate no ar
  { id: 'far', stat: 'far', tiers: [25, 100, 500, 1000], icon: () => ICON.far },        // abate a mais de 40 m
  { id: 'hip', stat: 'hip', tiers: [50, 250, 1000, 2500], icon: () => ICON.hip },       // abate sem mirar
  { id: 'hooked', stat: 'hooked', tiers: [5, 25, 100, 250], icon: () => ICON.hooked },  // abate logo depois de fisgar com o gancho
  { id: 'life', stat: 'life', tiers: [10, 15, 20, 30], icon: () => ICON.life },         // maior sequencia numa vida so
  // com o que derrubou
  { id: 'melee', stat: 'melee', tiers: [25, 100, 500, 1000], icon: () => ICON.melee },
  { id: 'pistol', stat: 'pistol', tiers: [100, 500, 1000], icon: () => ICON.pistol },
  { id: 'sniper', stat: 'sniper', tiers: [100, 500, 1000], icon: () => ICON.sniper },
  { id: 'shotgun', stat: 'shotgun', tiers: [100, 500, 1000], icon: () => ICON.shotgun },
  { id: 'special', stat: 'special', tiers: [25, 100, 500], icon: () => ICON.special },
  { id: 'frag', stat: 'frag', tiers: [10, 50, 200], icon: () => ICON.frag },
  { id: 'car', stat: 'car', tiers: [5, 25, 100], icon: () => ICON.car },
  { id: 'fx', stat: 'fx', tiers: [25, 100, 500], icon: () => ICON.fx },                 // abates das sequencias
  { id: 'streaks', stat: 'streaksAll', tiers: [1], icon: () => ICON.streaks },          // chamou todas as sequencias
  // partida
  { id: 'flawless', stat: 'flawless', tiers: [1, 10, 50], icon: () => ICON.flawless }, // venceu sem morrer (com abate)
  { id: 'bigshow', stat: 'bigshow', tiers: [1, 10, 50], icon: () => ICON.bigshow },    // 25 abates numa partida
  { id: 'swiss', stat: 'swiss', tiers: [1, 5, 25], icon: () => ICON.swiss },          // abate com toda categoria numa partida
  { id: 'maps', stat: 'maps', tiers: [5, 15, 25], icon: () => ICON.maps },            // mapas diferentes jogados
  { id: 'night', stat: 'night', tiers: [1, 10, 50], icon: () => ICON.night },          // partida da meia-noite as 5h
  { id: 'sunday', stat: 'sunday', tiers: [1, 10, 50], icon: () => ICON.sunday },       // partida no domingo
  // roubo e Pulo do Gato
  { id: 'bank', stat: 'bank', tiers: [5, 25, 100], icon: () => ICON.bank },            // saque entregue (Cofre e Roubo ao Trem)
  { id: 'jewel', stat: 'jewel', tiers: [1, 10, 50], icon: () => ICON.jewel },          // joias entregues
  { id: 'bh', stat: 'bh', tiers: [1, 10, 50], icon: () => ICON.bh },                   // percurso do Pulo do Gato completo
  { id: 'bhrec', stat: 'bhRec', tiers: [1, 5, 25], icon: () => ICON.bhrec },           // recorde no Pulo do Gato
  // oficina e o tombo
  { id: 'wpnup', stat: 'wpnUp', tiers: [50, 250, 1000], icon: () => ICON.wpnup },      // niveis de arma subidos
  { id: 'unlock', stat: 'unlock', tiers: [25, 100, 500], icon: () => ICON.unlock },    // pecas e camos destravadas
  { id: 'death', stat: 'death', tiers: [100, 1000, 5000], icon: () => ICON.death },    // derrubado (todo mundo ganha essa)
];
const FIG_ALLCATS = ['pistol', 'smg', 'rifle', 'shotgun', 'sniper', 'lmg', 'melee']; // Canivete Suico: as do Arsenal (Especiais fora)
const FIG_KILLCAT = { melee: 'melee', pistol: 'pistol', sniper: 'sniper', shotgun: 'shotgun', special: 'special', frag: 'frag', car: 'car' };
const BY_STAT = {}; for (const f of FIGS) (BY_STAT[f.stat] ||= []).push(f);

let D = load();
function load() { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && typeof v === 'object') return { st: v.st || {}, got: v.got || {}, modes: v.modes || [], day: v.day || '', bmLast: v.bmLast || '', maps: v.maps || [], calls: v.calls || [] }; } catch { /* sem storage */ } return { st: {}, got: {}, modes: [], day: '', bmLast: '', maps: [], calls: [] }; }
let pushFn = null; export const figSetPush = (f) => { pushFn = f; }; // rovex.pushSoon (evita import circular)
let batch = false, dirty = false; // 26/11: um abate soma ate 7 contadores: grava UMA vez no fim do evento (nao 7)
function save() { if (batch) { dirty = true; return; } try { localStorage.setItem(KEY, JSON.stringify(D)); } catch { /* sem storage */ } pushFn?.(); }
export function figReload() { D = load(); } // a conta trocou o save (login)

let matchGot = []; // ganhas nesta partida (fim da partida mostra)
let M = { k: 0, d: 0, cats: new Set(), swiss: false }; // a partida de agora (abates, quedas, categorias que derrubaram)
export const figMatchStart = () => { matchGot = []; M = { k: 0, d: 0, cats: new Set(), swiss: false }; };
export const figMatchGot = () => matchGot.slice();
// degraus novos de um contador: grava e devolve [{ id, tier }]
function settle(stat) {
  const out = [];
  for (const f of BY_STAT[stat] || []) {
    const v = D.st[stat] || 0, have = D.got[f.id] || 0;
    let n = have; while (n < f.tiers.length && v >= f.tiers[n]) n++;
    if (n > have) { for (let k = have; k < n; k++) out.push({ id: f.id, tier: k }); D.got[f.id] = n; }
  }
  return out;
}
const note = (list) => { if (list.length) matchGot.push(...list); return list; };
// contador que soma (eventos da partida)
export function figAdd(stat, n = 1) { if (!n || !BY_STAT[stat]) return []; D.st[stat] = (D.st[stat] || 0) + n; const l = note(settle(stat)); save(); return l; }
// contador que vale o maior visto (nivel, prestigio, compras, maestrias)
export function figMax(stat, v) { if (!BY_STAT[stat] || !(v > (D.st[stat] || 0))) return []; D.st[stat] = v; const l = note(settle(stat)); save(); return l; }

// eventos da partida (main.js): tipos do chEvent e do gainXp
export function figEvent(e) {
  batch = true; dirty = false;
  try { figEventIn(e); } finally { batch = false; if (dirty) save(); }
}
function figEventIn(e) {
  switch (e.type) {
    case 'kill': {
      figAdd('kill'); if (e.head) figAdd('head'); if (e.collat) figAdd('collat');
      if (e.slide) figAdd('slide'); if (e.air) figAdd('air'); if (e.far) figAdd('far'); if (e.hip) figAdd('hip'); if (e.hooked) figAdd('hooked');
      if (FIG_KILLCAT[e.wpn]) figAdd(FIG_KILLCAT[e.wpn]);
      if (e.wpn && STREAKS[e.wpn]) figAdd('fx');
      if (e.streak) figMax('life', e.streak);
      M.k++; if (e.wpn) M.cats.add(e.wpn);
      if (!M.swiss && FIG_ALLCATS.every(c => M.cats.has(c))) { M.swiss = true; figAdd('swiss'); }
      break;
    }
    case 'death': M.d++; figAdd('death'); break;
    case 'double': figAdd('double'); break;
    case 'multi': figAdd('triple'); break;
    case 'assist': figAdd('assist'); break;
    case 'streak':
      figAdd('streak'); if (e.kind === 'nuke') figAdd('nuke');
      if (e.kind && STREAKS[e.kind] && !D.calls.includes(e.kind)) { D.calls.push(e.kind); save(); if (Object.keys(STREAKS).every(k => D.calls.includes(k))) figMax('streaksAll', 1); }
      break;
    case 'flagCap': figAdd('flag'); break;
    case 'win': figAdd('win'); if (M.d === 0 && M.k > 0) figAdd('flawless'); break;
    case 'match': {
      figAdd('match'); if (e.mode && !D.modes.includes(e.mode)) { D.modes.push(e.mode); save(); }
      if (e.map && !D.maps.includes(e.map)) { D.maps.push(e.map); save(); } figMax('maps', D.maps.length);
      if (M.k >= 25) figAdd('bigshow');
      const now = new Date(); if (now.getHours() < 5) figAdd('night'); if (now.getDay() === 0) figAdd('sunday');
      break;
    }
    case 'plant': case 'defuse': case 'zone': case 'revive': figAdd(e.type); break;
    case 'blimpDown': figAdd('down'); break;
    case 'wpnUp': figAdd('wpnUp'); break;
    case 'unlock': figAdd('unlock'); break;
    case 'bank': figAdd('bank'); if (e.jw) figAdd('jewel'); break;
    case 'bhDone': figAdd('bh'); if (e.rec) figAdd('bhRec'); break;
  }
}
// marcos que dependem do estado da conta (fim da partida e ao abrir o album). c = { level, prestige, mastery, buys, elite, supporter, dailyAll, modesAll }
export function figCheck(c) {
  const out = [];
  if (c.level) out.push(...figMax('level', c.level));
  if (c.prestige) out.push(...figMax('prestige', c.prestige));
  if (c.mastery) out.push(...figMax('mastery', c.mastery));
  if (c.buys) out.push(...figMax('buy', c.buys));
  if (c.elite) out.push(...figMax('elite', 1));
  if (c.supporter) out.push(...figMax('support', 1));
  if (c.modesAll && c.modesAll.every(m => D.modes.includes(m))) out.push(...figMax('modesAll', 1));
  if (c.dailyAll && c.day && D.day !== c.day) { D.day = c.day; out.push(...figAdd('daily')); } // dia com as 3 missoes feitas: conta 1
  if (c.gunsAll) out.push(...figMax('gunsAll', 1));
  if (c.camosAll) out.push(...figMax('camosAll', 1));
  if (c.skinsAll) out.push(...figMax('skinsAll', 1));
  if (c.bmDay && D.bmLast !== c.bmDay) { D.bmLast = c.bmDay; out.push(...figAdd('bmDay')); } // bmDay = dia da vitrine (semana-dia) com as 5 na conta: conta 1 por dia
  return out;
}
// album: cada colecao com o degrau atual, o proximo e o progresso
export function figAlbum() {
  return FIGS.map(f => { const have = D.got[f.id] || 0, v = D.st[f.stat] || 0, next = f.tiers[have];
    return { id: f.id, have, max: f.tiers.length, value: v, next: next ?? null, prog: next ? Math.min(1, v / next) : 1, tiers: f.tiers }; });
}
export const figTotal = () => FIGS.reduce((n, f) => n + (D.got[f.id] || 0), 0);
export const figMaxTotal = () => FIGS.reduce((n, f) => n + f.tiers.length, 0);
// desenho da figurinha: moldura da cor do nivel, icone no meio, numero do degrau embaixo
export function figCard(id, tier, opts = {}) {
  const f = FIGS.find(x => x.id === id); if (!f) return '';
  const col = FIG_TIERS[Math.min(tier, FIG_TIERS.length - 1)], locked = !!opts.locked, n = f.tiers[tier];
  return `<span class="fig${locked ? ' locked' : ''}" style="--fc:${locked ? '#8a857c' : col}" title="${t('fig_' + id, { n })}"><svg viewBox="0 0 48 48" aria-hidden="true">${f.icon()}</svg>${f.tiers.length > 1 ? `<b>${n >= 1000 ? (n / 1000) + 'k' : n}</b>` : ''}</span>`;
}
