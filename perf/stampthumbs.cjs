// Gera public/stamps/<id>.png (miniaturas das estampas e pinturas de destaque) a partir do proprio shader do jogo.
// Rodar com o dev server (5197) e o Chrome headless (CDP 9334) abertos: node perf/stampthumbs.cjs
// 28/11: a tela Pintura travava desenhando as 54 miniaturas na hora (shader enorme + 54 toDataURL); agora sao arquivos.
const fs = require('fs'), path = require('path');
const { chromium } = require('D:/Desktop/fokusstudios/template-magazine/node_modules/playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9334'); const p = b.contexts()[0].pages()[0] || await b.contexts()[0].newPage();
  try {
    await p.goto('http://localhost:5197/?semconta'); await p.waitForFunction(() => window.__G?.fx, null, { timeout: 120000 });
    const all = await p.evaluate(async () => { const m = await import('/src/stamps.js'); return m.STAMPS.map(s => [s.id, m.stampThumbLive(s.id)]); });
    const dir = path.join(__dirname, '..', 'public', 'stamps'); fs.mkdirSync(dir, { recursive: true });
    for (const [id, url] of all) fs.writeFileSync(path.join(dir, id + '.png'), Buffer.from(url.split(',')[1], 'base64'));
    console.log('miniaturas', all.length);
  } finally { process.exit(0); }
})();
