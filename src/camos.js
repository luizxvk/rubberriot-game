import { BM_CAMOS } from '../shared/blackmarket.js';
const BM_PAT_CSS_LATE = (c) => BM_PAT_CSS[c.p[0]](...c.css);
import * as THREE from 'three';
// Camuflagens procedurais (estaticas e animadas). Nomes originais, nada de marca de outro jogo.
// O desenho roda no shader da arma, em espaco do objeto (fica preso na arma, nao na tela).
export const camoTime = { value: 0 };

// shop: true = so pela Loja (03/11, pedido dele): nao abre por nivel, desafio, variante nem premio do treino
export const CAMOS = [
  { id: 'none', code: 0 },
  // estaticas
  { id: 'tiger', code: 1, req: { wpn: 2 } },
  { id: 'digital', code: 2, req: { wpn: 4 } },
  { id: 'forest', code: 3, req: { wpn: 6 } },
  { id: 'urban', code: 4, req: { wpn: 8 } },
  { id: 'zebra', code: 13, req: { wpn: 3 } },
  { id: 'circus', code: 14, req: { wpn: 5 } },
  { id: 'polka', code: 15, req: { wpn: 7 } },
  { id: 'newsprint', code: 16, req: { wpn: 9 } },
  // 25/11 (pedido dele): leva nova de estaticas (cada uma com desenho proprio) e cores SOLIDAS por nivel do jogador (um shader so)
  { id: 'savana', code: 81, req: {wpn:15} }, { id: 'artico', code: 82, req: {wpn:16} }, { id: 'pantano', code: 83, req: {wpn:17} }, { id: 'tijolo', code: 84, req: {wpn:18} }, { id: 'topografia', code: 85, req: {player:8} }, { id: 'outono', code: 86, req: {player:14} }, { id: 'oncinha', code: 87, req: {player:20} }, { id: 'origami', code: 88, req: {player:30} },
  { id: 'sol_carvao', code: 80, col: '#26231f', solid: true, req: { player: 3 } }, { id: 'sol_creme', code: 80, col: '#ece2c8', solid: true, req: { player: 6 } }, { id: 'sol_vermelho', code: 80, col: '#a83a2c', solid: true, req: { player: 9 } }, { id: 'sol_azul', code: 80, col: '#2f5b8a', solid: true, req: { player: 12 } }, { id: 'sol_oliva', code: 80, col: '#5d6a37', solid: true, req: { player: 15 } }, { id: 'sol_mostarda', code: 80, col: '#d0a12e', solid: true, req: { player: 18 } }, { id: 'sol_vinho', code: 80, col: '#5e1a2a', solid: true, req: { player: 21 } }, { id: 'sol_petroleo', code: 80, col: '#1f4f55', solid: true, req: { player: 24 } }, { id: 'sol_lavanda', code: 80, col: '#9a8cc8', solid: true, req: { player: 27 } }, { id: 'sol_coral', code: 80, col: '#e2725b', solid: true, req: { player: 30 } }, { id: 'sol_grafite', code: 80, col: '#4a4d52', solid: true, req: { player: 33 } }, { id: 'sol_ouro', code: 80, col: '#c9a24a', solid: true, req: { player: 36 } },
  // animadas
  { id: 'gold', code: 5, anim: true, req: { wpn: 10 } },
  { id: 'diamond', code: 6, anim: true, req: { wpn: 13 } },
  { id: 'ink', code: 7, anim: true, shop: true },
  { id: 'lava', code: 8, anim: true, shop: true },
  { id: 'neonice', code: 9, anim: true, req: { wpn: 20 } },
  { id: 'rainbow', code: 10, anim: true, req: { player: 25 } },
  { id: 'aether', code: 11, anim: true, req: { player: 38 } },
  { id: 'void', code: 12, anim: true, req: { player: 50, wpn: 20 } },
  { id: 'filmreel', code: 17, anim: true, req: { wpn: 11 } },
  { id: 'toonfire', code: 18, anim: true, req: { wpn: 12 } },
  { id: 'electric', code: 19, anim: true, req: { wpn: 14 } },
  { id: 'hypno', code: 20, anim: true, shop: true },
  { id: 'aquarium', code: 21, anim: true, shop: true },
  { id: 'chrome', code: 22, anim: true, req: { wpn: 19 } },
  { id: 'phantom', code: 23, anim: true, shop: true },
  // 30/10 (noite, pedido dele): eter obscuro (escuro de verdade) e carbono animado
  // rankeada (31/10): premio da faixa (vale pra sempre depois de alcancar); shader conhecido + particulas
  { id: 'rk_ouro', code: 5, anim: true, rank: 2, fx: 'stars' },
  { id: 'rk_diamante', code: 6, anim: true, rank: 3, fx: 'storm' },
  { id: 'rk_mestre', code: 12, anim: true, rank: 4, fx: 'flame' },
  { id: 'darkaether', code: 42, anim: true, shop: true },
  { id: 'carbon', code: 43, anim: true, shop: true },
  // reativas: mudam de estagio a cada 2 abates na mesma vida (2, 4, 6)
  { id: 'ember', code: 24, anim: true, react: true, shop: true },
  { id: 'inkreact', code: 25, anim: true, react: true, req: { player: 42, wpn: 20 } },
  // Elite da Rovex: reativa exclusiva de quem assina (gratis enquanto a assinatura estiver ativa)
  { id: 'hexelite', code: 30, anim: true, react: true, elite: true },
  // 25/11 (pedido dele): Coroa Elite = exclusiva do Elite, RESGATADA na Loja (secao Exclusivos Elite); Cortina de Gala = de quem apoia a Rovex
  { id: 'elitecoroa', code: 89, anim: true, react: true, shop: true, eliteShop: true },
  { id: 'galacortina', code: 90, anim: true, supporter: true },
  // prestigio: plasma violeta e carmim com veios de ouro, estrelas e faiscas douradas (so de quem fez o 1o prestigio)
  { id: 'prestigio', code: 31, anim: true, prestige: 1, fx: 'stars' },
  // lendarias: shader proprio + efeito FORA da arma (fx, ver camofx.js). So vem com a variante de elite.
  { id: 'hellfire', code: 26, anim: true, legend: true, fx: 'flame' },
  { id: 'tesla', code: 27, anim: true, legend: true, fx: 'storm' },
  { id: 'inkwell', code: 28, anim: true, legend: true, fx: 'drip' },
  { id: 'marquee', code: 29, anim: true, legend: true, fx: 'stars' },
  // 30/10: leva nova de lendarias (variantes de elite novas)
  { id: 'glacier', code: 32, anim: true, legend: true, fx: 'stars' },
  { id: 'sludge', code: 33, anim: true, legend: true, fx: 'drip' },
  { id: 'eclipse', code: 34, anim: true, legend: true, fx: 'storm' },
  { id: 'stainedglass', code: 35, anim: true, legend: true, fx: 'stars' },
  // 30/10 (noite): lendarias das armas novas, uma por variante de elite
  { id: 'kintsugi', code: 36, anim: true, legend: true, fx: 'stars' },
  { id: 'circuit', code: 37, anim: true, legend: true, fx: 'storm' },
  { id: 'galaxy', code: 38, anim: true, legend: true, fx: 'stars' },
  { id: 'popart', code: 39, anim: true, shop: true, fx: 'drip' },
  { id: 'plasma', code: 40, anim: true, shop: true, fx: 'flame' },
  { id: 'aurora', code: 41, anim: true, shop: true, fx: 'stars' },
  // meta da comunidade (31/10): Ouro da Borracha, so pra quem jogou na semana que bateu 1 milhao de PLAFTs
  { id: 'plaftgold', code: 44, anim: true, meta: true, fx: 'stars' },
  // conta Rovex (05/11, pedido dele): so pra quem tem conta. Logo classic text de verdade (textura), correndo sobre plasma violeta
  { id: 'rovex', code: 60, anim: true, acct: true, fx: 'stars' },
  // rankeada, faixa Mestre (05/11): shader so dela, nao reaproveita outra camo
  { id: 'cinturao', code: 61, anim: true, rank: 4, fx: 'stars' },
  // Rovex Pass (04/11): so saem do Pass (pass = nivel). Padrao que ja existe com efeito proprio em volta da arma
  { id: 'ps_jornal', code: 16, pass: 1, fx: 'drip' }, { id: 'ps_zebra', code: 13, pass: 3, fx: 'stars' }, { id: 'ps_circo', code: 14, pass: 5, fx: 'flame' },
  { id: 'ps_filme', code: 17, anim: true, pass: 7, fx: 'drip' }, { id: 'ps_choque', code: 19, anim: true, pass: 9, fx: 'storm' }, { id: 'ps_fogo', code: 18, anim: true, pass: 10, fx: 'flame' },
  { id: 'ps_cromo', code: 22, anim: true, pass: 11, fx: 'stars' }, { id: 'ps_neon', code: 9, anim: true, pass: 12, fx: 'storm' },
  // leva da Loja (04/11): animadas e reativas novas, so comprando
  { id: 'oilslick', code: 45, anim: true, shop: true }, { id: 'tvstatic', code: 46, anim: true, shop: true }, { id: 'honey', code: 47, anim: true, shop: true },
  { id: 'confetti', code: 48, anim: true, shop: true }, { id: 'vinyl', code: 49, anim: true, shop: true },
  // leva de 09/11 (pedido dele: animadas com cara 3D, nada de estampa chapada): relevo e luz andando
  { id: 'mercurio', code: 62, anim: true, shop: true }, { id: 'ferrofluido', code: 63, anim: true, shop: true }, { id: 'couraca', code: 64, anim: true, shop: true }, { id: 'geodo', code: 65, anim: true, shop: true },
  { id: 'relojoaria', code: 66, anim: true, shop: true }, { id: 'madreperola', code: 67, anim: true, shop: true }, { id: 'abissal', code: 68, anim: true, shop: true }, { id: 'cotamalha', code: 69, anim: true, shop: true },
  // 27/11 (pedido dele): pacotes tematicos da Loja (so vendem em pacote, 3.500 Zions): Estelar, Natalino, Marmore e Madeira
  { id: 'cartaceleste', code: 91, anim: true, shop: true, pack: 'estelar' }, { id: 'gasoso', code: 92, anim: true, shop: true, pack: 'estelar' }, { id: 'pulsar', code: 93, anim: true, shop: true, pack: 'estelar' }, { id: 'meteoros', code: 94, anim: true, shop: true, pack: 'estelar' },
  { id: 'piscapisca', code: 95, anim: true, shop: true, pack: 'natalino' }, { id: 'listradoce', code: 96, anim: true, shop: true, pack: 'natalino' }, { id: 'glacereal', code: 97, anim: true, shop: true, pack: 'natalino' }, { id: 'noitefeliz', code: 98, anim: true, shop: true, pack: 'natalino' },
  { id: 'carrara', code: 99, anim: true, shop: true, pack: 'marmore' }, { id: 'verdealpi', code: 100, anim: true, shop: true, pack: 'marmore' }, { id: 'brecharosa', code: 101, anim: true, shop: true, pack: 'marmore' }, { id: 'onixrubro', code: 102, anim: true, shop: true, pack: 'marmore' },
  { id: 'ipe', code: 103, anim: true, shop: true, pack: 'madeira' }, { id: 'bordoflama', code: 104, anim: true, shop: true, pack: 'madeira' }, { id: 'raiznogueira', code: 105, anim: true, shop: true, pack: 'madeira' }, { id: 'marchetaria', code: 106, anim: true, shop: true, pack: 'madeira' },
  { id: 'frost', code: 50, anim: true, react: true, shop: true }, { id: 'ivy', code: 51, anim: true, react: true, shop: true }, { id: 'stormcell', code: 52, anim: true, react: true, shop: true },
];
CAMOS.push(...BM_CAMOS); // Mercado Negro (08/11): exclusivas da variante (bm: true), nunca na lista de camos
const BM_PAT_CSS = [
  (a, b, c) => `repeating-linear-gradient(45deg,${a} 0 5px,${b} 5px 10px,${c} 10px 13px)`,
  (a, b, c) => `radial-gradient(circle at 30% 35%,${b} 0 22%,transparent 24%),radial-gradient(circle at 70% 70%,${c} 0 18%,transparent 20%),${a}`,
  (a, b, c) => `conic-gradient(${a} 0 90deg,${b} 0 200deg,${c} 0 260deg,${a} 0) 0 0/12px 12px`,
  (a, b, c) => `conic-gradient(${a} 25%,${b} 0 50%,${a} 0 75%,${b} 0) 0 0/10px 10px,${c}`,
  (a, b, c) => `radial-gradient(circle,${b} 30%,${c} 34% 40%,transparent 42%) 0 0/9px 9px,${a}`,
  (a, b, c) => `repeating-radial-gradient(circle at 0 100%,${a} 0 4px,${b} 4px 8px,${c} 8px 10px)`,
  (a, b, c) => `linear-gradient(115deg,transparent 46%,${c} 47% 50%,transparent 51%),linear-gradient(40deg,transparent 60%,${c} 61% 63%,transparent 64%),linear-gradient(${a},${b})`,
  (a, b, c) => `conic-gradient(from 30deg,${a},${b},${c},${a})`,
];
export const camoById = (id) => CAMOS.find(c => c.id === id) || CAMOS[0];
// uniforms do desenho do Mercado Negro (cores e parametros por material: um programa so pras 84)
export function bmUniforms(id) { const c = camoById(id); return c.bm ? { uBmA: { value: new THREE.Vector3(...c.c[0]) }, uBmB: { value: new THREE.Vector3(...c.c[1]) }, uBmC: { value: new THREE.Vector3(...c.c[2]) }, uBmP: { value: new THREE.Vector4(...c.p) }, uBmM: { value: new THREE.Vector4(...c.m) }, uBmR: { value: c.react ? 1 : 0 } } : {}; }

// cor de amostra pra lista do arsenal (css)
export const CAMO_SWATCH = {
  elitecoroa: 'repeating-linear-gradient(60deg,transparent 0 6px,#f6c95a 6px 7px),radial-gradient(circle at 40% 40%,#5a1f8c,#1f0a3a)', galacortina: 'repeating-linear-gradient(90deg,#4f0508 0 5px,#b8161c 5px 10px),linear-gradient(#f2c14e 0 2px,transparent 2px)',
  savana: 'repeating-linear-gradient(8deg,#c79e52 0 4px,#9a8550 4px 7px,#61452a 7px 9px)', artico: 'conic-gradient(from 20deg,#eff4f6 0 30%,#bcd5e4 0 60%,#848f9c 0 78%,#eff4f6 0)', pantano: 'radial-gradient(circle at 30% 35%,#294f4a 0 22%,transparent 24%),radial-gradient(circle at 72% 65%,#544c2b 0 26%,transparent 28%),#333d1f', tijolo: 'linear-gradient(#d0c7b3 0 2px,transparent 2px) 0 0/100% 8px,repeating-linear-gradient(90deg,#9a3a22 0 14px,#d0c7b3 14px 16px)', topografia: 'repeating-radial-gradient(circle at 40% 60%,#dcc9a0 0 5px,#6b4729 5px 6px)', outono: 'radial-gradient(ellipse at 30% 30%,#d96b1a 0 25%,transparent 27%),radial-gradient(ellipse at 70% 60%,#a82814 0 25%,transparent 27%),#6b421e', oncinha: 'radial-gradient(circle,#b06a24 0 18%,#18110b 20% 30%,transparent 32%) 0 0/12px 12px,#dc9e3d', origami: 'linear-gradient(135deg,#f3efe4 50%,#a19d95 50%) 0 0/12px 12px', sol_carvao: '#26231f', sol_creme: '#ece2c8', sol_vermelho: '#a83a2c', sol_azul: '#2f5b8a', sol_oliva: '#5d6a37', sol_mostarda: '#d0a12e', sol_vinho: '#5e1a2a', sol_petroleo: '#1f4f55', sol_lavanda: '#9a8cc8', sol_coral: '#e2725b', sol_grafite: '#4a4d52', sol_ouro: '#c9a24a',
  ...Object.fromEntries(BM_CAMOS.map(c => [c.id, BM_PAT_CSS_LATE(c)])),
  cinturao: 'radial-gradient(circle at 50% 50%,#f6d15a 0 26%,transparent 28%),repeating-linear-gradient(90deg,#7a1712 0 6px,#5a0f0c 6px 8px)',
  rovex: 'radial-gradient(circle at 70% 30%,#b06bff,transparent 55%),linear-gradient(135deg,#1a0b3a,#4b1fa3)',
  ps_jornal: 'repeating-linear-gradient(0deg,#d8d2c2 0 3px,#8d8778 3px 4px),linear-gradient(#5d7f9c,#2f4b63)', ps_zebra: 'repeating-linear-gradient(60deg,#141210 0 7px,#f4efe2 7px 14px)', ps_circo: 'repeating-linear-gradient(90deg,#c63a2c 0 9px,#f4d9a0 9px 18px)',
  ps_filme: 'repeating-linear-gradient(90deg,#1c1a18 0 6px,#8a6b3a 6px 8px,#1c1a18 8px 12px)', ps_choque: 'linear-gradient(135deg,#1b2a5a,#35d0ff 48%,#fff 50%,#35d0ff 52%,#1b2a5a)', ps_fogo: 'radial-gradient(circle at 50% 90%,#ffd64a 15%,#f0702a 45%,#6b1a10 80%)',
  ps_cromo: 'linear-gradient(120deg,#6d7680,#f2f5f7 45%,#8d96a0 55%,#e4e8ec)', ps_neon: 'linear-gradient(135deg,#a8f3ff,#4cc6ff 50%,#b48cff)',
  rk_ouro: 'radial-gradient(circle at 30% 30%,#fff 1px,transparent 2px),linear-gradient(120deg,#8a6312,#f6d36b 45%,#fff4c4 50%,#c9952b 60%,#7a5410)',
  rk_diamante: 'radial-gradient(circle at 70% 30%,#fff 1.5px,transparent 2.5px),linear-gradient(135deg,#9fe3f0,#e6fbff 45%,#3a7d9c)',
  rk_mestre: 'radial-gradient(circle at 50% 80%,#ff8a3d 20%,transparent 45%),radial-gradient(circle at 50% 50%,#5b3fd6,#1b0f3d 55%,#05030d)',
  none: 'repeating-linear-gradient(45deg,#ece9e1 0 6px,#dcd7cb 6px 12px)',
  oilslick: 'conic-gradient(from 40deg,#0b0b12,#3a1a78,#0f6a78,#7a7a1a,#7a1a58,#0b0b12)', tvstatic: 'repeating-conic-gradient(#e8e8e8 0 25%,#222 0 50%) 0 0/4px 4px', honey: 'linear-gradient(180deg,#ffc53a,#c9780f 60%,#7a4206)',
  confetti: 'radial-gradient(circle at 25% 30%,#ff3b6b 10%,transparent 12%),radial-gradient(circle at 70% 25%,#ffd23a 10%,transparent 12%),radial-gradient(circle at 45% 70%,#36d6ff 10%,transparent 12%),radial-gradient(circle at 80% 72%,#3cff6b 9%,transparent 11%),#17171f',
  vinyl: 'radial-gradient(circle,#c63a2c 0 16%,#0d0d0f 18%,#26262a 30%,#0d0d0f 42%,#26262a 56%,#0d0d0f 70%)',
  frost: 'radial-gradient(circle at 30% 35%,#fff 8%,#a8e4ff 26%,transparent 44%),radial-gradient(circle at 72% 68%,#fff 6%,#7fd0ff 22%,transparent 40%),#3a4654',
  ivy: 'radial-gradient(circle at 34% 38%,#ff7ab0 7%,#3c8a3a 9% 30%,transparent 32%),radial-gradient(circle at 70% 66%,#58a848 24%,transparent 26%),#4a3628',
  stormcell: 'linear-gradient(115deg,transparent 46%,#dff3ff 48% 51%,transparent 53%),radial-gradient(circle at 40% 40%,#70788a,#1c2038 75%)',
  mercurio: 'radial-gradient(circle at 35% 30%,#fff 0 8%,transparent 24%),linear-gradient(135deg,#2a2e38,#c9d0da 45%,#3a3f4a 70%,#e8ecf2)', ferrofluido: 'radial-gradient(circle,#3a56c8 0 18%,#0a0a10 34%) 0 0/9px 9px,#050507', couraca: 'radial-gradient(circle at 50% 0,#c9952b 0 42%,#0d4a44 48%,transparent 52%) 0 0/12px 10px,#072a28', geodo: 'radial-gradient(circle,#f0e6f8 0 12%,#6a24b8 22%,#1a0638 36%,#d8c8ec 48%,#6a24b8 62%,#1a0638 80%)',
  relojoaria: 'radial-gradient(circle,#100c0a 0 14%,#d8a848 16% 46%,transparent 48%) 0 0/15px 15px,#14100c', madreperola: 'conic-gradient(from 60deg,#f6e8ee,#d8f0e4,#e4e0f8,#f8efd8,#f6e8ee)', abissal: 'radial-gradient(circle at 30% 40%,#2ff0e0 0 5%,transparent 16%),radial-gradient(circle at 70% 65%,#a040ff 0 5%,transparent 16%),#031026', cotamalha: 'radial-gradient(circle,transparent 26%,#8a92a0 30% 44%,transparent 48%) 0 0/8px 8px,#0a0a0e',
  // 27/11: pacotes Estelar, Natalino, Marmore e Madeira
  cartaceleste: 'linear-gradient(28deg,transparent 48%,#c9b06a 49% 51%,transparent 52%),radial-gradient(circle,#fff 1.2px,transparent 2px) 0 0/11px 11px,linear-gradient(#0a1230,#13224a)',
  gasoso: 'radial-gradient(ellipse 18% 12% at 62% 58%,#b8452a 0 60%,transparent 70%),repeating-linear-gradient(176deg,#efe0bf 0 5px,#d39a55 5px 9px,#9a4f2c 9px 12px)',
  pulsar: 'conic-gradient(from 20deg at 50% 50%,transparent 0 40deg,#9fe8ff 45deg,transparent 50deg 220deg,#9fe8ff 225deg,transparent 230deg),repeating-radial-gradient(circle,#140828 0 4px,#5a1f8c 5px,#140828 6px)',
  meteoros: 'linear-gradient(145deg,transparent 40%,#fffbe8 44%,#6effc0 47%,transparent 52%),radial-gradient(circle,#fff 1px,transparent 1.6px) 0 0/9px 9px,linear-gradient(#080a24,#0a3a44)',
  piscapisca: 'radial-gradient(circle at 20% 55%,#ff3b30 0 9%,transparent 11%),radial-gradient(circle at 45% 45%,#ffd23f 0 9%,transparent 11%),radial-gradient(circle at 70% 58%,#37d16a 0 9%,transparent 11%),radial-gradient(circle at 92% 46%,#4a9dff 0 9%,transparent 11%),#0b2614',
  listradoce: 'repeating-linear-gradient(-35deg,#d4141a 0 7px,#f7f2ea 7px 9px,#1d8c3f 9px 10px,#f7f2ea 10px 13px)',
  glacereal: 'radial-gradient(circle,#f7f2ea 0 18%,transparent 22%) 0 0/10px 10px,repeating-linear-gradient(0deg,transparent 0 6px,#f7f2ea 6px 8px),#8e4f22',
  noitefeliz: 'radial-gradient(circle at 30% 30%,#fff 0 6%,transparent 8%),radial-gradient(circle at 70% 60%,#fff 0 5%,transparent 7%),radial-gradient(circle at 50% 85%,#fff 0 4%,transparent 6%),linear-gradient(#071030,#1c3266)',
  carrara: 'linear-gradient(120deg,transparent 40%,#7c8086 42%,transparent 45%),linear-gradient(60deg,transparent 62%,#a6a9ae 63%,transparent 65%),#eeedea',
  verdealpi: 'linear-gradient(110deg,transparent 45%,#b8dcc6 46% 48%,transparent 49%),linear-gradient(30deg,transparent 60%,#b8dcc6 61%,transparent 62%),linear-gradient(#06241a,#0f3a28)',
  brecharosa: 'conic-gradient(from 15deg at 40% 45%,#f0a8a8 0 80deg,#561018 0 90deg,#dc8a76 0 190deg,#561018 0 200deg,#f4dcc6 0 300deg,#561018 0 310deg,#f0a8a8 0)',
  onixrubro: 'repeating-linear-gradient(165deg,#5a0608 0 4px,#9a1a10 4px 7px,#eb8c34 7px 9px,#f2d8a6 9px 10px)',
  ipe: 'repeating-linear-gradient(2deg,#47200f 0 2px,#6e3218 2px 5px),#47200f',
  bordoflama: 'repeating-linear-gradient(90deg,#a3621f 0 3px,#f2b862 3px 6px)',
  raiznogueira: 'radial-gradient(circle at 30% 40%,#120a04 0 5%,#8a5a2a 7%,#3a200e 12%,#9a6a34 17%,transparent 22%),radial-gradient(circle at 70% 65%,#120a04 0 5%,#8a5a2a 7%,#3a200e 12%,transparent 18%),#5e3a1c',
  marchetaria: 'linear-gradient(45deg,#d8a86a 25%,transparent 25% 75%,#d8a86a 75%) 0 0/12px 12px,linear-gradient(-45deg,#8a3a1e 25%,transparent 25% 75%,#8a3a1e 75%) 0 0/12px 12px,#4a2a14',
  tiger: 'repeating-linear-gradient(115deg,#d9822b 0 7px,#1b1916 7px 11px)',
  digital: 'conic-gradient(#5d6b4e 25%,#8a937a 0 50%,#3f4a32 0 75%,#b5b89f 0)',
  forest: 'radial-gradient(circle at 30% 30%,#4f6b33 30%,transparent 31%),radial-gradient(circle at 70% 60%,#6b5235 28%,transparent 29%),#2f4226',
  urban: 'radial-gradient(circle at 35% 40%,#9a9a96 30%,transparent 31%),radial-gradient(circle at 70% 65%,#4a4a48 26%,transparent 27%),#6e6e6a',
  gold: 'linear-gradient(120deg,#8a6312,#f6d36b 45%,#fff4c4 50%,#c9952b 60%,#7a5410)',
  diamond: 'linear-gradient(135deg,#bfe8ff,#f6c6ff 35%,#fff 50%,#b6ffd9 65%,#c7d2ff)',
  ink: 'radial-gradient(circle at 30% 40%,#141210 28%,transparent 30%),radial-gradient(circle at 70% 65%,#141210 22%,transparent 24%),#ece9e1',
  lava: 'radial-gradient(circle at 40% 50%,#ffb21a 8%,#ff4a1a 18%,#2a1210 40%),#1a0c0a',
  neonice: 'linear-gradient(140deg,#0f2a3d,#36d6ff 50%,#0f2a3d)',
  rainbow: 'linear-gradient(90deg,#ff3b30,#ffb21a,#e3e34a,#3cff6b,#36d6ff,#7a5bff,#ff3bd0)',
  aether: 'radial-gradient(circle at 40% 45%,#ff2d55 6%,#7a1bd6 22%,#120818 55%),#07040a',
  zebra: 'repeating-linear-gradient(120deg,#f2efe6 0 6px,#141210 6px 11px)',
  circus: 'conic-gradient(#a83a2c 25%,#ece9e1 0 50%,#a83a2c 0 75%,#ece9e1 0) 0 0/12px 12px',
  polka: 'radial-gradient(circle,#ece9e1 30%,transparent 32%) 0 0/10px 10px,#2f5b8a',
  newsprint: 'radial-gradient(circle,#141210 35%,transparent 38%) 0 0/5px 5px,#e8e2d2',
  filmreel: 'linear-gradient(#141210 0 18%,transparent 18% 82%,#141210 82%),repeating-linear-gradient(90deg,#d8d2c4 0 14px,#141210 14px 16px)',
  toonfire: 'linear-gradient(0deg,#a8180a,#ff6a00 40%,#ffd23a 75%,#fff2b0)',
  electric: 'linear-gradient(135deg,#0b1430 40%,#7fe6ff 48%,#fff 50%,#7fe6ff 52%,#0b1430 60%)',
  hypno: 'repeating-conic-gradient(#141210 0 20deg,#ece9e1 20deg 40deg)',
  aquarium: 'radial-gradient(circle at 30% 70%,#bff3ff 6%,transparent 8%),radial-gradient(circle at 60% 40%,#bff3ff 5%,transparent 7%),linear-gradient(#2aa3c8,#0c4f74)',
  chrome: 'linear-gradient(160deg,#f6f6f4,#8d8e92 30%,#ffffff 45%,#4a4b50 60%,#d9dade)',
  phantom: 'radial-gradient(circle at 50% 40%,#e9f7ff 20%,#9fc4dd 50%,#56708a)',
  ember: 'linear-gradient(135deg,#5a5652 30%,#ff6a1a 48%,#ffd23a 52%,#3a3633 70%)',
  inkreact: 'radial-gradient(circle at 35% 45%,#141210 22%,transparent 24%),radial-gradient(circle at 70% 65%,#a83a2c 14%,transparent 16%),#ece9e1',
  prestigio: 'radial-gradient(circle at 72% 28%,#ffe08a 3%,transparent 6%) 0 0/15px 15px,linear-gradient(125deg,#3a0866 0 30%,#d8a018 38%,#b8102a 46%,#3a0866 70%,#b8102a 100%)',
  hexelite: 'radial-gradient(circle at 50% 50%,#b48cff 8%,transparent 10%) 0 0/12px 12px,linear-gradient(135deg,#2a1150,#6d3fd6 55%,#e3c14a)',
  hellfire: 'repeating-radial-gradient(circle at 50% 110%,#120806 0 5px,#ff6a1a 5px 6px,#120806 6px 9px),#120806',
  tesla: 'repeating-linear-gradient(90deg,#c9783f 0 4px,#7a3a18 4px 5px,#7fe6ff 5px 6px,#7a3a18 6px 7px)',
  inkwell: 'radial-gradient(ellipse 22% 30% at 32% 45%,#141210 30%,#ece9e1 34% 58%,transparent 62%),radial-gradient(ellipse 22% 30% at 68% 45%,#141210 30%,#ece9e1 34% 58%,transparent 62%),#08070a',
  glacier: 'conic-gradient(from 30deg,#dff6ff,#8fd3f0 25%,#f6fdff 40%,#5fb3d9 60%,#e9f9ff 80%,#dff6ff)',
  sludge: 'radial-gradient(circle at 30% 60%,#d8ff7a 10%,transparent 12%),radial-gradient(circle at 70% 35%,#d8ff7a 8%,transparent 10%),linear-gradient(#5f8f1a,#2c4a08)',
  eclipse: 'radial-gradient(circle at 50% 50%,#0a0710 34%,#ffd36b 37%,#ff8a2a 42%,#3a1b5c 55%,#0a0710 75%)',
  stainedglass: 'conic-gradient(#c2392b 0 60deg,#f2c94c 0 120deg,#2f5b8a 0 180deg,#7fb069 0 240deg,#b07cc6 0 300deg,#ef8a5b 0) 0 0/16px 16px',
  darkaether: 'radial-gradient(circle at 30% 40%,#2a0f3a 0 18%,transparent 40%),radial-gradient(circle at 70% 65%,#06282a 0 16%,transparent 38%),#020103',
  carbon: 'repeating-linear-gradient(45deg,#1a1c1f 0 3px,#2c2f33 3px 6px),repeating-linear-gradient(-45deg,#111214 0 3px,#24272b 3px 6px)',
  kintsugi: 'linear-gradient(115deg,transparent 46%,#ffc24a 47% 50%,transparent 51%),linear-gradient(40deg,transparent 60%,#ffc24a 61% 63%,transparent 64%),#0b0b0c',
  circuit: 'linear-gradient(90deg,transparent 45%,#3df5e6 45% 55%,transparent 55%) 0 0/12px 12px,linear-gradient(transparent 45%,#2e8a50 45% 55%,transparent 55%) 0 0/12px 12px,#04170c',
  galaxy: 'radial-gradient(circle at 35% 40%,#ff6ad5 0 12%,transparent 30%),radial-gradient(circle at 65% 60%,#4a7bff 0 14%,transparent 34%),radial-gradient(circle,#fff 1px,transparent 1.5px) 0 0/7px 7px,#08051a',
  popart: 'radial-gradient(circle,#ff2a7a 35%,transparent 38%) 0 0/7px 7px,#f6efdc',
  plasma: 'conic-gradient(from 20deg,#ff8a1a,#c2128f,#ff4ad1,#ff8a1a)',
  aurora: 'linear-gradient(100deg,transparent 20%,#3dffa0 35%,transparent 50%,#a24bff 68%,transparent 85%),#020615',
  marquee: 'radial-gradient(circle,#ffe7a0 30%,#ffb21a 45%,transparent 50%) 0 0/9px 9px,linear-gradient(#b8862b 0 18%,#a3201a 18% 82%,#b8862b 82%)',
  void: 'radial-gradient(circle at 30% 30%,#fff 1px,transparent 2px),radial-gradient(circle at 70% 60%,#fff 1px,transparent 2px),radial-gradient(circle at 50% 50%,#5b3fd6,#1b0f3d 55%,#05030d)',
};

// GLSL: devolve cor da camuflagem e um brilho proprio (emissivo) pras animadas
export const CAMO_GLSL = /* glsl */`
uniform float uCamo; uniform float uTime; uniform float uReact;
varying vec3 vCamoPos;
// o fract(sin(x) * 43758) quebra na GPU de celular com x grande (tempo + posicao): diamante/eletrica
// (que sorteiam pelo tempo) ficavam apagadas no mobile. mod 289 deixa o x pequeno. (Hash sem sin
// foi testado e deixou a compilacao no Direct3D 3,6x mais lenta: travava o Arsenal.)
float c_h(vec3 p) { return fract(sin(dot(mod(p, 289.0), vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float c_n(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(c_h(i), c_h(i + vec3(1,0,0)), f.x), mix(c_h(i + vec3(0,1,0)), c_h(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(c_h(i + vec3(0,0,1)), c_h(i + vec3(1,0,1)), f.x), mix(c_h(i + vec3(0,1,1)), c_h(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float c_fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * c_n(p); p = p * 2.03 + 1.7; a *= 0.5; } return s; }
vec3 c_hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
// celula de voronoi: x = distancia, y = id
vec2 c_vor(vec3 p) {
  vec3 i = floor(p), f = fract(p); float d = 9.0, id = 0.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(float(x), float(y), float(z)), o = vec3(c_h(i + g), c_h(i + g + 7.1), c_h(i + g + 3.3));
    float k = length(g + o - f); if (k < d) { d = k; id = c_h(i + g + 1.9); }
  }
  return vec2(d, id);
}
// relevo (09/11, pedido dele: animadas com cara 3D): luz andando sobre a normal do desenho; devolve o quanto acende e o brilho especular
vec2 c_lit(vec3 n, float t) { n = normalize(n); vec3 L = normalize(vec3(cos(t * 0.7) * 0.7, sin(t * 0.7) * 0.5 + 0.35, 0.75)), H = normalize(L + vec3(0.0, 0.0, 1.0)); return vec2(max(dot(n, L), 0.0), pow(max(dot(n, H), 0.0), 32.0)); }
// 27/11 (pacotes da Loja): distancia ate um segmento (x) e onde caiu nele (y, 0 a 1); estrela da celula c da Carta Celeste
vec2 c_seg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return vec2(length(pa - ba * h), h); }
vec2 c_star(vec2 c) { return c + 0.2 + 0.6 * vec2(c_h(vec3(c, 1.0)), c_h(vec3(c, 2.0))); }
vec3 camoColor(int k, vec3 p, float t, float lum, out vec3 glow) {
  glow = vec3(0.0);
  float sh = clamp(lum * 2.6, 0.45, 1.25); // sombreado original da arma
  if (k == 1) { // tigre
    float s = sin(p.z * 9.0 + c_fbm(p * 3.0) * 6.0 + p.y * 3.0);
    return mix(vec3(0.85, 0.45, 0.12), vec3(0.05), smoothstep(0.35, 0.6, s)) * sh;
  }
  if (k == 2) { // digital: blocos
    vec3 q = floor(p * 14.0) / 14.0; float n = c_fbm(q * 3.0);
    return (n < 0.42 ? vec3(0.25, 0.3, 0.2) : n < 0.55 ? vec3(0.36, 0.42, 0.3) : n < 0.68 ? vec3(0.54, 0.58, 0.47) : vec3(0.7, 0.72, 0.62)) * sh;
  }
  if (k == 3) { // floresta
    float n = c_fbm(p * 2.6);
    return (n < 0.45 ? vec3(0.18, 0.26, 0.15) : n < 0.6 ? vec3(0.31, 0.42, 0.2) : vec3(0.42, 0.32, 0.21)) * sh;
  }
  if (k == 4) { // urbano
    float n = c_fbm(p * 2.8 + 4.0);
    return (n < 0.45 ? vec3(0.29) : n < 0.6 ? vec3(0.45) : vec3(0.62)) * sh;
  }
  if (k == 5) { // ouro polido com brilho correndo
    vec3 g = mix(vec3(0.55, 0.38, 0.07), vec3(1.0, 0.82, 0.4), c_fbm(p * 6.0) * 0.5 + lum * 1.6);
    float band = smoothstep(0.92, 1.0, sin((p.z - p.y) * 2.2 - t * 2.4));
    glow = vec3(1.0, 0.9, 0.55) * band * 0.9;
    return g;
  }
  if (k == 6) { // diamante: facetas prismaticas
    vec2 v = c_vor(p * 6.0);
    vec3 c = mix(vec3(0.85, 0.93, 1.0), c_hue(fract(v.y + t * 0.08)), 0.45) * (0.75 + v.x * 0.5);
    float sp = step(0.985, c_h(floor(p * 40.0) + floor(t * 6.0)));
    glow = c * 0.25 + vec3(sp) * 1.5;
    return c;
  }
  if (k == 7) { // tinta viva: manchas que nadam
    float n = c_fbm(p * 2.4 + vec3(0.0, t * 0.35, t * 0.2));
    float ink = smoothstep(0.5, 0.53, n);
    float rim = smoothstep(0.47, 0.5, n) - ink;
    return mix(vec3(0.93, 0.9, 0.84), vec3(0.04), ink) * (1.0 - rim * 0.4);
  }
  if (k == 8) { // lava: pedra escura com rachaduras incandescentes
    float n = c_fbm(p * 2.2 + vec3(0.0, -t * 0.25, 0.0));
    float crack = 1.0 - smoothstep(0.0, 0.06, abs(n - 0.5));
    float pulse = 0.7 + 0.3 * sin(t * 3.0 + p.z * 4.0);
    glow = mix(vec3(1.0, 0.25, 0.02), vec3(1.0, 0.75, 0.2), crack) * crack * pulse * 1.8;
    return mix(vec3(0.08, 0.04, 0.03), vec3(0.5, 0.1, 0.02), crack);
  }
  if (k == 9) { // gelo neon
    vec2 v = c_vor(p * 4.0);
    float edge = 1.0 - smoothstep(0.02, 0.09, v.x - 0.0) ;
    float line = smoothstep(0.06, 0.0, abs(c_fbm(p * 3.0 + t * 0.15) - 0.5));
    glow = vec3(0.2, 0.85, 1.0) * line * (0.6 + 0.4 * sin(t * 4.0 + p.z * 6.0)) * 1.6;
    return mix(vec3(0.05, 0.16, 0.26), vec3(0.55, 0.85, 1.0), v.y * 0.4 + edge * 0.2) * sh;
  }
  if (k == 10) { // arco-iris
    vec3 c = c_hue(fract(p.z * 0.6 + p.y * 0.3 - t * 0.25));
    glow = c * 0.35;
    return c * sh;
  }
  if (k == 11) { // eter sombrio: preto e roxo com veias de luz fluindo
    vec3 q = p * 1.8 + vec3(c_fbm(p * 1.5 + t * 0.2), c_fbm(p * 1.5 - t * 0.17), 0.0) * 1.6;
    float n = c_fbm(q);
    float vein = smoothstep(0.035, 0.0, abs(n - 0.5));
    float pulse = 0.6 + 0.4 * sin(t * 2.0 + n * 12.0);
    glow = mix(vec3(0.55, 0.1, 1.0), vec3(1.0, 0.12, 0.3), sin(t + p.z) * 0.5 + 0.5) * vein * pulse * 2.2;
    return mix(vec3(0.02, 0.01, 0.03), vec3(0.16, 0.05, 0.24), n);
  }
  if (k == 12) { // vazio estelar: nebulosa girando + estrelas piscando
    float a = t * 0.12;
    vec3 q = vec3(p.x * cos(a) - p.y * sin(a), p.x * sin(a) + p.y * cos(a), p.z);
    float n = c_fbm(q * 1.6 + vec3(0.0, 0.0, t * 0.1));
    vec3 neb = mix(vec3(0.03, 0.02, 0.09), mix(vec3(0.25, 0.1, 0.55), vec3(0.1, 0.35, 0.85), c_fbm(q * 3.0)), smoothstep(0.35, 0.75, n));
    vec3 cell = floor(p * 26.0);
    float star = step(0.975, c_h(cell)) * (0.5 + 0.5 * sin(t * 5.0 + c_h(cell + 2.0) * 40.0));
    glow = neb * 0.55 + vec3(star) * 1.8;
    return neb;
  }
  if (k == 13) { // zebra: listras curvas
    float s = sin(p.z * 7.0 + sin(p.y * 4.0 + p.x * 3.0) * 1.6 + c_fbm(p * 2.0) * 3.0);
    return mix(vec3(0.94, 0.92, 0.86), vec3(0.06), smoothstep(-0.1, 0.1, s)) * sh;
  }
  if (k == 14) { // xadrez de circo, entortado
    vec3 q = p * 5.0 + vec3(sin(p.z * 2.0) * 0.6, 0.0, sin(p.y * 2.0) * 0.6);
    float c = mod(floor(q.y) + floor(q.z) + floor(q.x), 2.0);
    return mix(vec3(0.66, 0.2, 0.15), vec3(0.93, 0.9, 0.84), c) * sh;
  }
  if (k == 15) { // bolinhas vintage
    vec2 q = fract(vec2(p.z, p.y + p.x * 0.5) * 7.0) - 0.5;
    float dotv = smoothstep(0.3, 0.27, length(q));
    return mix(vec3(0.18, 0.36, 0.55), vec3(0.93, 0.9, 0.84), dotv) * sh;
  }
  if (k == 16) { // jornal: reticula de pontos que segue a sombra
    vec2 q = fract(vec2(p.z + p.x, p.y) * 22.0) - 0.5;
    float r = (1.0 - clamp(lum * 2.2, 0.0, 1.0)) * 0.55 + 0.08;
    float ink = smoothstep(r, r - 0.06, length(q));
    return mix(vec3(0.91, 0.88, 0.8), vec3(0.08, 0.07, 0.06), ink);
  }
  if (k == 17) { // rolo de filme: tira correndo com furos e quadro piscando
    float z = p.z * 2.4 - t * 0.9, fr = fract(z), row = abs(fract(p.y * 2.6) - 0.5);
    float holes = step(0.38, row) * step(0.5, fract(z * 4.0));
    float flick = 0.82 + 0.18 * c_h(vec3(floor(t * 12.0)));
    vec3 frame = mix(vec3(0.82, 0.79, 0.72), vec3(0.25), c_fbm(vec3(floor(z), p.y * 3.0, 0.0) * 2.0)) * flick;
    vec3 c = mix(frame, vec3(0.06), max(step(0.42, row), step(0.94, fr)));
    return mix(c, vec3(0.93), holes);
  }
  if (k == 18) { // fogo de desenho: chamas em faixas chapadas subindo
    float n = c_fbm(vec3(p.z * 2.0, p.y * 1.4 - t * 1.6, p.x)) + fract(p.y * 0.5) * 0.35;
    vec3 c = n < 0.45 ? vec3(0.6, 0.06, 0.02) : n < 0.6 ? vec3(1.0, 0.36, 0.0) : n < 0.75 ? vec3(1.0, 0.78, 0.15) : vec3(1.0, 0.96, 0.72);
    glow = c * smoothstep(0.55, 0.9, n) * 0.6;
    return c;
  }
  if (k == 19) { // eletrica: raios estalando sobre azul escuro
    float bolt = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i), seed = floor(t * 8.0 + fi * 3.1);
      float y = (c_h(vec3(seed, fi, 1.0)) - 0.5) * 0.8 + (c_n(vec3(p.z * 6.0, seed, fi)) - 0.5) * 0.35;
      float py = fract(p.y * 0.9 + fi * 0.33) - 0.5; // repete pela arma toda (a peca fica longe da origem)
      bolt = max(bolt, smoothstep(0.03, 0.0, abs(py - y)) * step(0.4, c_h(vec3(seed, fi, 7.0))));
    }
    glow = vec3(0.5, 0.9, 1.0) * bolt * 2.2;
    return mix(vec3(0.04, 0.07, 0.16), vec3(0.85, 0.97, 1.0), bolt) * (0.8 + 0.2 * sh);
  }
  if (k == 20) { // hipnose: espiral girando (olho de desenho antigo)
    vec2 q = fract(vec2(p.z, p.y) * 1.5) * 2.0 - 1.0;
    float a = atan(q.y, q.x), r = length(q);
    float s = sin(a + r * 14.0 - t * 5.0);
    return mix(vec3(0.94, 0.91, 0.84), vec3(0.07), step(0.0, s)) * sh;
  }
  if (k == 21) { // aquario: caustica de agua + bolhas subindo
    vec2 v = c_vor(vec3(p.z * 3.0, p.y * 3.0 + t * 0.3, t * 0.25));
    float caus = smoothstep(0.35, 0.0, v.x) * 0.6;
    vec2 b = vec2(p.z * 5.0, p.y * 5.0 - t * 1.4); vec2 cell = floor(b), f = fract(b) - 0.5;
    float bub = step(0.7, c_h(vec3(cell, 3.0))) * smoothstep(0.22, 0.18, length(f)) * smoothstep(0.1, 0.16, length(f));
    vec3 c = mix(vec3(0.03, 0.27, 0.42), vec3(0.15, 0.62, 0.78), fract(p.y * 0.4)) + caus * vec3(0.7, 1.0, 1.0);
    glow = vec3(0.7, 1.0, 1.0) * (caus * 0.3 + bub);
    return c;
  }
  if (k == 22) { // cromo liquido: reflexo escorrendo
    float n = c_fbm(p * 1.8 + vec3(0.0, -t * 0.4, t * 0.15));
    float band = sin((p.y + n * 1.5) * 9.0 - t * 1.2) * 0.5 + 0.5;
    vec3 c = mix(vec3(0.18, 0.19, 0.22), vec3(0.97), smoothstep(0.2, 0.85, band));
    glow = vec3(1.0) * smoothstep(0.93, 1.0, band) * 0.6;
    return c * (0.75 + lum * 0.6);
  }
  if (k == 23) { // fantasma: claro, ondulando, com veu que passa
    float n = c_fbm(p * 2.0 + vec3(t * 0.3, sin(t) * 0.3, 0.0));
    float veil = smoothstep(0.2, 0.0, abs(fract(p.z * 0.7 - t * 0.35) - 0.5));
    vec3 c = mix(vec3(0.55, 0.68, 0.8), vec3(0.95, 0.99, 1.0), n);
    glow = vec3(0.6, 0.85, 1.0) * (veil * 0.7 + n * 0.25);
    return c;
  }
  if (k == 24) { // reativa brasa: estagios 0..3 com os abates
    float n = c_fbm(p * 2.4 + vec3(0.0, -t * 0.3 * uReact, 0.0));
    float crack = 1.0 - smoothstep(0.0, 0.05 + 0.03 * uReact, abs(n - 0.5));
    vec3 ash = mix(vec3(0.3, 0.29, 0.28), vec3(0.5, 0.48, 0.46), n) * sh;
    if (uReact < 0.5) return ash;
    if (uReact < 1.5) { glow = vec3(1.0, 0.35, 0.05) * crack * 1.6; return mix(ash, vec3(0.6, 0.15, 0.03), crack); }
    if (uReact < 2.5) {
      float fl = c_fbm(vec3(p.z * 3.0, p.y * 2.0 - t * 2.0, p.x)) + fract(p.y * 0.5) * 0.3;
      vec3 c = fl < 0.55 ? mix(ash * 0.5, vec3(0.7, 0.12, 0.02), crack) : fl < 0.7 ? vec3(1.0, 0.4, 0.0) : vec3(1.0, 0.82, 0.25);
      glow = c * smoothstep(0.5, 0.85, fl) + vec3(1.0, 0.35, 0.05) * crack;
      return c;
    }
    vec3 gold = mix(vec3(0.6, 0.38, 0.06), vec3(1.0, 0.86, 0.45), c_fbm(p * 5.0 + t * 0.2) * 0.6 + lum);
    glow = vec3(1.0, 0.65, 0.2) * (0.25 + crack) + vec3(1.0, 0.9, 0.6) * smoothstep(0.93, 1.0, sin((p.z - p.y) * 2.5 - t * 3.0));
    return gold;
  }
  if (k == 25) { // reativa tinta: papel limpo -> respingos -> escorrendo -> tinta viva com vermelho
    float n = c_fbm(p * 2.6 + vec3(0.0, uReact > 2.5 ? t * 0.4 : 0.0, 0.0));
    float col = floor(p.z * 3.0);
    float drip = step(1.5, uReact) * smoothstep(0.55, 0.5, fract(p.z * 3.0 + c_h(vec3(col)) * 2.0)) * smoothstep(0.0, 0.6, fract(-p.y * 0.8 + t * 0.15));
    float th = 0.72 - uReact * 0.09;
    float ink = max(smoothstep(th, th + 0.02, n), drip);
    vec3 c = mix(vec3(0.93, 0.9, 0.84) * sh, vec3(0.05), ink);
    if (uReact > 2.5) { float red = smoothstep(0.62, 0.64, c_fbm(p * 3.3 - t * 0.2)); c = mix(c, vec3(0.62, 0.08, 0.06), red); glow = vec3(0.8, 0.05, 0.03) * red * 0.5; }
    return c;
  }
  if (k == 26) { // inferno de palco: madeira queimada com gravura art deco (leque e raios) em brasa
    vec2 q = vec2(p.z, p.y) * 1.7; vec2 cl = fract(q) - vec2(0.5, 0.0);
    float r = length(cl), a = atan(cl.x, cl.y);
    float arcs = abs(fract(r * 4.0 - t * 0.35) - 0.5);
    float rays = abs(fract(a * 1.6) - 0.5) * r * 2.4;
    float line = 1.0 - smoothstep(0.0, 0.07, min(arcs, rays));
    float flick = 0.55 + 0.45 * c_n(vec3(q * 3.0, t * 2.2));
    vec3 hot = mix(vec3(1.0, 0.28, 0.03), vec3(1.0, 0.82, 0.3), flick);
    float emb = step(0.985, c_h(floor(vec3(p.z * 14.0, p.y * 14.0 - t * 3.0, p.x * 14.0))));
    glow = hot * line * flick * 2.0 + vec3(1.0, 0.6, 0.15) * emb * 1.6;
    return mix(vec3(0.05, 0.03, 0.025), vec3(0.2, 0.08, 0.03), c_fbm(p * 3.0)) * sh * (1.0 - line * 0.5) + hot * line * 0.35;
  }
  if (k == 27) { // bobina tesla: fio de cobre enrolado; os vaos entre as voltas acendem quando o pulso passa
    float w = fract(p.z * 13.0 + p.y * 0.35);
    float wire = smoothstep(0.08, 0.4, w) * smoothstep(0.92, 0.6, w);
    vec3 copper = mix(vec3(0.32, 0.13, 0.05), vec3(0.98, 0.62, 0.36), wire) * (0.55 + lum * 0.9);
    float gap = 1.0 - smoothstep(0.0, 0.1, min(w, 1.0 - w));
    float pulse = smoothstep(0.86, 1.0, sin(p.z * 2.6 - t * 7.0)) + smoothstep(0.93, 1.0, sin(p.z * 5.1 + t * 4.3)) * 0.6;
    float spec = smoothstep(0.9, 1.0, wire) * 0.4;
    glow = vec3(0.35, 0.82, 1.0) * gap * (0.25 + pulse * 2.4) + vec3(1.0, 0.75, 0.5) * spec;
    return mix(copper, vec3(0.6, 0.9, 1.0), gap * pulse * 0.7);
  }
  if (k == 28) { // poco de nanquim: tinta preta brilhando, com olhos de desenho que piscam e olham em volta
    vec2 q = vec2(p.z, p.y) * 3.2; vec2 id = floor(q), f = fract(q) - 0.5;
    float hv = c_h(vec3(id, 5.0));
    vec3 ink = vec3(0.025, 0.022, 0.03) + vec3(0.25) * smoothstep(0.96, 1.0, sin((p.z + p.y * 0.6) * 4.0 - t * 1.3));
    if (hv > 0.55) {
      float blink = step(0.06, fract(t * 0.23 + hv * 7.0));
      vec2 e = f + vec2((hv - 0.75) * 0.3, 0.0);
      vec2 eye = e / vec2(0.2, 0.27 * blink + 0.015);
      float white = smoothstep(1.0, 0.9, length(eye));
      vec2 look = vec2(sin(t * 0.9 + hv * 20.0), cos(t * 0.7 + hv * 13.0)) * 0.07;
      float pupil = smoothstep(0.1, 0.085, length((e - look) / vec2(1.0, 1.25)));
      float rim = smoothstep(1.12, 1.0, length(eye)) - white;
      vec3 c = mix(ink, vec3(0.94, 0.91, 0.84), white);
      c = mix(c, vec3(0.02), max(pupil * white, rim));
      glow = vec3(0.9, 0.88, 0.8) * white * (1.0 - pupil) * 0.35;
      return c;
    }
    glow = ink * 0.5;
    return ink;
  }
  if (k == 29) { // letreiro de teatro: laca vermelha, frisos dourados e fileiras de lampadas correndo
    float row = fract(p.y * 2.4);
    float trim = 1.0 - smoothstep(0.06, 0.1, abs(row - 0.5));
    vec3 lac = mix(vec3(0.42, 0.04, 0.03), vec3(0.85, 0.12, 0.08), lum * 1.5) ;
    vec3 gold = mix(vec3(0.55, 0.37, 0.08), vec3(1.0, 0.85, 0.42), c_fbm(p * 6.0) * 0.5 + lum);
    vec2 b = vec2(fract(p.z * 9.0) - 0.5, (row - 0.5) * 3.2);
    float bulb = smoothstep(0.3, 0.22, length(b));
    float on = step(0.34, fract(floor(p.z * 9.0) / 3.0 - t * 1.8));
    vec3 c = mix(lac, gold, trim);
    vec3 lamp = mix(vec3(0.35, 0.22, 0.08), vec3(1.0, 0.92, 0.6), on);
    c = mix(c, lamp, bulb);
    glow = vec3(1.0, 0.75, 0.3) * bulb * on * 2.0 + gold * trim * smoothstep(0.95, 1.0, sin(p.z * 1.4 - t * 2.0)) * 0.8;
    return c;
  }
  if (k == 32) { // geleira: gelo facetado em placas; a geada corre pelas arestas e brilha
    vec3 q = p * 4.5, id = floor(q), f = fract(q);
    float h = c_h(id);
    float edge = 1.0 - smoothstep(0.0, 0.08, min(min(f.x, 1.0 - f.x), min(min(f.y, 1.0 - f.y), min(f.z, 1.0 - f.z))));
    vec3 ice = mix(vec3(0.55, 0.8, 0.93), vec3(0.93, 0.98, 1.0), h * 0.6 + lum * 0.5);
    float frost = smoothstep(0.92, 1.0, sin((p.z + p.y) * 6.0 - t * 2.4 + h * 3.0));
    float glint = step(0.97, c_h(floor(vec3(p.z * 18.0, p.y * 18.0, t * 2.0))));
    glow = vec3(0.6, 0.9, 1.0) * (edge * frost * 1.6 + glint * 1.2);
    return mix(ice * sh, vec3(1.0), edge * 0.55);
  }
  if (k == 33) { // lodo: gosma verde que mexe; bolhas sobem e estouram
    float n = c_fbm(p * 2.8 + vec3(0.0, -t * 0.35, t * 0.2));
    vec3 slime = mix(vec3(0.12, 0.25, 0.02), vec3(0.55, 0.85, 0.15), smoothstep(0.35, 0.75, n)) * sh;
    vec2 q = vec2(p.z, p.y * 0.8 - t * 0.5) * 4.0; vec2 id = floor(q), f = fract(q) - 0.5;
    float hb = c_h(vec3(id, 9.0)), life = fract(t * 0.6 + hb * 5.0);
    float r = 0.12 + 0.18 * life;
    float bub = step(0.6, hb) * (smoothstep(r, r - 0.04, length(f)) - smoothstep(r - 0.05, r - 0.09, length(f))) * (1.0 - smoothstep(0.85, 1.0, life));
    glow = vec3(0.6, 1.0, 0.25) * (bub * 1.4 + smoothstep(0.7, 0.8, n) * 0.35);
    return mix(slime, vec3(0.85, 1.0, 0.55), bub);
  }
  if (k == 34) { // eclipse: sol negro; a coroa dourada gira em volta e solta labaredas
    vec2 q = vec2(p.z, p.y) * 1.6; vec2 cl = fract(q) - 0.5;
    float r = length(cl), a = atan(cl.y, cl.x);
    float disc = smoothstep(0.27, 0.25, r);
    float flare = c_n(vec3(a * 3.0, r * 6.0, t * 1.4));
    float ring = smoothstep(0.06, 0.0, abs(r - 0.3 - flare * 0.05)) * (0.6 + 0.4 * sin(a * 6.0 - t * 3.0));
    vec3 sky = mix(vec3(0.12, 0.05, 0.2), vec3(0.03, 0.02, 0.05), smoothstep(0.3, 0.6, r)) * sh;
    glow = vec3(1.0, 0.72, 0.25) * ring * 2.2 + vec3(0.7, 0.3, 1.0) * smoothstep(0.5, 0.3, r) * (1.0 - disc) * 0.25;
    return mix(mix(sky, vec3(1.0, 0.8, 0.35), ring), vec3(0.01), disc);
  }
  if (k == 35) { // vitral: cacos coloridos com chumbo preto; a luz atravessa e varre os vidros
    vec2 q = vec2(p.z, p.y) * 3.4; vec2 id = floor(q), f = fract(q);
    float best = 9.0, second = 9.0; vec2 bid = id;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(float(x), float(y)), c = id + o;
      vec2 pt = o + vec2(c_h(vec3(c, 1.0)), c_h(vec3(c, 2.0))) - f;
      float d = dot(pt, pt);
      if (d < best) { second = best; best = d; bid = c; } else if (d < second) second = d;
    }
    float lead = 1.0 - smoothstep(0.03, 0.07, sqrt(second) - sqrt(best));
    float hc = c_h(vec3(bid, 3.0));
    vec3 glass = hc < 0.2 ? vec3(0.76, 0.22, 0.17) : hc < 0.4 ? vec3(0.95, 0.79, 0.3) : hc < 0.6 ? vec3(0.18, 0.36, 0.54) : hc < 0.8 ? vec3(0.5, 0.69, 0.41) : vec3(0.69, 0.49, 0.78);
    float sweep = smoothstep(0.85, 1.0, sin(p.z * 1.8 + p.y * 0.9 - t * 1.6));
    glow = glass * (0.35 + sweep * 1.4) * (1.0 - lead);
    return mix(glass * (0.7 + lum * 0.6), vec3(0.03), lead);
  }
  if (k == 42) { // eter obscuro: quase preto; fumaca sombria violeta/petroleo, brasas raras e um ceu de estrelas cintilando
    vec3 q = p * 1.4 + vec3(c_fbm(p * 1.2 + t * 0.12), c_fbm(p * 1.2 - t * 0.1), c_fbm(p * 1.2 + 3.0)) * 1.8;
    float n = c_fbm(q), wisp = smoothstep(0.55, 0.8, n);
    vec3 tint = mix(vec3(0.18, 0.04, 0.3), vec3(0.02, 0.2, 0.22), 0.5 + 0.5 * sin(t * 0.4 + p.z));
    vec3 id = floor(p * 16.0); float ember = step(0.993, c_h(id)) * smoothstep(0.6, 1.0, sin(t * 1.3 + c_h(id + 5.0) * 40.0));
    // estrelas (pedido dele): pontinhos finos cintilando no escuro, alguns violeta; uma estrela cadente de vez em quando
    vec3 sq = p * 26.0, sc = floor(sq), hs = vec3(c_h(sc), c_h(sc + 1.7), c_h(sc + 3.1));
    float star = step(0.95, hs.x) * smoothstep(0.14, 0.0, length(fract(sq) - 0.5)) * (0.35 + 0.65 * smoothstep(0.2, 1.0, sin(t * (2.0 + hs.y * 3.0) + hs.z * 30.0)));
    vec3 starC = mix(vec3(1.0), vec3(0.75, 0.55, 1.0), step(0.6, hs.y));
    float lane = fract(t * 0.18), shoot = smoothstep(0.03, 0.0, abs(p.y * 0.8 + p.z * 0.35 - (lane * 6.0 - 3.0))) * smoothstep(0.0, 0.25, lane) * smoothstep(0.55, 0.35, lane);
    glow = tint * wisp * 0.35 + vec3(0.55, 0.2, 0.9) * ember * 0.5 + starC * star * 1.4 + vec3(0.85, 0.8, 1.0) * shoot * 1.2;
    return mix(vec3(0.006, 0.004, 0.01), tint * 0.35, wisp) * (0.7 + lum * 0.4) + starC * star * 0.9 + shoot * 0.5;
  }
  if (k == 43) { // carbono: trama de fibra em sarja e um reflexo de luz varrendo a arma
    vec2 q = vec2(p.z, p.y) * 22.0, cell = floor(q), f = fract(q);
    float over = mod(cell.x + cell.y, 2.0) < 1.0 ? f.x : f.y; // fios que passam por cima alternam a direcao
    float weave = 0.55 + 0.45 * sin(over * 3.1416);
    float sheen = smoothstep(0.7, 1.0, sin(p.z * 1.2 - p.y * 0.8 - t * 1.4 + (mod(cell.x + cell.y, 2.0) < 1.0 ? 0.0 : 0.6)));
    vec3 base = mix(vec3(0.04, 0.045, 0.05), vec3(0.16, 0.17, 0.19), weave) * sh;
    glow = vec3(0.25, 0.28, 0.32) * sheen * weave * 0.6;
    return base + vec3(0.35, 0.38, 0.42) * sheen * weave;
  }
  if (k == 36) { // kintsugi: ceramica preta, rachaduras de ouro que acendem em onda pela arma
    vec2 q = vec2(p.z, p.y) * 3.4 + vec2(p.x * 2.0, 0.0), id = floor(q), f = fract(q);
    float best = 9.0, second = 9.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(float(x), float(y)), c = id + o, pt = o + vec2(c_h(vec3(c, 4.0)), c_h(vec3(c, 5.0))) - f;
      float d = dot(pt, pt);
      if (d < best) { second = best; best = d; } else if (d < second) second = d;
    }
    float crack = 1.0 - smoothstep(0.015, 0.05, sqrt(second) - sqrt(best));
    float wave = 0.5 + 0.5 * sin(p.z * 2.5 + p.y * 1.5 - t * 2.2);
    vec3 gold = vec3(1.0, 0.78, 0.32), glaze = mix(vec3(0.03, 0.03, 0.035), vec3(0.13, 0.13, 0.15), clamp(lum * 2.0 - 0.4, 0.0, 1.0));
    glow = gold * crack * (0.35 + wave * 1.1);
    return mix(glaze, gold * (0.8 + lum * 0.4), crack);
  }
  if (k == 37) { // placa de circuito: trilhas verdes no fundo escuro, pulsos ciano correndo e chips piscando ambar
    vec2 q = vec2(p.z, p.y) * 7.0, id = floor(q), f = fract(q);
    float tr = max(step(0.55, c_h(vec3(id, 1.0))) * (1.0 - smoothstep(0.06, 0.12, abs(f.y - 0.5))), step(0.55, c_h(vec3(id, 2.0))) * (1.0 - smoothstep(0.06, 0.12, abs(f.x - 0.5))));
    float pad = (1.0 - smoothstep(0.12, 0.2, length(f - 0.5))) * step(0.8, c_h(vec3(id, 3.0)));
    float pulse = smoothstep(0.88, 1.0, fract((id.x + id.y) * 0.13 - t * 0.8));
    vec3 cy = vec3(0.2, 1.0, 0.95), on3 = mix(vec3(0.15, 0.55, 0.3), cy, pulse);
    float on = max(tr, pad), blink = step(0.5, fract(t * 1.5 + c_h(vec3(id, 4.0))));
    glow = cy * tr * pulse * 1.6 + vec3(1.0, 0.6, 0.1) * pad * blink;
    return mix(vec3(0.02, 0.12, 0.07) * sh, on3, on);
  }
  if (k == 38) { // galaxia: braco espiral de nebulosa (rosa e azul) girando devagar e poeira de estrelas
    vec2 q = vec2(p.z, p.y) * 1.6; float r = length(q), a = atan(q.y, q.x);
    float arm = 0.5 + 0.5 * sin(a * 2.0 - log(r + 0.2) * 5.0 + t * 0.6);
    float neb = c_fbm(vec3(q * 2.2, t * 0.08)) * arm;
    vec3 tint = mix(vec3(0.95, 0.3, 0.75), vec3(0.25, 0.45, 1.0), c_n(vec3(q * 1.3, 2.0)));
    vec3 col = mix(vec3(0.02, 0.01, 0.06), tint, smoothstep(0.2, 0.7, neb));
    vec3 sq = p * 22.0, sp = floor(sq); float st = step(0.97, c_h(sp)) * smoothstep(0.16, 0.0, length(fract(sq) - 0.5)) * (0.5 + 0.5 * sin(t * 4.0 + c_h(sp + 2.0) * 30.0)); // estrela redonda (a celula inteira virava quadrado)
    glow = col * smoothstep(0.35, 0.8, neb) * 0.9 + vec3(st);
    return col * (0.6 + lum * 0.6) + st;
  }
  if (k == 39) { // gibi pop: pontos de reticula (Ben-Day) crescendo em ondas, cor trocando ciano/magenta/amarelo
    vec2 q = vec2(p.z, p.y) * 18.0, f = fract(q) - 0.5, id = floor(q);
    float w = 0.5 + 0.5 * sin(id.x * 0.35 + id.y * 0.2 - t * 2.5);
    float dm = 1.0 - smoothstep(0.16 + w * 0.2, 0.21 + w * 0.2, length(f));
    float ph = floor(mod(t * 0.5 + (id.x + id.y) * 0.02, 3.0));
    vec3 ink = ph < 1.0 ? vec3(0.0, 0.75, 0.95) : ph < 2.0 ? vec3(0.95, 0.15, 0.55) : vec3(1.0, 0.86, 0.1);
    glow = ink * dm * 0.25;
    return mix(vec3(0.98, 0.95, 0.86) * sh, ink * sh, dm);
  }
  if (k == 40) { // plasma: lampada de plasma, ondas quentes magenta/laranja se misturando e veios brilhando
    float v = sin(p.z * 4.0 + t * 1.3) + sin((p.y + p.z) * 3.0 - t * 1.7) + sin(length(vec2(p.z, p.y) * 3.0) * 4.0 - t * 2.1) + c_fbm(p * 2.0 + t * 0.2) * 2.0;
    float m = 0.5 + 0.5 * sin(v * 1.6);
    vec3 col = mix(vec3(0.55, 0.04, 0.5), vec3(1.0, 0.55, 0.1), m);
    float vein = smoothstep(0.93, 1.0, sin(v * 3.0));
    glow = col * 0.55 + vec3(1.0, 0.9, 1.0) * vein * 0.9;
    return col * (0.55 + lum * 0.6) + vein * 0.4;
  }
  if (k == 41) { // aurora: ceu de noite com cortinas verdes e violeta ondulando e estrelas finas
    float x = p.z * 1.3 + c_fbm(vec3(p.z * 0.8, t * 0.15, 1.0)) * 1.6;
    float curtain = smoothstep(0.3, 1.0, sin(x * 3.0 + t * 0.7) * 0.5 + 0.5) * smoothstep(-0.6, 0.6, p.y * 2.0 + sin(x * 2.0 + t) * 0.4);
    vec3 au = mix(vec3(0.15, 1.0, 0.55), vec3(0.65, 0.3, 1.0), smoothstep(0.2, 0.8, c_n(vec3(x * 0.7, p.y * 3.0, t * 0.2))));
    float rays = 0.6 + 0.4 * sin(x * 40.0 + t * 2.0), st = step(0.99, c_h(floor(p * 25.0)));
    glow = au * curtain * rays * 1.1 + vec3(st * 0.8);
    return mix(mix(vec3(0.01, 0.02, 0.08), vec3(0.03, 0.06, 0.16), lum), au * 0.9, curtain * rays) + st * 0.6;
  }
  if (k == 44) { // Ouro da Borracha (meta da comunidade): ouro de gibi com estrelas de PLAFT pulsando, contorno de tinta e brilho correndo
    vec2 q = vec2(p.z, p.y) * 4.5, id = floor(q), f = fract(q) - 0.5;
    float rnd = c_h(vec3(id, 3.0));
    float a = atan(f.y, f.x), r = length(f);
    float spikes = 0.22 + 0.09 * cos(a * 8.0 + rnd * 6.28) + 0.03 * sin(t * 3.0 + rnd * 9.0);
    float star = 1.0 - smoothstep(spikes - 0.015, spikes + 0.015, r);
    float edge = smoothstep(spikes - 0.05, spikes - 0.02, r) * star;
    float sweep = smoothstep(0.92, 1.0, sin(p.z * 3.0 - p.y * 2.0 - t * 2.4));
    vec3 gold = mix(vec3(0.72, 0.5, 0.12), vec3(1.0, 0.84, 0.3), 0.5 + 0.5 * sin(p.y * 6.0 + p.z * 2.0));
    vec3 burst = mix(vec3(1.0, 0.95, 0.7), vec3(0.75, 0.2, 0.12), step(0.5, rnd));
    vec3 col = mix(gold, burst, star);
    col = mix(col, vec3(0.08, 0.07, 0.06), edge);
    glow = gold * sweep * 0.8 + burst * star * 0.15 * (0.5 + 0.5 * sin(t * 4.0 + rnd * 6.0));
    return col * (0.6 + lum * 0.55) + sweep * 0.35;
  }
  if (k == 70) { // Mercado Negro (08/11): um desenho por variante, escolhido por uBmP.x, nas 3 cores dela (uBmA/B/C); y = escala, z = angulo, w = anima
    int pat = int(uBmP.x + 0.5), mv = int(uBmM.x + 0.5); float tt = t * uBmM.y, dir = uBmM.z;
    float an = uBmP.z + (mv == 3 ? tt * 0.35 * dir : 0.0), sc = uBmP.y * 4.0, ca = cos(an), sa = sin(an);
    vec3 q = vec3(p.x, p.y * ca - p.z * sa, p.y * sa + p.z * ca) * sc;
    if (mv == 0) q.z += tt * 0.9 * dir;                                   // fluxo pelo cano
    if (mv == 4) q += vec3(0.0, sin(q.z * 1.3 + tt * 2.0), cos(q.y * 1.1 - tt * 1.7)) * 0.35; // ondulacao
    vec3 col = uBmA;
    if (pat == 0) { float s = fract((q.y + q.z) * 0.9); col = s < 0.45 ? uBmA : s < 0.85 ? uBmB : uBmC; }
    else if (pat == 1) { float n = c_fbm(q * 0.9); col = n < 0.42 ? uBmA : n < 0.58 ? uBmB : uBmC; }
    else if (pat == 2) { vec2 v = c_vor(q * 0.8); float id = fract(v.y * 7.31); col = id < 0.4 ? uBmA : id < 0.75 ? uBmB : uBmC; col *= mix(0.8, 1.0, smoothstep(0.0, 0.25, v.x)); }
    else if (pat == 3) { float c = mod(floor(q.y * 1.2) + floor(q.z * 1.2), 2.0); float l = step(0.85, fract(q.y * 1.2)) + step(0.85, fract(q.z * 1.2)); col = l > 0.5 ? uBmC : c > 0.5 ? uBmB : uBmA; }
    else if (pat == 4) { vec3 g = fract(q * 1.1) - 0.5; float d = length(g.yz); col = d < 0.22 ? uBmB : d < 0.3 ? uBmC : uBmA; }
    else if (pat == 5) { float w = sin(q.z * 2.2 + sin(q.y * 1.4) * 1.6); col = w < -0.3 ? uBmA : w < 0.45 ? uBmB : uBmC; }
    else if (pat == 6) { vec2 v = c_vor(q * 0.7 + vec3(0.0, 0.0, tt * 0.05)); float e = smoothstep(0.08, 0.0, v.x); col = mix(mix(uBmA, uBmB, c_fbm(q * 0.6)), uBmC, e); glow = uBmC * e * (0.55 + 0.45 * sin(tt * 3.0 + v.y * 6.0)); }
    else { float s = sin(q.y * 1.3 + tt * 0.8 + sin(q.z * 1.1 - tt * 0.6) * 2.0) * 0.5 + 0.5; col = s < 0.5 ? mix(uBmA, uBmB, s * 2.0) : mix(uBmB, uBmC, (s - 0.5) * 2.0); glow = uBmC * smoothstep(0.85, 1.0, s) * 0.5; }
    float ga = uBmM.w, rk = uReact * uBmR; // lendaria (09/11): 1 = faixa correndo, 2 = veias acesas, 3 = a arma inteira pulsando
    if (rk > 0.5) { float rb = fract(p.z * 0.5 - t * (0.3 + rk * 0.2)), ra = smoothstep(0.0, 0.05, rb) * (1.0 - smoothstep(0.05, 0.16, rb)); col = mix(col, uBmC, ra * 0.7); glow += uBmC * ra * (0.5 + rk * 0.2); }
    if (rk > 1.5) { float rv = 1.0 - smoothstep(0.0, 0.03, abs(c_fbm(p * 3.0 + vec3(0.0, t * 0.2, 0.0)) - 0.5)); col = mix(col, uBmC, rv); glow += uBmC * rv * 1.1; }
    if (rk > 2.5) { float rp = 0.5 + 0.5 * sin(t * 5.0); glow += mix(uBmB, uBmC, rp) * (0.25 + 0.3 * rp); }
    if (mv == 1) glow += uBmC * ga * (0.5 + 0.5 * sin(tt * 2.6)) * step(0.5, dot(col, vec3(0.33)) - dot(uBmA, vec3(0.33)) + 0.5); // pulso
    if (mv == 2) { float b = fract(p.z * 0.35 - tt * 0.25 * dir); float band = smoothstep(0.0, 0.06, b) * (1.0 - smoothstep(0.06, 0.14, b)); col = mix(col, vec3(1.0), band * 0.55); glow += vec3(band) * ga; } // faixa de luz
    if (mv == 5) { vec3 cell = floor(q * 1.6); float r = c_h(cell), on = step(0.86, fract(r * 13.0 + tt * 0.4)); glow += uBmC * on * ga * 1.4; } // celulas piscando
    if (mv == 6) { col = mix(col, col.gbr, 0.5 + 0.5 * sin(tt * 0.7 + p.z)); glow += col * ga * 0.15; } // deriva de cor
    if (mv == 7) { float l = step(0.92, fract(q.y * 3.0 + tt * 0.6 * dir)); col = mix(col, uBmC, l); glow += uBmC * l * ga; } // varredura
    return col * sh;
  }
  if (k == 61) { // Cinturao de campeao: couro vermelho costurado, placas de ouro com rebite e estrela, e o brilho do flash dos fotografos passando
    float along = p.z * 2.1, cell = fract(along) - 0.5, band = abs(fract(p.y * 1.5) - 0.5);
    float plate = (1.0 - smoothstep(0.3, 0.33, abs(cell))) * (1.0 - smoothstep(0.34, 0.38, band));
    float stitch = step(0.42, band) * step(0.5, fract(along * 8.0));
    float a = atan(band * 2.0, cell) , r = length(vec2(cell, band));
    float star = 1.0 - smoothstep(0.1 + 0.04 * cos(a * 5.0), 0.13 + 0.04 * cos(a * 5.0), r);
    float rivet = 1.0 - smoothstep(0.022, 0.03, length(vec2(abs(cell) - 0.24, band - 0.26)));
    float flash = smoothstep(0.93, 1.0, sin(p.z * 2.4 + p.y * 1.3 - t * 2.2));
    vec3 leather = mix(vec3(0.34, 0.05, 0.04), vec3(0.5, 0.09, 0.06), c_n(vec3(p.z * 7.0, p.y * 7.0, 1.0)));
    vec3 gold = mix(vec3(0.72, 0.5, 0.13), vec3(1.0, 0.84, 0.32), 0.5 + 0.5 * sin(p.z * 9.0 + p.y * 5.0));
    vec3 col = mix(leather, vec3(0.92, 0.84, 0.6), stitch * (1.0 - plate));
    col = mix(col, gold, plate); col = mix(col, vec3(0.45, 0.27, 0.05), rivet * plate); col = mix(col, vec3(1.0, 0.96, 0.72), star * plate);
    glow = gold * plate * (flash * 0.9 + star * (0.3 + 0.2 * sin(t * 3.0))) * 0.8;
    return col * (0.65 + lum * 0.5) + flash * plate * 0.25;
  }
  if (k == 60) { // Rovex: a logo em fileiras alternadas, cada fileira correndo pra um lado; o texto le certo dos dois lados da arma
    // 10/11 (pedido dele): as fileiras correm na DIAGONAL (35 graus) e brilhos piscam em volta da logo
    float side = p.x >= 0.0 ? -1.0 : 1.0, ca = 0.819, sa = 0.574;
    float du = p.z * side * ca - p.y * sa, dv = p.z * side * sa + p.y * ca;
    float ry = floor(dv * 2.6), alt = mod(ry, 2.0);
    vec2 q = vec2(du + alt * 0.5 + t * 0.07 * (alt * 2.0 - 1.0), dv * 2.6);
    vec2 f = fract(q), uv = (f - vec2(0.08, 0.1)) / vec2(0.84, 0.8);
    float inb = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
    float logo = texture2D(uRovexLogo, clamp(uv, 0.0, 1.0)).a * inb;
    float flow = c_n(vec3(p.z * 1.3 - t * 0.28, p.y * 2.2, t * 0.16));
    float sweep = smoothstep(0.86, 1.0, sin(p.z * 2.6 - p.y * 1.5 - t * 1.9));
    vec3 bg = mix(vec3(0.05, 0.025, 0.13), vec3(0.34, 0.13, 0.72), smoothstep(0.25, 0.8, flow));
    bg = mix(bg, vec3(0.78, 0.45, 1.0), sweep * 0.45);
    // brilhos: estrelinhas de 4 pontas espalhadas numa grade torta, cada uma piscando no proprio tempo
    vec2 sg = vec2(du, dv) * 5.5, sc = floor(sg), sf = fract(sg) - 0.5;
    float sh = fract(sin(dot(sc, vec2(127.1, 311.7))) * 43758.5), on = step(0.62, sh) * (1.0 - logo);
    float tw = pow(max(0.0, sin(t * (2.0 + sh * 3.0) + sh * 40.0)), 6.0);
    vec2 so = sf - (vec2(fract(sh * 7.3), fract(sh * 13.1)) - 0.5) * 0.5;
    float spark = on * tw * (smoothstep(0.05, 0.0, abs(so.x) * 6.0 + abs(so.y)) + smoothstep(0.05, 0.0, abs(so.y) * 6.0 + abs(so.x)) + smoothstep(0.09, 0.0, length(so)));
    glow = vec3(0.34, 0.13, 0.72) * flow * 0.28 + vec3(0.9, 0.82, 1.0) * logo * (0.3 + sweep * 0.8) + vec3(1.0, 0.92, 1.0) * spark * 1.4;
    return mix(mix(bg * (0.7 + lum * 0.5), vec3(0.98, 0.96, 1.0), logo), vec3(1.0, 0.95, 1.0), clamp(spark, 0.0, 1.0));
  }
  if (k == 31) { // prestigio (refeita 01/11, pedido dele "igual a plasma, com mais efeito"): plasma real violeta e
    // carmim se dobrando, veios de ouro correndo pelas ondas, estrelas douradas piscando e um brilho varrendo a arma
    vec3 q = p * 1.6;
    vec3 w = q + vec3(c_fbm(q + t * 0.15), c_fbm(q * 1.3 - t * 0.12 + 4.0), c_fbm(q * 0.8 + t * 0.1 + 8.0)) * 1.4;
    float v = sin(w.z * 3.0 + t * 1.1) + sin((w.y + w.z) * 2.4 - t * 1.4) + c_fbm(w * 1.7) * 2.2;
    float m = 0.5 + 0.5 * sin(v * 1.5);
    vec3 col = mix(vec3(0.22, 0.03, 0.4), vec3(0.72, 0.04, 0.12), m); // violeta real -> carmim
    float vein = smoothstep(0.9, 1.0, sin(v * 3.2)); // veio de ouro no meio das ondas
    vec3 gold = vec3(0.85, 0.55, 0.06);
    col = mix(col, gold, vein);
    vec3 sq = p * 6.0, sid = floor(sq); float h = c_h(sid);
    float star = step(0.84, h) * smoothstep(0.18, 0.0, length(fract(sq.yz) - 0.5)) * (0.3 + 0.7 * (0.5 + 0.5 * sin(t * 3.0 + h * 30.0)));
    float sweep = smoothstep(0.92, 1.0, sin((p.z - p.y) * 2.2 - t * 2.2));
    glow = col * 0.45 + vec3(1.0, 0.72, 0.2) * (vein * 0.8 + star * 1.1 + sweep * 0.5);
    return col * (0.55 + lum * 0.6) + vec3(1.0, 0.75, 0.3) * (vein * 0.3 + star * 0.6 + sweep * 0.3);
  }
  if (k == 30) { // favo elite (reativa, assinante Elite da Rovex): favo violeta; bordas acendem, pulsam e douram
    vec2 q = vec2(p.z, p.y) * 4.0, rr = vec2(1.0, 1.732), hh = rr * 0.5;
    vec2 a = mod(q, rr) - hh, b = mod(q - hh, rr) - hh;
    vec2 g = dot(a, a) < dot(b, b) ? a : b, id = q - g;
    vec2 ap = abs(g); float hd = max(dot(ap, vec2(0.5, 0.866)), ap.x);
    float line = 1.0 - smoothstep(0.0, 0.05, 0.5 - hd);
    float cv = c_h(vec3(id, 1.0));
    vec3 base = mix(vec3(0.12, 0.05, 0.26), vec3(0.26, 0.12, 0.5), cv) * sh;
    vec3 c = mix(base, vec3(0.05, 0.02, 0.1), line);
    if (uReact < 0.5) return c;
    vec3 vio = vec3(0.62, 0.38, 1.0), gold = vec3(1.0, 0.8, 0.35);
    float wave = 0.5 + 0.5 * sin(id.x * 0.6 + id.y * 0.3 - t * 3.0);
    vec3 edge = uReact > 2.5 ? gold : vio;
    c = mix(c, edge, line);
    glow = edge * line * (uReact > 1.5 ? 0.8 + wave * 1.2 : 0.9);
    if (uReact > 1.5) glow += vio * smoothstep(0.7, 1.0, wave) * (0.25 + cv * 0.3);
    if (uReact > 2.5) glow += vec3(1.0, 0.9, 0.6) * step(0.985, c_h(vec3(id, floor(t * 5.0))));
    return c;
  }
  if (k == 45) { // mancha de oleo: preto com furta-cor correndo em faixas, gasolina na poca
    float f = c_fbm(p * 1.8 + vec3(t * 0.12, 0.0, -t * 0.08));
    vec3 film = 0.5 + 0.5 * cos(6.2832 * (f * 2.4 + vec3(0.0, 0.33, 0.67)) + t * 0.5);
    glow = film * smoothstep(0.55, 0.8, f) * 0.35;
    return mix(vec3(0.03, 0.03, 0.05), film, 0.35 + 0.55 * smoothstep(0.3, 0.7, f)) * sh;
  }
  if (k == 46) { // chuvisco de TV: ruido branco fervendo e a faixa de sinal subindo
    float nz = c_h(vec3(floor(p.zy * 26.0), floor(t * 14.0)));
    float band = 1.0 - smoothstep(0.0, 0.1, abs(fract(p.y * 0.7 - t * 0.4) - 0.5));
    glow = vec3(0.7, 0.8, 0.9) * band * 0.3;
    return vec3(mix(0.08, 0.92, nz)) * (0.75 + band * 0.4);
  }
  if (k == 47) { // mel escorrendo: ambar grosso descendo devagar, com bolhas presas e brilho mole
    float col = floor(p.z * 4.0), sp = 0.12 + c_h(vec3(col, 3.0, 1.0)) * 0.16;
    float run = fract(p.y * 0.9 + t * sp + c_h(vec3(col, 7.0, 2.0)));
    float n = c_fbm(p * 2.2 + vec3(0.0, t * 0.15, 0.0));
    vec3 c = mix(vec3(0.62, 0.3, 0.03), vec3(1.0, 0.72, 0.16), smoothstep(0.25, 0.75, n + run * 0.25));
    float bub = 1.0 - smoothstep(0.06, 0.1, c_vor(p * 5.0 + vec3(0.0, t * 0.1, 0.0)).x);
    glow = vec3(1.0, 0.7, 0.2) * smoothstep(0.7, 0.95, n) * 0.4;
    return mix(c, vec3(1.0, 0.92, 0.6), bub * 0.6) * (0.7 + lum * 0.7);
  }
  if (k == 48) { // confete: fundo escuro com papeizinhos coloridos girando e caindo
    vec3 q = vec3(p.x, p.y + t * 0.35, p.z) * 7.0, id = floor(q), f = fract(q) - 0.5;
    float h = c_h(id), a = h * 6.2832 + t * 1.6;
    vec2 r = vec2(f.z * cos(a) - f.y * sin(a), f.z * sin(a) + f.y * cos(a));
    float bit = step(0.5, h) * step(abs(r.x), 0.34) * step(abs(r.y), 0.16);
    vec3 c = c_hue(fract(h * 5.0));
    glow = c * bit * 0.25;
    return mix(vec3(0.1, 0.1, 0.14) * sh, c, bit);
  }
  if (k == 49) { // disco de vinil: sulcos finos em volta de cada selo e o reflexo girando
    vec2 q = vec2(p.z, p.y) * 1.3, c0 = floor(q) + 0.5, d = q - c0;
    float r = length(d), a = atan(d.y, d.x);
    float groove = 0.5 + 0.5 * sin(r * 90.0);
    float sheen = pow(0.5 + 0.5 * cos(a * 2.0 - t * 2.2), 8.0);
    float label = 1.0 - smoothstep(0.14, 0.15, r), hole = 1.0 - smoothstep(0.025, 0.03, r);
    vec3 c = vec3(0.05) + vec3(0.04) * groove + vec3(0.55, 0.58, 0.65) * sheen * (1.0 - smoothstep(0.2, 0.5, r));
    c = mix(c, c_hue(c_h(vec3(c0, 5.0))) * 0.8 + 0.1, label);
    glow = vec3(0.6) * sheen * 0.12 * (1.0 - label);
    return mix(c, vec3(0.02), hole);
  }
  if (k == 50) { // reativa geada: aco frio -> geada avancando -> cristais -> gelo vivo
    vec2 v = c_vor(p * 4.0);
    float n = c_fbm(p * 2.2), th = 0.8 - uReact * 0.17;
    float frost = smoothstep(th, th + 0.1, n + (0.6 - v.x) * 0.25);
    vec3 steel = mix(vec3(0.22, 0.27, 0.33), vec3(0.42, 0.48, 0.55), n) * sh;
    vec3 c = mix(steel, mix(vec3(0.6, 0.82, 0.95), vec3(0.95, 0.99, 1.0), smoothstep(0.1, 0.5, v.x)), frost);
    if (uReact > 1.5) { float e = smoothstep(0.42, 0.55, v.x) * frost; c = mix(c, vec3(1.0), e * 0.7); glow = vec3(0.45, 0.8, 1.0) * e * 0.6; }
    if (uReact > 2.5) { float w = 0.5 + 0.5 * sin((p.z + p.y) * 3.0 - t * 2.5); glow += vec3(0.3, 0.75, 1.0) * (0.25 + w * 0.6) * frost + vec3(1.0) * step(0.985, c_h(floor(p * 22.0) + floor(t * 5.0))) * 1.5; }
    return c;
  }
  if (k == 51) { // reativa hera: ferro velho -> ramos -> folhas -> flores abertas
    vec3 c = mix(vec3(0.24, 0.2, 0.17), vec3(0.42, 0.31, 0.22), c_fbm(p * 3.0)) * sh;
    if (uReact < 0.5) return c;
    float vine = 1.0 - smoothstep(0.02, 0.06, abs(fract(p.y * 1.5 + sin(p.z * 4.0) * 0.25 + c_fbm(p * 2.0) * 0.6) - 0.5));
    c = mix(c, vec3(0.12, 0.32, 0.12), vine);
    if (uReact > 1.5) {
      vec2 v = c_vor(p * 6.0 + vec3(sin(t * 0.8) * 0.06, 0.0, 0.0));
      float leaf = (1.0 - smoothstep(0.24, 0.32, v.x)) * step(0.3, v.y);
      c = mix(c, mix(vec3(0.16, 0.48, 0.16), vec3(0.42, 0.72, 0.24), v.y), leaf);
    }
    if (uReact > 2.5) {
      vec2 w = c_vor(p * 5.0 + 11.0);
      float fl = (1.0 - smoothstep(0.13, 0.2, w.x)) * step(0.5, w.y), eye = 1.0 - smoothstep(0.03, 0.07, w.x);
      vec3 pet = mix(vec3(1.0, 0.42, 0.68), vec3(1.0, 0.86, 0.95), w.y);
      c = mix(c, pet, fl); c = mix(c, vec3(1.0, 0.82, 0.2), eye * fl);
      glow = pet * fl * (0.25 + 0.2 * sin(t * 2.0 + w.y * 6.0));
    }
    return c;
  }
  if (k == 52) { // reativa trovoada: nuvem cinza -> faiscas -> raios -> tempestade azul acesa
    float cl = c_fbm(p * 2.0 + vec3(t * 0.12 * (1.0 + uReact), 0.0, 0.0));
    vec3 c = mix(vec3(0.16, 0.17, 0.22), vec3(0.46, 0.48, 0.54), smoothstep(0.3, 0.72, cl)) * sh;
    if (uReact < 0.5) return c;
    float bt = floor(t * (4.0 + uReact * 3.0));
    glow = vec3(0.6, 0.85, 1.0) * step(0.992 - uReact * 0.006, c_h(floor(p * 18.0) + bt)) * 1.8;
    if (uReact > 1.5) { float b = 1.0 - smoothstep(0.0, 0.03, abs(fract(p.z * 0.9 + c_fbm(vec3(p.y * 3.0, p.z * 2.0, bt)) * 0.9) - 0.5)); glow += vec3(0.7, 0.9, 1.0) * b * 1.6; c = mix(c, vec3(0.9, 0.97, 1.0), b); }
    if (uReact > 2.5) { c = mix(c, vec3(0.1, 0.16, 0.4), 0.55); glow += vec3(0.25, 0.45, 1.0) * (0.25 + 0.4 * step(0.8, c_h(vec3(bt, 3.0, 9.0)))); }
    return c;
  }
  if (k == 62) { // mercurio: metal liquido ondulando, com relevo de verdade
    vec2 q = vec2(p.z, p.y + p.x * 0.35); float e = 0.015;
    float h0 = sin(q.x * 5.0 + sin(q.y * 6.0 + t * 0.9) * 1.4 + t * 0.7) * 0.5 + sin(length(q * vec2(1.0, 1.7)) * 9.0 - t * 1.6) * 0.35;
    vec2 qx = q + vec2(e, 0.0), qy = q + vec2(0.0, e);
    float hx = sin(qx.x * 5.0 + sin(qx.y * 6.0 + t * 0.9) * 1.4 + t * 0.7) * 0.5 + sin(length(qx * vec2(1.0, 1.7)) * 9.0 - t * 1.6) * 0.35;
    float hy = sin(qy.x * 5.0 + sin(qy.y * 6.0 + t * 0.9) * 1.4 + t * 0.7) * 0.5 + sin(length(qy * vec2(1.0, 1.7)) * 9.0 - t * 1.6) * 0.35;
    vec3 n = vec3((h0 - hx) / e * 0.09, (h0 - hy) / e * 0.09, 1.0); vec2 l = c_lit(n, t);
    vec3 env = mix(vec3(0.16, 0.18, 0.24), vec3(0.92, 0.95, 1.0), smoothstep(-0.25, 0.4, n.y + n.x * 0.5));
    glow = vec3(0.9, 0.95, 1.0) * l.y * 0.7;
    return env * (0.45 + l.x * 0.75) + l.y * 0.5;
  }
  if (k == 63) { // ferrofluido: espinhos pretos que crescem em ondas, como imã embaixo do líquido
    vec2 q = vec2(p.z, p.y + p.x * 0.35) * 9.0; q.x += 0.5 * mod(floor(q.y), 2.0);
    vec2 f = fract(q) - 0.5; float w = 0.5 + 0.5 * sin(p.z * 3.2 - t * 2.0 + sin(p.y * 5.0 + t * 0.6) * 1.3), rad = 0.16 + 0.3 * w, r = length(f), m = 1.0 - smoothstep(rad - 0.02, rad + 0.01, r);
    vec3 n = vec3(f / max(r, 0.001) * m * (0.5 + w), 1.0); vec2 l = c_lit(n, t * 1.4);
    vec3 tip = mix(vec3(0.05, 0.3, 0.75), vec3(0.75, 0.25, 0.95), w);
    glow = tip * l.y * m * 1.4;
    return mix(vec3(0.015, 0.015, 0.025), vec3(0.06, 0.06, 0.09) * (0.4 + l.x), m) + tip * l.y * 0.6 * m;
  }
  if (k == 64) { // couraca: escamas sobrepostas em relevo, furta-cor passando em onda
    vec2 g = vec2(p.z, p.y + p.x * 0.35) * vec2(7.0, 10.0); float row = floor(g.y), odd = mod(row, 2.0); vec2 f = vec2(fract(g.x + odd * 0.5) - 0.5, fract(g.y));
    float r = length(f * vec2(1.0, 0.72)), m = 1.0 - smoothstep(0.46, 0.5, r); vec2 id = vec2(floor(g.x + odd * 0.5), row);
    if (m < 0.5) { f = vec2(fract(g.x + (1.0 - odd) * 0.5) - 0.5, fract(g.y) + 1.0); r = length(f * vec2(1.0, 0.72)); id = vec2(floor(g.x + (1.0 - odd) * 0.5), row - 1.0); m = 1.0 - smoothstep(0.86, 0.9, r); }
    vec3 n = vec3(f.x * 1.3, (f.y - 0.45) * 0.9, 1.0); vec2 l = c_lit(n, t);
    float w = 0.5 + 0.5 * sin(id.x * 0.55 + id.y * 0.4 - t * 1.6);
    vec3 c = mix(vec3(0.05, 0.3, 0.28), vec3(0.72, 0.5, 0.12), w);
    glow = c * pow(w, 4.0) * 0.5 + vec3(1.0, 0.9, 0.6) * l.y * 0.5;
    return c * (0.3 + l.x * 0.95) * (0.45 + 0.55 * smoothstep(0.1, 0.4, r)) + l.y * 0.35;
  }
  if (k == 65) { // geodo: aneis de ametista abrindo devagar, cristais piscando
    vec2 q = vec2(p.z, p.y + p.x * 0.35); float nz = c_fbm(vec3(q * 2.0, 3.0)), r = length(q * vec2(0.7, 1.5)) + nz * 0.55, b = fract(r * 3.2 - t * 0.12);
    vec3 c = b < 0.34 ? mix(vec3(0.09, 0.02, 0.2), vec3(0.42, 0.14, 0.72), b / 0.34) : b < 0.68 ? mix(vec3(0.42, 0.14, 0.72), vec3(0.88, 0.76, 0.98), (b - 0.34) / 0.34) : mix(vec3(0.95, 0.92, 0.9), vec3(0.09, 0.02, 0.2), (b - 0.68) / 0.32);
    float ridge = sin(b * 6.2832); vec2 l = c_lit(vec3(q / max(length(q), 0.01) * ridge * 0.5, 1.0), t);
    vec3 sq = p * 26.0, sp = floor(sq); float st = step(0.93, c_h(sp)) * smoothstep(0.3, 0.0, length(fract(sq) - 0.5)) * pow(0.5 + 0.5 * sin(t * 3.0 + c_h(sp + 4.0) * 40.0), 3.0);
    glow = vec3(0.85, 0.65, 1.0) * st * 1.4 + c * 0.12;
    return c * (0.5 + l.x * 0.7) + l.y * 0.4 + st;
  }
  if (k == 66) { // relojoaria: engrenagens de latao girando, cada uma contra a vizinha
    vec2 g = vec2(p.z, p.y + p.x * 0.35) * 7.0, c = floor(g), f = fract(g) - 0.5; float dir = mod(c.x + c.y, 2.0) * 2.0 - 1.0, sp = 0.7 + c_h(vec3(c, 1.0)) * 0.3, r = length(f), a = atan(f.y, f.x) + dir * t * sp;
    float R = 0.37 + 0.055 * smoothstep(-0.25, 0.25, sin(a * 10.0)), m = 1.0 - smoothstep(R - 0.012, R + 0.012, r), hole = smoothstep(0.075, 0.095, r);
    float spokes = max(smoothstep(0.1, 0.16, abs(sin(a * 2.0)) * r * 3.0) * smoothstep(0.26, 0.24, r) * -1.0 + 1.0, smoothstep(0.24, 0.26, r));
    m *= hole * spokes;
    vec2 l = c_lit(vec3(f / max(r, 0.001) * (smoothstep(R - 0.07, R, r) - smoothstep(0.08, 0.14, r) * 0.0) * 0.8, 1.0), t);
    vec3 brass = mix(vec3(0.5, 0.33, 0.1), vec3(0.98, 0.78, 0.36), c_h(vec3(c, 5.0)) * 0.5 + l.x * 0.6);
    glow = vec3(1.0, 0.8, 0.45) * l.y * m * 0.8;
    return mix(vec3(0.06, 0.045, 0.04), brass, m) + l.y * m * 0.4;
  }
  if (k == 67) { // madreperola: concha clara com rosa e verde correndo por baixo das camadas
    float f = c_fbm(p * 3.0 + vec3(t * 0.06, 0.0, -t * 0.05)), lay = sin(f * 34.0);
    vec2 l = c_lit(vec3(cos(f * 34.0) * 0.28, sin(f * 21.0) * 0.28, 1.0), t);
    vec3 film = 0.72 + 0.28 * cos(6.2832 * (f * 1.7 + vec3(0.0, 0.3, 0.62)) + t * 0.45);
    glow = film * l.y * 0.45;
    return film * (0.62 + l.x * 0.42 + lay * 0.05) + l.y * 0.4;
  }
  if (k == 68) { // abissal: fundo do mar escuro, veias vivas pulsando e luzinhas boiando
    float v = abs(c_fbm(p * 2.2 + vec3(0.0, t * 0.13, 0.0)) - 0.5), vein = 1.0 - smoothstep(0.0, 0.035, v), pulse = pow(0.5 + 0.5 * sin(p.z * 3.0 - t * 2.2 + p.y * 2.0), 3.0);
    vec2 w = c_vor(p * 4.5 + vec3(0.0, -t * 0.28, t * 0.1)); float dot_ = (1.0 - smoothstep(0.05, 0.12, w.x)) * step(0.62, w.y) * (0.55 + 0.45 * sin(t * 2.5 + w.y * 40.0));
    vec3 tint = mix(vec3(0.05, 0.9, 0.8), vec3(0.65, 0.25, 1.0), smoothstep(0.3, 0.7, c_n(p * 1.4 + t * 0.1)));
    glow = tint * (vein * (0.25 + pulse * 1.3) + dot_ * 1.4);
    return mix(vec3(0.01, 0.025, 0.06), vec3(0.02, 0.07, 0.13), lum * 1.8) + tint * vein * (0.2 + pulse * 0.6) + tint * dot_;
  }
  if (k == 69) { // cota de malha: argolas de aco em relevo com um brilho varrendo
    vec2 g = vec2(p.z, p.y + p.x * 0.35) * 15.0; g.x += 0.5 * mod(floor(g.y), 2.0); vec2 f = fract(g) - 0.5; float r = length(f), ring = 1.0 - smoothstep(0.1, 0.16, abs(r - 0.33));
    vec2 l = c_lit(vec3(f / max(r, 0.001) * (0.33 - r) * 6.0 * ring, 1.0), t);
    float sweep = pow(0.5 + 0.5 * sin((p.z + p.y * 0.6) * 2.3 - t * 1.8), 10.0);
    vec3 c = mix(vec3(0.035, 0.035, 0.05), vec3(0.42, 0.45, 0.52) * (0.4 + l.x), ring);
    glow = vec3(0.75, 0.85, 1.0) * ring * (sweep * 0.8 + l.y * 0.6);
    return c + ring * (sweep * 0.5 + l.y * 0.4);
  }
  if (k == 80) { glow = vec3(0.0); return uSolidCol * (0.55 + clamp(lum * 1.6, 0.0, 0.7)); } // 25/11: cor solida (a cor vem por uniform)
  if (k == 81) { // savana: pinceladas deitadas de capim (ocre, caqui e terra)
    float s = c_n(vec3(p.x * 9.0, p.y * 1.4, p.z * 1.6)) + c_n(p * 3.0) * 0.4;
    vec3 c = s < 0.55 ? vec3(0.78, 0.62, 0.32) : s < 0.85 ? vec3(0.6, 0.52, 0.3) : vec3(0.38, 0.27, 0.15);
    return c * sh;
  }
  if (k == 82) { // artico: placas de gelo quebradas em branco, gelo e cinza frio (celulas chapadas)
    vec3 q = p * 2.6, i = floor(q), f = fract(q); float best = 9.0; vec3 id = vec3(0.0);
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(float(x), float(y), float(z)); vec3 o = vec3(c_h(i + g), c_h(i + g + 7.1), c_h(i + g + 3.3)); float d = length(g + o - f); if (d < best) { best = d; id = i + g; } }
    float h = c_h(id); vec3 c = h < 0.4 ? vec3(0.94, 0.96, 0.97) : h < 0.75 ? vec3(0.74, 0.84, 0.9) : vec3(0.52, 0.57, 0.62);
    return c * sh;
  }
  if (k == 83) { // pantano: manchas de oliva escuro, lodo e um verde-agua parado
    float a = c_fbm(p * 1.4), b = c_fbm(p * 2.8 + 11.0);
    vec3 c = mix(vec3(0.2, 0.24, 0.12), vec3(0.33, 0.3, 0.17), smoothstep(0.45, 0.55, a));
    c = mix(c, vec3(0.16, 0.36, 0.33), smoothstep(0.62, 0.68, b));
    return c * sh;
  }
  if (k == 84) { // tijolo: parede de tijolinho com rejunte, cada um num tom
    vec2 u = vec2(p.z * 3.2, p.y * 7.0 + p.x * 2.0); float row = floor(u.y); u.x += mod(row, 2.0) * 0.5;
    vec2 c0 = floor(u), f = fract(u); float m = step(0.06, f.x) * step(f.x, 0.94) * step(0.1, f.y) * step(f.y, 0.9);
    vec3 b = mix(vec3(0.58, 0.2, 0.12), vec3(0.75, 0.36, 0.22), c_h(vec3(c0, 1.0)));
    return mix(vec3(0.82, 0.78, 0.7), b, m) * sh;
  }
  if (k == 85) { // topografia: curvas de nivel de mapa de trilha sobre papel areia
    float h = c_fbm(p * 1.2) * 6.0, l = abs(fract(h) - 0.5), w = fwidth(h) * 1.2;
    float ln = 1.0 - smoothstep(0.0, w, l - 0.02), thick = 1.0 - smoothstep(0.0, w, abs(fract(h / 5.0) - 0.5) * 5.0 - 0.05);
    return mix(vec3(0.86, 0.79, 0.62), vec3(0.42, 0.28, 0.16), max(ln, thick)) * sh;
  }
  if (k == 86) { // outono: folhas caidas sobrepostas (laranja, vermelho, terra), com nervura
    vec3 q = p * 3.0; float n = c_n(q), m = c_n(q * 1.7 + 4.0);
    vec3 c = n < 0.4 ? vec3(0.85, 0.42, 0.1) : n < 0.62 ? vec3(0.66, 0.16, 0.08) : vec3(0.42, 0.26, 0.12);
    float vein = 1.0 - smoothstep(0.0, 0.03, abs(fract(m * 6.0) - 0.5) - 0.44);
    return mix(c, c * 0.6, vein) * sh;
  }
  if (k == 87) { // oncinha: rosetas de onca (anel quebrado com miolo mais escuro) sobre dourado
    vec3 q = p * 3.4, i = floor(q), f = fract(q) - 0.5; vec3 o = vec3(c_h(i), c_h(i + 2.1), c_h(i + 5.3)) - 0.5; vec3 d = f - o * 0.4; float r = length(d.yz);
    float ring = (1.0 - smoothstep(0.2, 0.24, r)) - (1.0 - smoothstep(0.1, 0.14, r)), cut = step(0.25, fract(atan(d.z, d.y) / 6.2832 * 3.0 + c_h(i)));
    vec3 c = mix(vec3(0.86, 0.62, 0.24), vec3(0.68, 0.42, 0.16), 1.0 - smoothstep(0.08, 0.14, r));
    return mix(c, vec3(0.1, 0.07, 0.05), ring * cut) * sh;
  }
  if (k == 88) { // origami: papel dobrado em triangulos, cada face num cinza de luz diferente
    vec2 u = vec2(p.z * 2.4, p.y * 2.4 + p.x); vec2 c0 = floor(u), f = fract(u); float tri = step(f.x, f.y);
    float h = c_h(vec3(c0, tri)); vec3 c = mix(vec3(0.62, 0.6, 0.57), vec3(0.96, 0.94, 0.89), h);
    float crease = 1.0 - smoothstep(0.0, fwidth(f.x - f.y) * 1.5, abs(f.x - f.y));
    return mix(c, vec3(0.45, 0.43, 0.4), crease * 0.6) * sh;
  }
  if (k == 89) { // coroa elite (25/11, Elite): veludo violeta com filigrana de ouro correndo; reativa: 2 abates a filigrana acende, 4 as coroinhas brilham, 6 ouro varrendo
    float fold = c_fbm(vec3(p.z * 1.2, p.y * 3.0, p.x)); vec3 vel = mix(vec3(0.16, 0.05, 0.3), vec3(0.34, 0.12, 0.55), smoothstep(0.3, 0.7, fold)) * sh;
    float sc = sin(p.z * 6.0 + sin(p.y * 9.0 + t * 0.6) * 1.4) * cos(p.y * 7.0 - sin(p.z * 5.0) * 1.2); float fil = 1.0 - smoothstep(0.0, 0.09, abs(sc) - 0.02);
    vec2 cu = vec2(p.z * 2.2, p.y * 2.2 + p.x); vec2 ci = floor(cu), cf = fract(cu) - 0.5; float crown = step(0.62, c_h(vec3(ci, 3.0))) * (1.0 - smoothstep(0.1, 0.16, max(abs(cf.x) * 1.2, abs(cf.y + 0.05) - (cf.y > 0.0 ? abs(sin(cf.x * 15.7)) * 0.08 : 0.0))));
    vec3 gold = vec3(1.0, 0.8, 0.35), c = mix(vel, gold * (0.7 + 0.3 * sh), fil * 0.85);
    c = mix(c, gold, crown);
    if (uReact < 0.5) return c;
    glow = vec3(0.62, 0.38, 1.0) * fil * 0.7;
    if (uReact > 1.5) glow += gold * crown * (0.8 + 0.6 * sin(t * 5.0 + ci.x));
    if (uReact > 2.5) { float sw = smoothstep(0.0, 0.25, 0.25 - abs(fract(p.z * 0.5 - t * 0.45) - 0.5)); c = mix(c, gold, sw * 0.6); glow += gold * sw * 0.9; }
    return c;
  }
  if (k == 90) { // cortina de gala (25/11, quem APOIA a Rovex): veludo vermelho de teatro balancando, franja dourada e um holofote passando
    float sway = sin(p.y * 2.0 + t * 0.9) * 0.15, folds = sin((p.z + sway) * 14.0); vec3 c = mix(vec3(0.35, 0.03, 0.05), vec3(0.72, 0.1, 0.12), 0.5 + 0.5 * folds) * sh;
    float fr = fract(p.y * 1.6 + 0.2); float fringe = (1.0 - smoothstep(0.0, 0.06, abs(fr - 0.08))) + step(fr, 0.06) * step(0.5, fract(p.z * 20.0));
    c = mix(c, vec3(0.95, 0.75, 0.3), clamp(fringe, 0.0, 1.0));
    float sx = (p.z - sin(t * 0.5) * 1.6) * 1.5, sy = (p.y - 0.2) * 2.0, spot = exp(-sx * sx - sy * sy); c += vec3(1.0, 0.9, 0.7) * spot * 0.45; glow = vec3(1.0, 0.85, 0.6) * spot * 0.35;
    return c;
  }
  // ---------- 27/11 (pedido dele): 4 pacotes da Loja, 4 camos cada, nenhuma igual a outra. Textura + efeito SO na superficie (regra 05/11) ----------
  if (k == 91) { // carta celeste (Estelar): papel azul-noite com grade de coordenadas, estrelas piscando e as linhas das constelacoes; uma luz corre por cada linha
    vec2 q = vec2(p.z, p.y + p.x * 0.35) * 3.4, ci = floor(q);
    vec3 c = mix(vec3(0.02, 0.04, 0.12), vec3(0.06, 0.1, 0.24), c_fbm(p * 2.0)) * (0.75 + lum * 0.8);
    vec2 gg = abs(fract(q * 0.5) - 0.5); c = mix(c, vec3(0.55, 0.45, 0.22), smoothstep(0.482, 0.497, max(gg.x, gg.y)) * 0.35);
    float ln = 0.0, run = 0.0, st = 0.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) {
      vec2 cc = ci + vec2(float(x), float(y)), a = c_star(cc); float hs = c_h(vec3(cc, 3.0));
      st = max(st, (1.0 - smoothstep(0.02, 0.06 + hs * 0.05, length(q - a))) * (0.55 + 0.45 * sin(t * (2.0 + hs * 3.0) + hs * 30.0)));
      for (int e = 0; e < 2; e++) {
        vec2 sg = c_seg(q, a, c_star(cc + (e == 0 ? vec2(1.0, 0.0) : vec2(0.0, 1.0))));
        float l = (1.0 - smoothstep(0.008, 0.022, sg.x)) * step(0.45, c_h(vec3(cc, 4.0 + float(e))));
        ln = max(ln, l);
        float ph = fract(t * 0.35 + c_h(vec3(cc, 6.0 + float(e))));
        run = max(run, l * exp(-pow((sg.y - ph * 1.6 + 0.3) * 7.0, 2.0)));
      }
    }
    c = mix(c, vec3(0.75, 0.68, 0.45), ln * 0.75); c = mix(c, vec3(1.0, 0.98, 0.9), st);
    glow = vec3(1.0, 0.92, 0.6) * run * 1.4 + vec3(0.85, 0.9, 1.0) * st * 0.6;
    return c + vec3(1.0, 0.9, 0.6) * run * 0.6;
  }
  if (k == 92) { // gigante gasoso (Estelar): faixas de nuvem de planeta, cada faixa no seu vento, e uma tempestade oval girando
    float y = p.y * 4.5 + p.x * 1.2, row = floor(y * 1.3), spd = (c_h(vec3(row, 1.0, 2.0)) - 0.5) * 0.5;
    float b = y + c_fbm(vec3(p.z * 1.4 - t * spd, y * 0.9, 1.0)) * 1.8, u = fract(b * 0.3);
    vec3 cr = vec3(0.94, 0.87, 0.72), oc = vec3(0.82, 0.58, 0.32), ru = vec3(0.6, 0.3, 0.17);
    vec3 c = u < 0.33 ? mix(cr, oc, u / 0.33) : u < 0.66 ? mix(oc, ru, (u - 0.33) / 0.33) : mix(ru, cr, (u - 0.66) / 0.34);
    vec2 e = vec2(p.z - 0.25, (p.y + p.x * 0.35 + 0.02) * 2.2); float d = length(e * vec2(1.0, 1.4));
    vec3 storm = mix(vec3(0.62, 0.2, 0.1), vec3(0.95, 0.62, 0.42), 0.5 + 0.5 * sin((atan(e.y, e.x) + t * 0.9 - d * 9.0) * 3.0));
    c = mix(c, storm, 1.0 - smoothstep(0.12, 0.2, d));
    vec2 l = c_lit(vec3(0.0, cos(b * 3.0) * 0.25, 1.0), t);
    glow = c * l.y * 0.2;
    return c * (0.55 + lum * 0.9) * (0.8 + l.x * 0.3) + l.y * 0.15;
  }
  if (k == 93) { // pulsar (Estelar): estrela de neutrons em cada celula, dois fachos girando como farol e ondas de choque saindo
    vec2 q = vec2(p.z, p.y + p.x * 0.35) * 1.8, ci = floor(q), f = fract(q) - 0.5;
    float hc = c_h(vec3(ci, 9.0)), r = length(f), a = atan(f.y, f.x) - t * (2.0 + hc * 2.0) * (hc > 0.5 ? 1.0 : -1.0);
    float beam = pow(abs(cos(a)), 40.0) * exp(-r * 4.0), ring = pow(0.5 + 0.5 * sin(r * 45.0 - t * 7.0 - hc * 6.0), 10.0) * exp(-r * 5.0), core = 1.0 - smoothstep(0.015, 0.05, r);
    vec3 c = mix(vec3(0.02, 0.01, 0.06), vec3(0.08, 0.03, 0.16), c_fbm(p * 3.0)) * (0.7 + lum), bc = vec3(0.55, 0.9, 1.0), rc = vec3(0.85, 0.35, 1.0);
    glow = bc * beam * 1.6 + rc * ring * 0.8 + vec3(1.0) * core * 1.5;
    return c + bc * beam * 0.8 + rc * ring * 0.45 + core;
  }
  if (k == 94) { // chuva de meteoros (Estelar): ceu de madrugada (indigo pro verde-azulado), estrelas paradas e meteoros cruzando na diagonal com cauda
    vec2 q = vec2(p.z, p.y + p.x * 0.35);
    vec3 c = mix(vec3(0.03, 0.03, 0.1), vec3(0.03, 0.16, 0.2), smoothstep(-0.3, 0.4, q.y + c_n(p * 2.0) * 0.2)) * (0.75 + lum * 0.8);
    vec3 sq = p * 30.0, sp = floor(sq); c += vec3(0.9) * step(0.95, c_h(sp)) * (1.0 - smoothstep(0.1, 0.35, length(fract(sq) - 0.5)));
    vec2 m = mat2(0.82, 0.57, -0.57, 0.82) * q * vec2(1.3, 6.0); float hl = c_h(vec3(floor(m.y), 3.0, 1.0));
    float u = m.x - (fract(t * (0.35 + hl * 0.4) + hl * 7.0) * 4.0 - 1.5), th = 1.0 - smoothstep(0.03, 0.14, abs(fract(m.y) - 0.5));
    float tl = u < 0.0 && u > -0.9 ? pow(1.0 + u / 0.9, 2.0) : 0.0, hd = exp(-u * u * 300.0), met = step(0.5, hl) * th * max(tl, hd);
    vec3 mc = mix(vec3(0.4, 1.0, 0.7), vec3(1.0, 0.95, 0.85), hd);
    glow = mc * met * 1.6;
    return c + mc * met;
  }
  if (k == 95) { // pisca-pisca (Natalino): fio verde serpenteando sobre pinheiro escuro, lampadas de 5 cores acendendo em sequencia pela fileira
    vec2 q = vec2(p.z, p.y + p.x * 0.35) * vec2(5.0, 6.0);
    float row = floor(q.y), wy = fract(q.y) - 0.5 - sin(q.x * 1.6 + row * 2.0) * 0.18;
    vec3 c = mix(vec3(0.02, 0.07, 0.04), vec3(0.06, 0.16, 0.08), c_fbm(vec3(p.z * 8.0, p.y * 2.0, p.x))) * (0.7 + lum);
    c = mix(c, vec3(0.05, 0.2, 0.08), 1.0 - smoothstep(0.02, 0.04, abs(wy)));
    float bx = q.x * 1.5, bi = floor(bx); vec2 bf = vec2(fract(bx) - 0.5, (wy + 0.12) * 2.2);
    float bulb = 1.0 - smoothstep(0.17, 0.21, length(bf * vec2(1.0, 0.75))), id = mod(bi + row * 2.0, 5.0);
    vec3 bc = id < 1.0 ? vec3(1.0, 0.18, 0.15) : id < 2.0 ? vec3(1.0, 0.8, 0.15) : id < 3.0 ? vec3(0.2, 0.9, 0.35) : id < 4.0 ? vec3(0.25, 0.55, 1.0) : vec3(1.0, 0.45, 0.85);
    float on = 1.0 - step(0.5, mod(bi + row * 2.0 - floor(t * 5.0), 3.0)), halo = exp(-length(bf) * 7.0) * on;
    c = mix(c, bc * (0.35 + 0.65 * on), bulb) + bc * halo * 0.35;
    glow = bc * (bulb * on * 1.5 + halo * 0.6);
    return c;
  }
  if (k == 96) { // listra de doce (Natalino): bengala torcida girando devagar, listra vermelha larga, filete verde e acucar brilhando
    float u = fract((p.y * 3.0 + p.x * 3.0 + p.z * 2.2) - t * 0.35);
    vec3 wh = vec3(0.97, 0.95, 0.92), c = u < 0.38 ? vec3(0.82, 0.08, 0.1) : (u > 0.47 && u < 0.53) ? vec3(0.1, 0.55, 0.25) : wh;
    vec2 l = c_lit(vec3(0.0, cos(u * 6.2832) * 0.35, 1.0), t * 1.3);
    float gl = step(0.992, c_h(floor(p * 90.0) + floor(t * 4.0)));
    glow = vec3(1.0) * gl * 1.2 + vec3(1.0, 0.9, 0.9) * l.y * 0.3;
    return c * (0.6 + l.x * 0.55) + l.y * 0.5 + gl;
  }
  if (k == 97) { // glace real (Natalino): biscoito de gengibre assado, glace branco em ondinhas e bolinhas, confeitos coloridos e acucar cintilando
    vec3 c = mix(vec3(0.45, 0.24, 0.1), vec3(0.62, 0.36, 0.16), c_fbm(p * 5.0)) * (0.65 + lum * 0.8);
    c *= 1.0 - step(0.9, c_n(p * 22.0)) * 0.25;
    vec2 q = vec2(p.z, p.y + p.x * 0.35) * 4.0;
    float icing = 1.0 - smoothstep(0.035, 0.055, abs(fract(q.y) - 0.5 - 0.1 * sin(q.x * 12.0)));
    vec2 dc = fract(q * vec2(2.0, 1.0)) - 0.5; float dots = 1.0 - smoothstep(0.05, 0.07, length(vec2(dc.x * 0.5, dc.y)));
    vec2 sq = q * 3.0, si = floor(sq), sf = fract(sq) - 0.5; float ha = c_h(vec3(si, 4.0)) * 6.2832, hs = c_h(vec3(si, 6.0)), ic = max(icing, dots);
    vec2 sd = vec2(cos(ha), sin(ha)); float spr = (1.0 - smoothstep(0.05, 0.08, c_seg(sf, -sd * 0.18, sd * 0.18).x)) * step(0.62, c_h(vec3(si, 5.0))) * (1.0 - ic);
    vec3 sc = hs < 0.25 ? vec3(0.9, 0.15, 0.2) : hs < 0.5 ? vec3(0.15, 0.7, 0.3) : hs < 0.75 ? vec3(1.0, 0.85, 0.2) : vec3(0.3, 0.6, 1.0);
    float gl = step(0.985, c_h(floor(p * 70.0) + floor(t * 3.0))) * ic, sw = pow(0.5 + 0.5 * sin((p.z + p.y) * 2.0 - t * 1.2), 20.0) * ic;
    c = mix(mix(c, vec3(0.97, 0.95, 0.9), ic), sc, spr);
    glow = vec3(1.0) * (gl * 1.3 + sw * 0.4);
    return c + gl + sw * 0.25;
  }
  if (k == 98) { // noite feliz (Natalino): noite azul com neve caindo DENTRO da pintura (duas camadas, a da frente maior e mais rapida) e estrelas piscando
    vec2 q = vec2(p.z, p.y + p.x * 0.35);
    vec3 c = mix(vec3(0.02, 0.04, 0.14), vec3(0.1, 0.18, 0.38), smoothstep(-0.4, 0.5, q.y)) * (0.75 + lum * 0.8);
    float fl = 0.0;
    for (int i = 0; i < 2; i++) {
      float fi = float(i), sc = i == 0 ? 7.0 : 13.0, spd = i == 0 ? 0.35 : 0.2;
      vec2 s = q * sc + vec2(sin(t * 0.6 + q.y * 3.0) * 0.3, t * spd * sc), si = floor(s), sf = fract(s) - 0.5;
      vec2 o = (vec2(c_h(vec3(si, 1.0 + fi)), c_h(vec3(si, 3.0 + fi))) - 0.5) * 0.6, dd = sf - o;
      float r = length(dd), a = atan(dd.y, dd.x) + t * (c_h(vec3(si, 8.0)) - 0.5) * 2.0;
      float flake = i == 0 ? 1.0 - smoothstep(0.0, 0.04, r - (0.07 + 0.06 * pow(abs(cos(3.0 * a)), 6.0))) : 1.0 - smoothstep(0.03, 0.06, r);
      fl = max(fl, flake * step(0.35, c_h(vec3(si, 5.0 + fi))));
    }
    vec3 sq = p * 24.0, spp = floor(sq); float st = max(0.0, step(0.965, c_h(spp)) * (1.0 - smoothstep(0.05, 0.25, length(fract(sq) - 0.5))) * (0.4 + 0.6 * sin(t * 3.0 + c_h(spp + 2.0) * 30.0)));
    c = mix(c, vec3(0.97, 0.98, 1.0), fl) + vec3(1.0, 0.95, 0.75) * st;
    glow = vec3(0.7, 0.8, 1.0) * fl * 0.35 + vec3(1.0, 0.9, 0.6) * st;
    return c;
  }
  if (k == 99) { // carrara (Marmore): branco polido com veios cinza que escorrem devagar e um reflexo de pedra lisa varrendo
    float w = c_fbm(p * 1.6 + vec3(t * 0.03, -t * 0.02, 0.0));
    float v = abs(sin((p.z * 2.2 + p.y * 1.3) + w * 7.0)), v2 = abs(sin((p.z * 5.0 - p.y * 3.0) + c_fbm(p * 3.2 + 5.0) * 9.0));
    float vein = (1.0 - smoothstep(0.0, 0.07, v)) * 0.75 + (1.0 - smoothstep(0.0, 0.035, v2)) * 0.35;
    vec3 c = mix(mix(vec3(0.93, 0.93, 0.91), vec3(0.86, 0.86, 0.85), c_fbm(p * 4.0)), vec3(0.42, 0.44, 0.47), clamp(vein, 0.0, 1.0));
    float sw = pow(0.5 + 0.5 * sin((p.z + p.y * 0.7) * 1.8 - t * 0.9), 30.0);
    glow = vec3(1.0) * sw * 0.35;
    return c * (0.6 + lum * 0.7) + sw * 0.35;
  }
  if (k == 100) { // verde alpi (Marmore): verde-garrafa quase preto com rede de veios claros; uma luz verde corre pela rede
    vec3 wp = p * 2.4 + vec3(c_fbm(p * 1.8), c_fbm(p * 1.8 + 3.0), c_fbm(p * 1.8 + 6.0)) * 0.9;
    float e = step(0.0001, abs(c_vor(wp).y - c_vor(wp + vec3(0.035)).y)), fine = 1.0 - smoothstep(0.0, 0.03, abs(c_fbm(p * 5.0 + 9.0) - 0.5));
    float vein = max(e, fine * 0.5), pulse = pow(0.5 + 0.5 * sin(p.z * 2.5 + p.y * 1.5 - t * 1.4), 6.0), sw = pow(0.5 + 0.5 * sin((p.z - p.y * 0.6) * 1.7 - t * 0.6), 30.0);
    vec3 c = mix(mix(vec3(0.02, 0.09, 0.06), vec3(0.07, 0.2, 0.13), c_fbm(p * 3.0)), vec3(0.7, 0.85, 0.76), vein * 0.85);
    glow = vec3(0.35, 1.0, 0.6) * vein * pulse * 0.8 + sw * 0.15;
    return c * (0.6 + lum * 0.8) + sw * 0.3;
  }
  if (k == 101) { // brecha rosa (Marmore): cacos angulosos rosa, salmao e creme presos numa massa vinho, polido, com mica cintilando
    vec3 wp = p * 3.0 + c_n(p * 5.0) * 0.2; vec2 v = c_vor(wp);
    float e = step(0.0001, abs(v.y - c_vor(wp + vec3(0.09, 0.06, 0.07)).y)), h = v.y;
    vec3 cl = (h < 0.3 ? vec3(0.92, 0.66, 0.66) : h < 0.55 ? vec3(0.86, 0.52, 0.46) : h < 0.8 ? vec3(0.95, 0.86, 0.78) : vec3(0.72, 0.38, 0.4)) * (0.9 + 0.2 * c_fbm(p * 9.0 + h * 20.0));
    vec3 c = mix(cl, vec3(0.32, 0.07, 0.09), e);
    float mica = step(0.988, c_h(floor(p * 75.0) + floor(t * 2.5))) * (1.0 - e), sw = pow(0.5 + 0.5 * sin((p.z + p.y * 0.5) * 2.1 - t * 0.75), 28.0);
    glow = vec3(1.0, 0.92, 0.9) * (mica * 1.1 + sw * 0.2);
    return c * (0.6 + lum * 0.7) + mica + sw * 0.3;
  }
  if (k == 102) { // onix rubro (Marmore): faixas translucidas vinho, ambar e creme; uma luz por tras da pedra respira e acende as faixas claras
    float b = fract(c_fbm(p * 1.3 + vec3(0.0, 0.0, t * 0.02)) * 6.0 + p.y * 0.9);
    vec3 wi = vec3(0.35, 0.03, 0.04), re = vec3(0.6, 0.1, 0.06), am = vec3(0.92, 0.55, 0.2), cm = vec3(0.95, 0.85, 0.65);
    vec3 c = b < 0.4 ? mix(wi, re, b / 0.4) : b < 0.75 ? mix(re, am, (b - 0.4) / 0.35) : mix(cm, wi, (b - 0.75) / 0.25);
    float tr = smoothstep(0.5, 0.75, b) * (1.0 - smoothstep(0.85, 1.0, b)), back = 0.5 + 0.5 * sin(t * 1.3 + c_fbm(p * 0.7 + t * 0.08) * 6.0);
    float sw = pow(0.5 + 0.5 * sin((p.z - p.y) * 2.0 - t * 0.7), 28.0);
    glow = vec3(1.0, 0.55, 0.2) * tr * back * 0.9;
    return c * (0.6 + lum * 0.7) + sw * 0.3 + glow * 0.3;
  }
  if (k == 103) { // ipe (Madeira): tabua escura avermelhada de veio reto, poros, um no de vez em quando e verniz com reflexo correndo
    vec3 kp = p * vec3(2.0, 2.0, 0.7), ki = floor(kp), kc = ki + 0.5 + (vec3(c_h(ki), c_h(ki + 3.0), c_h(ki + 7.0)) - 0.5) * 0.5;
    float kd = length(kp - kc), knot = step(0.7, c_h(ki + 11.0));
    float g = fract(p.y * 26.0 + p.x * 14.0 + c_fbm(vec3(p.z * 0.7, p.y * 3.0, p.x * 3.0)) * 5.0 + knot * 2.5 / (kd * 6.0 + 0.6));
    vec3 c = mix(vec3(0.28, 0.12, 0.06), vec3(0.45, 0.2, 0.1), smoothstep(0.0, 0.35, g) * (1.0 - smoothstep(0.65, 1.0, g)));
    c = mix(c, vec3(0.15, 0.06, 0.03), knot * (1.0 - smoothstep(0.08, 0.14, kd)));
    c *= 1.0 - step(0.9, c_h(floor(vec3(p.z * 50.0, p.y * 90.0, p.x * 90.0)))) * 0.35;
    float sw = pow(0.5 + 0.5 * sin((p.z * 1.1 + p.y * 0.8) * 2.0 - t * 0.8), 26.0);
    glow = vec3(1.0, 0.85, 0.65) * sw * 0.2;
    return c * (0.6 + lum * 0.8) + sw * vec3(0.5, 0.4, 0.3);
  }
  if (k == 104) { // bordo flamejado (Madeira): bordo dourado com as 'chamas' atravessando o veio; com a luz andando as chamas rolam
    float fl = sin(p.z * 38.0 + c_n(p * vec3(2.0, 6.0, 6.0)) * 6.0 + p.y * 3.0), roll = 0.5 + 0.5 * cos(fl * 1.6 + t * 1.8 + p.y * 4.0);
    float grain = fract(p.y * 30.0 + c_fbm(vec3(p.z * 0.6, p.y * 4.0, p.x * 4.0)) * 4.0);
    vec3 c = mix(vec3(0.62, 0.38, 0.14), vec3(0.95, 0.72, 0.38), roll) * (0.88 + 0.12 * smoothstep(0.2, 0.8, grain));
    glow = vec3(1.0, 0.7, 0.3) * pow(roll, 6.0) * 0.35;
    return c * (0.6 + lum * 0.7) + pow(roll, 8.0) * 0.18;
  }
  if (k == 105) { // raiz de nogueira (Madeira): madeira de raiz cheia de olhos escuros com aneis em volta, chocolate e caramelo, verniz brilhando
    vec2 v = c_vor(p * 5.0 + c_fbm(p * 2.0) * 0.6); float rg = v.x * 34.0 + c_fbm(p * 4.0) * 7.0;
    vec3 c = mix(vec3(0.22, 0.12, 0.06), vec3(0.6, 0.38, 0.18), 0.5 + 0.5 * sin(rg));
    c = mix(c, vec3(0.07, 0.04, 0.02), (1.0 - smoothstep(0.04, 0.09, v.x)) * step(0.4, v.y));
    vec2 l = c_lit(vec3(0.0, cos(rg) * 0.2, 1.0), t);
    glow = vec3(1.0, 0.8, 0.55) * l.y * 0.3;
    return c * (0.55 + lum * 0.7) * (0.8 + l.x * 0.35) + l.y * 0.35;
  }
  if (k == 106) { // marchetaria (Madeira): espinha de peixe de tres madeiras (bordo, cerejeira e nogueira), frisos escuros entre as tacas e verniz varrendo
    vec2 q = vec2(p.z, p.y + p.x * 0.35) * 7.0;
    float col = floor(q.x), fx = fract(q.x), dir = mod(col, 2.0) * 2.0 - 1.0, s = q.y * 2.0 + fx * dir * 2.0, si = floor(s), sf = fract(s), h = c_h(vec3(col, si, 2.0));
    vec3 c = h < 0.33 ? vec3(0.85, 0.66, 0.42) : h < 0.66 ? vec3(0.6, 0.27, 0.14) : vec3(0.32, 0.19, 0.1);
    c *= 0.85 + 0.15 * smoothstep(0.2, 0.8, fract(s * 7.0 + c_n(vec3(q * vec2(1.0, 0.3), h * 10.0)) * 2.5));
    float seam = max(1.0 - smoothstep(0.0, 0.04, min(sf, 1.0 - sf)), 1.0 - smoothstep(0.0, 0.025, min(fx, 1.0 - fx)));
    c = mix(c, vec3(0.08, 0.05, 0.03), seam);
    float sw = pow(0.5 + 0.5 * sin((p.z + p.y) * 1.6 - t * 0.85), 26.0);
    glow = vec3(1.0, 0.85, 0.6) * sw * 0.2;
    return c * (0.6 + lum * 0.75) + sw * 0.3;
  }
  return vec3(1.0);
}
`;

// Shader de UMA camuflagem so. O CAMO_GLSL inteiro (30 camos num shader) levava ~4 s pra compilar no
// Direct3D e travava o jogo ao abrir o Arsenal; cada camo sozinha compila rapido e so uma vez.
// Recorta do camoColor so o bloco `if (k == code)` (code 0 = nenhuma, so as funcoes de apoio).
const camoCache = new Map();
// a logo classic text que o jogo ja usa (public/brand); carrega so quando a camo aparece
let rovexLogo = null;
export function rovexLogoU() {
  if (!rovexLogo) { const tx = new THREE.TextureLoader().load(import.meta.env.BASE_URL + 'brand/rovex-classic-white.png'); tx.colorSpace = THREE.NoColorSpace; tx.anisotropy = 8; rovexLogo = { value: tx }; }
  return rovexLogo;
}
export function camoGlsl(code) {
  if (camoCache.has(code)) return camoCache.get(code);
  const lines = CAMO_GLSL.split('\n'), out = [];
  let inFn = false, keep = true;
  for (const ln of lines) {
    if (/^vec3 camoColor\(/.test(ln)) inFn = true;
    if (inFn) {
      const m = ln.match(/^  if \(k == (\d+)\)/);
      if (m) keep = Number(m[1]) === code;
      else if (/^  return vec3\(1\.0\);/.test(ln) || /^}/.test(ln)) keep = true;
      if (ln.startsWith('}')) inFn = false;
    }
    if (keep) out.push(ln);
  }
  const g = (code === 80 ? 'uniform vec3 uSolidCol;\n' : '') + (code === 60 ? 'uniform sampler2D uRovexLogo;\n' : '') + (code === 70 ? 'uniform vec3 uBmA; uniform vec3 uBmB; uniform vec3 uBmC; uniform vec4 uBmP; uniform vec4 uBmM; uniform float uBmR;\n' : '') + out.join('\n'); // so a camo Rovex paga a textura
  camoCache.set(code, g);
  return g;
}
