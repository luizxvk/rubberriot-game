// Sombra redonda (Q2, pedido dele 27/11: "estilo GBA"): disco escuro de borda firme embaixo de boneco, item e caixote.
// Uma malha so (instanciada, ate 96) = 1 chamada de desenho; 1 programa, aquecido junto com o mapa. O chao vem da foto de
// altura gravada no carregamento (comictex groundAt): pulando, a sombra fica no chao e encolhe/clareia com a altura.
import * as THREE from 'three';
import { groundAt } from './comictex.js';

const MAX = 96;
let mesh = null;
const m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2), v = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();

function make() {
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    vertexShader: '#include <common>\nvarying vec2 vUv;\nvarying float vA;\nvoid main() {\nvUv = uv;\n#ifdef USE_INSTANCING_COLOR\nvA = instanceColor.r;\n#else\nvA = 1.0;\n#endif\n#include <begin_vertex>\n#include <project_vertex>\n}',
    fragmentShader: 'varying vec2 vUv;\nvarying float vA;\nvoid main() { float r = length(vUv - 0.5) * 2.0; float a = (1.0 - smoothstep(0.78, 1.0, r)) * (0.34 + 0.12 * step(r, 0.6)) * vA; if (a < 0.004) discard; gl_FragColor = vec4(0.05, 0.04, 0.06, a); }',
  });
  mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, MAX);
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3).fill(1), 3);
  mesh.frustumCulled = false; mesh.count = 0; mesh.renderOrder = 1; mesh.name = 'blobShadows';
  return mesh;
}
export function blobMesh(scene) { if (!mesh) make(); if (mesh.parent !== scene) scene.add(mesh); return mesh; }

// lista: [x, y (pe), z, raio, chao fixo?]. chao fixo (item no pedestal) = usa o y direto
let n = 0;
export function blobBegin() { n = 0; }
export function blobAdd(x, y, z, r, fixed) {
  if (!mesh || n >= MAX) return;
  let gy = y;
  if (!fixed) { const h = groundAt(x, z); if (h != null && h <= y + 0.25) gy = Math.max(h, y - 30); } // h acima do pe = teto em cima: fica no pe
  const dy = Math.max(0, y - gy), k = Math.max(0, 1 - dy / 6); if (k <= 0) return;
  const d = r * 2 * (0.55 + 0.45 * k);
  m4.compose(v.set(x, gy + 0.03, z), q, s.set(d, d, 1)); mesh.setMatrixAt(n, m4); mesh.setColorAt(n, c.setRGB(k, k, k)); n++;
}
export function blobEnd() { if (!mesh) return; mesh.count = n; if (n) { mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; } }
export function blobClear() { if (mesh) mesh.count = 0; }
