// Itens de visual modelados no Blender (27/11 b, Natal: tools/blender/natal_itens.py). O .glb vem em coordenadas da CABECA e sem
// textura (uma cor por peca): aqui vira uma geometria so com a cor no vertice. Carrega no menu (preloadLookGlb no boot), nunca no
// meio da partida; enquanto nao chegou, looks3d.js usa a forma simples de reserva.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const FILES = { 'hat:noel': 'look_hat_noel.glb', 'face:cachecol': 'look_face_cachecol.glb', 'map:arvore': 'natal_arvore.glb', 'map:bengala': 'natal_bengala.glb' }; // arvore: enfeite da Vila (N11)
const READY = new Map(), WAIT = new Map();
let started = false;

function toGeo(gl) {
  gl.scene.updateMatrixWorld(true);
  const parts = [], col = new THREE.Color();
  gl.scene.traverse(o => {
    if (!o.isMesh) return;
    let g = o.geometry.clone().applyMatrix4(o.matrixWorld); if (g.index) g = g.toNonIndexed();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    col.copy(o.material?.color || col.set(0xffffff));
    const n = g.attributes.position.count, c = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b; }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); parts.push(g);
  });
  return parts.length ? mergeGeometries(parts) : null;
}

export function preloadLookGlb() {
  if (started) return; started = true;
  const loader = new GLTFLoader();
  for (const [key, file] of Object.entries(FILES))
    loader.loadAsync(import.meta.env.BASE_URL + 'models/src/' + file).then(gl => { const g = toGeo(gl); if (g) { READY.set(key, g); for (const f of WAIT.get(key) || []) f(g); WAIT.delete(key); } }).catch(e => console.warn('visual', key, e));
}
// geometria pronta (compartilhada entre todos os bonecos) ou null se ainda nao chegou
export const lookGlb = (slot, id) => READY.get(slot + ':' + id) || null;
// chama f(geo) agora se ja chegou, ou quando chegar
export function onLookGlb(slot, id, f) { const k = slot + ':' + id, g = READY.get(k); if (g) f(g); else (WAIT.get(k) || WAIT.set(k, []).get(k)).push(f); }
// periodo de Natal (1/12 a 6/1, Brasilia); no vite dev, sempre
export function natalOn(now = Date.now()) { if (globalThis.__NATAL != null) return globalThis.__NATAL; /* pagina de foto decide */ if (import.meta.env.DEV) return true; const d = new Date(now - 3 * 3600 * 1000), m = d.getUTCMonth(); return m === 11 || (m === 0 && d.getUTCDate() <= 6); }
