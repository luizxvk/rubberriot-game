// Fotos do seletor de mapas (08/11, pedido dele: angulo apresentavel, rente ao chao, mostrando parte do mapa).
// Uso, com o dev no ar em 5197: node tools/fotos-mapas.mjs [mapas]  -> public/maps/<id>.jpg (640x360)
// Procura o ponto sozinho: em volta das zonas, bases e do centro, camera a 2 m, livre de parede, olhando pra area com mais coisa a vista.
import { createRequire } from 'module';
import fs from 'fs';
import { getMap, raycast, MAP_IDS, hasLOS } from '../shared/map.js';
import { standable, floorAt } from '../shared/nav.js';
const require = createRequire('file:///D:/Desktop/fokusstudios/template-magazine/package.json');
const { chromium } = require('playwright');

// 27/11 b: NATAL=1 -> fotos com os efeitos de Natal (neve caindo, chao de neve, pisca-pisca) em public/maps/natal/ (o jogo usa em dezembro);
// angulos novos (as proximas melhores vistas, nao as mesmas das fotos normais). Sem NATAL: como sempre (sem Natal na foto)
const NATAL = process.env.NATAL === '1', D = NATAL ? 'public/maps/natal' : 'public/maps', NAT = NATAL ? '&natal=1&ultra=1' : '&ultra=1';
const OVERRIDE = { paodemel: { c: [-15, 2.2, -17], t: [0, 4.5, 0] } /* 27/11 b: a arvore gigante e o lago */, patio: { c: [26.5, 8.4, 4], t: [-12, 0.5, -14] }, serra: { c: [-22, 4.9, -27], t: [4, 3.5, 16] }, trapiche: { c: [-2.6, 2, -23], t: [1, 2.4, 14] }, xilindro: { c: [-2.4, 2, -21], t: [1.5, 2.6, 6] }, estaleiro: { c: [-19, 2, 11], t: [6, 2.2, -3] }, bonde: { c: [14, 2, 30], t: [20, 1.6, -8] } }; // { mapa: { c: [x,y,z], t: [x,y,z] } }: ajuste manual de um mapa
function bhView(M) { // bunny hop: atras e acima da largada, olhando o comeco do percurso (o bestView pula altura > 3,2 m)
  const s = M.bh.start, fx = -Math.sin(M.bh.yaw), fz = -Math.cos(M.bh.yaw), T = M.bh.traps.slice(0, 3);
  const t = T.length ? [T.reduce((a, q) => a + q.x, 0) / T.length, 0, T.reduce((a, q) => a + q.z, 0) / T.length] : [s[0] + fx * 25, 0, s[2] + fz * 25];
  t[1] = (T[0]?.top ?? s[1]) - 1;
  return { c: [s[0] - fx * 5, s[1] + 5.5, s[2] - fz * 5], t, score: 0 };
}
function bestView(M) {
  if (M.bh) return bhView(M);
  const anchors = [...(M.zones || []).map(z => z.pos), ...Object.values(M.flagBase || {}), [0, 0, 0]];
  let best = null;
  for (const a of anchors) for (let k = 0; k < 16; k++) for (const d of [9, 13, 18]) {
    const ang = k / 16 * Math.PI * 2, x = a[0] + Math.cos(ang) * d, z = a[2] + Math.sin(ang) * d;
    if (Math.abs(x) > M.arena - 3 || Math.abs(z) > M.arena - 3 || !standable(M, x, z)) continue;
    const y = floorAt(M, x, z) + 2; if (y > 3.2) continue;
    const tgt = [a[0], Math.max(1.2, floorAt(M, a[0], a[2]) + 1.4), a[2]];
    if (!hasLOS(M, [x, y, z], tgt)) continue;
    const yaw = Math.atan2(tgt[0] - x, tgt[2] - z);
    let open = 0, near = 0, seen = 0, score = 0;
    for (let f = -6; f <= 6; f++) {
      const q = yaw + f * 0.13, dir = [Math.sin(q), -0.01, Math.cos(q)], r = raycast(M, [x, y, z], dir, 70).dist;
      open += Math.min(r, 45); if (r < 8) near++;
      for (const up of [-0.16, 0.35, 0.7]) if (raycast(M, [x, y, z], [Math.sin(q) * Math.cos(up), Math.sin(up), Math.cos(q) * Math.cos(up)], 9).dist < 9 - 1e-3) near++; // nada de viga, mesa ou caixote colado na lente
    }
    if (near) continue;
    const fx = Math.sin(yaw), fz = Math.cos(yaw), kinds = new Set();
    for (const b of M.boxes) { if (['tier', 'roof', 'step', 'wall'].includes(b.kind)) continue; const bx = (b.min[0] + b.max[0]) / 2 - x, bz = (b.min[2] + b.max[2]) / 2 - z, along = bx * fx + bz * fz; if (along < 6 || along > 45 || Math.abs(bx * fz - bz * fx) > along * 0.75) continue; seen++; kinds.add(b.kind); }
    score = Math.min(seen, 26) + kinds.size * 3 + open / 18;
    if (!best || score > best.score) best = { score, c: [x, y, z], t: tgt };
  }
  return best;
}
// expresso (19/11): o trem so entra na partida (cena do roubo), entao a foto dele sai de uma partida de verdade no Chrome
// (posicao [39, 3.6, -15] olhando pra [-2, 1], HUD e maos escondidos). Aqui ele so roda se pedir pelo nome.
const list = process.argv[2] ? process.argv[2].split(',') : MAP_IDS // 26/11: todos;
fs.mkdirSync(D, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); // 26/11: alta definicao (era 640x360)
for (const id of list) {
  const M = getMap(id), v = OVERRIDE[id] || bestView(M);
  if (!v) { console.log(id, 'SEM PONTO'); continue; }
  const s = (a) => a.map(n => n.toFixed(2)).join(',');
  await p.goto(`http://localhost:5197/tools/mapa.html?m=${id}&c=${s(v.c)}&t=${s(v.t)}&w=7&film=1&tm=${(Math.random() * 90 + 3).toFixed(1)}${id === 'tinteiro' ? '&b=4' : ''}${NAT}` /* 26/11 (pedido dele): toda foto com o filme do jogo (grao e riscos) */);
  await p.waitForFunction(() => document.title === 'pronto', null, { timeout: 120000 });
  await p.screenshot({ path: `${D}/${id}.jpg`, type: 'jpeg', quality: 88 });
  console.log(id, 'camera', s(v.c), 'alvo', s(v.t), 'nota', v.score?.toFixed(1), Math.round(fs.statSync(`${D}/${id}.jpg`).size / 1024) + ' KB');
}
await b.close();
