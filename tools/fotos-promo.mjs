// Fotos de DIVULGACAO (27/11, pedido dele: post no X anunciando o Natal de 30/11). Mesmo motor do tools/mapa.html, em 1920x1080,
// com Natal, Ultra, sombra do sol gravada e o filme do jogo. Tenta varios angulos altos (cinematograficos) por mapa, so onde a camera
// fica livre de parede, e grava todos pra escolher. Uso, com o dev no ar em 5197:
//   node tools/fotos-promo.mjs paodemel,fabrica,estaleiro [pasta]   -> promo/<pasta>/<mapa>_<n>.jpg
import { createRequire } from 'module';
import fs from 'fs';
import { getMap, raycast, hasLOS } from '../shared/map.js';
import { standable, floorAt } from '../shared/nav.js';
const require = createRequire('file:///D:/Desktop/fokusstudios/template-magazine/package.json');
const { chromium } = require('playwright');

const list = (process.argv[2] || 'paodemel,fabrica,estaleiro').split(','), OUT = 'promo/' + (process.argv[3] || 'natal-30-11'), NOITE = process.env.NOITE === '1'; // NOITE=1: postes, fachos de luz e janelas acesas
// angulos escolhidos a mao (mapa: [camera, alvo]); os automaticos entram depois
const HAND = { paodemel: [[[-15, 2.2, -17], [0, 4.5, 0]], [[14, 6, 18], [0, 3, 0]]] };
function views(M, n = 4) {
  const out = [], A = M.arena, ctr = [0, Math.max(1.5, floorAt(M, 0, 0) + 1.5), 0];
  for (let k = 0; k < 16 && out.length < n * 3; k++) for (const d of [0.55, 0.75]) for (const h of [4.5, 7]) {
    const ang = k / 16 * Math.PI * 2 + 0.2, x = Math.cos(ang) * A * d, z = Math.sin(ang) * A * d;
    if (!standable(M, x, z)) continue;
    const y = floorAt(M, x, z) + h, c = [x, y, z];
    if (!hasLOS(M, c, ctr)) continue;
    let near = 0, open = 0; const yaw = Math.atan2(-x, -z);
    for (let f = -4; f <= 4; f++) { const q = yaw + f * 0.15, r = raycast(M, c, [Math.sin(q), -0.12, Math.cos(q)], 80).dist; open += Math.min(r, 60); if (r < 6) near++; }
    if (near) continue;
    out.push({ c, t: ctr, score: open });
  }
  out.sort((a, b) => b.score - a.score);
  const pick = []; for (const v of out) if (pick.every(p => Math.hypot(p.c[0] - v.c[0], p.c[2] - v.c[2]) > A * 0.5)) { pick.push(v); if (pick.length >= n) break; }
  return pick;
}
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--mute-audio'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const s = (a) => a.map(n => n.toFixed(2)).join(',');
for (const id of list) {
  const M = getMap(id), V = [...(HAND[id] || []).map(([c, t]) => ({ c, t })), ...views(M)];
  let i = 0;
  for (const v of V) {
    await p.goto(`http://localhost:5197/tools/mapa.html?m=${id}&c=${s(v.c)}&t=${s(v.t)}&w=9&film=1&natal=1&ultra=1&sombra=1${NOITE ? '&noite=1' : ''}&fov=62&tm=${(Math.random() * 90 + 3).toFixed(1)}`);
    await p.waitForFunction(() => document.title === 'pronto', null, { timeout: 150000 });
    const f = `${OUT}/${id}_${i++}${NOITE ? '_noite' : ''}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 92 });
    console.log(f, 'camera', s(v.c), 'alvo', s(v.t));
  }
}
await b.close();
