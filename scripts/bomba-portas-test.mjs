// I14 (26/11): bomba em qualquer porta lateral do vagao de saque. Uso: node scripts/bomba-portas-test.mjs
import { Core } from '../shared/core.js';
import { carDoors, blownDoors, trainBoxesFor, TR } from '../shared/heist.js';
const c = new Core({ lobby: false, mode: 'trem', map: 'expresso', bots: 0, send: () => {} });
c.local = true; c.join('me', 'Eu'); c.phase = 'play'; c.freezeT = 0;
const H = c.heist, me = c.players.get('me'); me.team = H.atk; me.alive = true;
const doors = carDoors(c.M, 'lux'), D = doors.find(o => o.sgn > 0) || doors[0], di = doors.indexOf(D);
H.tr.st = TR.open; for (const b of H.bags) if (b.src === 'lux') b.state = 'vault';
me.pos = [D.site[0], D.site[1], D.site[2]]; me.using = true;
const before = trainBoxesFor(c.M, H).length;
for (let t = 0; t < 40 && H.cars.lux.st !== 2; t += 0.1) { me.pos = [D.site[0], D.site[1], D.site[2]]; me.hp = 999; c.tick ? c.tick(0.1) : c.update(0.1); H.tr.st = TR.open; }
const bd = blownDoors(c.M, H);
console.log('porta escolhida', di, 'de', doors.length, '| estado', H.cars.lux.st, 'd', H.cars.lux.d, '| explodiu a certa:', bd.has(D.d), '| caixas antes/depois', before, trainBoxesFor(c.M, H).length);
const snap = JSON.stringify(c.snapshot ? c.snapshot('me') : {}); console.log('snapshot tem porta:', /"cars":\[\[[^\]]*\]/.test(snap) ? snap.match(/"cars":\[\[[^\]]*\]/)[0] : 'nao achei');
