// Fotos da tela de carregamento (25/11, pedido dele: "qualidade baixa, deve ter varios takes de cada mapa, do angulo do chao").
// Uso, com o dev no ar em 5197: node tools/fotos-loading.mjs [mapas]  -> public/maps/load/<id>_<n>.jpg (1920x1080) + index.json
// Mesmo achador de ponto do seletor (tools/fotos-mapas.mjs), mas guarda as N melhores vistas DIFERENTES (cameras a 14 m+ uma da
// outra, mirando outro canto), com a camera na altura do olho (1,7 m) e olhando reto (chao + predios, nada de cima).
import { createRequire } from 'module';
import fs from 'fs';
import { getMap, raycast, MAP_IDS, hasLOS } from '../shared/map.js';
import { standable, floorAt } from '../shared/nav.js';
const require = createRequire('file:///D:/Desktop/fokusstudios/template-magazine/package.json');
const { chromium } = require('playwright');

// 27/11 b: NATAL=1 -> fotos com os efeitos de Natal (neve caindo, chao de neve, pisca-pisca) em public/maps/natal/ (o jogo usa em dezembro);
// angulos novos (as proximas melhores vistas, nao as mesmas das fotos normais). Sem NATAL: como sempre (sem Natal na foto)
const NATAL = process.env.NATAL === '1', D = NATAL ? 'public/maps/natal' : 'public/maps', NAT = NATAL ? '&natal=1&ultra=1' : '&ultra=1';
const TAKES = 3, W = 1920, H = 1080;

// 26/11 noite (mapas de trem refeitos): angulo escolhido a mao, mostrando o que o mapa tem de proprio (o achador pegava muro)
const PICK = {
  // 27/11 b: Vila Pao de Mel: da rua sul olhando a arvore no lago, do leste rente ao lago, e de cima da sacada
  paodemel: [{ c: [7, 1.7, -25], t: [0, 5, 0] }, { c: [17, 1.7, 9], t: [-4, 3.5, -2] }, { c: [-5, 5.7, 49.5], t: [0, 3, 0] }],
  patio: [{ c: [26.5, 8.4, 4], t: [-12, 0.5, -14] }, { c: [0, 1.6, -28.5], t: [0, 1.4, -6] }, { c: [-24, 4.2, -40], t: [6, 2.2, 6] }],
  serra: [{ c: [12, 1.6, -4], t: [12, 3.4, 28] }, { c: [-22, 4.9, -27], t: [4, 3.5, 16] }, { c: [-6, 6.3, 26], t: [8, 0.5, -16] }],
};
function views(M) {
  if (PICK[M.id]) return PICK[M.id];
  if (M.bh) { // Pulo do Gato: atras da largada e do lado, olhando o percurso
    const s = M.bh.start, fx = -Math.sin(M.bh.yaw), fz = -Math.cos(M.bh.yaw), T = M.bh.traps;
    return [0, 1, 2].map(i => { const q = T[Math.min(T.length - 1, i * 2)] || { x: s[0] + fx * 25, z: s[2] + fz * 25, top: s[1] }; const side = (i - 1) * 4; return { c: [s[0] - fx * 5 + fz * side, s[1] + 2.2 + i, s[2] - fz * 5 - fx * side], t: [q.x, (q.top ?? s[1]) - 0.5, q.z] }; });
  }
  const anchors = [...(M.zones || []).map(z => z.pos), ...Object.values(M.flagBase || {}), ...(M.spawns?.red || []).slice(0, 3).map(p => [p[0], 0, p[2] ?? p[1]]), ...(M.spawns?.blue || []).slice(0, 3).map(p => [p[0], 0, p[2] ?? p[1]]), [0, 0, 0]];
  const all = [];
  for (const a of anchors) for (let k = 0; k < 16; k++) for (const d of [10, 15, 21]) {
    const ang = k / 16 * Math.PI * 2, x = a[0] + Math.cos(ang) * d, z = a[2] + Math.sin(ang) * d;
    if (Math.abs(x) > M.arena - 3 || Math.abs(z) > M.arena - 3 || !standable(M, x, z)) continue;
    const fy = floorAt(M, x, z); if (fy > 1.6) continue;
    const y = fy + 1.7; // altura do olho
    const tgt = [a[0], Math.max(fy + 1.5, floorAt(M, a[0], a[2]) + 1.5), a[2]];
    if (!hasLOS(M, [x, y, z], tgt)) continue;
    const yaw = Math.atan2(tgt[0] - x, tgt[2] - z);
    let open = 0, near = 0;
    for (let f = -7; f <= 7; f++) {
      const q = yaw + f * 0.12, r = raycast(M, [x, y, z], [Math.sin(q), -0.01, Math.cos(q)], 70).dist;
      open += Math.min(r, 45);
      for (const up of [-0.12, 0.3, 0.65]) if (raycast(M, [x, y, z], [Math.sin(q) * Math.cos(up), Math.sin(up), Math.cos(q) * Math.cos(up)], 7).dist < 7 - 1e-3) near++; // nada colado na lente
    }
    if (near) continue;
    const fx = Math.sin(yaw), fz = Math.cos(yaw), kinds = new Set(); let seen = 0;
    for (const b of M.boxes) { if (['tier', 'roof', 'step', 'wall'].includes(b.kind)) continue; const bx = (b.min[0] + b.max[0]) / 2 - x, bz = (b.min[2] + b.max[2]) / 2 - z, along = bx * fx + bz * fz; if (along < 6 || along > 55) continue; if (Math.abs(bx * fz - bz * fx) > along * 0.6) continue; seen++; kinds.add(b.kind); }
    all.push({ score: Math.min(seen, 30) + kinds.size * 3 + open / 18, c: [x, y, z], t: tgt, yaw });
  }
  all.sort((p, q) => q.score - p.score);
  const out = [];
  for (const v of all) { if (out.every(o => Math.hypot(o.c[0] - v.c[0], o.c[2] - v.c[2]) > 14 && Math.abs(Math.atan2(Math.sin(o.yaw - v.yaw), Math.cos(o.yaw - v.yaw))) > 0.5)) out.push(v); if (out.length >= TAKES * (NATAL ? 2 : 1)) break; }
  return NATAL && out.length > TAKES ? out.slice(TAKES) : out; // Natal: as 3 vistas seguintes (angulos novos)
}

const list = process.argv[2] ? process.argv[2].split(',') : MAP_IDS // 26/11: todos (o Expresso tambem);
fs.mkdirSync(D + '/load', { recursive: true });
const idxF = D + '/load/index.json', idx = fs.existsSync(idxF) ? JSON.parse(fs.readFileSync(idxF, 'utf8')) : {};
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
try {
  for (const id of list) {
    const M = getMap(id), V = views(M);
    if (!V.length) { console.log(id, 'SEM PONTO'); continue; }
    const s = (a) => a.map(n => n.toFixed(2)).join(',');
    let n = 0;
    for (const v of V) {
      await p.goto(`http://localhost:5197/tools/mapa.html?m=${id}&c=${s(v.c)}&t=${s(v.t)}&w=7&film=1&tm=${(Math.random() * 90 + 3).toFixed(1)}&fov=90${id === 'tinteiro' ? '&b=4' : ''}${NAT}`);
      await p.waitForFunction(() => document.title === 'pronto', null, { timeout: 180000 });
      const f = `${D}/load/${id}_${n}.jpg`;
      await p.screenshot({ path: f, type: 'jpeg', quality: 90 }); // 26/11: alta (1920x1080, 90)
      console.log(id, n, 'camera', s(v.c), 'alvo', s(v.t), Math.round(fs.statSync(f).size / 1024) + ' KB');
      n++;
    }
    idx[id] = n;
    fs.writeFileSync(idxF, JSON.stringify(idx));
  }
} finally { await b.close(); }
