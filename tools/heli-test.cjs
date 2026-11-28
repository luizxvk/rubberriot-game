const { chromium } = require('D:/Desktop/fokusstudios/template-magazine/node_modules/playwright');
const SHOTS = 'C:/Users/luizg/AppData/Local/Temp/claude/af3b12ad67a29318/dca34b98-914d-4337-9ccc-6690c5ebc745/scratchpad/heli-shots/';
const log = (...a) => console.log(...a);
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9334'); const ctx = b.contexts()[0];
  const p = ctx.pages()[0] || await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push('PAGEERROR ' + e.message.slice(0, 300))); p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 300)); });
  try {
    await p.setViewportSize({ width: 1280, height: 720 });
    await p.goto('http://localhost:5197/?semconta'); await p.waitForFunction(() => window.__solo && window.__G?.fx && __A.arsenalLoaded?.(), null, { timeout: 120000 });
    await p.evaluate(async () => (await import('/src/newspop.js')).closeNews());
    await p.waitForTimeout(8000);
    await p.evaluate(() => { __G.progMid = []; window.__solo({ mode: 'ffa', map: 'vila', bots: 5, difficulty: 'easy', lobby: false, limit: 0 }); });
    await p.waitForFunction(() => __G.state === 'game' && __G.world !== null, null, { timeout: 120000 });
    await p.evaluate(() => { window.__np ||= setInterval(() => { __G.paused = false; const e = document.getElementById('pause'); if (e) e.hidden = true; }, 30); });
    await p.waitForFunction(() => !__G.intro && !(__G.snap?.freeze > 0), null, { timeout: 30000 }).catch(() => {});
    await p.waitForTimeout(3000);
    await p.evaluate(() => { __G.progMid = []; window.__wrecksSeen = 0; window.__evs = []; });
    // desenhos sem heli
    const calls = () => p.evaluate(async () => { let s = 0; for (let i = 0; i < 20; i++) { await new Promise(r => requestAnimationFrame(r)); s += __R.info.render.calls; } return s / 20; });
    const c0 = await calls(); log('1) render.calls SEM heli:', c0);
    // chama heli
    const r1 = await p.evaluate(() => { const C = __G.net.core, me = C.players.get(__G.myId); me.hp = 9999; C.streakGap = 0; me.ready = ['heli']; C.useStreak(me, 'heli'); const b = C.blimps.find(x => x.kind === 'heli'); return { has: !!b, id: b?.id, hp: b?.hp, t: b?.t, pos: b?.pos }; });
    log('1) heli criado:', JSON.stringify(r1));
    await p.waitForTimeout(1500);
    const r2 = await p.evaluate(() => { const C = __G.net.core; const sn = (__G.snap?.blimps || []).find(x => x.k === 'heli'); const m = [...(__G.blimpMeshes?.values?.() || Object.values(__G.blimpMeshes || {}))]; const mh = m.find(x => x?.userData?.heli); return { snap: sn || null, meshes: m.length, meshHeli: !!mh, rotor: mh ? (mh.userData.heli.rotor ? 'nao-nulo' : 'NULO (desenho reserva)') : 'sem malha' }; });
    log('   progMid apos criar:', JSON.stringify(await p.evaluate(() => __G.progMid))); log('1) snapshot/malha:', JSON.stringify(r2));
    // bots hp
    const hp0 = await p.evaluate(() => [...__G.net.core.players.values()].filter(o => o.bot).map(o => o.hp));
    const samples = [];
    for (let i = 0; i < 8; i++) {
      samples.push(await p.evaluate(() => { const C = __G.net.core, b = C.blimps.find(x => x.kind === 'heli'); const mh = [...(__G.blimpMeshes?.values?.() || Object.values(__G.blimpMeshes || {}))].find(x => x?.userData?.heli); return b ? { pos: b.pos.map(v => +v.toFixed(1)), t: +b.t.toFixed(1), rot: mh?.userData.heli.rotor ? +mh.userData.heli.rotor.rotation.y.toFixed(2) : null, kills: [...C.players.values()].filter(o => o.bot && !o.alive).length, hps: [...C.players.values()].filter(o => o.bot).map(o => Math.round(o.hp)).join(',') } : null; }));
      if (i === 2) { await p.evaluate(() => { const C = __G.net.core, b = C.blimps.find(x => x.kind === 'heli'), P = __G.player; if (!b || !P) return; const me = C.players.get(__G.myId); const dx = b.pos[0] - me.pos[0], dz = b.pos[2] - me.pos[2], dy = b.pos[1] - (me.pos[1] + 1.5); P.yaw = Math.atan2(-dx, -dz); P.pitch = Math.atan2(dy, Math.hypot(dx, dz)); }); await p.waitForTimeout(300); await p.screenshot({ path: SHOTS + 'heli-ar.png' }); }
      await p.waitForTimeout(1000);
    }
    log('1) amostras 1/s:'); samples.forEach(s => log('   ', JSON.stringify(s)));
    log('1) hp bots antes:', hp0.join(','));
    const c1 = await calls(); log('2) render.calls COM heli:', c1, ' diferenca:', (c1 - c0).toFixed(1));
    // derrubar: bot atirando
    const r3 = await p.evaluate(() => {
      const C = __G.net.core, me = C.players.get(__G.myId), b = C.blimps.find(x => x.kind === 'heli'); if (!b) return { err: 'sem heli' };
      const bot = [...C.players.values()].find(o => o.bot && o.alive); const out = { bot: !!bot, wpn: bot?.wpn, owner: b.owner };
      C.__ev = []; const oe = C.event.bind(C); C.event = e => { (window.__evs ||= []).push(e); return oe(e); };
      // tenta como bot (inimigo do dono): teleporta o bot perto, mesmo y baixo, e manda tiros
      let sent = 0;
      for (let i = 0; i < 40 && C.blimps.includes(b); i++) { bot.budget = 9999; bot.alive = true; bot.down = 0; bot.pos = [b.pos[0] + 8, 0.2, b.pos[2]]; C.handle(bot.id, { t: 'hitBlimp', id: b.id, dmg: 200, wpn: bot.wpn }); sent++; }
      out.sent = sent; out.hpRest = b.hp; out.sumiu = !C.blimps.includes(b);
      if (!out.sumiu) { b.hp = 1; C.handle(bot.id, { t: 'hitBlimp', id: b.id, dmg: 200, wpn: bot.wpn }); out.sumiu2 = !C.blimps.includes(b); out.nota = 'caminho alternativo hp=1'; }
      return out;
    });
    log('3) derrubar:', JSON.stringify(r3));
    await p.waitForTimeout(250);
    await p.screenshot({ path: SHOTS + 'heli-caindo.png' });
    const w = [];
    for (let i = 0; i < 10; i++) { w.push(await p.evaluate(() => ({ wr: (__G.wrecks || []).length, heli: (__G.wrecks || []).filter(x => x.heli).length, flags: (__G.wrecks || []).map(x => Object.keys(x).filter(k => /heli|leave/.test(k) && x[k]).join('+')).join('|') }))); await p.waitForTimeout(800); }
    log('3) wrecks a cada 0,8 s:', JSON.stringify(w));
    log('3) eventos:', JSON.stringify(await p.evaluate(() => (window.__evs || []).filter(e => e.k === 'blimpDown'))));
    log('3) HUD:', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /helic|heli/i.test(e.textContent)).map(e => e.id + '/' + e.className + ':' + e.textContent.trim().slice(0, 80)).slice(0, 5)))); log('   progMid apos derrubar:', JSON.stringify(await p.evaluate(() => __G.progMid)));
    // tempo acabando
    const r4 = await p.evaluate(async () => { const C = __G.net.core, me = C.players.get(__G.myId); C.streakGap = 0; me.hp = 9999; me.ready = ['heli']; C.useStreak(me, 'heli'); await new Promise(r => setTimeout(r, 1500)); const b = C.blimps.find(x => x.kind === 'heli'); if (!b) return { err: 'sem heli 2' }; b.t = 0.1; return { ok: true }; });
    log('4) segundo heli:', JSON.stringify(r4));
    const w2 = []; for (let i = 0; i < 8; i++) { await p.waitForTimeout(700); w2.push(await p.evaluate(() => ({ blimps: __G.net.core.blimps.length, wr: (__G.wrecks || []).length, leave: (__G.wrecks || []).filter(x => x.leave).length }))); }
    log('4) a cada 0,7 s:', JSON.stringify(w2));
    log('5) progMid:', JSON.stringify(await p.evaluate(() => __G.progMid)));
    log('erros:', JSON.stringify(errs.filter(e => !/pointer lock/i.test(e))));
  } catch (e) { log('FALHA', e.message, e.stack?.split('\n')[1]); log('erros:', JSON.stringify(errs)); }
  finally { try { await p.evaluate(() => clearInterval(window.__np)); } catch { } try { await p.goto('about:blank'); } catch { } await b.close().catch(() => { }); process.exit(0); }
})();
