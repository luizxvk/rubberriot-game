// Tema de Natal da tela (27/11 b, pedido dele: "deixa a tematica da HUD de Natal, seja criativo"). Liga com body.natal (1/12 a 6/1;
// no localhost sempre). Uma peca em destaque: o PISCA-PISCA de borracha pendurado no topo do cartaz (fio de tinta e 9 lampadas que
// acendem devagar, defasadas). O resto e quieto: neve acumulada escorrendo da borda do cartaz, Touca de Noel no "R" do titulo,
// circulo do Jogar listrado de bengala de doce e um montinho de neve na municao (CSS em style.css, bloco NATAL).
// So SVG/CSS parado; a unica animacao e a opacidade das 9 lampadas (nada por quadro em JS).
import { natalOn } from './lookglb.js';

const COLS = ['#d8322a', '#f2c94c', '#3f9a4a', '#4a7bd8'];
function lightsSvg() {
  const n = 9, W = 300, pts = [];
  let wire = 'M0 6';
  for (let i = 0; i < n; i++) {
    const x = 16 + i * (W - 32) / (n - 1), sag = 14 + (i % 2 ? 4 : 0);
    wire += ` Q${x - (W - 32) / (n - 1) / 2} ${sag + 8} ${x} ${sag}`; pts.push([x, sag]);
  }
  wire += ` Q${W - 8} ${pts[n - 1][1] + 6} ${W} 6`;
  const bulbs = pts.map(([x, y], i) => `<g class="xb" style="--i:${i};--c:${COLS[i % 4]}" transform="translate(${x} ${y}) rotate(${(i % 3 - 1) * 12})"><rect x="-3.2" y="-1" width="6.4" height="4" rx="1" fill="#141210"/><path class="xb-glass" d="M-4.6 2.6 Q-5.4 12 0 14.6 Q5.4 12 4.6 2.6 Z" stroke="#141210" stroke-width="1.6"/><path d="M-2 5 Q-2.6 9 -1 11" stroke="#fff" stroke-width="1.2" fill="none" opacity=".7" stroke-linecap="round"/></g>`).join('');
  return `<svg class="xmas-lights" viewBox="0 0 ${W} 34" preserveAspectRatio="none" aria-hidden="true"><path d="${wire}" fill="none" stroke="#141210" stroke-width="2.2" stroke-linecap="round"/>${bulbs}</svg>`;
}
// neve acumulada: borda de cima ondulada com 3 gotas escorrendo
const SNOWCAP = `<svg class="xmas-snow" viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true"><path d="M2 14 Q2 3 16 4 Q40 0 64 5 Q90 1 112 6 Q140 0 168 5 Q196 1 220 6 Q250 0 274 5 Q298 3 298 14 L298 15 Q280 17 266 15 Q262 24 256 15 Q214 18 170 15 Q166 25 160 15 Q100 18 58 15 Q54 22 48 15 Q22 17 2 15 Z" fill="#f7f4ec" stroke="#141210" stroke-width="2" stroke-linejoin="round"/></svg>`;
const HAT = `<svg class="xmas-hat" viewBox="0 0 60 52" aria-hidden="true"><path d="M8 40 Q14 10 34 8 Q50 7 54 26 Q48 18 40 20 Q30 24 30 40 Z" fill="#c8202a" stroke="#141210" stroke-width="3" stroke-linejoin="round"/><circle cx="54" cy="28" r="6" fill="#f7f4ec" stroke="#141210" stroke-width="3"/><rect x="2" y="37" width="34" height="11" rx="5.5" fill="#f7f4ec" stroke="#141210" stroke-width="3"/></svg>`;

export function mountNatalHud() {
  if (!natalOn()) return;
  document.body.classList.add('natal');
  const pf = document.querySelector('#scr-home .poster-frame');
  if (pf && !pf.querySelector('.xmas-snow')) pf.insertAdjacentHTML('afterbegin', SNOWCAP);
  // 27/11 b (print dele: no topo sobrepunha idioma, Apoiar e tela cheia): o pisca-pisca pendura na linha do perfil, logo acima do 'apresenta'
  const bt = pf?.querySelector('.bill-top'); if (bt && !pf.querySelector('.xmas-lights')) bt.insertAdjacentHTML('beforebegin', lightsSvg());
  const title = document.querySelector('#scr-home .title span');
  if (title && !title.querySelector('.xmas-hat')) title.insertAdjacentHTML('afterbegin', HAT);
}
