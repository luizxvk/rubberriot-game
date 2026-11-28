// Galinheiro (27/11, pedido dele: "luzes leves e nevoas, bem suspense, seguindo os graficos do jogo"): clima do Estudio
// Tinteiro visto de cima. So aparece no Galinheiro. Tudo estatico ou com uniform/offset (nenhum shader novo, materiais iguais
// aos ja aquecidos): nevoa rasteira em 2 camadas que andam devagar, pocas de luz fria e quente piscando de leve (lampada velha)
// e poeira flutuando. 4 chamadas de desenho no total.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { standable, floorAt } from '../shared/nav.js';

function noiseTex() {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, S, S);
  let s = 11; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  for (let k = 0; k < 70; k++) { // bolhas macias (tileia: desenha nas 9 copias)
    const x = r() * S, y = r() * S, R = 18 + r() * 46, a = 0.05 + r() * 0.1;
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, R); gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x + ox - R, y + oy - R, R * 2, R * 2); }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function glowTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function makeGalFX(M) {
  const G = new THREE.Group(); G.name = 'galinheiroFX';
  const half = (M.studio || M.arena) + 2, glow = glowTex(), nz = noiseTex();
  // nevoa rasteira: 2 camadas (0,35 e 0,8 m), cada uma anda pra um lado
  const mist = [];
  for (const [y, op, rep] of [[0.35, 0.22, 3], [0.8, 0.13, 2]]) {
    const t = nz.clone(); t.needsUpdate = true; t.repeat.set(rep, rep);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, half * 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, color: 0x9fb3c4, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.position.y = y; m.renderOrder = 2; m.raycast = () => {}; m.frustumCulled = false; G.add(m); mist.push(t);
  }
  // pocas de luz: frias (verde-agua) e quentes (ambar), sorteadas no chao do estudio (lugar de pisar)
  let s = 5; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const cold = [], warm = [];
  for (let k = 0; k < 200 && cold.length + warm.length < 14; k++) {
    const x = (r() * 2 - 1) * (half - 4), z = (r() * 2 - 1) * (half - 4);
    if (!standable(M, x, z) || [...cold, ...warm].some(p => Math.hypot(p[0] - x, p[1] - z) < 9)) continue;
    (k % 3 ? cold : warm).push([x, z, 3 + r() * 2.5, floorAt(M, x, z)]);
  }
  const pools = [];
  for (const [list, col, op] of [[cold, 0x5fc8c0, 0.32], [warm, 0xffb060, 0.38]]) {
    if (!list.length) continue;
    const geo = mergeGeometries(list.map(([x, z, R, y]) => new THREE.CircleGeometry(R, 24).rotateX(-Math.PI / 2).translate(x, y + 0.05, z)));
    const mat = new THREE.MeshBasicMaterial({ map: glow, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    const m = new THREE.Mesh(geo, mat); m.renderOrder = 1; m.raycast = () => {}; m.frustumCulled = false; G.add(m); pools.push([mat, op]);
  }
  // poeira no ar (pontos que sobem e descem devagar no proprio lugar)
  const N = 220, pos = new Float32Array(N * 3), base = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { base[i * 3] = (r() * 2 - 1) * half; base[i * 3 + 1] = 0.4 + r() * 3.2; base[i * 3 + 2] = (r() * 2 - 1) * half; }
  pos.set(base); const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ map: glow, color: 0xd8e4ee, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
  dust.frustumCulled = false; dust.raycast = () => {}; G.add(dust);
  let dustT = 0;
  return {
    group: G,
    update(t, dt) {
      mist[0].offset.set(t * 0.006, t * 0.003); if (mist[1]) mist[1].offset.set(-t * 0.004, t * 0.005);
      pools.forEach(([m, op], i) => { const f = Math.sin(t * (3.1 + i)) * 0.5 + Math.sin(t * (7.3 + i * 2)) * 0.5; m.opacity = op * (0.82 + 0.18 * f) * (Math.sin(t * 0.7 + i) > 0.97 ? 0.4 : 1); }); // pisca de leve (lampada velha)
      if ((dustT += dt) > 1 / 30) { dustT = 0; for (let i = 0; i < N; i++) { pos[i * 3] = base[i * 3] + Math.sin(t * 0.3 + i) * 0.4; pos[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 0.5 + i * 1.7) * 0.25; } pg.attributes.position.needsUpdate = true; }
    },
    dispose() { G.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }); glow.dispose(); nz.dispose(); },
  };
}
