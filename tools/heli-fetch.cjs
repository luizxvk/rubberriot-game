const { chromium } = require('D:/Desktop/fokusstudios/template-magazine/node_modules/playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9334'); const ctx = b.contexts()[0]; const p = ctx.pages()[0] || await ctx.newPage();
  try {
    await p.goto('http://localhost:5197/?semconta'); await p.waitForTimeout(3000);
    console.log(await p.evaluate(() => fetch('/models/src/helicoptero.glb').then(async r => r.status + ' ' + r.headers.get('content-type') + ' len=' + r.headers.get('content-length') + ' ' + (await r.clone().text()).slice(0, 20))));
    console.log(await p.evaluate(() => fetch('/models/src/aa12.glb').then(r => r.status + ' ' + r.headers.get('content-type'))));
  } finally { await p.goto('about:blank').catch(() => {}); await b.close().catch(() => {}); process.exit(0); }
})();
