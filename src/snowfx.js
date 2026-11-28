// Neve caindo DENTRO do mapa (27/11 b, correcao dele: "a neve deve vir do mapa e nao na HUD, e so nos mapas de neve").
// Liga pelo tema do mapa (THEME[x].snow em world.js) ou pelo horario Dinamico em dezembro (on(true)). Um Points so: cada floco
// anda no SHADER (queda + balanco pelo tempo) e da a volta numa caixa que segue a camera, entao a CPU nao mexe em nada por quadro
// (so 4 uniforms). Densidade = opcao de Efeitos (uDen: Baixo 35%, Medio 70%, Alto 100%), muda na hora. Metade sao bolinhas e metade ESTRELINHAS de 6 pontas (pedido dele 27/11), creme com aro de tinta, girando.
// Desligado = uniform uOn 0 (o objeto fica na cena: compila no aquecimento, nunca no meio da partida).
import * as THREE from 'three';

export function makeSnow(n = 1800, box = [46, 26, 46], on = true) {
  const pos = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos[i * 3] = Math.random(); pos[i * 3 + 1] = Math.random(); pos[i * 3 + 2] = Math.random(); seed[i] = Math.random(); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); // segue a camera: nunca sai do enquadramento
  const U = { uTime: { value: 0 }, uCenter: { value: new THREE.Vector3() }, uBox: { value: new THREE.Vector3(...box) }, uPx: { value: 1 }, uDen: { value: 1 }, uOn: { value: on ? 1 : 0 } };
  const m = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `uniform float uTime, uPx, uOn, uDen; uniform vec3 uCenter, uBox; attribute float seed; varying float vA, vS, vR;
      void main() {
        vec3 p = position * uBox;
        p.y -= uTime * (1.1 + seed * 1.3);                       // queda (1,1 a 2,4 m/s)
        p.x += sin(uTime * (0.5 + seed) + seed * 40.0) * 0.7;    // balanco torto, cada um no seu ritmo
        p.z += cos(uTime * (0.4 + seed * 0.8) + seed * 17.0) * 0.5;
        vec3 lo = uCenter - uBox * 0.5;
        vec3 w = lo + mod(p - lo, uBox);                          // da a volta na caixa em volta da camera
        vec4 mv = modelViewMatrix * vec4(w, 1.0);
        float d = -mv.z; vA = uOn * clamp(1.0 - d / (uBox.x * 0.5), 0.0, 1.0) * smoothstep(0.9, 2.2, d); // some de longe (sem estourar na borda da caixa) e colado na camera (27/11 (3): virava bola cinza gigante)
        vS = seed; vR = uTime * (seed - 0.5) * 1.6 + seed * 6.28;  // estrelinha gira devagar
        float star = step(0.5, seed);
        gl_PointSize = uOn * step(0.9, d) /* colado na camera: nem desenha (era o floco maior da tela) */ * step(fract(seed * 7.31), uDen) * /* densidade sem favorecer bolinha ou estrela */ (0.07 + seed * 0.07) * (1.0 + star * 0.9) * uPx / max(d, 0.5);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `varying float vA, vS, vR;
      void main() {
        if (vA < 0.01) discard;
        vec2 q = gl_PointCoord - 0.5; float r = length(q);
        float edge = 0.36, lim = 0.5;
        if (vS > 0.5) { float a = atan(q.y, q.x) + vR; float arm = pow(abs(cos(3.0 * a)), 5.0); edge = 0.1 + 0.3 * arm; lim = edge + 0.08; } // 6 pontas
        if (r > lim) discard;
        vec3 c = r > edge ? vec3(0.08, 0.07, 0.06) : vec3(0.98, 0.97, 0.95); // aro de tinta + miolo creme
        gl_FragColor = vec4(c, vA * 0.95);
      }`,
  });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.raycast = () => {}; pts.renderOrder = 2; pts.name = 'mapSnow';
  return {
    obj: pts,
    get on() { return U.uOn.value > 0; },
    set on(v) { U.uOn.value = v ? 1 : 0; },
    // t = relogio do jogo; camera = a que desenha; h = altura da tela em px (o floco tem tamanho de mundo)
    update(t, camera, h, den = 1) { U.uDen.value = den; U.uTime.value = t; U.uCenter.value.copy(camera.position); U.uPx.value = h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)); },
    dispose() { g.dispose(); m.dispose(); },
  };
}
