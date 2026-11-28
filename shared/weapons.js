import { BM_VARIANTS } from './blackmarket.js';
// Arsenal da Vila Borracha. dmg por projetil; rate = segundos entre tiros.
export const WEAPONS = {
  pistol:  { name: 'Estalo',     slot: 1, dmg: 34, rate: 0.15, mag: 12, reserve: Infinity, reload: 1.0, spread: 0.012, auto: false, zoom: 1.25, kick: 0.035, range: 140, recoil: [[1, 0], [1, 0.2], [1, -0.2]] },
  smg:     { name: 'Matraca',    slot: 2, dmg: 21, rate: 0.068, mag: 32, reserve: 192, reload: 1.4, spread: 0.032, auto: true, zoom: 1.3, kick: 0.018, range: 140, recoil: [[1, 0.3], [0.9, -0.4], [1, 0.5], [0.8, -0.5], [1, 0.2], [0.9, -0.3]] },
  rifle:   { name: 'Trovão',     slot: 3, dmg: 34, rate: 0.1, mag: 30, reserve: 150, reload: 1.7, spread: 0.014, /* 04/11: mais preciso que a pistola de longe */ auto: true, zoom: 1.6, kick: 0.026, range: 300, recoil: [[1.2, 0], [1.1, 0.15], [1, 0.3], [0.9, 0.35], [0.8, 0.1], [0.8, -0.25], [0.8, -0.4], [0.7, -0.2]] },
  // Metralhadora (04/11, pedido dele: categoria nova): pente enorme, recarga longa, anda e mira mais devagar
  lmg:     { name: 'Metralhadora', slot: 8, dmg: 23 /* 04/11 (hotfix, pedido dele): era 31 */, moveK: 0.72, runK: 0.62, slideK: 0.6 /* so com ela na mao: anda, corre e escorrega bem mais devagar */, heat: { shots: 45, cool: 0.42, wait: 0.35, kick: 0.8 } /* 05/11 (pedido dele): 45 tiros seguidos superaquece e trava ate esfriar; o coice cresce com o calor */, rate: 0.085, mag: 100, reserve: 200, reload: 4.2, spread: 0.028, auto: true, zoom: 1.45, kick: 0.046 /* 05/11 (pedido dele): era 0,024 */, range: 240, recoil: [[1.1, 0.25], [1, -0.3], [1.1, 0.35], [0.9, -0.35], [1, 0.2], [0.9, -0.25]] },
  shotgun: { name: 'Bacamarte',  slot: 4, dmg: 17, pellets: 10, rate: 0.7, mag: 6, reserve: 36, reload: 1.9, spread: 0.085, auto: false, zoom: 1.2, kick: 0.2, range: 45, recoil: [[1, 0.1]] }, /* 26/11 noite (pedido dele: recuo de FPS real): kick 0.11 -> 0.2 */
  minigun: { name: 'Moedor',     slot: 5, dmg: 19, rate: 0.028, mag: 140, reserve: 280, reload: 2.6, spread: 0.05, auto: true, zoom: 1, kick: 0.02, spin: 0.35, noAds: true, range: 200, recoil: [[0.25, 0.25], [0.25, -0.25], [0.3, 0.18], [0.25, -0.2]] }, // 07/11 (pedido dele): bem menos coice, um pouco mais de dano (era 16)
  melee:   { name: 'Lâmina', slot: 7, dmg: 150, rate: 0.7, mag: Infinity, reserve: Infinity, reload: 0, spread: 0, auto: false, zoom: 1, kick: 0.02, range: 1.7, melee: true, noAds: true, recoil: [[0, 0]] },
  sniper:  { name: 'Luneta',     slot: 6, dmg: 150, rate: 1.05, mag: 5, reserve: 25, reload: 2.1, spread: 0.04, adsSpread: 0, auto: false, zoom: 4, kick: 0.16, range: 400, recoil: [[1, 0.15]] },
  // Especiais (25/11, pedido dele): base = Pistola de Silicone (10 de dano, so segurando, coice altissimo pelo perfil). XM25 e Besta
  // mudam tudo pelo BODY_TRAITS (proj: o tiro vira projetil que o servidor voa: granada em parabola / flecha com queda)
  special: { name: 'Especial', slot: 10, dmg: 10, rate: 0.07, mag: 40, reserve: 200, reload: 2.4, spread: 0.035, auto: true, zoom: 1.2, kick: 0.05, range: 45, recoil: [[1, 0.35], [1.1, -0.35], [1, 0.2]] },
  // punhos (battle royale): 3 socos derrubam quem esta sem colete (34 x 3 = 102)
  // Bazuca (03/11, sequencia de 6 abates): 2 foguetes; acerto direto derruba, a explosao pega quem estiver perto
  rpg:     { name: 'Bazuca', slot: 9, dmg: 0, rate: 0.9, mag: 1, reserve: 1, reload: 1.8, spread: 0, auto: false, zoom: 1, kick: 0.16, range: 300, rocket: true, noAds: true, recoil: [[2.4, 0]] }, // sem mirar (pedido dele 03/11)
  // gadgets de baixo do cano (03/11): nomes pro placar de abates; o tiro deles nao e arma de mao
  flame:   { name: 'Lança-Chamas', slot: 0, dmg: 3, rate: 0.1, mag: Infinity, reserve: Infinity, reload: 0, spread: 0, auto: true, zoom: 1, kick: 0, range: 8, gadget: true, recoil: [[0, 0]] },
  ubshot:  { name: 'Escopetinha', slot: 0, dmg: 13, pellets: 8, rate: 0.5, mag: 2, reserve: 0, reload: 0, spread: 0.075, auto: false, zoom: 1, kick: 0.2, range: 30, gadget: true, recoil: [[1, 0]] },
  fists:   { name: 'Punhos', slot: 8, dmg: 34, rate: 0.42, mag: Infinity, reserve: Infinity, reload: 0, spread: 0, auto: false, zoom: 1, kick: 0.015, range: 1.5, melee: true, noAds: true, recoil: [[0, 0]] },
};

// Escada de armas: modelos especificos, comeca na pistola, encurtada (estilo COD).
// Termina em duas laminas: machado e faca.
export const GUN_LADDER = [
  { wpn: 'pistol', body: 'pistol_1' }, { wpn: 'pistol', body: 'pistol_2' },
  { wpn: 'smg', body: 'subfusil_2' }, { wpn: 'smg', body: 'subfusil_5' }, { wpn: 'smg', body: 'subfusil_3' },
  { wpn: 'rifle', body: 'fusil_1' }, { wpn: 'rifle', body: 'fusil_2' }, { wpn: 'rifle', body: 'fusil_4' },
  { wpn: 'shotgun', body: 'shotgun_1' }, { wpn: 'smg', body: 'subfusil_6' }, { wpn: 'rifle', body: 'fusil_7' },
  { wpn: 'shotgun', body: 'shotgun_2' }, { wpn: 'sniper', body: 'sniper_1' }, { wpn: 'sniper', body: 'sniper_0' },
  { wpn: 'pistol', body: 'pistol_4' }, { wpn: 'pistol', body: 'pistol_3' },
  { wpn: 'melee', body: 'melee_14' }, { wpn: 'melee', body: 'melee_0' },
];
// mais escadas (pedido dele 30/10): a partida sorteia uma; todas com 18 degraus e lamina no fim.
// 'sorteio' monta uma escada nova a cada partida (classe por degrau fixa, modelo sorteado)
const L = (...ids) => ids.map(body => ({ wpn: wpnOfBody(body), body }));
export function wpnOfBody(b) { if (b.startsWith('wsk_')) return Object.values(WSKINS).find(w => w.body === b)?.wpn || 'rifle'; return b.startsWith('special') ? 'special' : b.startsWith('lmg') ? 'lmg' : b.startsWith('melee') ? 'melee' : b.startsWith('subfusil') ? 'smg' : b.startsWith('fusil') ? 'rifle' : b.startsWith('pistol') ? 'pistol' : b.startsWith('shotgun') ? 'shotgun' : 'sniper'; }
export const GG_LADDERS = {
  classic: GUN_LADDER,
  ww2: L('pistol_9', 'pistol_8', 'pistol_7', 'subfusil_6', 'subfusil_2', 'subfusil_1', 'fusil_5', 'fusil_6', 'shotgun_1', 'sniper_3', 'sniper_0', 'subfusil_8', 'fusil_3', 'pistol_5', 'pistol_6', 'melee_11', 'melee_1'),
  rajada: L('pistol_3', 'pistol_5', 'subfusil_8', 'subfusil_3', 'subfusil_10', 'fusil_2', 'fusil_6', 'fusil_3', 'fusil_7', 'shotgun_2', 'sniper_2', 'sniper_3', 'sniper_1', 'subfusil_9', 'pistol_6', 'pistol_2', 'melee_12', 'melee_5'),
  avesso: L('sniper_0', 'sniper_2', 'sniper_1', 'shotgun_1', 'shotgun_2', 'fusil_4', 'fusil_1', 'fusil_7', 'subfusil_4', 'subfusil_7', 'subfusil_9', 'subfusil_1', 'pistol_1', 'pistol_4', 'pistol_7', 'melee_7', 'melee_9'),
  // 30/10 (noite): escadas novas com as armas novas
  novas: L('pistol_10', 'pistol_9', 'subfusil_13', 'subfusil_1', 'subfusil_5', 'fusil_13', 'fusil_11', 'fusil_12', 'shotgun_3', 'subfusil_9', 'shotgun_2', 'sniper_4', 'sniper_2', 'pistol_3', 'pistol_8', 'melee_7', 'melee_1'),
  pesada: L('pistol_3', 'pistol_7', 'subfusil_10', 'subfusil_1', 'fusil_13', 'fusil_4', 'fusil_12', 'fusil_3', 'shotgun_3', 'shotgun_1', 'shotgun_2', 'sniper_2', 'sniper_0', 'pistol_6', 'pistol_10', 'melee_12', 'melee_3'),
  // 13/11: escada da leva nova do TastyTony (Psiu ate a Pederneira)
  // 26/11 (pedido dele): as 12 do TastyTony da leva 25/11 em escadas proprias
  trinca: L('pistol_13', 'pistol_5', 'subfusil_14', 'subfusil_9', 'lmg_6', 'fusil_15', 'fusil_3', 'lmg_8', 'shotgun_8', 'shotgun_9', 'lmg_7', 'shotgun_10', 'sniper_9', 'sniper_11', 'sniper_12', 'pistol_8', 'melee_3', 'melee_7'),
  longe: L('pistol_6', 'pistol_9', 'subfusil_10', 'subfusil_15', 'fusil_12', 'fusil_6', 'lmg_7', 'sniper_7', 'shotgun_9', 'subfusil_4', 'sniper_8', 'shotgun_8', 'sniper_10', 'sniper_12', 'pistol_12', 'pistol_7', 'melee_11', 'melee_1'),
  leva: L('pistol_12', 'pistol_14', 'subfusil_16', 'subfusil_14', 'subfusil_15', 'fusil_16', 'fusil_14', 'fusil_15', 'shotgun_6', 'subfusil_13', 'fusil_5', 'shotgun_5', 'sniper_6', 'sniper_5', 'pistol_13', 'pistol_15', 'melee_7', 'melee_1'),
  curta: L('pistol_2', 'pistol_1', 'subfusil_13', 'subfusil_2', 'subfusil_6', 'subfusil_4', 'shotgun_3', 'shotgun_2', 'fusil_11', 'subfusil_7', 'shotgun_1', 'fusil_6', 'sniper_1', 'sniper_4', 'pistol_4', 'pistol_9', 'melee_14', 'melee_9'),
};
const GG_POOL = {
  pistol: ['pistol_1', 'pistol_2', 'pistol_3', 'pistol_4', 'pistol_5', 'pistol_6', 'pistol_7', 'pistol_8', 'pistol_9', 'pistol_12', 'pistol_13', 'pistol_14'],
  smg: ['subfusil_1', 'subfusil_2', 'subfusil_3', 'subfusil_4', 'subfusil_5', 'subfusil_6', 'subfusil_7', 'subfusil_8', 'subfusil_9', 'subfusil_10', 'subfusil_13', 'subfusil_14', 'subfusil_15', 'subfusil_16'], // Tamborzao (subfusil_12) saiu do jogo (04/11)
  rifle: ['fusil_1', 'fusil_2', 'fusil_3', 'fusil_4', 'fusil_5', 'fusil_6', 'fusil_7', 'fusil_11', 'fusil_12', 'fusil_13', 'fusil_14', 'fusil_15', 'fusil_16'],
  shotgun: ['shotgun_1', 'shotgun_2', 'shotgun_3', 'shotgun_4', 'shotgun_5', 'shotgun_6', 'shotgun_7', 'shotgun_8', 'shotgun_9', 'shotgun_10'], sniper: ['sniper_7', 'sniper_8', 'sniper_9', 'sniper_10', 'sniper_11', 'sniper_12', 'sniper_0', 'sniper_1', 'sniper_2', 'sniper_3', 'sniper_4', 'sniper_6'], lmg: ['lmg_1', 'lmg_2', 'lmg_3', 'lmg_4', 'lmg_5', 'lmg_6', 'lmg_7', 'lmg_8'],
  melee: ['melee_0', 'melee_1', 'melee_3', 'melee_4', 'melee_7', 'melee_9', 'melee_11', 'melee_12', 'melee_14'],
};
const GG_SHAPE = ['pistol', 'pistol', 'smg', 'smg', 'smg', 'rifle', 'rifle', 'rifle', 'shotgun', 'smg', 'rifle', 'shotgun', 'sniper', 'sniper', 'pistol', 'pistol', 'melee', 'melee'];
// modelo sorteado pra arma do bot (03/11: variedade de verdade, nao so a categoria)
export const botBodyPool = () => GG_POOL; // 14/11: o carregamento deixa pronto o contorno de cada modelo que bot pode sortear
export function botBody(wpn) { const L = GG_POOL[wpn]; return L ? L[Math.floor(Math.random() * L.length)] : null; }
export function ggPickLadder() {
  const ids = [...Object.keys(GG_LADDERS), 'sorteio'], id = ids[Math.floor(Math.random() * ids.length)];
  if (id !== 'sorteio') return { id, list: GG_LADDERS[id] };
  const used = new Set();
  const list = GG_SHAPE.map(w => { const pool = GG_POOL[w].filter(b => !used.has(b)); const b = (pool.length ? pool : GG_POOL[w])[Math.floor(Math.random() * (pool.length || GG_POOL[w].length))]; used.add(b); return { wpn: w, body: b }; });
  return { id, list };
}
export const SPAWN_KIT = ['pistol', 'smg'];
export const PRIMARIES = ['smg', 'rifle', 'shotgun', 'sniper', 'lmg', 'special']; // 25/11: Especiais
export const BOT_HP = 80;
// sala: no maximo 16 (gente + bots). Bots abrem vaga pra quem chega; sala com 16 pessoas recusa.
export const MAX_PLAYERS = 16;
// plantar a bomba: cada lado aceita no maximo metade da sala em gente (bots completam o que faltar)
export const TEAM_MAX = MAX_PLAYERS / 2;
// Blitz (02/11, pedido dele): Mata-Mata 12 contra 12, so nos mapas grandes
export const BLITZ_MAX = 24, TEAM_MAX_BLITZ = 12 /* 07/11 noite (pedido dele): volta pra 12x12 (24), como era; 16x16 pesava */, BLITZ_MAPS = ['fronteira', 'deserto']; // 06/11 (pedido dele): 16x16 e sem a Vila; Canyon so na bandeira/dominacao // Canyon Poeira (04/11) entra no blitz de bandeira/dominacao
// Blitz (02/11): 12x12 nos mapas grandes em tres regras; o id do modo diz a regra de base. Vale XP em dobro (evento fixo)
export const SOON_MODES = ['borroes', 'arte']; // 13/11 (pedido dele): PvE fora do ar, cartao com "Em breve"
export const BLITZ_BASE = { blitz: 'tdm', blitz_ctf: 'ctf', blitz_dom: 'dom' };
// 19/11 (pedido dele): modo hardcore "Preto no Branco": regras do Mata-Mata, metade da vida (morre mais rapido), sem HUD (so o placar),
// sem minimapa, sem nome de quem e do time e sem contador de municao. XP em dobro no lancamento (HC.xp)
export const HC_BASE = { pnb: 'tdm', pnb_ffa: 'ffa', pnb_ctf: 'ctf', pnb_dom: 'dom' }, HC = { hp: 0.5, xp: 2 }; // 25/11 (pedido dele): playlist Hardcore
export const HC_MODES = Object.keys(HC_BASE);
// 25/11 (pedido dele): Pulo do Gato vai pro Especial e vale XP em dobro
export const BHOP_XP = 2;
export const BLITZ_XP = 2;

// granadas: G = fragmentacao, F = flash
export const NADES = {
  // arremesso mais longe (pedido dele 01/11): ~35% a mais de distancia
  frag: { speed: 29, fuse: 2.0, radius: 6.5, dmg: 140 },
  flash: { speed: 30, fuse: 2.2, radius: 15 }, // 04/11: demora mais pra estourar (era 1,4)
  // 04/11 (pedido dele): escolhidas na aba Granadas do Arsenal. Letal (G): granada, machadinha (acerto direto derruba;
  // some no chao) e termobarica (explosao menor e fogo no chao por burn s). Tatica (F): flash, fumaca (nuvem que tapa a
  // visao por time s) e sinalizador (cai no chao e voce renasce ali; o inimigo destroi a tiro, hp)
  tomahawk: { speed: 44, lift: 6.5, fuse: 30, hitR: 0.9 }, // 04/11: mais longe, em parabola; no chao fica ate 30 s e o dono pega de volta passando em cima
  thermo: { speed: 27, fuse: 1.8, radius: 5.5, dmg: 71, burn: 3.8, burnR: 4, burnDps: 13.5 }, // 14/11 (pedido dele): dano -25% (95 -> 71, fogo 18 -> 13,5/s) e fogo so 3,8 s (era 5)
  smoke: { speed: 28, fuse: 1.4, radius: 6.5, time: 12 },
  // 19/11 (pedido dele): Grudenta. Bola de borracha derretida: estoura numa poca (pool m de raio, time s) e quem e do outro time
  // pisa fica GRUDADO: anda a slow da velocidade, sem correr nem pular, e o grude dura linger s depois de sair. dmg = so o estouro (perto)
  goo: { speed: 26, fuse: 1.5, radius: 2.2, dmg: 25, pool: 3.4, time: 6.5, slow: 0.3, linger: 0.6 },
  beacon: { speed: 16, fuse: 0.7, hp: 120 },
  // 05/11 (pedido dele): cai no chao e reabastece quem passa por cima (dono e aliados). lvl = nivel da conta; cd = espera por jogador.
  // Explode em 3 casos: acabou o tempo, gastou os usos ou o inimigo destruiu a tiro (hp). blast/dmg = raio e dano da explosao
  ammobox: { speed: 18, fuse: 0.8, time: 30, uses: 2, radius: 1.7, lvl: 15, cd: 4, hp: 60, blast: 4.5, dmg: 90 },
};
export const LETHALS = ['frag', 'tomahawk', 'thermo', 'goo'], TACTICALS = ['flash', 'smoke', 'beacon', 'ammobox'];

// sequencias de abates (cartoon): radar espiao, chuva de bigornas, dirigivel atirador e,
// com 15 sem cair, a Torta Atomica: avisa o outro time e depois de `delay` s derruba todo inimigo vivo
// Skills passivas: ate SKILL_SLOTS equipadas, cada uma abre num nivel do jogador (lvl).
// O servidor aplica as que mexem em dano e regra (couro, folego, bolso, pavio, cuca, pano); as de mao
// (maos, borracha, lince, mola, catador, sangue) o jogo aplica no proprio jogador.
// icon = Material Icons (desenho real, tingido no Arsenal).
// 30/10: Cuca Dura (apelona) e Pe de Pano sairam (pedido dele)
// 07/11 (pedido dele): so UMA skill (Maos Rapidas) e UM equipamento (Guarda-chuva) liberados no nivel 1; o resto abre pelo nivel da conta
export const SKILLS = {
  maos: { lvl: 1, reload: 0.75, swap: 0.7, climb: 0.7, icon: 'pan_tool' }, // recarrega, troca de arma e (14/11, pedido dele) escala mais rapido
  mola: { lvl: 4, jump: 1.3, icon: 'height' },                              // pula mais alto
  carrinho: { lvl: 5, slide: true, icon: 'sledding' },                      // agachar correndo = desliza (so com ela equipada; pedido dele 30/10)
  borracha: { lvl: 6, move: 1.08, icon: 'directions_run' },                 // anda e corre mais rapido
  catador: { lvl: 8, mags: 1, icon: 'backpack' },                           // cada abate devolve um pente na reserva
  lince: { lvl: 10, ads: 0.75, kick: 0.85, icon: 'visibility' },            // mira mais rapido, menos recuo
  sangue: { lvl: 12, below: 35, reload: 0.7, ads: 0.7, icon: 'ac_unit' },  // com pouca vida: recarrega e mira mais rapido
  bolso: { lvl: 14, nades: 1, reserve: 1.3, icon: 'inventory_2' },          // +1 granada de cada e mais municao reserva
  pique: { lvl: 16, reload: 0.9, icon: 'double_arrow' },                   // recarrega correndo (sem ela, correr pausa a recarga) e 10% mais rapido (02/11)
  couro: { lvl: 18, blast: 0.7, icon: 'shield' },                           // menos dano de explosao
  folego: { lvl: 22, after: 4, regen: 8, icon: 'favorite' },                // vida volta sozinha depois de 4 s sem dano
  fervor: { lvl: 20, hip: 1.5, icon: 'whatshot' },                         // Fervoroso (04/11, pedido dele): atira correndo, sem parar a corrida; o tiro abre mais (hip)
  pavio: { lvl: 26, streak: 1, icon: 'local_fire_department' },             // sequencias custam 1 abate a menos
  // Fantasma (10/11, pedido dele): dirigivel, radar espiao, bigornas, aviao, mao e sentinela nao te acham; fora do anel de
  // passos e tiros do inimigo; seus passos nao fazem barulho
  fantasma: { lvl: 24, ghost: true, icon: 'visibility_off' },
  // Ombro de Estivador (25/11, pedido dele): arma pesada (Metralhadora, minigun, Especiais) sem lentidao nenhuma e desliza com ela
  estivador: { lvl: 28, heavy: true, icon: 'fitness_center' },
  ventania: { lvl: 7, tac: true, icon: 'air' }, // 26/11 noite (pedido dele): Pe de Vento = disparada (toque duplo no correr), so com a skill
};
export const SKILL_SLOTS = 3; // 03/11 (hotfix, pedido dele): 3o espaco de skill
// Battle royale: colete absorve parte do dano; iris (zona) fecha em fases; o dirigivel solta caixotes.
// phases: espera (s), fecha (s), raio final (fracao do raio inicial), dano fora (vida/s)
export const BR = {
  field: 50, // battle royale (os 3 modos): sempre 50 na ilha; bot ocupa a vaga, gente que entra toma a vaga dele (pedido dele 01/11)
  armorMax: 100, armorPiece: 50, armorAbsorb: 0.7,
  r0: 1.5, phases: [[45, 35, 0.62, 2], [35, 30, 0.38, 4], [30, 25, 0.2, 7], [25, 20, 0.08, 11], [20, 20, 0, 16]],
  ring: { lastPhase: 3, wait: 25, fight: 45, spar: 6 }, // ringue: vale ate a fase 3 da iris; espera e luta (s); spar = sozinho na fila chama sparring
  // dupla: caido sangra `down` s (com `downHp` de vida pra quem quiser terminar); parceiro segura usar a
  // `reviveR` m por `revive` s e ele levanta com `reviveHp`. Caido rasteja a `crawl` da velocidade.
  duo: { down: 30, downHp: 100, revive: 4, reviveR: 2.6, reviveHp: 30, crawl: 0.3 },
  // Bate-Volta: renasce ate a fase `until` da iris (depois disso vale o ringue e, depois, eliminacao);
  // nasce a `dropH` m do chao; paraquedas desce a `chute` m/s, queda livre ate `freefall`; bater no chao
  // acima de `safe` m/s tira `dmg` de vida por m/s a mais (so nesse modo)
  bounce: { until: 2, wait: 8, dropH: 70, chute: 4.5, freefall: 20, safe: 10, dmg: 5, airSpeed: 7 },
  dropEvery: 55, dropFall: 6,
  // arma no chao por raridade (peso): as comuns aparecem muito, as apelonas pouco (pedido dele 30/10)
  lootWpn: { pistol: 30, smg: 24, shotgun: 18, rifle: 15, sniper: 8, minigun: 1.5 },
  lootExtra: 0.6, // chance de cada ponto de loot ganhar um segundo item do lado (mais arma no chao)
  // arma do mapa fica `spawnLife` s parada e reaparece em outro ponto de loot (pedido dele 30/10); o que cai
  // de quem morre ou troca de arma some depois de `dropLife` s. Conferido a cada `lifeStep` s, de lote (a
  // lista de loot so e reenviada quando algo vence, nunca a cada quadro).
  spawnLife: 60, dropLife: 45, lifeStep: 3,
};
// Tipos de bala (peca "Municao" do Arsenal, por arma; liberadas por desafio). Mods multiplicam os status
// (mesma regra do arsenal). O servidor aplica fogo, respingo e parede; a marca no minimapa e do cliente.
export const CONV_RANGE = { 'subfusil_8|auto': 0.55 }; // kit que muda o alcance (o servidor manda): 09/11, pedido dele
export const AMMO = {
  fire: { dmg: 0.85, burn: 9, burnT: 2, icon: 'local_fire_department' },    // alvo queima: +9 de dano em 2 s (07/11, pedido dele: nerf de 35%, era 14)
  trace: { mark: 3, icon: 'my_location' },                                   // alvo no seu minimapa por 3 s
  boom: { mag: 0.75, kick: 1.2, splash: 3.4, splashK: 0.6, icon: 'flare' },  // dano de AREA (07/11, pedido dele: buff; era raio 2,2 m e 35%): quem esta a 3,4 m do acerto leva ate 60% do tiro
  ap: { rate: 1.12, pierce: 0.7, wallK: 0.75, wallFall: 0.45, icon: 'double_arrow' }, // atravessa parede fina (ate 0,7 m); da 2a parede em diante perde mais dano (09/11, pedido dele)
  // balote (31/10, pedido dele): so escopeta. Um projetil so (sem espalhar), 60% do dano somado dos chumbos,
  // espalha 12% do normal, alcance 2,6x e cai devagar com a distancia
  slug: { only: 'shotgun', slugK: 0.6, spread: 0.12, range: 2.6, icon: 'gps_fixed' },
};
export const AMMO_IDS = Object.keys(AMMO);
// Equipamento de campo: um por jogador (escolhido na secao Skills), tecla Z / direcional direita / botao
// de toque. need = pontos de partida pra encher a barra (31/10, pedido dele: estilo especialista do Black Ops 3,
// enche so com pontuacao e abate; abate = 100); lvl = nivel que libera.
export const FIELD = {
  umbrella: { lvl: 1, need: 300, dur: 5, hp: 170, icon: 'beach_access' },  // escudo na frente: bloqueia tiro e soco que vem de frente; aguenta hp de dano e estoura
  spring: { lvl: 5, need: 250, dur: 20, power: 15, icon: 'keyboard_double_arrow_up' }, // trampolim no chao: quem pisa voa
  hole: { lvl: 9, need: 350, dur: 25, range: 35, exitMin: 16, exitMax: 36, icon: 'adjust' }, // buraco no pe: quem entra sai num ponto aleatorio do mapa, em raio medio (08/11, pedido dele)
  anvil: { lvl: 13, need: 400, range: 45, fall: 1.3, icon: 'hardware' },    // bigorna cai do ceu no ponto mirado
  // 01/11 (pedido dele): estimulante injeta e devolve vida em 1,5 s; colete nasce vestido (absorve 70% do tiro ate
  // quebrar, ai o dano volta pra vida) e a barra cheia conserta ele
  stim: { lvl: 3, need: 220, heal: 40 /* 04/11 (hotfix, pedido dele): era 70 */, dur: 1.5, boost: 1.15, boostT: 6, fov: 7, icon: 'vaccines' }, // 03/11: + correria e FOV aberto por boostT s
  vest: { lvl: 7, need: 300, armor: 60, icon: 'shield' },
  // Gancho do Palco (13/11, pedido dele: gancho estilo Titanfall). O gancho de bengala do vaudeville que puxava o artista do
  // palco: mira numa ponta de estrutura ate range m, prende e puxa a speed m/s; barra cheia = uses lancadas seguidas.
  // Solta sozinho perto da ponta (sobe na beirada) ou no pulo (mantem o embalo). Quem anda e o cliente; o servidor confere alcance e visao
  hook: { lvl: 11, need: 500 /* 26/11 (pedido dele): 500 pts */, range: 34, speed: 26, uses: 2, maxT: 2.2, cd: 3, icon: 'phishing' }, // cd (13/11, pedido dele): 3 s entre uma ganchada e outra
};
export const FIELD_IDS = Object.keys(FIELD);
export const BLAST = ['frag', 'anvil', 'blimp', 'bomb', 'rpg'];
export const hasSkill = (p, id) => !!p?.skills?.includes(id);

// fora da fila (01/11, pedido dele): radar, bigorna e torta chamam na hora; so o dirigivel espera a vez
export const STREAK_FREE = ['milk', 'uav', 'talc', 'anvil', 'anvline', 'nuke', 'rpg', 'plane', 'train', 'hand', 'sentry'];
// 26/11 noite (pedido dele): helicoptero e dirigivel no ar ao mesmo tempo (um nao trava o outro). lock = streakLock do servidor (snap.sLock)
export const STREAK_SKY_PAIR = { heli: ['blimp'], blimp: ['heli'] };
export const streakOpen = (k, lock) => STREAK_FREE.includes(k) || !lock || (STREAK_SKY_PAIR[k] || []).includes(lock.kind);
// 02/11 (pedido dele): mais sequencias no clima do jogo; cada um leva STREAK_PICK (escolhe na aba do Arsenal).
// Leite Turbinado = vida cheia + colete; Nuvem de Talco = apaga o minimapa do inimigo; Linha de Bigornas =
// fileira de bigornas cruzando onde o inimigo esta. Ordem aqui = ordem na tela (por abates)
export const PROJ = { // Especiais (25/11): projeteis que o servidor voa
  xm25: { speed: 34, grav: 14, life: 2.6, radius: 6 /* 26/11 (pedido dele): airburst maior */, dmg: 85, gap: 0.8 },        // granada em parabola: explode ao bater (sem acerto direto que derruba)
  bolt: { speed: 85, grav: 5, life: 3, dmg: 100, near: 20, far: 80, min: 0.55, gap: 1.1 },
  rocket: { speed: 46, grav: 0, life: 3.5, gap: 1.6, radius: 4.5 }, // 26/11 (pedido dele I18): Bazuca virou Especial (special_4); raio e dano continuam em RPG (rocketBoom) // flecha: 100 ate 20 m, cai ate 55% em 80 m; balistica (cai com a gravidade)
};
export const STREAKS = {
  milk: { kills: 2, armor: 60 },
  uav: { kills: 3, time: 25 },
  talc: { kills: 4, time: 20 },
  anvil: { kills: 5 },
  blimp: { kills: 7, time: 22, dmg: 14, hp: 1200 }, // da pra derrubar a tiro (hp)
  anvline: { kills: 9, n: 12, gap: 3.2 },
  // Helicoptero (25/11, pedido dele): rodeia o mapa baixo (h m), metralha quem ele ve; da pra derrubar a tiro (hp) e cai girando
  heli: { kills: 10, time: 30, h: 22, r: 0.36, spin: 0.3, rate: 0.2, dmg: 8, hit: 0.45, hp: 900 },
  // Sentinela (04/11, pedido dele): torreta no chao que mira e atira sozinha; menos dano que o dirigivel (que da 14 a
  // cada 0,55 s acertando 60%), da pra destruir a tiro (hp), dura time s. Fica marcada no HUD e no minimapa
  sentry: { kills: 8, time: 90 /* 04/11 (hotfix, pedido dele): 1min30 e some sozinha */, dmg: 7, rate: 0.5, hit: 0.5, range: 30, hp: 850 }, // 04/11: mais vida (era 380)
  rpg: { kills: 6, shots: 1, speed: 46, radius: 7.5, dmg: 220, life: 3.5 }, // 04/11 (pedido dele): area maior e mais forte (era raio 5,5 dano 150) // Bazuca: um foguete so e volta pra arma de antes (03/11)
  // 03/11 (pedido dele): as grandes
  plane: { kills: 11, speed: 30, h: 11, lead: 9, rate: 0.08, dmg: 30, hitR: 1.9, lane: 8, passes: 2, hp: 600 }, // hp (07/11, pedido dele): derrubado a tiro explode e o ataque acaba // Biplano: ida e volta metralhando a reta dos inimigos (mira em quem esta no corredor)
  train: { kills: 14, warn: 2.4, speed: 34, cars: 3, car: 6, halfW: 1.9 }, // Trem Desgovernado: sai de um buraco e entra noutro
  bomber: { kills: 18, time: 38, h: 52 /* 14/11 (pedido dele: mais alto): era 36; a gondola do modelo novo pendura ~28 m abaixo do centro */, hp: 1200, /* 07/11: 4200 nao caia nunca */ drop: 0.45, spread: 7, fire: 7, burn: 12, burnR: 2.4 }, // Balao Bombardeiro: enorme e devagar
  hand: { kills: 20, n: 4, speed: 11, erase: 0.9, wait: 3, life: 24 }, // Mao do Animador: apaga ate 4, um por vez; telhado protege
  nuke: { kills: 25, delay: 6 }, // 25 abates sem morrer (02/11, pedido dele)
};
// Gadgets de baixo do cano (03/11, pedido dele): entram no lugar da empunhadura de UM modelo e saem de desafio.
// Botao proprio (H / direcional esquerdo / botao de toque). Lanca-chamas: segura e queima de perto, dano baixo
// (dps ~30 + a queimadura), tanque de 4 s que enche sozinho. Escopetinha: 2 cartuchos, cada um volta em 7 s.
export const GADGETS = {
  gd_flame: { body: 'fusil_6', wpn: 'flame', fuel: 4, regen: 0.5, tick: 0.1, dmg: 3, range: 7.5, cone: 0.9 },
  gd_shot: { body: 'fusil_7', wpn: 'ubshot', shells: 8, refill: 7 },
};
export const gadgetOf = (lo) => (lo?.handle && GADGETS[lo.handle] && lo.body === GADGETS[lo.handle].body ? lo.handle : null);
export const STREAK_PICK = 4;
export const STREAK_DEFAULT = ['uav', 'anvil', 'blimp', 'nuke'];
// lista que vale: so sequencia que existe, sem repetir, no maximo STREAK_PICK, na ordem de abates; vazia = padrao
export const RPG = STREAKS.rpg; delete STREAKS.rpg; // 26/11 (pedido dele): Bazuca nao e mais sequencia (vai pra Especiais); os dados do foguete continuam aqui
export const pickStreaks = (list) => { const ok = Array.isArray(list) ? [...new Set(list.filter(k => STREAKS[k]))].slice(0, STREAK_PICK) : []; return (ok.length ? ok : STREAK_DEFAULT).sort((a, b) => STREAKS[a].kills - STREAKS[b].kills); };

export const MODES = {
  ffa:      { name: 'Contra Todos',      teams: false, limit: 20,  desc: 'Cada um por si. Quem chegar a 20 nocautes leva.' },
  tdm:      { name: 'Mata-Mata',         teams: true,  limit: 40,  desc: 'Vermelhos contra azuis. 40 nocautes do time vencem.' },
  gungame:  { name: 'Escada de Armas',   teams: false, limit: GUN_LADDER.length, desc: 'Cada nocaute troca sua arma, da pistola ao canhão de mão.' },
  ctf:      { name: 'Captura a Bandeira', teams: true, limit: 3,   desc: 'Roube a bandeira deles e traga pra sua base. 3 capturas.' },
  // vermelho empurra o bonde (fica no circulo em volta dele), azul segura; limit = % do caminho (placar)
  escort:   { name: 'Escolta',           teams: true,  limit: 100, time: 210, desc: 'Ataque empurra o Bonde da Tinta até a garagem ficando perto dele; defesa segura até o tempo acabar.' },
  // 19/11 (pedido dele): Bunny Hop. So faca, ninguem da dano; percurso suspenso, caiu volta pro inicio; melhor tempo vence
  bhop:     { name: 'Pulo do Gato',      teams: false, limit: 0,   time: 480, desc: 'Só faca: pule de plataforma em plataforma até a chegada. Caiu, volta pro início. Melhor tempo vence.' },
  pnb:      { name: 'Preto no Branco',   teams: true,  limit: 40,  base: 'tdm', desc: 'Mata-Mata sem tela: só o placar. Metade da vida, sem minimapa, sem munição na tela e sem nome do time. XP em dobro.' },
  pnb_ffa:  { name: 'Preto no Branco: Contra Todos', teams: false, limit: 20, base: 'ffa', desc: 'Contra Todos sem tela: metade da vida, sem minimapa e sem munição na tela. XP em dobro.' },
  pnb_ctf:  { name: 'Preto no Branco: Bandeira', teams: true, limit: 3, base: 'ctf', desc: 'Captura a Bandeira sem tela: metade da vida, sem minimapa. XP em dobro.' },
  pnb_dom:  { name: 'Preto no Branco: Dominação', teams: true, limit: 150, base: 'dom', desc: 'Dominação sem tela: metade da vida, sem minimapa. XP em dobro.' },
  blitz:    { name: 'Blitz',             teams: true,  limit: 75,  desc: '16 contra 16 na Fronteira. 75 nocautes do time vencem.' },
  blitz_ctf: { name: 'Blitz: Bandeira',  teams: true,  limit: 3,   desc: '16 contra 16 na Fronteira ou no Canyon Poeira. Captura a bandeira, 3 capturas.' },
  blitz_dom: { name: 'Blitz: Dominação', teams: true,  limit: 200, desc: '16 contra 16 na Fronteira ou no Canyon Poeira. Segure A, B e C.' },
  dom:      { name: 'Dominação',         teams: true,  limit: 150, desc: 'Segure os pontos A, B e C. Cada ponto rende pontos por segundo.' },
  // vermelho ataca (planta), azul defende (desarma); sem renascer na rodada; limit = rodadas pra vencer
  smuggle:  { name: 'Contrabando',       teams: true,  limit: 3,   time: 180, desc: 'Ataque leva os caixotes do armazém até o barco; defesa segura. Melhor de 4.' },
  // 19/11 (pedido dele): Roubo ao Trem. Motor do Cofre: dinheiro no vagao-forte (arromba) e joias no vagao de luxo (pesadas)
  trem:     { name: 'Roubo ao Trem',     teams: true,  limit: 3,   time: 180, desc: 'Ataque arromba o vagão-forte e pega as joias do vagão de luxo; leva tudo até o caminhão. Defesa segura. Melhor de 4.' },
  heist:    { name: 'Roube o Cofre',     teams: true,  limit: 3,   time: 180, desc: 'Ataque arromba o cofre e leva as bolsas até a van; defesa segura. Melhor de 4.' },
  bomb:     { name: 'Plantar a Bomba',   teams: true,  limit: 4,   desc: 'Ataque planta a bomba no ponto A ou B, defesa desarma. Sem renascer na rodada.' },
  // azul = sobreviventes, vermelho = infectados (quem cai vira infectado)
  infect:   { name: 'Infectado',         teams: true,  limit: 0,   time: 300, desc: 'Um vira infectado. Quem ele pegar vira também. Sobreviva até o fim do tempo.' },
  // battle royale: todo mundo nasce no soco, pega arma/colete no chao e a iris fecha o mapa. Ultimo de pe vence.
  br:       { name: 'Último de Pé',      teams: false, limit: 0,   time: 900, desc: 'Nasce no soco, pega arma e colete no chão e foge da íris que fecha. Último de pé vence.' },
  // mesmo battle royale em duplas: zerou a vida com o parceiro de pe = fica caido ate ele reerguer
  // battle royale com renascimento: todo mundo cai de paraquedas; ate a fase 2 da iris quem cai volta do ceu
  bounce:   { name: 'Bate-Volta', teams: false, limit: 0, time: 900, desc: 'Battle royale caindo de paraquedas. Até a íris fechar duas vezes, quem cai volta do céu. Depois e ringue, e depois e pra valer.' },
  duo:      { name: 'Último de Pé: Dupla', teams: true,  limit: 0,   time: 900, desc: 'Battle royale em dupla. Caiu, o parceiro te reergue com a bomba de bicicleta. Ultima dupla de pé vence.' },
  // cooperativo contra ondas de viloes (shared/borroes.js); vermelho = a gente, azul = os borroes; sem tempo
  borroes:  { name: 'Noite dos Borrões: Rascunho', teams: true,  limit: 0,   time: 0,   desc: 'Cooperativo: todo mundo começa com a Estalo; pontos compram armas da parede, portas, leite e a Caixa de Surpresas.' },
  // 27/11 (pedido dele): Galinheiro = a Noite dos Borroes vista de cima (camera alta que segue, anda pra um lado e atira pro outro;
  // troca pra primeira pessoa a qualquer hora). Core roda como 'borroes' (borTop): ondas, pontos, portas e chefoes iguais
  galinheiro: { name: 'Galinheiro', teams: true, limit: 0, time: 0, desc: 'A Noite dos Borrões vista de cima: anda pra um lado, atira pro outro. Troca pra primeira pessoa quando quiser.' },
  // mesma noite (core roda como 'borroes' com borArt): cada um com as armas do Arsenal, ate a onda que o host escolher
  arte:     { name: 'Noite dos Borrões: Arte-Final', teams: true,  limit: 20,  time: 0,   desc: 'Cooperativo com as suas armas: sobreviva até a onda escolhida (10 a 50) pra vencer.' },
};

// Infectado: sobrevivente sai com escopeta + pistola; infectado so com a lamina, mais rapido.
// survivorPrimaries: de onde sai o sorteio da partida (sniper fora). Todo sobrevivente leva a MESMA arma.
export const INFECT = { firstIn: 10, survivorKit: ['shotgun', 'pistol'], survivorPrimaries: ['smg', 'rifle', 'shotgun'], infectedRespawn: 1.2, speed: 1.15, hp: 100, surviveTick: 20 };

// Plantar a Bomba: tempos em segundos, raios em metros
// Roube o Cofre (03/11): ver shared/heist.js
export const HEIST = { rounds: 4, time: 180, crack: 15, crackR: 5.5, bags: 8, bagValue: 12500, quota: 100000, /* 04/11 (pedido dele): a meta e o cofre inteiro, 100 mil (8 bolsas de 12.500) */ bankBonus: 30, dropBack: 20, returnT: 1.5, takeR: 3, touchR: 1.8, vanR: 3.5, atkRespawn: 6, defRespawn: 6, defSpawnMin: 18, carrySlow: 0.8 };
// Contrabando no Cais (04/11, pedido dele): variante do Cofre (mesmo motor heist.js). Sem arrombar: a pilha do armazem ja
// esta aberta; o caixote e pesado (lento, sem correr, sem pular, sem atirar) e da pra PASSAR pra um colega (bola de rugbi).
// quota = caixotes no barco pra levar a rodada; bagValue 1 = conta caixote
// Roubo ao Trem (19/11): 6 malotes de 10 mil no vagao-forte (precisa arrombar) + 3 caixas de joias de 20 mil no luxo (abertas desde
// o comeco, mas pesadas: anda a 60% e sem correr). Meta 80 mil: da pra fechar so com dinheiro, so que as joias encurtam o caminho
// 19/11 b (pedido dele): o trem CHEGA. Rodada comeca sem ele; em arriveAt s sai do tunel oeste e freia em arriveDur s; abre as portas;
// faltando closeAt s fecha (quem esta dentro e jogado pra fora), closeDur s depois parte (quem ficou dentro morre) em leaveDur s pro tunel leste. off = distancia escondida
export const TRAIN_HEIST = { arriveAt: 15, soonAt: 7, arriveDur: 8, closeAt: 20, closeDur: 6, leaveDur: 9, off: 82, crack: 12, crackR: 4.2, bags: 12, cash: 5, jewels: 4, bagValue: 10000, jewelValue: 20000, mailValue: 15000, quota: 120000, jewelSlow: 0.6, vanR: 3.5,
  // 25/11 (pedido dele): meta 120 mil (era 80) e saque em 3 vagoes (5 malotes no forte, 4 joias no luxo, 3 malotes do correio no breque = 175 mil).
  // Cada vagao de saque chega lacrado: segura `plant` s no ponto da porta pra plantar; o pavio dura `fuse` s; a defesa segura `defuse` s pra
  // desarmar. Explodiu: so a porta daquele vagao abre (quem estiver a `blastR` m leva `blastDmg`)
  plant: 5, defuse: 5, fuse: 20, siteR: 2.2, blastR: 4.5, blastDmg: 140 };
export const SMUGGLE = { crack: 0.01, bags: 8, bagValue: 1, quota: 5, bankBonus: 25, carrySlow: 0.6, vanR: 3.2, passR: 16, passCone: 0.5, passT: 0.55 };
// 13/11 (pedido dele): PB ja vem com silenciador e nao troca bocal. Tiro abafado = bocal silenciador OU corpo com silenciador de fabrica
export const INTEGRAL_SIL = ['pistol_12', 'fusil_16', 'sniper_7', 'sniper_12']; export const SIL_AS_RIFLE = ['sniper_7', 'sniper_12']; /* 25/11 (pedido dele): som do silenciador dos fuzis */ // PB, AS Val; 25/11: VKS e VSS (silenciador de fabrica, nao troca bocal)
export const isSilenced = (lo) => !!lo && (String(lo.muzzle || '').startsWith('silencer') || INTEGRAL_SIL.includes(lo.body));
export const BOMB = { round: 100, fuse: 35, plant: 3.2, defuse: 6, siteR: 3.4, defuseR: 1.9, blast: 9, roundEnd: 4.5, swapAfter: 3 };

// Pontaria dos bots por nivel (0.7 molenga, 1 esperto, 1.35 afiado).
// react: s ate atirar depois de ver; aim: acerto maximo por tiro depois de "esquentar";
// warm: s na mira ate chegar no maximo; rate: multiplica o intervalo entre tiros;
// burst/pause: rajada e respiro; turn: rad/s de giro; sight: m de visao; nades: usa granada.
export function botSkill(d) {
  if (d < 0.85) return { react: 0.95, aim: 0.36, warm: 2.4, rate: 2.3, burst: [2, 4], pause: [0.7, 1.4], turn: 2.6, sight: 32, nades: false, head: 0.03, strafe: 0.4 };
  if (d < 1.2) return { react: 0.5, aim: 0.56, warm: 1.4, rate: 1.6, burst: [3, 6], pause: [0.4, 0.9], turn: 4.5, sight: 46, nades: true, head: 0.08, strafe: 0.7 };
  return { react: 0.26, aim: 0.7, warm: 0.7, rate: 1.3, burst: [5, 9], pause: [0.2, 0.5], turn: 7, sight: 60, nades: true, head: 0.14, strafe: 0.9 };
}

// Perfil de cada modelo (corpo): modo de tiro e o que muda em relacao a arma base.
// mode: auto | semi | burst (burst = quantos tiros por puxada). rate > 1 = mais lento; hip < 1 = quadril melhor.
export const BODY_TRAITS = {
  // Especiais (25/11): multiplicadores sobre WEAPONS.special (rate 0,07 / mag 40 / reload 2,4)
  special_1: { mode: 'auto', kick: 5, hip: 1.1, res: 40 }, /* 26/11 noite (pedido dele: reserva pequena, 3 no maximo nas de projetil): 1 pente */                                                     // Pistola de Silicone: so segurando, 10 de dano, coice altissimo
  special_2: { mode: 'semi', rate: 12, mag: 0.125, reload: 1.1, kick: 3.2, proj: 'xm25', noAds: true, res: 3 }, // XM25: 5 granadas, sem mirar, parabola
  special_4: { mode: 'semi', rate: 13, mag: 0.025, reload: 0.75, kick: 3.2, proj: 'rocket', noAds: true, res: 3 }, // Rojao (bazuca, 26/11): 1 foguete, sem mirar, acerto direto derruba
  special_3: { mode: 'semi', rate: 17, mag: 0.025, reload: 0.85, kick: 2, proj: 'bolt', res: 3 },              // Besta: 1 flecha, 100 de dano caindo com a distancia
  pistol_1: { mode: 'semi' },
  pistol_2: { mode: 'auto', rate: 0.8, dmg: 0.45, kick: 0.7, hip: 0.9 },          // pistola automatica (26/11 noite, pedido dele: cadencia e dano bem menores; era rate 0.5 / dmg 0.62)
  pistol_3: { mode: 'semi', rate: 1.9, dmg: 1.8, kick: 3.4, hip: 1.2 },           // canhao de mao (07/11, pedido dele: coice de Deagle, sobe bem a cada tiro)
  pistol_4: { mode: 'burst', burst: 3, rate: 0.55, dmg: 0.8 },
  pistol_5: { mode: 'semi', rate: 1.4, dmg: 1.4, spread: 0.6, hip: 1.3 },         // cano longo, mira de longe
  pistol_6: { mode: 'auto', rate: 0.62, dmg: 0.7, hip: 0.8, kick: 0.85 },         // compacta de quadril
  subfusil_1: { mode: 'auto' },
  subfusil_2: { mode: 'auto', rate: 0.82, dmg: 0.86, kick: 1.1 },
  subfusil_3: { mode: 'burst', burst: 3, rate: 0.8, dmg: 1.1, hip: 1.1 },
  subfusil_4: { mode: 'auto', rate: 1.22, dmg: 1.2, kick: 1.15, hip: 1.1 },
  subfusil_5: { mode: 'auto', rate: 0.72, dmg: 0.82, kick: 1.3 },                 // cospe bala
  subfusil_6: { mode: 'auto', hip: 0.72, spread: 1.15 },                          // de quadril
  subfusil_7: { mode: 'auto', rate: 0.9, hip: 0.9 },
  subfusil_8: { mode: 'burst', burst: 2, rate: 0.7, dmg: 1.15 },
  subfusil_9: { mode: 'auto', rate: 1.1, dmg: 1.05, kick: 0.85, hip: 1.05 },
  subfusil_10: { mode: 'semi', rate: 1.6, dmg: 1.55, spread: 0.7, hip: 1.2 },
  subfusil_13: { mode: 'auto', rate: 0.9, dmg: 0.95, kick: 0.8, hip: 0.95 },
  fusil_1: { mode: 'auto' },
  fusil_2: { mode: 'burst', burst: 3, rate: 0.6, dmg: 1.05, kick: 0.9 },
  fusil_3: { mode: 'semi', rate: 2.6, dmg: 1.15, spread: 0.5, hip: 1.4, kick: 3.2 }, // de precisao (nerf leve 30/10: era rate 2.4, dmg 1.7, kick 1.4). 03/11 (pedido dele): recuo bem maior (era 1.45) e dano NERFADO 1.55 -> 1.15 (urgente)
  fusil_4: { mode: 'auto', rate: 1.3, dmg: 1.25, kick: 1.25, hip: 1.15 },
  fusil_5: { mode: 'auto', rate: 0.85, dmg: 0.9, hip: 0.85 },
  fusil_6: { mode: 'burst', burst: 4, rate: 0.55, dmg: 0.85 },
  fusil_7: { mode: 'semi', rate: 1.7, dmg: 1.45, spread: 0.65, hip: 1.25 },
  fusil_11: { mode: 'auto', rate: 0.95, dmg: 1, kick: 0.9, hip: 1 },                   // bate-estaca: o fuzil certinho, pouco coice
  fusil_12: { mode: 'semi', rate: 2.3, dmg: 1.5, spread: 0.55, hip: 1.35, kick: 1.35, mag: 0.4 }, // bico de pena: semi de precisao (abaixo da Agulha); 12 no pente (30 x 0,4, pedido dele 05/11)
  fusil_13: { mode: 'auto', rate: 1.06, dmg: 1.1, kick: 1.2, spread: 1.05, hip: 1.05 },        // pipocadeira (pacote 3, AK-47): pipoca forte, coice de mula
  pistol_11: { mode: 'semi', pellets: 8, rate: 1.9, dmg: 0.62, spread: 6.5, hip: 1, kick: 3.2, mag: 0.1667, reload: 1.45 }, // serrada (03/11): 2 tiros de chumbo, so de perto
  shotgun_1: { mode: 'semi', kick: 1.8 },                                          // bomba (07/11, pedido dele: mais coice)
  shotgun_2: { mode: 'semi', rate: 0.55, dmg: 0.82, kick: 0.85 },                  // semiautomatica
  shotgun_3: { mode: 'auto', rate: 0.22, dmg: 0.42, kick: 1.1, spread: 1.15, mag: 5.34, reload: 1.35 }, // AA-12: cospe chumbo (~6,5/s; era 4,8, pedido dele 01/11), dano baixo por tiro, 32 no pente (05/11: o 12 era pra Bico de Pena, voltou)
  // pacote WW2
  fusil_9: { mode: 'auto', rate: 1.12, dmg: 1.1, kick: 1.15, hip: 1.05 },             // trovao de lata
  pistol_7: { mode: 'semi', rate: 1.25, dmg: 1.3, kick: 1.3 },                        // quarenta e cinco
  pistol_8: { mode: 'semi', rate: 1.1, dmg: 1.15, spread: 0.8, hip: 1.15 },           // cabo de vassoura
  pistol_9: { mode: 'semi', rate: 0.95, dmg: 1.05 },                                  // estrelinha
  pistol_10: { mode: 'semi', rate: 1.9, dmg: 1.5, kick: 1.7, spread: 0.85, hip: 1.1, mag: 0.5, reload: 1.35 },  // Bang-Bang (revolver): forte e lento; pente de 6, recarga lenta (arsenal)
  sniper_0: { mode: 'bolt' },                                                     // ferrolho
  sniper_1: { mode: 'semi', rate: 0.36, dmg: 0.58, kick: 0.62, mag: 2, reload: 1.1 }, // SVD (07/11, pedido dele): pente de 10, ~2,6 tiros/s, 87 de dano (2 no corpo, cabeca mata de 1)
  sniper_2: { mode: 'semi', rate: 0.75, dmg: 1.1, kick: 1.45 },                  // marretao (Barrett): semi pesada, coice grande (era ferrolho; pedido dele 30/10)
  sniper_3: { mode: 'bolt', rate: 0.88, dmg: 0.95, kick: 1.1 },                  // ping velho (WW2): ferrolho mais agil que o padrao
  sniper_4: { mode: 'bolt', rate: 1, dmg: 1.05, kick: 1.05 },
  // metralhadoras (04/11): Britadeira (M249) mais leve e rapida; Rolo Compressor (M60) bate mais forte e pesa mais
  lmg_1: { rate: 0.92, dmg: 0.92, kick: 0.95, adsTime: 1.35, move: 1 }, // 25/11 (pedido dele: cada LMG com a sua lentidao): media
  lmg_2: { rate: 1.12, dmg: 1.15, kick: 1.12, adsTime: 1.5, move: 0.84, mag: 0.8 }, // 25/11: pesada
  // 13/11 (pedido dele): leva nova do TastyTony. Cada uma com um jeito proprio; numero entre parenteses = balas no pente
  lmg_3: { rate: 0.86, dmg: 0.9, kick: 1, spread: 1.05, adsTime: 1.25, move: 1.12 },                                   // Debulhadora (M249): a mais rapida e leve (100)
  lmg_4: { rate: 1.2, dmg: 1.2, kick: 0.88, spread: 0.85, adsTime: 1.45, move: 0.92, mag: 0.47, reload: 0.8 },          // Vitrola (Lewis): disco de 47, firme e certeira, troca o disco rapido
  // 25/11 (pedido dele): leva Sketchfab do TastyTony. Cada uma com um jeito proprio (numero entre parenteses = balas no pente)
  sniper_7: { mode: 'bolt', rate: 1.05, dmg: 1, kick: 0.8, spread: 0.8, adsTime: 0.95, rangeK: 0.75 },                 // Bocejo (VKS): silenciada, coice baixo, cai com a distancia
  sniper_8: { mode: 'bolt', rate: 1.15, dmg: 1.15, kick: 1.15, adsTime: 1.15, move: 0.95 },                            // Farol (M200): longe e forte, pesada
  sniper_9: { mode: 'bolt', rate: 0.92, dmg: 0.98, kick: 0.95, adsTime: 0.95 },                                        // Varapau (XR-86): agil
  sniper_10: { mode: 'bolt', rate: 1.6, dmg: 1.5, kick: 1.8, adsTime: 1.4, move: 0.85, mag: 0.4, reload: 1.3 },          // Jacaré (Alligator 14,5): 2 no pente, derruba de 1, lenta
  sniper_11: { mode: 'bolt', rate: 1.05, dmg: 1.08, kick: 1, adsTime: 1.05 },                                           // Bengala (L115A3): a classica
  sniper_12: { mode: 'semi', rate: 0.28, dmg: 0.48, kick: 0.5, spread: 0.8, mag: 2, reload: 1, rangeK: 0.7 },          // Cochicho (VSS): semi silenciada de perto/media (10)
  shotgun_8: { mode: 'semi', rate: 1.1, dmg: 1, kick: 1.2, mag: 2.34, reload: 1.6 },                                     // Gaita (KSG): dois tubos (14)
  shotgun_9: { mode: 'semi', rate: 0.9, dmg: 1.05, kick: 1.4, mag: 1.34 },                                               // Trovoada (SPAS-12): (8)
  shotgun_10: { mode: 'semi', rate: 0.6, dmg: 0.9, kick: 1.3, reload: 1.2 },                                             // Roleta (SIX12): tambor de 6, rapida
  lmg_6: { rate: 0.95, dmg: 1, kick: 1.05, adsTime: 1.3, move: 0.96 },                                                   // Tamborim (RPD): tambor de 100, equilibrada
  lmg_7: { rate: 1.25, dmg: 1.2, kick: 0.9, spread: 0.85, adsTime: 1.35, move: 0.88, mag: 0.47, reload: 0.8 },         // Prato Raso (DP-28): prato de 47, lenta e certeira
  lmg_8: { rate: 0.8, dmg: 0.85, kick: 0.6, spread: 0.9, adsTime: 1.15, move: 1.06 },                                    // Maratona (Ultimax): a de menos coice, leve
  lmg_5: { rate: 1.45, dmg: 1.35, kick: 1.3, spread: 1.1, adsTime: 1.3, move: 0.76, mag: 0.2, reload: 0.55 },           // Lua Minguante (Chauchat): meia-lua de 20, lenta e pesada
  fusil_14: { mode: 'auto', rate: 1.1, dmg: 1.08, kick: 0.95, spread: 0.9, adsTime: 0.95, mag: 0.67 },                 // Cartola (EM2): bullpup agil (20)
  fusil_15: { mode: 'auto', rate: 1.15, dmg: 1.2, kick: 1.25, spread: 0.85, adsTime: 1.08, move: 0.97, mag: 0.67 },    // Trombone (RM277): bate forte, coice grande (20)
  fusil_16: { mode: 'auto', rate: 0.8, dmg: 0.88, kick: 0.85, hip: 0.95, mag: 0.67, rangeK: 0.75 },                     // Sussurro (AS Val): silenciador de fabrica, cospe rapido, alcance menor (20)
  sniper_5: { mode: 'bolt', rate: 1.2, dmg: 1.1, kick: 1.3, mag: 0.2, reload: 0.55, spread: 0.6, hip: 0.6 },                                   // Sentenca (Rolling Block): UM tiro e recarrega
  sniper_6: { mode: 'bolt', rate: 0.92, dmg: 1, kick: 0.9, adsTime: 0.9, move: 1.02 },                                  // Monoculo (DSR-1): bullpup, mira rapido (5)
  subfusil_14: { mode: 'auto', rate: 0.95, dmg: 0.9, kick: 0.85, mag: 2, reload: 1.35, adsTime: 1.08 },                // Caracol (Bizon): pente helicoidal de 64
  subfusil_15: { mode: 'auto', rate: 1.05, dmg: 1.05, kick: 0.9, spread: 0.9, adsTime: 1.05 },                          // Charleston (MP 28): classica e certinha (32)
  subfusil_16: { mode: 'auto', rate: 0.68, dmg: 0.8, kick: 1.2, spread: 1.3, hip: 0.8, move: 1.05 },                     // Pernilongo (Mac 10): zumbido de quadril (32), tem akimbo
  shotgun_4: { mode: 'semi', rate: 0.35, dmg: 1.15, kick: 1.6, spread: 0.85, mag: 0.334, reload: 1.1 },                // Dupla Caipira (Fox): cano duplo, 2 tiros seguidos
  shotgun_5: { mode: 'semi', rate: 0.6, dmg: 0.85, kick: 1.1, reload: 0.85 },                                           // Atchim (Spas-15): semi de pente (6), troca rapido
  shotgun_6: { mode: 'auto', rate: 0.35, dmg: 0.6, kick: 1.15, spread: 1.1, mag: 1.67, reload: 1.3 },                  // Bate-Bife (Jackhammer): automatica de tambor (10)
  shotgun_7: { mode: 'semi', rate: 0.75, dmg: 1.25, kick: 2, spread: 0.9, mag: 0.5, reload: 1.05 },                     // Canhao de Feira (Mag-10): calibre 10, 3 tiros
  pistol_12: { mode: 'semi', rate: 1.05, dmg: 0.94, spread: 0.9, hip: 0.95, kick: 0.85, mag: 0.67 },                    // Psiu (PB): silenciador de fabrica, nao troca bocal (8)
  pistol_13: { mode: 'semi', rate: 1.9, dmg: 1.55, kick: 1.2, spread: 0.8, mag: 0.5, reload: 1.35 },                    // Ponta-Cabeca (Mateba): revolver de cano baixo, coice menor que os outros (6)
  pistol_14: { mode: 'auto', rate: 0.6, dmg: 0.66, hip: 0.85, kick: 0.9, spread: 1.15, mag: 1.67 },                     // Matraquinha (Tec-9): automatica (20), tambor de 40, tem akimbo
  pistol_15: { mode: 'semi', rate: 1.5, dmg: 3.4, spread: 2.2, hip: 1, kick: 2.6, mag: 0.0834, reload: 1.6, rangeK: 0.35, fallR: 40 }, // Pederneira (Simeon North 1826): UM tiro, derruba ate ~5 m, depois perde forca (cai 2,5% por metro)                     // ferrolho classico (modelo novo 30/10)
};
// laminas: faca rapida e curta, machado/espada lento e com mais alcance (1 golpe sempre derruba)
// 15-17 = espadas (04/11): alcance de espada (3,4-3,9 m), mais lentas que faca; Corsario rapido, Lamina Real lenta e longa,
// Katana no meio (a melhor no conjunto, por isso abre por nivel)
const ML = [[0.6, 2.4], [1.0, 3.0], [0.55, 2.3], [1.15, 3.3], [1.05, 3.0], [0.62, 2.5], [0.95, 2.9], [0.85, 3.0], [0.55, 2.3], [1.0, 2.9], [0.5, 2.2], [1.0, 3.0], [0.9, 3.2], [0.95, 2.9], [1.0, 3.0], [0.8, 3.4], [1.2, 3.9], [0.9, 3.7], [0.85, 3.7]]; // 18 = Sabre de Neon: igual a Katana, um tico mais rapido
// 13/11 (pedido dele: 'ta mt longe', estilo facada do COD): alcance de todas as laminas x0,65 -> faca ~1,5 m, pesada ~2 m, espada ~2,5 m
ML.forEach(([rate, range], i) => { BODY_TRAITS['melee_' + i] = { mode: 'semi', rate: rate / 0.7, range: Math.round(range * 0.65 * 100) / 100 }; });
// Skins de MODELO da Loja (04/11, pedido dele: Futuristic Weapon Pack). Trocam o desenho de um corpo e mais nada: o
// corpo da skin (body) usa os stats do original (of), entao nao da vantagem. Posse: 'wskin:<id>' (shopstore). No Arsenal
// a skin vira uma variante com o nome dela, no modelo original. Pra skin nova: uma linha aqui + o desenho (arsenal.js
// WSKIN_MODELS) + o item da Loja (shop.js) + o nome (i18n ws_<id>).
export const WSKINS = {
  pulse: { of: 'fusil_3', body: 'wsk_pulse', wpn: 'rifle' },   // Pulse Gun: skin da Agulha
  fiction: { of: 'fusil_7', body: 'wsk_fiction', wpn: 'rifle' }, // Fictional Gun: skin da Relampago
};
export const WSKIN_OF = Object.fromEntries(Object.values(WSKINS).map(w => [w.body, w.of])); // corpo da skin -> corpo original
export const baseBody = (body) => WSKIN_OF[body] || body;
export const bodyTrait = (body) => BODY_TRAITS[baseBody(body)] || {};

// Variantes de elite: arma ja montada (modelo + pecas + camuflagem lendaria) que sai de desafio de elite.
// lo vem COMPLETA: pecas, tracado, cor/destaque e cor da mira combinando com a camo. mag: 'big' | 'small' = o
// cliente escolhe o maior/menor pente que encaixa no modelo (depende da geometria).
// mods multiplicam os status do arsenal (mesma regra: rate > 1 = mais lento, kick/spread/adsTime/reload > 1 = pior).
// Toda variante tem bonus E onus. O servidor usa dmg e rate pro limite de dano.
export const BLUEPRINTS = {
  bp_faisca:     { wpn: 'pistol',  mag: 'big', lo: { body: 'pistol_4', scope: 'pistol_scope_5', laser: 'laser_1', camo: 'tesla', tracer: 'spark', paint: '#7a3a18', accent: '#7fe6ff', retColor: 'white' },
                   mods: { rate: 0.86, dmg: 1.06, spread: 1.2, kick: 1.15 } },
  bp_fornalha:   { wpn: 'smg',     mag: 'big', lo: { body: 'subfusil_4', scope: 'subfusil_scope_5', handle: 'subfusil_handle_2', laser: 'laser_2', camo: 'hellfire', tracer: 'fire', paint: '#2a1a14', accent: '#ff6a1a', retColor: 'red' },
                   mods: { dmg: 1.1, rate: 0.94, move: 0.94, adsTime: 1.12 } },
  bp_pararaios:  { wpn: 'rifle',   mag: 'small', lo: { body: 'fusil_2', scope: 'fusil_scope_5', handle: 'fusil_handle_2', laser: 'laser_1', camo: 'tesla', tracer: 'spark', paint: '#7a3a18', accent: '#7fe6ff', retColor: 'white' },
                   mods: { dmg: 1.08, rate: 0.9, reload: 1.25, mag: 0.85 } },
  bp_grandefinal:{ wpn: 'shotgun', lo: { body: 'shotgun_2', scope: 'subfusil_scope_9', handle: 'subfusil_handle_6', laser: 'laser_2', camo: 'marquee', tracer: 'gold', paint: '#a3201a', accent: '#e3c14a', retColor: 'amber' },
                   mods: { spread: 0.78, dmg: 1.06, rate: 1.18, reload: 1.2 } },
  bp_matabarrao: { wpn: 'sniper',  mag: 'big', lo: { body: 'sniper_0', scope: 'sniper_scope_1', camo: 'inkwell', tracer: 'ink', paint: '#141210', accent: '#ece9e1', retColor: 'white' },
                   mods: { adsTime: 0.82, move: 1.06, dmg: 0.94, kick: 1.25 } },
  // 30/10: leva nova (camos lendarias geleira, lodo, eclipse, vitral)
  bp_geleira:    { wpn: 'sniper',  lo: { body: 'sniper_2', scope: 'sniper_scope_2', camo: 'glacier', tracer: 'ice', paint: '#dff6ff', accent: '#5fb3d9', retColor: 'white' },
                   mods: { dmg: 1.05, rate: 1.1, adsTime: 0.9, kick: 1.12 } },
  bp_lodo:       { wpn: 'smg',     mag: 'big', lo: { body: 'subfusil_7', scope: 'subfusil_scope_7', handle: 'subfusil_handle_3', laser: 'laser_2', camo: 'sludge', tracer: 'toxic', paint: '#2c4a08', accent: '#d8ff7a', retColor: 'white' },
                   mods: { rate: 0.92, spread: 1.15, reload: 0.9, dmg: 0.96 } },
  bp_eclipse:    { wpn: 'pistol',  mag: 'small', lo: { body: 'pistol_7', scope: 'pistol_scope_5', laser: 'laser_1', camo: 'eclipse', tracer: 'void', paint: '#0a0710', accent: '#ffd36b', retColor: 'amber' },
                   mods: { dmg: 1.12, rate: 1.12, mag: 0.85, move: 0.97 } },
  bp_vitral:     { wpn: 'shotgun', lo: { body: 'shotgun_1', scope: 'subfusil_scope_6', handle: 'subfusil_handle_3', laser: 'laser_2', camo: 'stainedglass', tracer: 'rainbow', paint: '#1b1916', accent: '#f2c94c', retColor: 'amber' },
                   mods: { spread: 0.86, dmg: 1.03, reload: 1.15, move: 0.96 } },
  // 30/10 (noite): uma variante por arma nova, camo lendaria exclusiva de cada
  bp_kintsugi:   { wpn: 'rifle',   lo: { body: 'fusil_12', scope: 'fusil_scope_2', handle: 'fusil_handle_2', laser: 'laser_1', camo: 'kintsugi', tracer: 'gold', paint: '#0b0b0c', accent: '#ffc24a', retColor: 'amber' },
                   mods: { dmg: 1.08, kick: 1.12, rate: 1.04, move: 0.98 } },
  bp_placa:      { wpn: 'rifle',   lo: { body: 'fusil_11', scope: 'fusil_scope_5', handle: 'subfusil_handle_3', laser: 'laser_2', camo: 'circuit', tracer: 'spark', paint: '#04170c', accent: '#3df5e6', retColor: 'green' },
                   mods: { spread: 0.88, adsTime: 0.92, dmg: 0.97, reload: 1.08 } },
  bp_galaxia:    { wpn: 'rifle',   mag: 'small', lo: { body: 'fusil_12', scope: 'fusil_scope_6', handle: 'subfusil_handle_6', laser: 'laser_1', camo: 'galaxy', tracer: 'void', paint: '#08051a', accent: '#ff6ad5', retColor: 'white' },
                   mods: { dmg: 1.06, spread: 0.9, rate: 1.1, mag: 0.9 } },
  bp_gibi:       { wpn: 'smg',     mag: 'big', lo: { body: 'subfusil_13', scope: 'subfusil_scope_7', handle: 'subfusil_handle_3', laser: 'laser_1', camo: 'stainedglass', tracer: 'ink', paint: '#f6efdc', accent: '#ff2a7a', retColor: 'red' },
                   mods: { rate: 0.92, kick: 1.1, mag: 1.1, spread: 1.08 } },
  bp_plasma:     { wpn: 'shotgun', lo: { body: 'shotgun_3', scope: 'subfusil_scope_9', handle: 'subfusil_handle_6', laser: 'laser_2', camo: 'hellfire', tracer: 'fire', paint: '#2a0628', accent: '#ff8a1a', retColor: 'amber' },
                   mods: { dmg: 1.05, rate: 1.08, spread: 1.1, move: 0.97 } },
  bp_aurora:     { wpn: 'sniper',  lo: { body: 'sniper_4', scope: 'sniper_scope_1', laser: 'laser_2', camo: 'galaxy', tracer: 'ice', paint: '#020615', accent: '#3dffa0', retColor: 'green' },
                   mods: { adsTime: 0.9, dmg: 0.97, move: 1.02, reload: 1.1 } },
};
Object.assign(BLUEPRINTS, BM_VARIANTS); // Mercado Negro (08/11): bm_<modelo>_<n>, com bm: true (posse pela Loja, nunca por desafio)
export const bpMods = (bp) => BLUEPRINTS[bp]?.mods || {};
