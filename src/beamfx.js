// Feixe de laser continuo (27/11, pedido dele: "o kit automatico do Quarteto deve sair bala continua de laser, um feixe
// brilhante"). Kit Carga de Laser (st.beam): enquanto o gatilho esta apertado, um feixe sai da boca do cano ate onde a mira
// bate, com nucleo branco e brilho da cor do laser que pulsa. O dano continua pelos tiros normais (servidor).
// 2 malhas, 1 material aditivo cada, criadas uma vez e aquecidas antes da partida (beamWarm): 0 shader novo na partida.
import * as THREE from 'three';

const COLOR = 0xb44dff; // violeta da Carga de Laser
let B = null;
function make() {
  const geo = new THREE.CylinderGeometry(1, 1, 1, 8, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5); // comprimento em z (0..1)
  const mk = (color, op) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false });
  const glow = new THREE.Mesh(geo, mk(COLOR, 0.55)), core = new THREE.Mesh(geo, mk(0xffffff, 0.95));
  const g = new THREE.Group(); g.add(glow, core); g.visible = false; g.renderOrder = 5;
  for (const m of [glow, core]) { m.frustumCulled = false; m.renderOrder = 5; m.raycast = () => {}; }
  return (B = { g, glow, core, t: 0 });
}
export function beamGroup() { return (B || make()).g; }
// liga o feixe neste quadro entre 'from' e 'to' (Vector3 do mundo)
const tmp = new THREE.Vector3();
export function beamShow(from, to, dt, color = COLOR) {
  const b = B || make(); b.t += dt;
  const L = Math.max(0.05, tmp.copy(to).sub(from).length());
  b.g.position.copy(from); b.g.lookAt(to);
  const pulse = 1 + Math.sin(b.t * 48) * 0.18 + Math.sin(b.t * 17) * 0.1;
  b.glow.scale.set(0.045 * pulse, 0.045 * pulse, L); b.core.scale.set(0.013, 0.013, L);
  b.glow.material.color.setHex(color); b.glow.material.opacity = 0.45 + 0.15 * pulse;
  b.g.visible = true;
}
export function beamHide() { if (B) B.g.visible = false; }
