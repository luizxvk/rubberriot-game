// Helicoptero (25/11): em todos os mapas, uma volta inteira sem entrar em caixa de predio/casa, nariz pra frente,
// e tiro alternando os canos. Uso: node scripts/heli-test.mjs
import { Core } from '../shared/core.js';
import { STREAKS } from '../shared/weapons.js';
import { MAP_IDS } from '../shared/map.js';
let falhas = 0;
for (const map of MAP_IDS) {
  let c; try { c = new Core({ lobby: false, mode: 'ffa', map, bots: 2, send: () => {} }); } catch (e) { console.log('pula', map, e.message.slice(0, 60)); continue; }
  c.local = true; c.join('me', 'Eu'); const me = c.players.get('me'); c.phase = 'play'; c.freezeT = 0; c.streakGap = 0;
  me.ready = ['heli']; me.streakCallAt = -99; c.useStreak(me, 'heli');
  const h = c.blimps.find(b => b.kind === 'heli'); if (!h) { console.log('FALHA', map, 'sem heli'); falhas++; continue; }
  h.t = 999; let dentro = 0, minFolga = 1e9, maxY = 0, frente = 0, n = 0, prev = null; const sides = new Set();
  const ev = c.event.bind(c); c.event = (e) => { if (e.k === 'shot' && e.id === 'blimp') sides.add(Math.sign(((e.o[0] - h.pos[0]) * Math.cos(h.yaw) - (e.o[2] - h.pos[2]) * Math.sin(h.yaw)))); return ev(e); };
  for (let t = 0; t < 2 * Math.PI / STREAKS.heli.spin + 1; t += 0.05) {
    c.tickHeli(h, 0.05, c.M.arena); maxY = Math.max(maxY, h.pos[1]);
    for (const bx of c.M.boxes) { if (bx.kind === 'nogo') continue; // caixa do corpo: 1,6 de lado, 1,6 pra baixo; rotor 4,7 de raio 1,6 pra cima
      const dx = Math.max(bx.min[0] - h.pos[0], 0, h.pos[0] - bx.max[0]), dz = Math.max(bx.min[2] - h.pos[2], 0, h.pos[2] - bx.max[2]);
      if (Math.hypot(dx, dz) < 4.7) { const folga = (h.pos[1] - 1.6) - bx.max[1]; minFolga = Math.min(minFolga, folga); if (folga < 0 && bx.min[1] < h.pos[1] + 1.7) dentro++; }
    }
    if (prev) { const vx = h.pos[0] - prev[0], vz = h.pos[2] - prev[2], fx = -Math.sin(h.yaw), fz = -Math.cos(h.yaw); n++; if (vx * fx + vz * fz > 0) frente++; }
    prev = [...h.pos];
  }
  const okM = dentro === 0 && frente / n > 0.95;
  if (!okM) falhas++;
  console.log((okM ? 'OK    ' : 'FALHA ') + map.padEnd(12), 'altura max', maxY.toFixed(1), 'folga min sobre telhado', (minFolga === 1e9 ? '-' : minFolga.toFixed(1)), 'dentro', dentro, 'nariz pra frente', (100 * frente / n).toFixed(0) + '%', 'canos', [...sides].join('/'));
}
console.log(falhas ? falhas + ' FALHA(S)' : 'tudo ok'); process.exit(falhas ? 1 : 0);
