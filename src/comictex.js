// Texturas de quadrinho do cenario (27/11, pedidos dele: "texturas comicas nos materiais do chao, madeira, ferro etc";
// depois: "cada parede de cada mapa com textura unica, pra nao ficar repetido", "casas, paredes, predios, tudo unico" e
// "chao com textura unica, nada mixado").
// Tudo desenhado a mao em canvas na tela de carregamento (nenhum arquivo baixado) e guardado numa UNICA textura em camadas
// (2 canais: vermelho = traco de tinta que escurece a cor do Blender, verde = brilho que clareia). A cor de cada peca continua
// a do Blender. O material do mapa ja existente ganha isso: 0 chamada de desenho nova, 1 programa, aquecido antes da partida.
//
// Sem repeticao:
// - cada mapa desenha as SUAS texturas (semente pelo nome do mapa): a madeira da Vila nao e a do Patio;
// - cada superficie tem V variacoes; cada trecho de parede (quadro da textura) sorteia uma, pela posicao do quadro e do plano
//   da parede. A ESTRUTURA (emenda de tabua, fileira de tijolo, rebite) e igual nas variacoes e casa entre os quadros; os
//   ENFEITES (no, rachadura, mancha, descascado) ficam dentro do quadro, entao trocar de variacao nao corta nada;
// - casa: cada uma das 6 cores de parede do Blender (wall_0..5) vira um ESTILO de casa (lambri, reboco, tijolo, pedra
//   talhada, enxaimel, tabua em pe), e a ordem dos estilos muda por mapa;
// - predio/muro (concreto), Casa da Moeda (pedra talhada), cadeia (bloco pintado), interior (papel de parede), deserto (adobe)
//   tem desenho proprio. Chao: uma textura so por piso (terra, areia, asfalto, paralelepipedo, tabua).
import * as THREE from 'three';
import { toon } from './toon.js';

const S = 256; // lado de cada camada
const V = 3;   // variacoes por superficie
export const SURF = { none: 0, wood: 1, metal: 2, ribs: 3, brick: 4, cobble: 5, concrete: 6, shingle: 7, sand: 8, leaf: 9, cloth: 10, rock: 11, dirt: 12,
  clapboard: 13, stucco: 14, ashlar: 15, halftimber: 16, batten: 17, adobe: 18, wallpaper: 19, cinder: 20, paving: 21 };
const NAMES = Object.keys(SURF).filter(k => SURF[k] > 0).sort((a, b) => SURF[a] - SURF[b]);
// metros que uma repeticao (um quadro) cobre no mundo, na ordem de SURF (indice 0 = liso)
const TILE = [1, 1, 2, 2, 1.6, 1.8, 2.4, 1.6, 2, 1.6, 1, 3.2, 3, 1.6, 2.4, 2, 2.4, 1.6, 2, 1.2, 1.6, 3];

// ---------- nome do material do Blender -> superficie ----------
const HOUSE = ['clapboard', 'stucco', 'brick', 'ashlar', 'halftimber', 'batten'];
const RULES = [
  [/^(wood|counter_wood|st_wood|shed$|shed_d|cabin_white|t_luxmold|panel|crate)/, 'wood'],
  [/^(cont_\d)/, 'ribs'],
  [/^(iron|metal|steel|bh_steel|rust|dumpster|hull|crane_yellow|copper|brass|prison_iron|prison_locker|t_smokebox|t_rivet|t_seam|t_redd|t_greend|t_cream|loco_red|plate|silo_white|fork_yellow|kiosk|st_can|cont_door|hazard_black)/, 'metal'],
  [/^(brick|st_brick)/, 'brick'],
  [/^(stone|granite|marble_joint)/, 'cobble'],
  [/^(ballast|sand|hay|sandbag)/, 'sand'],
  [/^(rock|cliff|mesa|coal)/, 'rock'],
  [/^(concrete)/, 'concrete'],
  [/^(adobe)/, 'adobe'],
  [/^(hw_)/, 'wallpaper'],
  [/^(prison_cream|prison_green)/, 'cinder'],
  [/^(gw_cream|gw_red)/, 'ashlar'],
  [/^(st_wall)/, 'batten'],
  [/^(roof_|shed_roof|cabin_roof|gw_up)/, 'shingle'],
  [/^(hedge|cactus|bd_hill|flower|canopy)/, 'leaf'],
  [/^(cloth|awning|rope|prison_matt|prison_stripe|fab_)/, 'cloth'],
];
const hashStr = (s) => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
// mapId: casas com estilo diferente em cada mapa
export function surfOf(name, mapId = '') {
  const n = String(name || '').replace(/^(vila_|map_)/, '').replace(/\.\d+$/, '');
  const w = /^wall_(\d)/.exec(n);
  if (w) return SURF[HOUSE[(+w[1] + hashStr(mapId)) % HOUSE.length]];
  for (const [re, k] of RULES) if (re.test(n)) return SURF[k];
  return 0;
}
// chao aberto do mapa (o plano do jogo): uma textura so
export function groundSurf(M) { return M?.theme === 'deserto' || M?.theme === 'ilha' ? SURF.sand : SURF.dirt; }

// ---------- desenho ----------
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const INK = (a = 1) => `rgba(255,0,0,${a})`, HI = (a = 1) => `rgba(0,255,0,${a})`;
// estrutura: desenha 9 vezes (deslocada um lado pra cada direcao) = repete sem emenda; mesma semente nas 9
function tiled(g, seed, draw) { for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { g.save(); g.translate(dx, dy); draw(rng(seed)); g.restore(); } }
const line = (g, pts, w, style) => { g.lineWidth = w; g.strokeStyle = style; g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.stroke(); };
const dot = (g, x, y, r, style) => { g.fillStyle = style; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
const ring = (g, x, y, rx, ry, w, style) => { g.lineWidth = w; g.strokeStyle = style; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.stroke(); };
const poly = (g, pts, w, style, close = true) => { g.lineWidth = w; g.strokeStyle = style; g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); if (close) g.closePath(); g.stroke(); };
function halftone(g, cx, cy, R, step, max, style) { for (let y = -R; y <= R; y += step) for (let x = -R + ((y / step) % 2 ? step / 2 : 0); x <= R; x += step) { const d = Math.hypot(x, y) / R; if (d < 1) dot(g, cx + x, cy + y, max * (1 - d), style); } }
function hatch3(g, x, y, l, ang, style, w = 2) { const c = Math.cos(ang), s = Math.sin(ang); for (let i = 0; i < 3; i++) line(g, [x + i * 5 * s, y - i * 5 * c, x + i * 5 * s + c * l, y - i * 5 * c + s * l], w, style); }
// rachadura em zigue-zague com galho, a partir de (x,y), dentro do quadro
function crack(g, r, x, y, n = 6, w = 2) { const pts = [x, y]; for (let k = 0; k < n; k++) { x += 7 + r() * 10; y += (r() - 0.35) * 14; pts.push(x, y); if (k === Math.floor(n / 2)) line(g, [x, y, x + 8, y + 10, x + 11, y + 18], w * 0.8, INK(0.7)); } line(g, pts, w, INK(0.8)); }
// pedaco descascado mostrando tijolo
function peel(g, px, py, k = 1) {
  const P = (a, b) => [px + a * k, py + b * k];
  poly(g, [...P(0, 0), ...P(22, -8), ...P(48, 2), ...P(44, 26), ...P(14, 30), ...P(-2, 16)], 3, INK(0.9));
  line(g, [...P(4, 10), ...P(44, 10)], 2, INK(0.6)); line(g, [...P(2, 21), ...P(42, 21)], 2, INK(0.6)); line(g, [...P(24, -2), ...P(24, 10)], 2, INK(0.6)); line(g, [...P(14, 10), ...P(14, 21)], 2, INK(0.6)); line(g, [...P(34, 10), ...P(34, 21)], 2, INK(0.6));
}
// sinal de onda que repete certinho no quadro (k voltas por quadro)
const wave = (x, k, ph) => Math.sin(x / S * Math.PI * 2 * k + ph);

// cada superficie: base = estrutura (igual nas variacoes, repete sem emenda); deco = enfeites da variacao (dentro da margem)
// em deco, P(m) = coordenada sorteada a pelo menos m px da borda
const DRAW = {
  wood: { // tabuas deitadas: emenda grossa, veio ondulado; enfeite: emenda de ponta com prego, no de madeira, racha
    base(g, r) { for (let p = 0; p < 4; p++) { const y0 = p * 64; line(g, [0, y0, S, y0], 4, INK(0.95)); line(g, [0, y0 + 5, S, y0 + 5], 2, HI(0.55)); for (let k = 0; k < 3; k++) { const yy = y0 + 18 + k * 14 + r() * 6, ph = r() * 6, amp = 2 + r() * 3, kk = 2 + Math.floor(r() * 3); const pts = []; for (let x = 0; x <= S; x += 8) pts.push(x, yy + wave(x, kk, ph) * amp); line(g, pts, 1.6, INK(0.42)); } } },
    deco(g, r, P) { for (let p = 0; p < 4; p++) { const y0 = p * 64; if (r() < 0.7) { const j = P(24); line(g, [j, y0 + 2, j, y0 + 62], 3, INK(0.9)); for (const [dx, dy] of [[-7, 14], [-7, 50], [7, 14], [7, 50]]) dot(g, j + dx, y0 + dy, 2.6, INK(0.9)); } if (r() < 0.6) { const kx = P(30), ky = y0 + 26 + r() * 12; ring(g, kx, ky, 9, 5, 2, INK(0.7)); ring(g, kx, ky, 16, 8, 1.5, INK(0.45)); dot(g, kx, ky, 2.5, INK(0.8)); } if (r() < 0.25) { const x = P(40); line(g, [x, y0 + 30, x + 14, y0 + 33, x + 30, y0 + 31], 1.8, INK(0.75)); } } },
  },
  metal: { // chapa rebitada; enfeite: mancha de pontinhos, risco claro, quina clara, amassado com estrela
    base(g) { for (const q of [0, 128]) { line(g, [q, 0, q, S], 4, INK(0.95)); line(g, [0, q, S, q], 4, INK(0.95)); } for (const q of [0, 128]) for (let t = 10; t < S; t += 22) for (const [x, y] of [[q + 9, t], [t, q + 9]]) { dot(g, x, y, 3.4, INK(0.85)); dot(g, x - 1.1, y - 1.1, 1.3, HI(0.9)); } },
    deco(g, r) { for (const [cx, cy] of [[64, 64], [192, 64], [64, 192], [192, 192]]) { if (r() < 0.6) halftone(g, cx + (r() - 0.5) * 40, cy + (r() - 0.5) * 40, 22 + r() * 14, 7, 2.6, INK(0.5)); for (let i = 0; i < 2; i++) { const x = cx - 40 + r() * 46, y = cy - 40 + r() * 46; line(g, [x, y, x + 14 + r() * 16, y + 4 + r() * 6], 1.6, HI(0.6)); } if (r() < 0.5) line(g, [cx - 34, cy - 20, cx - 34, cy - 34, cx - 20, cy - 34], 3, HI(0.5)); if (r() < 0.2) { for (let a = 0; a < 6; a++) { const t = a / 6 * Math.PI * 2; line(g, [cx, cy, cx + Math.cos(t) * 14, cy + Math.sin(t) * 14], 1.8, INK(0.7)); } ring(g, cx, cy, 5, 5, 2.4, INK(0.9)); } } },
  },
  ribs: { // chapa ondulada de conteiner; enfeite: amassado, escorrido de ferrugem
    base(g) { for (let x = 0; x < S; x += 16) { line(g, [x, 0, x, S], 3, INK(0.75)); line(g, [x + 5, 0, x + 5, S], 2, HI(0.45)); line(g, [x + 11, 0, x + 11, S], 1.4, INK(0.3)); } line(g, [0, 4, S, 4], 5, INK(0.9)); for (let x = 8; x < S; x += 32) { dot(g, x, 12, 3, INK(0.85)); dot(g, x - 1, 11, 1.2, HI(0.9)); } },
    deco(g, r, P) { for (let k = 0, n = 1 + Math.floor(r() * 2); k < n; k++) { const dx = P(30), dy = P(40); ring(g, dx, dy, 14, 9, 2, INK(0.6)); hatch3(g, dx - 6, dy + 4, 10, 0.5, INK(0.5)); } for (let k = 0, n = Math.floor(r() * 4); k < n; k++) { const x = P(12), y = 20 + r() * 60; line(g, [x, y, x + 1, y + 30 + r() * 50], 2.2, INK(0.45)); dot(g, x + 1, y + 34, 2.4, INK(0.5)); } },
  },
  brick: { // tijolo; enfeite: sombra rabiscada, lasca, tijolo faltando
    base(g, r) { const bh = 32, bw = 64; for (let row = 0; row < 8; row++) { const y = row * bh; line(g, [0, y, S, y], 4, INK(0.9)); for (let c = 0; c < 4; c++) { const x = c * bw + (row % 2) * bw / 2; line(g, [x, y, x + (r() - 0.5) * 3, y + bh], 4, INK(0.9)); } } },
    deco(g, r) { const bh = 32, bw = 64; for (let row = 0; row < 8; row++) for (let c = 0; c < 4; c++) { const x = c * bw + (row % 2) * bw / 2, y = row * bh; if (x < 4 || x + bw > S - 4) continue; const q = r(); if (q < 0.3) hatch3(g, x + bw - 20, y + bh - 8, 12, -0.6, INK(0.5)); else if (q < 0.48) line(g, [x + 6, y + 6, x + 22, y + 6], 2.4, HI(0.55)); else if (q < 0.56) { g.fillStyle = INK(0.45); g.beginPath(); g.moveTo(x + bw - 2, y + 2); g.lineTo(x + bw - 12, y + 2); g.lineTo(x + bw - 2, y + 11); g.fill(); } else if (q < 0.59) { g.fillStyle = INK(0.75); g.fillRect(x + 4, y + 4, bw - 8, bh - 8); } } },
  },
  cobble: { // paralelepipedo; enfeite: racha na pedra, tufinho entre pedras, brilho
    base(g, r) { const n = 5, cs = S / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const cx = (i + 0.5) * cs + (j % 2) * cs / 2 + (r() - 0.5) * 6, cy = (j + 0.5) * cs + (r() - 0.5) * 6, rx = cs * (0.4 + r() * 0.05), ry = cs * (0.38 + r() * 0.05); g.lineWidth = 3.4; g.strokeStyle = INK(0.85); g.beginPath(); for (let a = 0; a <= 12; a++) { const t = a / 12 * Math.PI * 2, k = 0.9 + ((a * 7 + i * 3 + j) % 5) * 0.03; const x = cx + Math.cos(t) * rx * k, y = cy + Math.sin(t) * ry * k; a ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.stroke(); g.lineWidth = 2; g.strokeStyle = INK(0.45); g.beginPath(); g.arc(cx + 1, cy + 1, rx * 0.7, Math.PI * 0.1, Math.PI * 0.55); g.stroke(); } },
    deco(g, r) { const n = 5, cs = S / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const cx = (i + 0.5) * cs + (j % 2) * cs / 2, cy = (j + 0.5) * cs; if (cx < 30 || cx > S - 30 || cy < 30 || cy > S - 30) continue; const q = r(); if (q < 0.5) { g.lineWidth = 2.2; g.strokeStyle = HI(0.5); g.beginPath(); g.arc(cx - 2, cy - 2, cs * 0.25, Math.PI * 1.1, Math.PI * 1.55); g.stroke(); } else if (q < 0.65) line(g, [cx - 8, cy - 4, cx - 1, cy + 2, cx + 6, cy - 1], 1.8, INK(0.7)); else if (q < 0.75) { const x = cx + cs * 0.48, y = cy + cs * 0.1; line(g, [x - 4, y - 6, x, y, x + 1, y - 8], 1.6, INK(0.7)); line(g, [x, y, x + 5, y - 6], 1.6, INK(0.7)); } } },
  },
  concrete: { // concreto de forma (predio, muro, plataforma): junta da forma e furo do tirante; enfeite: racha, mancha, risquinho
    base(g) { for (const y of [0, 128]) line(g, [0, y, S, y], 3, INK(0.7)); for (const x of [0, 128]) line(g, [x, 0, x, S], 2, INK(0.5)); for (const y of [32, 96, 160, 224]) for (const x of [32, 96, 160, 224]) { dot(g, x, y, 3.2, INK(0.7)); dot(g, x - 1, y - 1, 1.1, HI(0.7)); } },
    deco(g, r, P) { for (let c = 0, n = 1 + Math.floor(r() * 2); c < n; c++) crack(g, r, P(30), P(40), 5); if (r() < 0.6) halftone(g, P(50), P(50), 26 + r() * 12, 8, 2.8, INK(0.45)); for (let k = 0; k < 2; k++) hatch3(g, P(30), P(30), 12, -0.5, INK(0.35), 1.8); if (r() < 0.4) { const x = P(20), y = 132; line(g, [x, y, x + 1, y + 40 + r() * 40], 3, INK(0.35)); } },
  },
  shingle: { // telha de escama; enfeite: telha quebrada, musgo, brilho
    base(g) { const w = 32, h = 32; for (let row = 0; row < 8; row++) for (let c = 0; c < 9; c++) { const x = c * w + (row % 2) * w / 2 - w / 2, y = row * h; g.lineWidth = 3.2; g.strokeStyle = INK(0.85); g.beginPath(); g.arc(x + w / 2, y + h * 0.35, w / 2, 0.05 * Math.PI, 0.95 * Math.PI); g.stroke(); line(g, [x + w * 0.35, y + h * 0.8, x + w * 0.5, y + h * 0.83], 1.6, INK(0.4)); } },
    deco(g, r) { const w = 32, h = 32; for (let row = 1; row < 7; row++) for (let c = 1; c < 7; c++) { const x = c * w + (row % 2) * w / 2 - w / 2, y = row * h, q = r(); if (q < 0.35) { g.lineWidth = 2; g.strokeStyle = HI(0.45); g.beginPath(); g.arc(x + w / 2, y + h * 0.3, w / 2 - 5, 1.15 * Math.PI, 1.45 * Math.PI); g.stroke(); } else if (q < 0.42) { g.fillStyle = INK(0.7); g.beginPath(); g.arc(x + w / 2, y + h * 0.35, w / 2 - 3, 0.1 * Math.PI, 0.9 * Math.PI); g.fill(); } else if (q < 0.5) for (let k = 0; k < 5; k++) dot(g, x + 8 + r() * 16, y + 14 + r() * 8, 1.6, INK(0.55)); } },
  },
  sand: { // areia/feno/brita: pontilhado; enfeite: pedrinhas, ondinha de vento
    base(g, r) { for (let k = 0; k < 180; k++) dot(g, r() * S, r() * S, 0.8 + r() * 1.2, INK(0.3 + r() * 0.25)); },
    deco(g, r, P) { for (let k = 0; k < 8; k++) { const x = P(14), y = P(14), s = 4 + r() * 5; ring(g, x, y, s, s * 0.7, 2, INK(0.65)); dot(g, x - s * 0.3, y - s * 0.3, 1.3, HI(0.7)); } for (let k = 0; k < 3; k++) { const x = P(50), y = P(20); const pts = []; for (let t = 0; t <= 40; t += 5) pts.push(x + t, y + Math.sin(t / 7) * 3); line(g, pts, 1.6, INK(0.45)); } },
  },
  leaf: { // folhagem: nuvenzinhas de folha
    base(g, r) { for (let k = 0; k < 30; k++) { const x = r() * S, y = r() * S; line(g, [x, y, x + 5, y - 3], 1.4, INK(0.3)); } },
    deco(g, r, P) { for (let k = 0; k < 12; k++) { const R = 12 + r() * 10, x = P(R * 1.5), y = P(R * 1.5); g.lineWidth = 2.6; g.strokeStyle = INK(0.7); g.beginPath(); for (let a = 0; a < 5; a++) { const t0 = a / 5 * Math.PI * 2, t1 = (a + 1) / 5 * Math.PI * 2, tm = (t0 + t1) / 2; g.moveTo(x + Math.cos(t0) * R, y + Math.sin(t0) * R); g.quadraticCurveTo(x + Math.cos(tm) * R * 1.45, y + Math.sin(tm) * R * 1.45, x + Math.cos(t1) * R, y + Math.sin(t1) * R); } g.stroke(); g.lineWidth = 2; g.strokeStyle = HI(0.45); g.beginPath(); g.arc(x - 3, y - 3, R * 0.45, Math.PI, Math.PI * 1.5); g.stroke(); } },
  },
  cloth: { // pano: trama e costura; enfeite: remendo costurado, mancha
    base(g) { for (let x = 0; x < S; x += 8) line(g, [x, 0, x, S], 1.2, INK(0.22)); for (let y = 0; y < S; y += 8) line(g, [0, y, S, y], 1.2, INK(0.16)); g.setLineDash([8, 6]); line(g, [0, 10, S, 10], 2, INK(0.6)); line(g, [0, 138, S, 138], 2, INK(0.6)); g.setLineDash([]); line(g, [0, 14, S, 14], 1.6, HI(0.4)); },
    deco(g, r, P) { if (r() < 0.6) { const x = P(50), y = P(50), w = 30 + r() * 24, h = 24 + r() * 20; g.setLineDash([5, 4]); poly(g, [x, y, x + w, y + 2, x + w - 2, y + h, x + 1, y + h - 2], 2, INK(0.75)); g.setLineDash([]); hatch3(g, x + 6, y + h - 6, 10, -0.5, INK(0.4)); } if (r() < 0.5) halftone(g, P(40), P(40), 18 + r() * 10, 6, 2.2, INK(0.4)); },
  },
  rock: { // rocha: facetas com quina clara, racha
    base(g, r) { for (let k = 0; k < 40; k++) dot(g, r() * S, r() * S, 1 + r(), INK(0.3)); },
    deco(g, r, P) { for (let k = 0; k < 5; k++) { const x = P(62), y = P(56), pts = []; for (let a = 0; a < 6; a++) { const t = a / 6 * Math.PI * 2 + r() * 0.4, R = 30 + r() * 22; pts.push(x + Math.cos(t) * R, y + Math.sin(t) * R * 0.75); } poly(g, pts, 3, INK(0.75)); line(g, [pts[6], pts[7], pts[8], pts[9], pts[10], pts[11]], 2.4, HI(0.5)); hatch3(g, x + 6, y + 14, 14, -0.7, INK(0.45)); } for (let c = 0; c < 2; c++) { let x = P(30), y = P(50); const pts = [x, y]; for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 18; y += 7 + r() * 8; pts.push(x, y); } line(g, pts, 1.8, INK(0.7)); } },
  },
  dirt: { // terra batida (chao aberto): pontilhado; enfeite: tufo de grama, pedrinha, rachado de seca, pegada de bota
    base(g, r) { for (let k = 0; k < 110; k++) dot(g, r() * S, r() * S, 0.8 + r(), INK(0.28)); },
    deco(g, r, P) { for (let k = 0; k < 10; k++) { const x = P(14), y = P(16); line(g, [x - 5, y - 8, x, y, x + 1, y - 11], 1.8, INK(0.6)); line(g, [x, y, x + 6, y - 8], 1.8, INK(0.6)); } for (let k = 0; k < 7; k++) { const x = P(12), y = P(12), s = 3 + r() * 4; ring(g, x, y, s, s * 0.7, 2, INK(0.6)); dot(g, x - 1, y - 1, 1.1, HI(0.7)); } if (r() < 0.5) { const x = P(50), y = P(50); for (let a = 0; a < 4; a++) { const t = a * 1.6 + r(); line(g, [x, y, x + Math.cos(t) * 22, y + Math.sin(t) * 22, x + Math.cos(t + 0.3) * 34, y + Math.sin(t + 0.3) * 30], 1.6, INK(0.6)); } } if (r() < 0.35) { const x = P(40), y = P(40); ring(g, x, y, 7, 11, 2, INK(0.5)); ring(g, x + 1, y + 17, 6, 5, 2, INK(0.5)); for (let i = -1; i <= 1; i++) line(g, [x - 5, y + i * 5, x + 5, y + i * 5], 1.4, INK(0.4)); } },
  },
  clapboard: { // casa de lambri: tabua deitada sobreposta (sombra embaixo de cada uma); enfeite: prego, no, tinta descascada
    base(g) { for (let y = 0; y < S; y += 32) { line(g, [0, y, S, y], 3.6, INK(0.9)); line(g, [0, y + 4, S, y + 4], 2.2, INK(0.4)); line(g, [0, y + 26, S, y + 26], 1.6, HI(0.5)); } },
    deco(g, r, P) { for (let y = 0; y < S; y += 32) { if (r() < 0.4) { const x = P(20); dot(g, x, y + 14, 2.2, INK(0.85)); dot(g, x + 64 > S - 20 ? x - 60 : x + 64, y + 14, 2.2, INK(0.85)); } if (r() < 0.2) { const x = P(26); ring(g, x, y + 16, 7, 4, 1.8, INK(0.65)); } } for (let k = 0, n = 1 + Math.floor(r() * 2); k < n; k++) { const x = P(40), y = P(40); poly(g, [x, y, x + 18, y - 4, x + 30, y + 5, x + 22, y + 16, x + 4, y + 13], 2.4, INK(0.8)); hatch3(g, x + 8, y + 8, 8, 0, INK(0.45), 1.5); } },
  },
  stucco: { // casa de reboco: liso; enfeite: racha, mancha de pontinhos, descascado mostrando tijolo
    base(g, r) { for (let k = 0; k < 40; k++) dot(g, r() * S, r() * S, 0.8, INK(0.25)); },
    deco(g, r, P) { for (let c = 0, n = 1 + Math.floor(r() * 2); c < n; c++) crack(g, r, P(30), P(40), 6); if (r() < 0.7) halftone(g, P(50), P(50), 30 + r() * 12, 8, 2.8, INK(0.45)); for (let k = 0; k < 3; k++) hatch3(g, P(24), P(24), 12, -0.5, INK(0.35), 1.8); if (r() < 0.6) peel(g, P(60), P(50), 0.8 + r() * 0.5); },
  },
  ashlar: { // pedra talhada (casa nobre, Casa da Moeda): blocos grandes com chanfro claro; enfeite: lasca, musgo, racha
    base(g) { const bh = 64, bw = 128; for (let row = 0; row < 4; row++) { const y = row * bh; line(g, [0, y, S, y], 4.5, INK(0.9)); line(g, [0, y + 6, S, y + 6], 2, HI(0.5)); for (let c = 0; c < 3; c++) { const x = c * bw + (row % 2) * bw / 2; line(g, [x, y, x, y + bh], 4.5, INK(0.9)); line(g, [x + 6, y + 6, x + 6, y + bh - 2], 2, HI(0.45)); } } },
    deco(g, r) { const bh = 64, bw = 128; for (let row = 0; row < 4; row++) for (let c = 0; c < 3; c++) { const x = c * bw + (row % 2) * bw / 2, y = row * bh; if (x < 4 || x + bw > S - 4) continue; const q = r(); if (q < 0.3) hatch3(g, x + bw - 26, y + bh - 10, 16, -0.6, INK(0.45)); else if (q < 0.45) { g.fillStyle = INK(0.45); g.beginPath(); g.moveTo(x + 4, y + bh - 4); g.lineTo(x + 18, y + bh - 4); g.lineTo(x + 4, y + bh - 16); g.fill(); } else if (q < 0.6) crack(g, r, x + 20, y + 20, 4, 1.8); else if (q < 0.7) for (let k = 0; k < 8; k++) dot(g, x + 10 + r() * 40, y + bh - 8 - r() * 6, 1.6, INK(0.55)); } },
  },
  halftimber: { // enxaimel: viga escura de moldura e mao-francesa em X, reboco entre elas; enfeite: racha no reboco, prego da viga
    base(g) { g.fillStyle = INK(0.55); g.fillRect(0, 0, 22, S); g.fillRect(0, 0, S, 22); g.fillRect(0, 122, S, 18); line(g, [0, 0, 0, S], 3, INK(0.95)); line(g, [22, 0, 22, S], 3, INK(0.95)); line(g, [0, 22, S, 22], 3, INK(0.95)); line(g, [0, 122, S, 122], 3, INK(0.95)); line(g, [0, 140, S, 140], 3, INK(0.95)); g.lineWidth = 16; g.strokeStyle = INK(0.55); g.beginPath(); g.moveTo(22, 122); g.lineTo(S, 22); g.moveTo(22, 140); g.lineTo(S, S); g.stroke(); line(g, [30, 22, 140, 122], 3, INK(0.9)); line(g, [22, 140, 140, 250], 3, INK(0.9)); for (const [x, y] of [[11, 60], [11, 190], [70, 11], [190, 11]]) { dot(g, x, y, 3, INK(0.95)); dot(g, x - 1, y - 1, 1.2, HI(0.8)); } },
    deco(g, r) { for (const [x, y] of [[150, 60], [60, 70], [170, 190], [70, 200]]) { const q = r(); if (q < 0.4) crack(g, r, x - 20, y, 4, 1.8); else if (q < 0.65) halftone(g, x, y, 18, 7, 2.2, INK(0.4)); else if (q < 0.8) hatch3(g, x, y, 10, -0.5, INK(0.4)); } },
  },
  batten: { // tabua em pe com mata-junta (celeiro, estudio): ripa estreita sobre a junta; enfeite: no, prego, racha
    base(g, r) { for (let x = 0; x < S; x += 42.67) { const xi = Math.round(x); line(g, [xi - 6, 0, xi - 6, S], 3, INK(0.9)); line(g, [xi + 6, 0, xi + 6, S], 3, INK(0.9)); line(g, [xi - 3, 0, xi - 3, S], 1.6, HI(0.5)); for (let k = 0; k < 2; k++) { const xx = xi + 14 + r() * 16, ph = r() * 6; const pts = []; for (let y = 0; y <= S; y += 8) pts.push(xx + wave(y, 2, ph) * 2.5, y); line(g, pts, 1.4, INK(0.4)); } } },
    deco(g, r, P) { for (let k = 0; k < 6; k++) { const x = P(20), y = P(20), q = r(); if (q < 0.35) { ring(g, x, y, 4, 8, 1.8, INK(0.7)); dot(g, x, y, 2, INK(0.8)); } else if (q < 0.65) dot(g, x, y, 2.4, INK(0.9)); else line(g, [x, y, x + 2, y + 24, x - 1, y + 38], 1.6, INK(0.7)); } },
  },
  adobe: { // adobe (deserto): bloco de barro arredondado; enfeite: palha, buraco, racha
    base(g) { const bh = 42.67, bw = 85.33; for (let row = 0; row < 6; row++) for (let c = -1; c < 4; c++) { const x = c * bw + (row % 2) * bw / 2 + 4, y = row * bh + 4; g.lineWidth = 2.6; g.strokeStyle = INK(0.6); g.beginPath(); g.roundRect(x, y, bw - 8, bh - 8, 10); g.stroke(); } },
    deco(g, r, P) { for (let k = 0; k < 26; k++) { const x = P(10), y = P(10), a = r() * Math.PI; line(g, [x, y, x + Math.cos(a) * 7, y + Math.sin(a) * 7], 1.4, INK(0.5)); } for (let k = 0; k < 2; k++) { const x = P(20), y = P(20); ring(g, x, y, 4, 3, 2, INK(0.8)); } if (r() < 0.7) crack(g, r, P(40), P(40), 4, 1.8); },
  },
  wallpaper: { // papel de parede (interior): listras e losango; enfeite: canto rasgado, mancha, marca de quadro
    base(g) { for (let x = 0; x < S; x += 32) { line(g, [x, 0, x, S], 2, INK(0.45)); line(g, [x + 16, 0, x + 16, S], 1, INK(0.25)); } for (let y = 16; y < S; y += 32) for (let x = 8; x < S; x += 32) poly(g, [x, y - 5, x + 4, y, x, y + 5, x - 4, y], 1.4, INK(0.4)); },
    deco(g, r, P) { if (r() < 0.6) { const x = P(40), y = P(40); poly(g, [x, y, x + 26, y + 2, x + 8, y + 22], 2.4, INK(0.8)); line(g, [x + 4, y + 4, x + 16, y + 6], 1.6, HI(0.6)); } if (r() < 0.5) halftone(g, P(40), P(40), 20 + r() * 10, 7, 2.4, INK(0.4)); if (r() < 0.35) { const x = P(60), y = P(60), w = 40 + r() * 20, h = 30 + r() * 20; g.lineWidth = 1.6; g.strokeStyle = HI(0.5); g.strokeRect(x, y, w, h); } },
  },
  cinder: { // bloco de cimento pintado (cadeia): fiada reta com junta; enfeite: lasca, risco de contar dias, rabisco
    base(g) { for (let y = 0; y < S; y += 32) line(g, [0, y, S, y], 3, INK(0.75)); for (let y = 0; y < S; y += 32) for (let x = (y / 32) % 2 ? 32 : 0; x < S; x += 64) line(g, [x, y, x, y + 32], 3, INK(0.75)); for (let y = 0; y < S; y += 32) line(g, [0, y + 4, S, y + 4], 1.4, HI(0.4)); },
    deco(g, r, P) { if (r() < 0.6) { const x = P(40), y = P(30); for (let k = 0; k < 4; k++) line(g, [x + k * 6, y, x + k * 6, y + 18], 1.8, INK(0.75)); line(g, [x - 2, y + 14, x + 22, y + 4], 1.8, INK(0.75)); } for (let k = 0; k < 2; k++) { const x = P(20), y = P(20); g.fillStyle = INK(0.45); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 9, y); g.lineTo(x, y + 8); g.fill(); } if (r() < 0.4) { const x = P(40), y = P(40); g.lineWidth = 1.8; g.strokeStyle = INK(0.6); g.beginPath(); for (let t = 0; t < 14; t += 0.3) { const rr = t * 1.3; g.lineTo(x + Math.cos(t) * rr, y + Math.sin(t) * rr); } g.stroke(); } },
  },
  paving: { // asfalto (rua): pontilhado; enfeite: racha em rede, remendo de piche, buraco
    base(g, r) { for (let k = 0; k < 200; k++) dot(g, r() * S, r() * S, 0.7 + r() * 1.1, INK(0.3 + r() * 0.2)); },
    deco(g, r, P) { for (let c = 0, n = 1 + Math.floor(r() * 2); c < n; c++) crack(g, r, P(40), P(40), 6, 1.8); if (r() < 0.5) { const x = P(40), y = P(40); const pts = []; for (let t = 0; t <= 60; t += 5) pts.push(x + t, y + Math.sin(t / 6) * 4); line(g, pts, 5, INK(0.4)); } if (r() < 0.35) { const x = P(30), y = P(30); ring(g, x, y, 16, 10, 3, INK(0.85)); hatch3(g, x - 8, y + 2, 10, -0.3, INK(0.6)); } },
  },
};

// ---------- textura em camadas (uma por mapa) ----------
let ARR = null, ARR_ID = null;
const TEX = { value: null }; // uniforme compartilhado: trocar de mapa troca o desenho em todos os materiais de uma vez
function drawLayer(g, k, mapSeed, v) {
  g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, S, S);
  g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round';
  const base = SURF[k] * 1013 + mapSeed;
  tiled(g, base, (r) => DRAW[k].base(g, r));
  const r = rng(base + 7919 * (v + 1)), P = (m) => m + r() * (S - 2 * m);
  DRAW[k].deco(g, r, P);
}
// monta (ou reaproveita) o desenho do mapa. Chamado no buildWorld, antes do mapa aparecer
export function comicArray(mapId = '') {
  if (ARR && ARR_ID === mapId) return ARR;
  const L = NAMES.length * V, data = new Uint8Array(S * S * 2 * L), c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d', { willReadFrequently: true }), seed = hashStr(mapId);
  let li = 0;
  for (const k of NAMES) for (let v = 0; v < V; v++, li++) {
    drawLayer(g, k, seed, v);
    const px = g.getImageData(0, 0, S, S).data, o = li * S * S * 2;
    for (let p = 0, q = 0; p < px.length; p += 4, q += 2) { data[o + q] = px[p]; data[o + q + 1] = px[p + 1]; }
  }
  const t = new THREE.DataArrayTexture(data, S, S, L);
  t.format = THREE.RGFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  const old = ARR; ARR = t; ARR_ID = mapId; TEX.value = t;
  if (old) setTimeout(() => old.dispose(), 0); // o mapa anterior sai da placa
  return t;
}
export function setComicMap(mapId) { comicArray(mapId || ''); }

// dev: folha com todas as camadas (linha = superficie, coluna = variacao) pra conferir sem entrar no jogo
export function comicSheet(mapId = 'vila', only) {
  const list = only ? NAMES.filter(k => only.includes(k)) : NAMES, c = document.createElement('canvas'); c.width = S * V; c.height = S * list.length;
  const g = c.getContext('2d'), t = document.createElement('canvas'); t.width = t.height = S; const tg = t.getContext('2d'), seed = hashStr(mapId);
  list.forEach((k, i) => { for (let v = 0; v < V; v++) { drawLayer(tg, k, seed, v); const d = tg.getImageData(0, 0, S, S), o = g.createImageData(S, S); for (let p = 0; p < d.data.length; p += 4) { const val = 200 * (1 - d.data[p] / 255 * 0.8) + d.data[p + 1] / 255 * 55; o.data[p] = o.data[p + 1] = val; o.data[p + 2] = val * 0.92; o.data[p + 3] = 255; } g.putImageData(o, v * S, i * S); } });
  return c.toDataURL();
}

// ---------- sombra do sol GRAVADA (Q2, pedido dele 27/11: "estilo GBA", sem custo por quadro) ----------
// No carregamento do mapa, uma foto de profundidade do cenario vista do sol (uma vez so, 2048x2048, 16 bits em RG = 8 MB).
// No material de quadrinho: onde algo tapa o sol, a luz do sol sai (fica igual ao lado escuro da casa). 4 leituras por pixel,
// nenhuma chamada nova, nenhum programa novo (o codigo existe sempre; sem foto = textura de 1 pixel "nada tapa" e forca 0).
// Clima dinamico: a forca cai junto com o sol (world.js setDayK)
const SH_N = 2048;
const shNone = (() => { const t = new THREE.DataTexture(new Uint8Array([255, 255]), 1, 1, THREE.RGFormat); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
export const SHADOW = { tex: { value: shNone }, m: { value: new THREE.Matrix4() }, k: { value: 0 }, l: { value: new THREE.Vector3(0, 1, 0) }, n: { value: 1 }, b: { value: 0.1 }, k0: 0 };
let shDepthMat = null;
function depthMat() {
  return shDepthMat ||= new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    vertexShader: '#include <common>\nattribute vec4 aMove;\nvoid main() {\n#include <begin_vertex>\n#include <project_vertex>\nif (aMove.w < -0.5) gl_Position = vec4(0.0, 0.0, 2.0, 1.0); // nuvem nao faz sombra\n}',
    fragmentShader: 'void main() { float d = gl_FragCoord.z * 255.0; gl_FragColor = vec4(floor(d) / 255.0, fract(d), 0.0, 1.0); }',
  });
}
// o que fica parado e e solido: sem sol/nuvem de desenho, vidro, fumaca, contorno (casco), halo
function solidOnly(root) {
  const hidden = [];
  root.traverse(o => { if (!o.visible) return; const m = o.material; if (o.isSprite || o.isPoints || o.isLine || o.userData.cellHull || o.userData.noBake || (m && (Array.isArray(m) ? false : m.transparent || m.isShaderMaterial || m.isMeshBasicMaterial))) { o.visible = false; hidden.push(o); } });
  return () => { for (const o of hidden) o.visible = true; };
}
// foto do cenario sozinho (root sai da cena por um instante e volta). depth: profundidade em 16 bits (RG); senao, a cor normal
function withRoot(root, fn) {
  const parent = root.parent, tmp = new THREE.Scene(); tmp.add(root); root.updateMatrixWorld(true);
  try { return fn(tmp); } finally { tmp.remove(root); if (parent) parent.add(root); }
}
function depthShot(renderer, root, cam, N) {
  const show = solidOnly(root), rt = new THREE.WebGLRenderTarget(N, N, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
  const prevRT = renderer.getRenderTarget(), prevC = renderer.getClearColor(new THREE.Color()), prevA = renderer.getClearAlpha(), px = new Uint8Array(N * N * 4);
  try {
    withRoot(root, (tmp) => {
      tmp.overrideMaterial = depthMat();
      renderer.setRenderTarget(rt); renderer.setClearColor(0xffffff, 1); renderer.clear(true, true, true);
      renderer.render(tmp, cam);
      renderer.readRenderTargetPixels(rt, 0, 0, N, N, px);
    });
  } finally { renderer.setRenderTarget(prevRT); renderer.setClearColor(prevC, prevA); show(); rt.dispose(); }
  return px;
}

// ---------- cantos escuros GRAVADOS (Q2, 27/11) ----------
// Foto de cima do cenario (altura de cada ponto, 1024²). No carregamento, cada ponto do chao ve quanto do redor e mais alto
// (parede, caixa, degrau) e escurece; parede escurece perto do chao em frente. Textura RGBA: R = escuro do chao, G/B = altura (16 bits)
const AO_N = 1024;
const aoNone = (() => { const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); t.needsUpdate = true; return t; })();
export const AO = { tex: { value: aoNone }, m: { value: new THREE.Matrix4() }, k: { value: 0 }, y: { value: new THREE.Vector2(0, 1) }, n: { value: 1 }, h: null, box: null };
// altura do chao (o mais alto) em x,z; null fora do mapa ou sem foto. Usado pela sombra redonda
export function groundAt(x, z) {
  const B = AO.box; if (!B || !AO.h) return null;
  const u = (x - B[0]) / (B[3] - B[0]), v = (z - B[2]) / (B[5] - B[2]); if (u < 0 || v < 0 || u >= 1 || v >= 1) return null;
  return AO.h[Math.floor(v * AO_N) * AO_N + Math.floor(u * AO_N)];
}
export function bakeAO(renderer, box, root, k = 0.42, clipTop = null) {
  const [x0, y0, z0, x1, y1, z1] = box, top = y1 + 5;
  // camera olhando pra baixo: x da imagem = x do mundo, y da imagem = z do mundo (up = +z... com lookAt pra baixo o y da tela vira -z)
  const cam = new THREE.OrthographicCamera(x0, x1, -z0, -z1, 1, top - y0 + 2);
  if (clipTop != null) cam.near = Math.max(1, top + 1 - clipTop); // mapa coberto: a foto de altura comeca embaixo do teto
  cam.position.set(0, top + 1, 0); cam.up.set(0, 0, -1); cam.lookAt(0, -1e3, 0); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
  const px = depthShot(renderer, root, cam, AO_N), N = AO_N, H = new Float32Array(N * N), near = cam.near, far = cam.far;
  for (let i = 0, p = 0; i < N * N; i++, p += 4) { const d = (px[p] + px[p + 1] / 255) / 255; H[i] = d >= 0.999 ? y0 : top + 1 - (near + d * (far - near)); }
  // a imagem lida: linha 0 = baixo da tela = z1 (up = -z). Vira pra linha 0 = z0, coluna 0 = x0 (o groundAt e o shader usam isso)
  const Hz = new Float32Array(N * N); for (let r = 0; r < N; r++) Hz.set(H.subarray((N - 1 - r) * N, (N - r) * N), r * N);
  const tx = (x1 - x0) / N, RINGS = [[0.45, 1], [1.0, 0.6]], DIRS = 8, off = [];
  for (const [rad, w] of RINGS) for (let a = 0; a < DIRS; a++) { const t = (a + (rad > 0.5 ? 0.5 : 0)) / DIRS * Math.PI * 2; off.push(Math.round(Math.cos(t) * rad / tx), Math.round(Math.sin(t) * rad / tx), w); }
  let wSum = 0; for (let i = 2; i < off.length; i += 3) wSum += off[i];
  const out = new Uint8Array(N * N * 4), span = Math.max(1, y1 + 2 - y0);
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const i = r * N + c, h0 = Hz[i]; let occ = 0;
    for (let s = 0; s < off.length; s += 3) { const cc = c + off[s], rr = r + off[s + 1]; if (cc < 0 || rr < 0 || cc >= N || rr >= N) continue; const dh = Hz[rr * N + cc] - h0 - 0.1; if (dh > 0) occ += off[s + 2] * Math.min(1, dh); }
    const hn = Math.max(0, Math.min(1, (h0 - y0) / span)) * 255, o = i * 4;
    out[o] = Math.min(255, Math.round(occ / wSum * 1.5 * 255)); out[o + 1] = Math.floor(hn); out[o + 2] = Math.round((hn - Math.floor(hn)) * 255); out[o + 3] = 255;
  }
  const t = new THREE.DataTexture(out, N, N); t.magFilter = t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true;
  renderer.initTexture?.(t);
  const old = AO.tex.value; AO.tex.value = t; if (old !== aoNone) setTimeout(() => old.dispose(), 0);
  // shader: uv = (x - x0)/(x1 - x0), (z - z0)/(z1 - z0)
  AO.m.value.set(1 / (x1 - x0), 0, 0, -x0 / (x1 - x0), 0, 0, 1 / (z1 - z0), -z0 / (z1 - z0), 0, 0, 0, 0, 0, 0, 0, 1);
  AO.y.value.set(y0, span); AO.n.value = N; AO.k.value = k; AO.h = Hz; AO.box = box;
}
export function clearAO() { const old = AO.tex.value; AO.tex.value = aoNone; AO.k.value = 0; AO.h = null; AO.box = null; if (old !== aoNone) setTimeout(() => old.dispose(), 0); }

// ---------- reflexo GRAVADO (Q2, 27/11): vidro, marmore encerado e agua ----------
// Uma foto em volta (cubo 128) do meio do mapa no carregamento; o vidro/marmore/mar mistura ela pela beirada (Fresnel). 1 programa
// novo so (material com reflexo, aquecido em comicWarmGroup), 1 leitura por pixel nesses materiais
export const ENV = { tex: { value: null }, k: { value: 0 } };
let envRT = null;
export function bakeEnv(renderer, root, at, bg) {
  if (!envRT) envRT = new THREE.WebGLCubeRenderTarget(128, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const cc = new THREE.CubeCamera(0.5, 400, envRT); cc.position.copy(at);
  withRoot(root, (tmp) => { tmp.background = bg; const prev = renderer.getRenderTarget(); try { cc.update(renderer, tmp); } finally { renderer.setRenderTarget(prev); } });
  ENV.tex.value = envRT.texture; ENV.k.value = 1;
}
export function clearEnv() { ENV.k.value = 0; }
// liga o reflexo num material toon (k = forca: vidro 0,55, mar 0,45, marmore 0,22)
export function reflectify(mat, k) {
  if (mat.userData.refl != null) return mat;
  mat.userData.refl = k;
  const kU = { value: k }, prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    if (prev && prev !== THREE.Material.prototype.onBeforeCompile) prev.call(mat, sh, r);
    sh.uniforms.rfEnv = ENV.tex; sh.uniforms.rfOn = ENV.k; sh.uniforms.rfK = kU;
    if (!sh.vertexShader.includes('vCxP;')) sh.vertexShader = 'varying vec3 vRfP;\nvarying vec3 vRfN;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvRfP = (modelMatrix * vec4(transformed, 1.0)).xyz; vRfN = mat3(modelMatrix) * objectNormal;');
    else sh.vertexShader = sh.vertexShader.replace('varying vec3 vCxP;', 'varying vec3 vCxP;\n#define vRfP vCxP\n#define vRfN vCxN');
    const vary = sh.fragmentShader.includes('varying vec3 vCxP;') ? '#define vRfP vCxP\n#define vRfN vCxN\n' : 'varying vec3 vRfP;\nvarying vec3 vRfN;\n';
    sh.fragmentShader = 'uniform samplerCube rfEnv;\nuniform float rfOn, rfK;\n' + vary + sh.fragmentShader.replace('#include <opaque_fragment>', `
      if (rfOn > 0.0) { vec3 rN = normalize(vRfN), rV = normalize(vRfP - cameraPosition); float rF = 0.25 + 0.75 * pow(1.0 - max(dot(-rV, rN), 0.0), 3.0);
        outgoingLight = mix(outgoingLight, textureLod(rfEnv, reflect(rV, rN), 1.5).rgb, clamp(rfK * rF * rfOn, 0.0, 0.9)); } // reflexo gravado
      #include <opaque_fragment>`);
  };
  const key = mat.customProgramCacheKey?.bind(mat);
  mat.customProgramCacheKey = () => 'refl1' + (key ? key() : '');
  return mat;
}

// root: grupo do cenario (so ele entra na foto). lightPos: posicao do sol (direcao). box: [minX, minY, minZ, maxX, maxY, maxZ] do mapa
export function bakeShadow(renderer, root, lightPos, box, k0 = 0.85, clipTop = null) { // clipTop: mapa coberto (Estande) = o que esta acima dessa altura (teto) nao entra na foto
  const L = lightPos.clone().normalize(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  cam.position.copy(L).multiplyScalar(400); cam.up.set(0, 1, 0); if (Math.abs(L.y) > 0.99) cam.up.set(0, 0, 1); cam.lookAt(0, 0, 0); cam.updateMatrixWorld(true);
  // caixa do mapa no espaco do sol: a foto cobre o mapa inteiro e nada mais (resolucao toda no que importa)
  const inv = cam.matrixWorldInverse, v = new THREE.Vector3(), lo = new THREE.Vector3(1e9, 1e9, 1e9), hi = new THREE.Vector3(-1e9, -1e9, -1e9);
  for (let i = 0; i < 8; i++) { v.set(box[i & 1 ? 3 : 0], box[i & 2 ? 4 : 1], box[i & 4 ? 5 : 2]).applyMatrix4(inv); lo.min(v); hi.max(v); }
  cam.left = lo.x; cam.right = hi.x; cam.bottom = lo.y; cam.top = hi.y; cam.near = Math.max(0.1, -hi.z - 2); cam.far = -lo.z + 2;
  if (clipTop != null && L.y > 0.5) cam.near = Math.max(cam.near, (cam.position.y - clipTop) / L.y);
  cam.updateProjectionMatrix();
  const px = depthShot(renderer, root, cam, SH_N);
  const rg = new Uint8Array(SH_N * SH_N * 2); for (let p = 0, q = 0; q < rg.length; p += 4, q += 2) { rg[q] = px[p]; rg[q + 1] = px[p + 1]; }
  const t = new THREE.DataTexture(rg, SH_N, SH_N, THREE.RGFormat); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true;
  renderer.initTexture?.(t); // sobe pra placa agora (na tela de carregamento), nao no primeiro quadro da partida
  const old = SHADOW.tex.value; SHADOW.tex.value = t; if (old !== shNone) setTimeout(() => old.dispose(), 0);
  SHADOW.m.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
  SHADOW.l.value.copy(L); SHADOW.n.value = SH_N;
  SHADOW.b.value = 1.6 * Math.max(cam.right - cam.left, cam.top - cam.bottom) / SH_N; // empurra o ponto pela normal 1,6 pixel da foto: sem listras na face iluminada
  SHADOW.k0 = k0; SHADOW.k.value = k0;
}
export function clearShadow() { const old = SHADOW.tex.value; SHADOW.tex.value = shNone; SHADOW.k.value = 0; SHADOW.k0 = 0; if (old !== shNone) setTimeout(() => old.dispose(), 0); }

// forca do rabisco (ajuste fino no console: __comic.COMIC.dark.value = 0.6)
export const COMIC = { dark: { value: 0.75 }, hi: { value: 0.2 }, near: { value: 38 }, far: { value: 100 } };
// 27/11 b (pedido dele: 'alto mostra tudo, no baixo nao mostra essas texturas'): Texturas = Baixa desliga o desenho de quadrinho
// das superficies (so a forca do traco vai a zero: uniform, nada recompila). Le o ajuste salvo ao abrir, igual ao resto das texturas
// 28/11: trocar Texturas nos Ajustes liga/desliga o desenho na hora (so uniform, nada recompila); main.js applySettings chama
export function setComicTexQ(q) { const on = (q || 'auto') !== 'low'; COMIC.dark.value = on ? 0.75 : 0; COMIC.hi.value = on ? 0.2 : 0; }
try { setComicTexQ(JSON.parse(localStorage.getItem('rr_settings') || '{}').texQ); } catch { /* sem storage */ }
const SCALE = TILE.map(m => 1 / m);

// liga o rabisco num material toon do mapa. A malha precisa do atributo 'surf' (numero da superficie; 0 = liso)
export function comicify(mat) {
  if (mat.userData.comic) return mat;
  mat.userData.comic = true;
  if (!TEX.value) comicArray('');
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.cxShTex = SHADOW.tex; sh.uniforms.cxShM = SHADOW.m; sh.uniforms.cxShK = SHADOW.k; sh.uniforms.cxShL = SHADOW.l; sh.uniforms.cxShN = SHADOW.n; sh.uniforms.cxShB = SHADOW.b;
    sh.uniforms.cxAoTex = AO.tex; sh.uniforms.cxAoM = AO.m; sh.uniforms.cxAoK = AO.k; sh.uniforms.cxAoY = AO.y; sh.uniforms.cxAoN = AO.n;
    sh.uniforms.cxTex = TEX; sh.uniforms.cxDark = COMIC.dark; sh.uniforms.cxHi = COMIC.hi; sh.uniforms.cxNear = COMIC.near; sh.uniforms.cxFar = COMIC.far; sh.uniforms.cxScale = { value: SCALE };
    sh.vertexShader = 'attribute float surf;\nvarying float vSurf;\nvarying vec3 vCxP;\nvarying vec3 vCxN;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvSurf = surf; vCxP = (modelMatrix * vec4(transformed, 1.0)).xyz; vCxN = mat3(modelMatrix) * objectNormal;');
    sh.fragmentShader = `uniform highp sampler2DArray cxTex;\nuniform float cxDark, cxHi, cxNear, cxFar;\nuniform float cxScale[${TILE.length}];\nvarying float vSurf;\nvarying vec3 vCxP;\nvarying vec3 vCxN;\nfloat cxH(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
uniform highp sampler2D cxShTex;\nuniform mat4 cxShM;\nuniform vec3 cxShL;\nuniform float cxShK, cxShN, cxShB;
float cxShT(ivec2 q, float d) { vec2 s = texelFetch(cxShTex, clamp(q, ivec2(0), ivec2(int(cxShN) - 1)), 0).rg; return d > s.r + s.g / 255.0 ? 1.0 : 0.0; }
float cxShadow(vec3 p, vec3 n) {
  if (cxShK <= 0.0 || dot(n, cxShL) <= 0.0) return 0.0; // face de costas pro sol ja e escura no toon
  vec4 s = cxShM * vec4(p + n * cxShB, 1.0); vec3 c = s.xyz * 0.5 + 0.5;
  if (c.x <= 0.0 || c.y <= 0.0 || c.x >= 1.0 || c.y >= 1.0) return 0.0;
  vec2 f = c.xy * cxShN - 0.5; ivec2 i = ivec2(floor(f)); vec2 w = fract(f); float d = c.z - 0.00006;
  return mix(mix(cxShT(i, d), cxShT(i + ivec2(1, 0), d), w.x), mix(cxShT(i + ivec2(0, 1), d), cxShT(i + ivec2(1, 1), d), w.x), w.y);
}
uniform sampler2D cxAoTex;\nuniform mat4 cxAoM;\nuniform float cxAoK, cxAoN;\nuniform vec2 cxAoY;
float cxAoH(vec2 uv) { vec4 t = texelFetch(cxAoTex, clamp(ivec2(uv * cxAoN), ivec2(0), ivec2(int(cxAoN) - 1)), 0); return cxAoY.x + (t.g + t.b / 255.0) * cxAoY.y; }
float cxAo(vec3 p, vec3 n) { // cantos escuros gravados: chao perto de parede/caixa e pe de parede
  if (cxAoK <= 0.0) return 0.0;
  if (n.y > 0.6) { vec2 uv = (cxAoM * vec4(p, 1.0)).xy; if (uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0) return 0.0; if (abs(p.y - cxAoH(uv)) > 0.25) return 0.0; return texture(cxAoTex, uv).r; }
  if (abs(n.y) < 0.4) { vec2 uv = (cxAoM * vec4(p + vec3(n.x, 0.0, n.z) * 0.35, 1.0)).xy; if (uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0) return 0.0; float dy = p.y - cxAoH(uv); return dy < -0.05 ? 0.0 : (1.0 - smoothstep(0.0, 0.9, dy)) * 0.8; }
  return 0.0;
}\n` + sh.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      reflectedLight.directDiffuse *= 1.0 - cxShadow(vCxP, normalize(vCxN)) * cxShK; // sombra gravada: tira o sol onde algo tapa`).replace('#include <color_fragment>', `#include <color_fragment>
      {
        int cxL = int(vSurf + 0.5);
        if (cxL > 0 && normalize(vCxN).y > -0.6) { // teto (face pra baixo) fica liso
          vec3 cxA = abs(normalize(vCxN));
          bool cxY = cxA.y > max(cxA.x, cxA.z), cxX = !cxY && cxA.x > cxA.z;
          vec2 cxUV = cxY ? vCxP.xz : (cxX ? vec2(vCxP.z, -vCxP.y) : vec2(vCxP.x, -vCxP.y));
          float cxPl = floor((cxY ? vCxP.y : (cxX ? vCxP.x : vCxP.z)) * 4.0 + 0.5) + (cxY ? 0.0 : (cxX ? 1000.0 : 2000.0)); // plano da parede/piso
          vec2 cxQ = cxUV * cxScale[cxL] + vec2(cxH(vec3(cxPl, float(cxL), 1.0)), cxH(vec3(cxPl, float(cxL), 2.0))) * 17.0; // cada parede comeca num ponto
          float cxV = min(floor(cxH(vec3(floor(cxQ), cxPl * 0.37 + float(cxL) * 31.0)) * ${V}.0), ${V - 1}.0); // cada quadro sorteia a variacao
          float cxK = 1.0 - smoothstep(cxNear, cxFar, distance(cameraPosition, vCxP));
          vec4 cxT = texture(cxTex, vec3(cxQ, float((cxL - 1) * ${V}) + cxV));
          diffuseColor.rgb = diffuseColor.rgb * (1.0 - cxT.r * cxDark * mix(0.45, 1.0, cxK)) + cxT.g * cxHi * cxK;
        }
        diffuseColor.rgb *= 1.0 - cxAo(vCxP, normalize(vCxN)) * cxAoK;
      }`);
  };
  const prev = mat.customProgramCacheKey?.bind(mat);
  mat.customProgramCacheKey = () => 'comic3' + (prev ? prev() : '');
  return mat;
}
// atributo surf constante na geometria
export function setSurf(geo, id) { const n = geo.attributes.position.count; geo.setAttribute('surf', new THREE.BufferAttribute(new Float32Array(n).fill(id), 1)); return geo; }
if (typeof window !== 'undefined' && import.meta.env?.DEV) window.__comic = { COMIC, comicSheet, SURF, surfOf };

// 27/11 (teste de FPS: programas compilavam no meio da partida quando o .glb do mapa chegava depois do aquecimento): as
// variantes do material de quadrinho (malha juntada com cor no vertice, malha grande cortada com cor unica) entram no
// aquecimento e ficam vivas (o programa nao sai do three enquanto um material usa ele)
let WARM = null;
export function comicWarmGroup() {
  if (WARM) return WARM;
  const g = new THREE.Group(), box = () => setSurf(new THREE.BoxGeometry(0.01, 0.01, 0.01).toNonIndexed(), 1);
  const vc = box(); vc.setAttribute('color', new THREE.BufferAttribute(new Float32Array(vc.attributes.position.count * 3).fill(1), 3));
  g.add(new THREE.Mesh(vc, comicify(toon(0xffffff, { vertexColors: true, unique: true }))));
  g.add(new THREE.Mesh(box(), comicify(toon(0xcccccc, { unique: true }))));
  // Q2 (27/11): reflexo gravado. Vidro/mar = toon com reflexo; marmore = quadrinho com reflexo
  g.add(new THREE.Mesh(box(), reflectify(toon(0xbfd4dc, { unique: true }), 0.55)));
  g.add(new THREE.Mesh(box(), reflectify(comicify(toon(0xe8e2d6, { unique: true })), 0.22)));
  // 27/11: luz da noite por familia (world.js lampFX): luminaria instanciada com cor no vertice, halos em pontos (cor por ponto e
  // cor unica do varal) e o fio do varal
  const iv = box(); iv.setAttribute('color', new THREE.BufferAttribute(new Float32Array(iv.attributes.position.count * 3).fill(1), 3));
  const im = new THREE.InstancedMesh(iv, toon(0xffffff, { vertexColors: true, unique: true }), 1); im.setMatrixAt(0, new THREE.Matrix4()); g.add(im);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3)); pg.setAttribute('color', new THREE.Float32BufferAttribute([1, 1, 1], 3));
  const ptex = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); ptex.needsUpdate = true;
  g.add(new THREE.Points(pg, new THREE.PointsMaterial({ map: ptex, size: 0.01, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
  g.add(new THREE.Points(pg, new THREE.PointsMaterial({ map: ptex, size: 0.01, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0.001, 0], 3));
  g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x1b1916, transparent: true })));
  return (WARM = g);
}
