// Lista de assets pro mapa de teste do desenvolvedor (27/11, pedido dele: "mapa teste contendo todos os assets").
// Rodar quando entrar asset novo:  node tools/dev-assets.mjs   -> src/devassets.json
import fs from 'node:fs';
const SRC = 'public/models/src';
const glbs = (d) => fs.readdirSync(d).filter(f => f.endsWith('.glb')).sort();
const all = glbs(SRC);
const out = {
  luz: all.filter(f => f.startsWith('luz_')).map(f => 'models/src/' + f),
  props: all.filter(f => !f.startsWith('luz_') && !f.startsWith('charm_')).map(f => 'models/src/' + f),
  armas: glbs(SRC + '/tt_ready').map(f => 'models/src/tt_ready/' + f),
  chaveiros: all.filter(f => f.startsWith('charm_')).map(f => 'models/src/' + f),
};
fs.writeFileSync('src/devassets.json', JSON.stringify(out, null, 1));
console.log(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length])));
