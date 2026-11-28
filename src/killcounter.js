// Contador de abates na arma (13/11, pedido dele, referencia do contador do COD): 15 modelos tematicos feitos no Blender
// (tools/blender/killcounter.py -> public/models/src/kc_<id>.glb), presos no lado ESQUERDO da arma. A peca 'screen' de cada
// um recebe a contagem de abates COM AQUELE MODELO de arma (progress.js wpnTracked), desenhada no estilo do tema.
// So na SUA arma (primeira pessoa, Arsenal e Loja): o boneco dos outros nunca carrega nem mostra (regra dele: pesa a memoria).
// Vendido na Loja (shared/shop.js, give 'kc:<id>'); o equipado fica so neste aparelho (rr_kc).
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { toon, outline } from './toon.js';
import { attachCharm } from './charms.js';

// id -> como a tela desenha. Nada repete: cada tema tem fundo, letra e enfeite proprios
export const KC = {
  despertador: { r: 'raro' }, radio: { r: 'raro' }, letreiro: { r: 'lendario' }, tv: { r: 'epico' }, dinamite: { r: 'epico' },
  caveira: { r: 'epico' }, ferradura: { r: 'raro' }, tinta: { r: 'raro' }, trofeu: { r: 'lendario' }, bigorna: { r: 'raro' },
  fliperama: { r: 'lendario' }, engrenagem: { r: 'epico' }, xerife: { r: 'epico' }, taximetro: { r: 'raro' }, cartola: { r: 'lendario' },
  el_cofre: { r: 'lendario' }, el_brasao: { r: 'lendario' }, el_coroa: { r: 'lendario' }, // ELITE (16/11): modelos do Blender, de graca pra quem assina
  // 27/11 (pedido dele): 2 por pacote da Loja (tools/blender/killcounter.py), so vendem no pacote
  painel: { r: 'epico', pack: 'estelar' }, observatorio: { r: 'epico', pack: 'estelar' }, lareira: { r: 'epico', pack: 'natalino' }, treno: { r: 'epico', pack: 'natalino' },
  pedestal: { r: 'epico', pack: 'marmore' }, obelisco: { r: 'epico', pack: 'marmore' }, cuco: { r: 'epico', pack: 'madeira' }, barril: { r: 'epico', pack: 'madeira' },
};
export const KC_IDS = Object.keys(KC);
const KEY = 'rr_kc';
export const getKc = () => { try { const v = localStorage.getItem(KEY); return KC[v] ? v : 'none'; } catch { return 'none'; } };
export const setKc = (id) => { try { localStorage.setItem(KEY, KC[id] ? id : 'none'); } catch { /* sem storage */ } };

const pad = (n, k) => String(Math.max(0, Math.min(10 ** k - 1, n | 0))).padStart(k, '0');
const SKULL = 'M12 2C6.48 2 2 6.03 2 11c0 2.77 1.39 5.24 3.56 6.89V21h3v-2h2v2h3v-2h2v2h3v-3.11C20.61 16.24 22 13.77 22 11c0-4.97-4.48-9-10-9zM8.5 14C7.12 14 6 12.88 6 11.5S7.12 9 8.5 9 11 10.12 11 11.5 9.88 14 8.5 14zm7 0c-1.38 0-2.5-1.12-2.5-2.5S14.12 9 15.5 9 18 10.12 18 11.5 16.88 14 15.5 14z';
function skull(g, x, y, s, col) { g.save(); g.translate(x - s / 2, y - s / 2); g.scale(s / 24, s / 24); g.fillStyle = col; g.fill(new Path2D(SKULL)); g.restore(); }
function fit(g, txt, font, maxW, size) { let s = size; do { g.font = font.replace('{s}', s); s -= 2; } while (g.measureText(txt).width > maxW && s > 8); }
// cada tema desenha a contagem do seu jeito (W x H do canvas, n = abates)
const DRAW = {
  // 27/11 (pedido dele): telas dos contadores dos pacotes, cada uma no estilo do seu tema
  painel(g, W, H, n) { // contagem regressiva verde de monitor de missao, com estrelinhas no fundo
    g.fillStyle = '#04120a'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(160,255,190,.35)'; for (let i = 0; i < 18; i++) g.fillRect((i * 53) % W, (i * 31) % H, 2, 2);
    g.fillStyle = '#5dff8f'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '800 26px Grandstander, sans-serif'; g.fillText('T+', W * 0.06, H * 0.5);
    g.textAlign = 'right'; fit(g, pad(n, 4), '400 {s}px Bowlby One, monospace', W * 0.7, 80); g.fillText(pad(n, 4), W * 0.95, H * 0.54); },
  observatorio(g, W, H, n) { // letreiro azul-noite com a contagem em dourado e uma constelacao pequena
    g.fillStyle = '#1c2038'; g.fillRect(0, 0, W, H); g.strokeStyle = '#c9b06a'; g.lineWidth = 2; g.beginPath(); g.moveTo(W * 0.05, H * 0.7); g.lineTo(W * 0.1, H * 0.3); g.lineTo(W * 0.16, H * 0.55); g.stroke();
    g.fillStyle = '#ffe9a8'; for (const [x, y] of [[0.05, 0.7], [0.1, 0.3], [0.16, 0.55]]) { g.beginPath(); g.arc(W * x, H * y, 3, 0, 7); g.fill(); }
    g.fillStyle = '#f2c94c'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '400 {s}px Bowlby One, sans-serif', W * 0.66, 60); g.fillText(String(n), W * 0.58, H * 0.55); },
  lareira(g, W, H, n) { // a boca da lareira: brasas e chamas desenhadas, a contagem em cima do fogo
    g.fillStyle = '#140806'; g.fillRect(0, 0, W, H); const gr = g.createLinearGradient(0, H, 0, H * 0.2); gr.addColorStop(0, '#ff6a1a'); gr.addColorStop(0.6, '#ffb21a'); gr.addColorStop(1, 'rgba(255,210,80,0)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(0, H); for (let i = 0; i <= 8; i++) g.lineTo(W * i / 8, H * (i % 2 ? 0.35 : 0.6)); g.lineTo(W, H); g.fill();
    g.fillStyle = '#fff4d0'; g.strokeStyle = '#3a1206'; g.lineWidth = 6; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '400 {s}px Bowlby One, sans-serif', W * 0.7, 110); g.strokeText(String(n), W / 2, H * 0.5); g.fillText(String(n), W / 2, H * 0.5); },
  treno(g, W, H, n) { // placa de madeira pintada de verde com bordinha de bengala e a contagem em creme
    g.fillStyle = '#1d5c32'; g.fillRect(0, 0, W, H); for (let x = -H; x < W; x += 18) { g.fillStyle = (x / 18) % 2 ? '#f7f2ea' : '#d4141a'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 9, 0); g.lineTo(x + 9 + H * 0.12, H * 0.12); g.lineTo(x + H * 0.12, H * 0.12); g.fill(); }
    g.fillStyle = '#f7f2ea'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, pad(n, 3), '400 {s}px Bowlby One, sans-serif', W * 0.8, 70); g.fillText(pad(n, 3), W / 2, H * 0.6); },
  pedestal(g, W, H, n) { // plaquinha de latao gravada, como etiqueta de museu
    const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#e8c46a'); gr.addColorStop(0.5, '#b8862b'); gr.addColorStop(1, '#e0b450'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#5a3e10'; g.lineWidth = 3; g.strokeRect(6, 6, W - 12, H - 12); g.fillStyle = '#3a2808'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '800 16px Grandstander, serif'; g.fillText('N.º', W * 0.18, H * 0.52); fit(g, pad(n, 4), '400 {s}px Bowlby One, serif', W * 0.62, 70); g.fillText(pad(n, 4), W * 0.6, H * 0.55); },
  obelisco(g, W, H, n) { // inscricao talhada na pedra, numeral romano ate 3999 (depois, algarismo)
    g.fillStyle = '#c9b8b2'; g.fillRect(0, 0, W, H); const R = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    let k = n | 0, s = ''; if (k <= 0) s = '0'; else if (k > 3999) s = String(k); else for (const [v, l] of R) while (k >= v) { s += l; k -= v; }
    g.fillStyle = '#5a4a44'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, s, '400 {s}px Bowlby One, serif', W * 0.92, 60); g.fillText(s, W / 2, H * 0.55); },
  cuco(g, W, H, n) { // mostrador de madeira clara com numeros romanos pequenos e a contagem no meio
    g.fillStyle = '#f0d9a8'; g.fillRect(0, 0, W, H); g.fillStyle = '#5a3a1a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 16px Grandstander, serif';
    ['XII', 'III', 'VI', 'IX'].forEach((l, i) => { const a = -Math.PI / 2 + i * Math.PI / 2; g.fillText(l, W / 2 + Math.cos(a) * W * 0.4, H / 2 + Math.sin(a) * H * 0.4); });
    fit(g, String(n), '400 {s}px Bowlby One, serif', W * 0.5, 72); g.fillText(String(n), W / 2, H * 0.52); },
  barril(g, W, H, n) { // tampa de carvalho com a contagem marcada a fogo
    g.fillStyle = '#c9955a'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(90,50,20,.45)'; g.lineWidth = 2; for (let y = 12; y < H; y += 22) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + 6, W * 0.6, y - 6, W, y + 3); g.stroke(); }
    g.fillStyle = '#2a1206'; g.shadowColor = 'rgba(255,120,30,.5)'; g.shadowBlur = 8; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '400 {s}px Bowlby One, serif', W * 0.6, 100); g.fillText(String(n), W / 2, H * 0.52); g.shadowBlur = 0; },
  despertador(g, W, H, n) { // mostrador de relogio: marcas de hora, ponteiros e o numero no meio
    g.fillStyle = '#f4ecd6'; g.fillRect(0, 0, W, H); g.strokeStyle = '#141210'; g.lineCap = 'round';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r1 = W * 0.44, r2 = W * (i % 3 ? 0.4 : 0.36); g.lineWidth = i % 3 ? 4 : 8; g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * r1, H / 2 + Math.sin(a) * r1); g.lineTo(W / 2 + Math.cos(a) * r2, H / 2 + Math.sin(a) * r2); g.stroke(); }
    g.lineWidth = 6; g.beginPath(); g.moveTo(W / 2, H / 2); g.lineTo(W / 2, H * 0.2); g.stroke();
    g.fillStyle = '#141210'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '800 {s}px Grandstander, sans-serif', W * 0.56, 96); g.fillText(String(n), W / 2, H * 0.6);
    skull(g, W / 2, H * 0.36, 30, '#c23a2c');
  },
  radio(g, W, H, n) { // dial ambar com escala e digitos de valvula
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#ffcf6b'); gr.addColorStop(1, '#e08a1e'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(60,30,0,.55)'; g.lineWidth = 3; for (let i = 0; i <= 20; i++) { const x = W * 0.06 + i * W * 0.044; g.beginPath(); g.moveTo(x, H * 0.08); g.lineTo(x, H * (i % 5 ? 0.2 : 0.3)); g.stroke(); }
    g.fillStyle = '#3a1a00'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, pad(n, 4), '800 {s}px Bowlby One, Grandstander, sans-serif', W * 0.8, 92); g.fillText(pad(n, 4), W / 2, H * 0.64);
    g.fillStyle = '#c23a2c'; g.fillRect(W * (0.1 + Math.min(0.8, n / 1000 * 0.8)), H * 0.05, 5, H * 0.32); // agulha anda com os abates
  },
  letreiro(g, W, H, n) { // marquise de cinema: lampadas formando os digitos
    g.fillStyle = '#141210'; g.fillRect(0, 0, W, H);
    const c2 = document.createElement('canvas'); c2.width = 64; c2.height = 24; const q = c2.getContext('2d'); q.fillStyle = '#fff'; q.font = '800 22px Grandstander, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(String(n), 32, 13);
    const px = q.getImageData(0, 0, 64, 24).data, sx = W / 64, sy = H / 24;
    for (let y = 0; y < 24; y += 2) for (let x = 0; x < 64; x += 2) { const on = px[(y * 64 + x) * 4 + 3] > 90; g.fillStyle = on ? '#ffd23a' : 'rgba(255,210,58,.12)'; g.beginPath(); g.arc(x * sx + sx, y * sy + sy, Math.min(sx, sy) * 0.85, 0, 7); g.fill(); }
  },
  tv(g, W, H, n) { // fosforo verde com linhas de varredura
    g.fillStyle = '#0d2a14'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#7dff9a'; g.shadowColor = '#7dff9a'; g.shadowBlur = 18; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '400 {s}px "Courier New", monospace', W * 0.8, 120); g.fillText(String(n), W / 2, H * 0.58);
    g.shadowBlur = 0; g.font = '700 26px "Courier New", monospace'; g.fillText('ABATES', W / 2, H * 0.17);
    g.fillStyle = 'rgba(0,0,0,.28)'; for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 3);
  },
  dinamite(g, W, H, n) { // cronometro de bomba: digitos de 7 segmentos vermelhos
    g.fillStyle = '#120404'; g.fillRect(0, 0, W, H); const s = pad(n, 4), cw = W / 4.6;
    const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
    for (let i = 0; i < 4; i++) { const x = W * 0.08 + i * cw * 1.05, y = H * 0.12, w = cw * 0.8, h = H * 0.76, t = w * 0.16;
      const R = { a: [x, y, w, t], b: [x + w - t, y, t, h / 2], c: [x + w - t, y + h / 2, t, h / 2], d: [x, y + h - t, w, t], e: [x, y + h / 2, t, h / 2], f: [x, y, t, h / 2], g: [x, y + h / 2 - t / 2, w, t] };
      for (const k of 'abcdefg') { g.fillStyle = SEG[s[i]].includes(k) ? '#ff3b2a' : 'rgba(255,59,42,.1)'; g.fillRect(...R[k]); } }
  },
  caveira(g, W, H, n) { // pergaminho pirata
    g.fillStyle = '#e8d6a8'; g.fillRect(0, 0, W, H); g.strokeStyle = '#6b4a2a'; g.lineWidth = 6; g.strokeRect(6, 6, W - 12, H - 12);
    skull(g, H * 0.5, H / 2, H * 0.62, '#141210');
    g.fillStyle = '#7a1c12'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '400 {s}px Bowlby One, Grandstander, serif', W * 0.6, 84); g.fillText(String(n), W * 0.6, H * 0.55);
  },
  ferradura(g, W, H, n) { // plaquinha de latao gravada
    const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#f0cf6a'); gr.addColorStop(1, '#a8741a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = '#5a3a08'; for (const [x, y] of [[14, 14], [W - 14, 14], [14, H - 14], [W - 14, H - 14]]) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'NÂº ' + n, '800 {s}px Grandstander, serif', W * 0.84, 80);
    g.fillStyle = 'rgba(255,240,200,.6)'; g.fillText('NÂº ' + n, W / 2 + 2, H / 2 + 3); g.fillStyle = '#4a2c04'; g.fillText('NÂº ' + n, W / 2, H / 2);
  },
  tinta(g, W, H, n) { // rotulo da lata com respingo atras do numero
    g.fillStyle = '#faf8f2'; g.fillRect(0, 0, W, H); g.fillStyle = '#e0301e';
    g.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, r = H * (i % 2 ? 0.28 : 0.44); g.lineTo(W / 2 + Math.cos(a) * r * 1.5, H / 2 + Math.sin(a) * r); } g.fill();
    g.fillStyle = '#141210'; g.fillRect(0, 0, W, H * 0.12); g.fillRect(0, H * 0.88, W, H * 0.12);
    g.fillStyle = '#faf8f2'; g.strokeStyle = '#141210'; g.lineWidth = 8; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '800 {s}px Grandstander, sans-serif', W * 0.7, 96); g.strokeText(String(n), W / 2, H * 0.53); g.fillText(String(n), W / 2, H * 0.53);
  },
  trofeu(g, W, H, n) { // placa preta de trofeu com letra dourada
    g.fillStyle = '#141210'; g.fillRect(0, 0, W, H); g.strokeStyle = '#e0b13a'; g.lineWidth = 4; g.strokeRect(8, 8, W - 16, H - 16);
    g.fillStyle = '#e0b13a'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '400 {s}px Bowlby One, Grandstander, serif', W * 0.7, 80); g.fillText(String(n), W / 2, H * 0.54);
    g.font = '800 18px Grandstander, sans-serif'; g.fillText('â˜…', W * 0.12, H / 2); g.fillText('â˜…', W * 0.88, H / 2);
  },
  bigorna(g, W, H, n) { // giz no ferro: tracinhos de contagem + o numero
    g.fillStyle = '#2b2e31'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(236,233,225,.9)'; g.lineWidth = 4; g.lineCap = 'round';
    const k = Math.min(n, 5); for (let i = 0; i < k; i++) { const x = W * 0.12 + i * 12; g.beginPath(); g.moveTo(x, H * 0.2); g.lineTo(x + 2, H * 0.8); g.stroke(); }
    if (k === 5) { g.beginPath(); g.moveTo(W * 0.08, H * 0.7); g.lineTo(W * 0.12 + 56, H * 0.3); g.stroke(); }
    g.fillStyle = 'rgba(236,233,225,.92)'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '700 {s}px Grandstander, sans-serif', W * 0.5, 80); g.fillText(String(n), W * 0.66, H * 0.54);
  },
  fliperama(g, W, H, n) { // placar de 8 bits
    g.fillStyle = '#0a1a4a'; g.fillRect(0, 0, W, H); g.imageSmoothingEnabled = false;
    const c2 = document.createElement('canvas'); c2.width = 48; c2.height = 36; const q = c2.getContext('2d'); q.fillStyle = '#5cf2ff'; q.font = '700 13px monospace'; q.textAlign = 'center'; q.fillText('HI', 24, 11); q.fillStyle = '#fff'; q.font = '700 16px monospace'; q.fillText(pad(n, 5), 24, 29);
    g.drawImage(c2, 0, 0, W, H);
  },
  engrenagem(g, W, H, n) { // tambores de odometro de cobre
    g.fillStyle = '#3a1e0e'; g.fillRect(0, 0, W, H); const s = pad(n, 4), cw = W * 0.17;
    for (let i = 0; i < 4; i++) { const x = W * 0.16 + i * cw * 1.04, gr = g.createLinearGradient(0, H * 0.32, 0, H * 0.68); gr.addColorStop(0, '#6b3a1a'); gr.addColorStop(0.5, '#f2d6a2'); gr.addColorStop(1, '#6b3a1a');
      g.fillStyle = gr; g.fillRect(x, H * 0.32, cw, H * 0.36); g.fillStyle = '#2a1206'; g.font = `800 ${Math.round(H * 0.28)}px Grandstander, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s[i], x + cw / 2, H * 0.51); }
  },
  // ---- ELITE (16/11): violeta da Rovex Elite + dourado ----
  el_cofre(g, W, H, n) { // disco de cofre: marcas douradas em volta, numero no meio
    const gr = g.createRadialGradient(W / 2, H / 2, 4, W / 2, H / 2, W / 2); gr.addColorStop(0, '#3b2a7a'); gr.addColorStop(1, '#1b1240'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#e0b13a'; g.lineCap = 'round'; for (let i = 0; i < 40; i++) { const a = i * Math.PI / 20, r1 = W * 0.47, r2 = W * (i % 5 ? 0.43 : 0.39); g.lineWidth = i % 5 ? 3 : 6; g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * r1, H / 2 + Math.sin(a) * r1); g.lineTo(W / 2 + Math.cos(a) * r2, H / 2 + Math.sin(a) * r2); g.stroke(); }
    g.fillStyle = '#f2c94c'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '400 {s}px Bowlby One, sans-serif', W * 0.6, 96); g.fillText(String(n), W / 2, H * 0.54);
    g.fillStyle = '#c4b5fd'; g.font = '800 18px Grandstander, sans-serif'; g.fillText('ELITE', W / 2, H * 0.25);
  },
  el_brasao(g, W, H, n) { // placa violeta com estrela e contagem dourada
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#8b5cf6'); gr.addColorStop(1, '#4f46e5'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#f2c94c'; g.lineWidth = 8; g.strokeRect(6, 6, W - 12, H - 12);
    g.fillStyle = '#f2c94c'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '400 {s}px Bowlby One, sans-serif', W * 0.7, 100); g.fillText(String(n), W / 2, H * 0.58);
    g.save(); g.translate(W / 2 - 14, H * 0.12); g.scale(1.2, 1.2); g.fill(new Path2D('M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z')); g.restore();
  },
  el_coroa(g, W, H, n) { // faixa de veludo violeta com a contagem em letras douradas
    g.fillStyle = '#2a1b5c'; g.fillRect(0, 0, W, H); g.fillStyle = '#8b5cf6'; for (let x = 0; x < W; x += 24) g.fillRect(x, 0, 10, H);
    g.fillStyle = 'rgba(20,10,40,.55)'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#f2c94c'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, pad(n, 4), '400 {s}px Bowlby One, sans-serif', W * 0.86, 96); g.fillText(pad(n, 4), W / 2, H * 0.55);
  },
  xerife(g, W, H, n) { // cartaz de PROCURADO
    g.fillStyle = '#e9d9b0'; g.fillRect(0, 0, W, H); g.fillStyle = '#5a3a1a'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '400 30px Bowlby One, serif'; g.fillText('PROCURADO', W / 2, H * 0.22);
    fit(g, String(n), '400 {s}px Bowlby One, serif', W * 0.66, 92); g.fillText(String(n), W / 2, H * 0.6);
    g.font = '800 20px Grandstander, serif'; g.fillText('ABATES', W / 2, H * 0.85);
  },
  taximetro(g, W, H, n) { // visor de taximetro: tambores brancos em fundo preto, com "R$" de bandeirada
    g.fillStyle = '#0c0c0c'; g.fillRect(0, 0, W, H); const s = pad(n, 5), cw = W * 0.12;
    g.fillStyle = '#ffd23a'; g.font = '800 30px Grandstander, sans-serif'; g.textBaseline = 'middle'; g.fillText('R$', W * 0.05, H / 2);
    for (let i = 0; i < 5; i++) { const x = W * 0.28 + i * cw * 1.08; g.fillStyle = '#f4f1e8'; g.fillRect(x, H * 0.15, cw, H * 0.7); g.fillStyle = '#141210'; g.font = `800 ${Math.round(H * 0.5)}px "Courier New", monospace`; g.textAlign = 'center'; g.fillText(s[i], x + cw / 2, H * 0.53); g.textAlign = 'left'; }
  },
  cartola(g, W, H, n) { // faixa roxa de magico com estrelas e o numero dourado
    g.fillStyle = '#4b2a8a'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,224,120,.75)';
    for (const [x, y] of [[0.08, 0.3], [0.9, 0.7], [0.2, 0.8], [0.8, 0.25]]) { g.font = '700 22px serif'; g.fillText('âœ¦', W * x, H * y); }
    g.fillStyle = '#ffd86b'; g.strokeStyle = '#2a124a'; g.lineWidth = 6; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, String(n), '400 {s}px Bowlby One, Grandstander, serif', W * 0.62, 96); g.strokeText(String(n), W / 2, H * 0.55); g.fillText(String(n), W / 2, H * 0.55);
  },
};

const LOAD = new Map(), loader = new GLTFLoader();
function model(id) {
  if (!LOAD.has(id)) LOAD.set(id, loader.loadAsync(import.meta.env.BASE_URL + `models/src/kc_${id}.glb`).then((gl) => {
    gl.scene.updateMatrixWorld(true);
    const parts = [], box = new THREE.Box3(); let scr = null;
    gl.scene.traverse((o) => { if (!o.isMesh) return; const geo = o.geometry.clone().applyMatrix4(o.matrixWorld).rotateX(Math.PI / 2); geo.computeBoundingBox(); box.union(geo.boundingBox); // rotateX: o glTF do Blender vira Z-cima em Y-cima; volta a frente pra +Z
      if (/^screen/.test(o.name) || o.material?.name === 'screen') scr = geo; else parts.push({ geo, col: o.material?.color?.clone() || new THREE.Color(0xcccccc) }); });
    const s = box.getSize(new THREE.Vector3()), k = 1 / Math.max(s.x, s.y), c = box.getCenter(new THREE.Vector3());
    for (const g of [...parts.map(p => p.geo), scr].filter(Boolean)) { g.translate(-c.x, -c.y, -box.min.z); g.scale(k, k, k); g.computeBoundingBox(); } // tamanho 1, costas no z = 0 (encosta na arma)
    return { parts, scr, depth: s.z * k };
  }).catch(e => { console.warn('contador', id, e); return null; }));
  return LOAD.get(id);
}

// tela: canvas na proporcao da peca 'screen'; redesenha so quando o numero muda
function makeScreen(geo, id) {
  const b = geo.boundingBox, w = b.max.x - b.min.x, h = b.max.y - b.min.y, W = 256, H = Math.max(64, Math.round(256 * h / w / 16) * 16);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); mesh.position.z += 0.004; // um tico pra frente: sem brigar com a peca de tras
  let last = -1;
  const draw = (n) => { if (n === last) return; last = n; const g = cv.getContext('2d'); g.save(); g.clearRect(0, 0, W, H); g.translate(0, H); g.scale(1, -1); /* o UV do Blender chega de cabeca pra baixo */ (DRAW[id] || DRAW.trofeu)(g, W, H, n); g.restore(); tex.needsUpdate = true; };
  return { mesh, draw };
}
// monta o contador solto (Loja e Arsenal): grupo com tamanho 1 de altura/largura, frente pra +Z
export function kcObject(id, kills = 0) {
  const root = new THREE.Group(); root.userData.noFx = true;
  root.userData.ready = model(id).then((M) => {
    if (!M) return;
    for (const p of M.parts) { const m = new THREE.Mesh(p.geo, toon(p.col.getHex())); outline(m, 0.0045); /* traco fino igual ao do chaveiro (13/11) */ m.userData.noFx = true; root.add(m); }
    if (M.scr) { const S = makeScreen(M.scr, id); S.draw(kills); S.mesh.userData.noFx = true; root.add(S.mesh); root.userData.kcDraw = S.draw; }
    root.traverse(o => { o.userData.noFx = true; }); // contorno incluso: nunca conta como peca da arma
  });
  root.userData.setKills = (n) => root.userData.kcDraw?.(n);
  return root;
}

const ray = new THREE.Raycaster(), RO = new THREE.Vector3(), RD = new THREE.Vector3();
const KC_SIZE = 0.075; // tamanho em relacao ao comprimento da arma (13/11, pedido dele: bem menor) (mexer so aqui)
const KC_FLAT = 0.12; // 27/11 (M9, pedido dele: contador solto do lado): vao medio maximo = metade disso, desnivel maximo = o dobro (era 0,45: encostava na peca saltada e o resto ficava no ar)
const KC_TURN = 0.55, KC_TILT = 0.3; // vira pra camera de quem atira: pra tras e um pouco pra cima. 14/11 (pedido dele: "grudado"): 0,95 -> 0,55, girado demais so a quina encostava e o resto saia pra fora
// mapa da lateral esquerda (27/11): grade (y, z) no espaco da arma com o x mais de fora (menor) de todas as pecas. Devolve
// probe(z, y) = x da pele naquele ponto, ou null onde nao tem arma. Celula ~L/320 (3 a 4 mm numa arma comprida)
const TA = new THREE.Vector3(), TB = new THREE.Vector3(), TC = new THREE.Vector3(), MR = new THREE.Matrix4();
function sideMap(T, inv, box, L) {
  const c = Math.max(0.002, L / 320), nz = Math.ceil((box.max.z - box.min.z) / c) + 2, ny = Math.ceil((box.max.y - box.min.y) / c) + 2;
  const M = new Float32Array(nz * ny).fill(Infinity), z0 = box.min.z - c * 0.5, y0 = box.min.y - c * 0.5;
  for (const o of T) {
    const P = o.geometry.attributes.position; if (!P) continue; const ix = o.geometry.index, n = ix ? ix.count : P.count;
    MR.multiplyMatrices(inv, o.matrixWorld);
    const W = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { TA.fromBufferAttribute(P, i).applyMatrix4(MR); W[i * 3] = TA.x; W[i * 3 + 1] = TA.y; W[i * 3 + 2] = TA.z; }
    for (let t = 0; t + 2 < n; t += 3) {
      const a = (ix ? ix.getX(t) : t) * 3, b = (ix ? ix.getX(t + 1) : t + 1) * 3, d = (ix ? ix.getX(t + 2) : t + 2) * 3;
      const az = W[a + 2], ay = W[a + 1], bz = W[b + 2], by = W[b + 1], dz = W[d + 2], dy = W[d + 1];
      const den = (by - dy) * (az - dz) + (dz - bz) * (ay - dy); if (Math.abs(den) < 1e-12) continue; // face de quina (vista de lado vira linha)
      const iz0 = Math.max(0, Math.ceil((Math.min(az, bz, dz) - z0) / c - 0.5)), iz1 = Math.min(nz - 1, Math.floor((Math.max(az, bz, dz) - z0) / c - 0.5));
      const iy0 = Math.max(0, Math.ceil((Math.min(ay, by, dy) - y0) / c - 0.5)), iy1 = Math.min(ny - 1, Math.floor((Math.max(ay, by, dy) - y0) / c - 0.5));
      for (let iy = iy0; iy <= iy1; iy++) { const y = y0 + (iy + 0.5) * c;
        for (let iz = iz0; iz <= iz1; iz++) { const z = z0 + (iz + 0.5) * c;
          const l1 = ((by - dy) * (z - dz) + (dz - bz) * (y - dy)) / den, l2 = ((dy - ay) * (z - dz) + (az - dz) * (y - dy)) / den, l3 = 1 - l1 - l2;
          if (l1 < -1e-4 || l2 < -1e-4 || l3 < -1e-4) continue;
          const x = l1 * W[a] + l2 * W[b] + l3 * W[d], k = iy * nz + iz; if (x < M[k]) M[k] = x; } }
    }
  }
  const probe = (z, y) => { const iz = Math.floor((z - z0) / c), iy = Math.floor((y - y0) / c); if (iz < 0 || iy < 0 || iz >= nz || iy >= ny) return null; const v = M[iy * nz + iz]; return v === Infinity ? null : v; };
  probe.cell = c; return probe;
}
// prende no lado esquerdo da arma (o que quem atira ve), na altura do corpo, entre o cabo e o meio
export function attachKc(gun, id, kills = 0) {
  if (!gun) return null;
  if (gun.userData.kc) { gun.remove(gun.userData.kc); gun.userData.kc = null; }
  if (!id || id === 'none' || !KC[id]) return null;
  gun.updateWorldMatrix(true, true);
  const inv = gun.matrixWorld.clone().invert(), box = new THREE.Box3(), part = new THREE.Box3(), rel = new THREE.Matrix4(); let n = 0;
  gun.traverse((o) => {
    if (!o.isMesh || !o.geometry || o.userData.noFx || o.material?.isShaderMaterial || o.material?.transparent || o.material?.side === THREE.BackSide) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    part.copy(o.geometry.boundingBox).applyMatrix4(rel.multiplyMatrices(inv, o.matrixWorld)); box.union(part); n++;
  });
  if (!n) return null;
  const size = box.getSize(new THREE.Vector3()), L = Math.max(size.x, size.y, size.z), u = gun.userData, S = L * KC_SIZE;
  const zR = u.gripR?.position.z ?? box.max.z - size.z * 0.35, zL = u.gripL?.position.z ?? zR - size.z * 0.3, long = Math.abs(zL - zR) > size.z * 0.2;
  const zs = long ? zR + (zL - zR) * 0.48 : zR - size.z * 0.16; // 13/11: no meio do receptor (perto do cabo ficava colado na camera mirando e parecia solto)
  // raios de fora pra dentro na lateral esquerda contra TODAS as pecas (o pente de tambor/de lado e peca propria: antes so a maior
  // peca contava, o contador entrava no pente e piscava). Lado das faces nao importa (arma espelhada)
  const T = []; gun.traverse((o) => { if (o.isMesh && o.geometry && !o.userData.noFx && !o.userData.stk && !o.material?.isShaderMaterial && !o.material?.transparent && o.material?.side !== THREE.BackSide) T.push(o); });
  // 27/11 (L4, FPS ao nascer): cada raio testava a malha inteira e a busca chegava a ~2000 raios (921 ms na Metralha, medido em
  // tools/charm-check.html). Agora a lateral esquerda vira um mapa (y, z) -> x mais de fora, rasterizando os triangulos UMA vez;
  // cada "raio" e uma leitura. Mesmo resultado do raio vindo de -x (a primeira pele que ele toca)
  const probe = sideMap(T, inv, box, L);
  // procura do meio do receptor PRA TRAS primeiro (pedido dele: pente que atrapalha a vista = contador mais pra tras), depois pra frente.
  // Aceita so lateral LISA embaixo do contador inteiro (9 raios; nada saltado = nenhuma peca atravessando)
  let at = null, best = null; // best: o melhor ponto permitido quando nenhum e liso (mais raios na arma, menos relevo)
  search: for (const dz of [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, ...Array.from({ length: 18 }, (_, i) => -0.5 * (i + 1))]) /* pra frente ate o guarda-mao */ {
    const back = zR > zL ? 1 : -1, z = zs + dz * S * back; // "pra tras" = pro lado do cabo
    if (z < box.min.z + S || z > box.max.z - S) continue;
    // arma comprida: nada em cima das maos (a luva tampava) nem passando do cabo pra coronha (saia da tela); entre as maos ou no guarda-mao
    const hg = S * 0.6 + 0.03; if (long && ((zR - z) * back < hg || Math.abs(z - zL) < hg)) continue;
    for (const yk of [0.42, 0.34, 0.5, 0.28, 0.58, 0.22, 0.66, 0.74]) {
      const y = box.min.y + size.y * yk, xs = [];
      for (const dzz of [-0.45, -0.22, 0, 0.22, 0.45]) for (const dy of [-0.4, -0.2, 0, 0.2, 0.4]) xs.push(probe(z + dzz * S, y + dy * S)); // 27/11: 25 pontos (o mapa e de graca; 9 nao viam ressalto estreito)
      // 27/11: o que conta e o VAO MEDIO atras do contador (mg): lateral lisa com um ressalto estreito encostava nele e o resto ficava no ar
      const hit = xs.filter(v => v !== null), mn = hit.length ? Math.min(...hit) : 0, mg = hit.length ? hit.reduce((s0, v) => s0 + v - mn, 0) / hit.length : Infinity;
      if (hit.length >= 14) { const sc = hit.length / 25 - mg / S * 12; if (!best || sc > best.sc) best = { sc, at: new THREE.Vector3(mn, y, z) }; }
      if (hit.length < 22) continue; // a arma e uma malha so e o receptor tem 5 cm: 1 raio perdido (furo, quina) passa
      if (mg > S * KC_FLAT * 0.5 || Math.max(...hit) - mn > S * KC_FLAT * 2) continue;
      at = new THREE.Vector3(mn, y, z); break search;
    }
  }
  if (!at && best) at = best.at; // sem lateral lisa: o melhor ponto permitido (fora das maos), encostado no ponto mais saltado
  if (!at) for (const yk of [0.34, 0.42, 0.28, 0.5]) { const x = probe(zs, box.min.y + size.y * yk); if (x !== null) { at = new THREE.Vector3(x, box.min.y + size.y * yk, zs); break; } } // arma sem lateral lisa: o ponto antigo
  if (!at) return null; // nenhum raio pegou a arma: melhor sem contador que solto no ar
  const k = kcObject(id, kills);
  k.scale.setScalar(S); k.position.copy(at); k.rotation.set(-KC_TILT, -Math.PI / 2 + KC_TURN, 0, 'YXZ'); // frente do lado esquerdo, virada pra quem segura a arma
  // sem flick (regra dele): girado, a quina de tras entrava na arma e as faces brigavam. Acha a quina mais pra dentro (+x)
  // da caixa do modelo (1 x 1 x ate 0,7 de fundo) e afasta tudo ate ela ficar fora da pele, com folga
  // conta exata quando o modelo chega: o vertice que mais entra na arma (+x) encosta na pele com uma folguinha
  k.position.x = at.x - S * 0.6; // provisorio (ainda sem malha)
  k.userData.ready?.then(() => {
    if (gun.userData.kc !== k) return; const tFit = performance.now();
    k.position.x = 0; k.updateMatrix(); let inX = -Infinity; const c = new THREE.Vector3(), V = [];
    k.traverse(o => { const P = o.isMesh && o.material?.side !== THREE.BackSide && o.geometry.attributes.position; if (!P) return; o.updateMatrix(); for (let i = 0; i < P.count; i++) { c.fromBufferAttribute(P, i); if (o.parent !== k) c.applyMatrix4(o.matrix); c.applyMatrix4(k.matrix); V.push(c.x, c.y, c.z); if (c.x > inX) inX = c.x; } });
    // 27/11 (M9, pedido dele: contador solto do lado): o contador e inclinado (KC_TILT), entao a quina mais funda dele fica no ALTO,
    // e o encaixe encostava ela no ponto mais saltado da lateral (as vezes embaixo): sobrava 7 a 11 mm de vao. Agora e primeiro
    // contato de verdade: cada vertice do contador se compara com a pele atras dele no mapa da lateral (sideMap)
    let off = Infinity; const cc = probe.cell;
    for (let i = 0; i < V.length; i += 3) { // cada vertice contra a pele atras dele, e as 8 celulas vizinhas (3 a 4 mm): nunca entra (sem flick)
      let s = Infinity; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const g = probe(V[i + 2] + b * cc, V[i + 1] + a * cc); if (g !== null && g < s) s = g; }
      if (s < Infinity) off = Math.min(off, s - V[i]);
    }
    k.position.x = Number.isFinite(off) ? off - S * 0.025 : at.x - (Number.isFinite(inX) ? inX : S * 0.6) - S * 0.025; k.userData.fitMs = performance.now() - tFit;
  });
  gun.add(k); gun.userData.kc = k;
  // 14/11: o chaveiro sai da frente do contador (charms.js pula os pontos perto dele): pendura de novo, agora sabendo onde o contador ficou
  const C = gun.userData.charm; if (C) attachCharm(gun, C.id, C.side);
  return k;
}
