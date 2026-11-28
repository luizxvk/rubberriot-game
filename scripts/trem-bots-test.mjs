// I7 (26/11): bots no Roubo ao Trem, sem navegador. Uso: node scripts/trem-bots-test.mjs [mapas]
// Mede em ~4 min simulados: bombas plantadas/explodidas, saques pegos/entregues, bots travados (vivo e parado > 12 s) e cobertura
// (celulas de 4 m visitadas). O Expresso entra como referencia.
import { Core } from '../shared/core.js';
const maps = process.argv[2] ? process.argv[2].split(',') : ['expresso', 'patio', 'serra'];
for (const map of maps) {
  const ev = {}; const c = new Core({ lobby: false, mode: 'trem', map, bots: 8, difficulty: 'normal', send: (to, m) => { if (m?.t === 'ev' || m?.k) { const k = (m.k || m.t) + (m.act ? ':' + m.act : ''); ev[k] = (ev[k] || 0) + 1; } } });
  c.local = true;
  const ev0 = c.event.bind(c); c.event = (e) => { const k = e.k + (e.act ? ':' + e.act : ''); ev[k] = (ev[k] || 0) + 1; return ev0(e); };
  const cells = new Set(), last = new Map(); let stuck = 0, maxStuck = 0; const stuckAt = [];
  const dt = 0.05;
  for (let t = 0; t < 240; t += dt) {
    c.tick(dt);
    if (Math.round(t / dt) % 20 !== 0) continue; // a cada 1 s
    for (const p of c.players.values()) {
      if (!p.bot || !p.alive) { last.delete(p.id); continue; }
      cells.add(Math.floor(p.pos[0] / 4) + ',' + Math.floor(p.pos[2] / 4));
      const L = last.get(p.id);
      if (!L || Math.hypot(p.pos[0] - L.x, p.pos[2] - L.z) > 1) last.set(p.id, { x: p.pos[0], z: p.pos[2], t });
      else if (t - L.t > 12) { stuck++; maxStuck = Math.max(maxStuck, t - L.t); if (stuckAt.length < 6 && !stuckAt.some(s => Math.hypot(s[0] - L.x, s[1] - L.z) < 3)) stuckAt.push([+L.x.toFixed(1), +L.z.toFixed(1)]); last.set(p.id, { x: p.pos[0], z: p.pos[2], t }); }
    }
  }
  const k = (s) => ev[s] || 0;
  console.log(map.padEnd(9), 'bomba plantada', k('trBomb:plant'), 'explodiu', k('trBomb:boom'), 'desarmada', k('trBomb:defuse'), '| saque pego', k('heistBag:take'), 'entregue', k('heistBag:bank'), '| travados', stuck, 'pior', maxStuck.toFixed(0) + 's', JSON.stringify(stuckAt), '| celulas', cells.size, '| abates', k('kill'));
}
