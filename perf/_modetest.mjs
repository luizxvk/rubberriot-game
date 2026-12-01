// 28/11: trocar de modo no lobby tira os viloes do PvE; Preto no Branco -> modo normal volta a vida pra 100
import { Core } from '../shared/core.js';
const out = (...a) => console.log(...a);
const c = new Core({ mode: 'galinheiro', map: 'auto', bots: 3, difficulty: 1, lobby: true, send: () => {} });
c.join('h1', 'Humano');
c.configure({ mode: 'galinheiro', map: 'auto', bots: 3 }); c.reset(); c.phase = 'play';
for (let i = 0; i < 2400 && !mobsN(); i++) c.tick(0.05);
function mobsN() { return [...c.players.values()].filter(p => p.mob).length; }
const mobs = () => [...c.players.values()].filter(p => p.mob).length;
out('galinheiro: bor', !!c.bor, 'viloes', mobs());
c.phase = 'lobby';
c.configure({ mode: 'gungame', map: 'auto', bots: 3 });
out('gungame (lobby): bor', !!c.bor, 'viloes', mobs(), 'modo', c.mode);
// Preto no Branco
const hc = 'pnb';
c.configure({ mode: hc, map: 'auto', bots: 3 }); c.reset();
const h = c.players.get('h1'); out(hc + ': hc', c.hc, 'vida', h.hp, 'max', h.maxHp);
c.phase = 'lobby'; c.configure({ mode: 'tdm', map: 'auto', bots: 3 }); c.reset();
out('tdm depois do PnB: hc', c.hc, 'vida', c.players.get('h1').hp, 'max', c.players.get('h1').maxHp);
c.configure({ mode: 'ffa', map: 'auto', bots: 3 }); c.reset();
out('ffa: vida', c.players.get('h1').hp);
