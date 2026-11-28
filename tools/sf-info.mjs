// Info e download de modelos do Sketchfab (25/11): node tools/sf-info.mjs info|get
// Le SKETCHFAB_API_TOKEN do .env.api-keys da raiz. get baixa o glb em public/models/src/tt/<arquivo>.glb
import fs from 'fs';
const env = fs.readFileSync('D:/Desktop/fokusstudios/.env.api-keys', 'utf8');
const TOKEN = (env.match(/^SKETCHFAB_API_TOKEN\s*=\s*"?([^"\r\n]+)/m) || [])[1];
if (!TOKEN) throw new Error('sem SKETCHFAB_API_TOKEN');
export const LIST = [
  ['b400ff1d61784eadb5a109fb9316c24c', 'vks.glb'], ['5c9c318d77cc41a38323006b7aa07b1b', 'cheytac_m200.glb'], ['5ae86655af5f4408b58ca50c28bae94d', 'xr86.glb'],
  ['6a49a720a5c44ce2acee91d094d6e03d', 'ksg.glb'], ['c95154ea2348443e9195250a6ad122cb', 'spas12.glb'], ['43930e0b791d4359b293891c700d42c3', 'alligator.glb'],
  ['a795adf5f8dd4a2294210d427cbb0e58', 'l115a3.glb'], ['f017de0b530b40bc8a8bbf70a3549685', 'vss.glb'], ['4a5ca4aabf97426ab5fc98dce7a21bbc', 'silicone_gun.glb'],
  ['6f98108a1fd546218fe45ac0d3f333e2', 'xm25.glb'], ['1f99819559d94b38a7430cd6b533cf82', 'crossbow.glb'], ['eed0c95de51b4895a48c5729582732cc', 'm134.glb'],
  ['fecd845923fb4106b2abca4a80f82491', 'rpd.glb'], ['5c3bc9aaaebd4145b1cafaace1c791ae', 'dp28.glb'], ['0d4aab1cd2dc4fd2866c2a96fb6b6fee', 'ultimax.glb'], ['6c528b9ea20047438fe0bcf0b5180b78', 'six12.glb'],
];
const H = { Authorization: 'Token ' + TOKEN };
const mode = process.argv[2] || 'info';
for (const [uid, file] of LIST) {
  const m = await (await fetch(`https://api.sketchfab.com/v3/models/${uid}`, { headers: H })).json();
  if (mode === 'info') { console.log(file.padEnd(18), '|', m.name, '|', m.user?.displayName || m.user?.username, '|', m.license?.label || m.license?.slug, '| faces', m.faceCount, '| dl', m.isDownloadable); continue; }
  const out = `public/models/src/tt/${file}`;
  if (fs.existsSync(out)) { console.log('ja tem', file); continue; }
  const d = await (await fetch(`https://api.sketchfab.com/v3/models/${uid}/download`, { headers: H })).json();
  const url = d.glb?.url; if (!url) { console.log('SEM GLB', file, JSON.stringify(d).slice(0, 120)); continue; }
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
  fs.writeFileSync(out, buf); console.log('baixou', file, Math.round(buf.length / 1024) + ' KB', '|', m.name, '|', m.user?.displayName);
}
