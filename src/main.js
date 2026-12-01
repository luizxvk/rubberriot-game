import { myDivTag, divChip, divTagText } from './divview.js'; // divisoes (16/11)
import './glbshrink.js'; // antes de qualquer modelo carregar
import * as THREE from 'three';
import { offscreen } from './offscreen.js';
import { buildWorld, buildObjectives, FX, FX_Q, LASER_BODY, preloadMap, anvilMesh } from './world.js';
import { EscortView } from './escortview.js';
import { rankResult, rankSync, TIERS, myTier, tierOf, badgeSvg } from './rank.js';
import { Character, CHAR_LOD, HOSE_FRAME } from './character.js';
import { MobChar } from './mobchar.js';
import { Flashlights } from './flashlight.js';
import { GunLights } from './gunlights.js';
let flash = null; // lanterna (so no Estudio Tinteiro escuro)
let gunL = null; // lanterna de arma + reflexo de luneta (04/11)
import { ViewModel } from './viewmodel.js';
import { makePipeline, makeMenuPipeline } from './post.js';
import { makeFsr } from './fsr.js';
import { Tutorial, keyLabel } from './tutorial.js';
import { Range } from './range.js';
import { trainBox } from '../shared/escort.js';
import { heistBoxes, trainBoxesFor, TR, heistCfg, carSite, carDoors, CAR_IDS } from '../shared/heist.js';
import { TrainView } from './trainview.js';
import { borDoorBoxes } from '../shared/borroes.js';
import { useBinds, bindLabel } from './binds.js';
import * as ARS from './arsenal.js'; // so pro atalho de depuracao window.__A
import { Player } from './player.js';
import { renderEndZp } from './zpview.js';
import { startEndSlides } from './endslides.js';
import { Podium } from './podium.js';
import { warmDeathFx, deathWarmGroup } from './deathfx.js';
import { comicWarmGroup, setComicTexQ } from './comictex.js';
import { blobMesh, blobBegin, blobAdd, blobEnd, blobClear } from './blobshadow.js'; // Q2: sombra redonda
import { preloadLookGlb, natalOn } from './lookglb.js';
const menuTrack = () => (natalOn() ? 'music_natal' : 'music'); // 27/11 b (Natal N11): trilha de Natal no menu e no lobby em dezembro
import { mountAdvent } from './advent.js'; // 27/11 b: Natal
import { mountNatalHud } from './natalhud.js';
import { makeGalFX } from './galinheirofx.js'; // 27/11: clima do Galinheiro (nevoa rasteira, luzes leves, poeira)
import { beamGroup, beamHide, beamRemote, beamRemoteHideFrom } from './beamfx.js';
const BEAM_A = new THREE.Vector3(), BEAM_B = new THREE.Vector3(); // feixe dos outros: vetores reaproveitados (nada novo por quadro)
import { wornDances, bannerOpen } from './lookstore.js';
import { kbBinds, padBinds, PAD_BTN, keyName } from './binds.js';
import { initPocket, openPocket } from './pocket.js';
import { startFit } from './fit.js';
import { startArrows } from './arrows.js';
startFit(); startArrows();
import { danceLen } from './dances.js';
import { DanceFx } from './dancefx.js';
import { OVER_STATS } from '../shared/core.js';
import { podiumSpot } from '../shared/podiumspot.js';
import { startPresence } from './presence.js';
import { DESKTOP_APP } from '../shared/version.js';
import { metaGet, metaPost, pushSoon, sessionPing, requestReset, me as rovexMe, inRovex, inviteRoom, isGuest as rovexGuest, guestName as rovexGuestName, AUTH_URL } from './rovex.js';
import { Hud, STREAK_SVG, DEATH_SVG, BOOM_SVG } from './hud.js';
import { Input, isTouch, buildTouch, applyHudLayout, applyHudPieces, HUD_PIECES, setFireButton, lockPointer, setRawMouse } from './input.js';
import { Pad } from './gamepad.js';
import { LocalNet, WsNet, SplitNet, soloNet, WorkerNet } from './net.js';
import { SS } from './ssboot.js';
import { Chat } from './chat.js';
import { QuickChat } from './quickchat.js';
import { audio } from './audio.js';
import { HEIST, MODES, WEAPONS, STREAKS, LETHALS, TACTICALS, pickStreaks, GUN_LADDER, wpnOfBody, PRIMARIES, BLUEPRINTS, SKILLS, SKILL_SLOTS, FIELD, BR, AMMO, NADES, BLITZ_XP, BHOP_XP, HC, GADGETS, isSilenced, INTEGRAL_SIL, SIL_AS_RIFLE, botBodyPool } from '../shared/weapons.js';
import { makeHookView } from './hookview.js';
import { SKILL_ICONS as HOOK_ICONS } from './skillicons.js';
import { nadeLaunch, nadeStep } from '../shared/core.js';
import { EV, currentEvent, META, metaWeek } from '../shared/events.js';
import { wantedPoster, shareFile, ClipRec } from './share.js';
import { updateCamoFx } from './camofx.js';
import { elitePulso, loadMe } from './rovex.js';
import { figEvent, figCheck, figMatchStart, figMatchGot, figCard, figSetPush, figReload } from './figs.js'; // 26/11: Figurinhas
import { wpnMaxCount, unlockAllOn } from './progress.js';
import { shopOwned } from './shopstore.js'; // 26/11: Figurinhas (skins e Mercado Negro do dia)
import { SHOP_ITEMS, eliteOnly } from '../shared/shop.js';
import { bmShowcase, BM_ALL } from '../shared/blackmarket.js';
import { rotationPlan, MODE_FIXED, weeklyModes, weekendModes, isWeekend } from '../shared/rotation.js'; // 27/11 b: rodizio de modos e mapas
import { tracerOf } from './tracerfx.js';
import { propBoxes, getMap, hasLOS, raycast } from '../shared/map.js';
import { LobbyCam } from './lobbycam.js'; // camera de cinema do lobby (07/11)
import { modeTipsTick, modeTipsHide } from './modetips.js'; // dicas por modo na partida (07/11)
const lobbyCam = new LobbyCam();
if (import.meta.env.DEV) window.__lobbyCam = lobbyCam; // depurar as tomadas do lobby
import { attachCharm, tickCharm } from './charms.js';
import { attachKc } from './killcounter.js';
import { applyStickers, pickOnGun, nudgeOnGun } from './stickers.js';
import { loadArsenal, getLoadouts, scopeTarget, freeScope, nativePart, handleFits, convOptions, muzzleOptions, CONV_KITS } from './arsenal.js';
import { initMenus, applyCrosshair } from './ui.js';
import { t, wName, setLang, getLang, modeName } from './i18n.js';
import { outlinesOn, ink, PAL, OUTLINE_FAR, OUTLINE_CFG, cullOutlines, isSharedGeo, smoothCacheSize, rigidCacheSize, dropObj } from './toon.js';
import { SKIN_CODE, skinMat } from './looks3d.js';
import { MAX_LEVEL, AMMO_LVL, MUZZLE_LVL, BODY_MIN_LVL, addXp, boostSync, boostInfo, boostUse, boostTick, wboostInfo, wboostTick, BOOST_ELITE, XP, onProgress, progressInfo, partReq, partUnlocked, camoUnlocked, cgCam, level, levelXp, unlockLevel, setBodyResolver, grantMeta, statAdd, statMax , wpnTrack, wpnTracked } from './progress.js';
import { Lobby, runLoading, loadProgress, hideLoading } from './lobby.js';
import { funil, reportaErro } from './funil.js';
import { unlockDone, LOCKED_BY, track, grantTutorial, missionById, MIS_ZP, misKey } from './challenges.js';
import { camoTime, CAMOS } from './camos.js';
import { BrView } from './brview.js';
import { tip, tipClose } from './tips.js';
import { wornLook } from './lookstore.js';
import { botLook } from '../shared/looks.js';
import { floorAt } from '../shared/nav.js';
import { shootPanels, stripHtml, paintKc } from './killcam.js';
import { Replay } from './replay.js';
import { passEvent, renderEndPass, passArt, passName } from './passview.js';
import { PASS, PASS_FREE } from './pass.js';
import { startHomeTour, homeTourSeen } from './hometour.js';
import { FieldView } from './fieldview.js';
import { MatchVote } from './matchvote.js';
import { BhTrapView } from './bhtrapview.js';
import { BhFloor, FLOOR } from './bhfloor.js';
import { StrikeView, heliMesh, heliReady, bomberMesh, sentryMesh, beaconMesh, ammoboxMesh, planeMesh, trainMesh, handMesh } from './strikeview.js';
import { HeistView } from './heistview.js';
import { CarView } from './carview.js';
import { BorView } from './borview.js';
import { SKILL_ICONS } from './skillicons.js';
import { bannerHtml } from './banners.js';
import { BANNERS, bannerOk, BANNER_DEFAULT } from '../shared/banners.js';
import { isSaber, CATEGORY, LASERS, partName, unlockedLoadout, buildGun, disposeGun, buildPartPreview, bpLoadout, boxLoadout, defaultLoadout, infectLoadout, arsenalLoaded } from './arsenal.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- ajustes ----------
// sensibilidade (05/11, pedido dele): cada aparelho tem a sua. O save vai pra conta: jogar no celular nao mexe na do PC, nem o contrario
const DEFAULTS = { hideOtherFx: false /* 19/11: Ajustes > Video, esconde efeito/skin animada dos outros (mais leve) */, voSubs: !matchMedia('(pointer: coarse)').matches /* 13/11 (pedido dele): legenda do narrador so no PC por padrao */, adsMode: matchMedia('(pointer: coarse)').matches ? 'toggle' : 'hold', scopeQ: 'fast', v: 5, banner: 'ingresso', primary: 'smg', fov: 90, fovScale: 1, sens: 1, adsSens: 0.8, touchSens: 1, touchAdsSens: 0.8, padAdsSens: 0.8, mouseSmooth: 'off', mouseAccel: 0, padSens: 1, padSmooth: 'low', padAccel: 0, leanMode: 'hold', rawMouse: true, gunSway: true, vmFov: 58, invertY: false, master: 0.8, music: 0.45, sfx: 1, vo: 0.7, grain: 0.6, film: 'color', res: 0.8, showFps: false, holdCrouch: false, tracer: 'chalk', autoSprint: false, name: '', aimAssist: true, autoFire: true, xhair: 'cross', xhairColor: '#ece9e1', threatRing: true, skills: [], field: 'umbrella', autoChute: isTouch, autoReload: isTouch, dmgNums: true, adsFireBtn: true, fireLBtn: true, modeTips: true, draw: isTouch ? 'near' : 'mid' /* 19/11: celular comeca no Perto (agora proporcional ao mapa) */, aa: '2x', hudMode: 'full', outl: isTouch ? 'eco' : 'near', chars: isTouch ? 'low' : 'mid', gfxPreset: 'custom', fpsCap: '0', dynRes: isTouch, fxQ: isTouch ? 'low' : 'mid', upscale: isTouch ? 'off' : 'fsr', fsrSharp: 0.8, texQ: 'auto', shakeK: 1, fireShakeK: 1, bobK: 1, flashK: 1 /* 27/11: aba Acessibilidade */, retroPx: false /* 27/11: tela retro pixelada (liga/desliga, ligada = 50%) */, winMode: 'max', winSize: '1600x900' }; // field: guarda-chuva por padrao (sem escolha o selo nem aparecia); nivel 2 ainda vale
let settings = { ...DEFAULTS };
try {
  const saved = JSON.parse(localStorage.getItem('rr_settings') || '{}');
  // versao 3: o filtro brutal saiu; quem estava nele volta pra pelicula colorida
  if (saved.film === 'brutal') saved.film = 'color';
  // 30/10: skills que sairam do jogo (Cuca Dura, Pe de Pano) somem do save
  if (Array.isArray(saved.skills)) saved.skills = saved.skills.filter(k => SKILLS[k]);
  // versao 4: quem ja tinha ajustado leva o valor pro toque e pro controle (o do controle era multiplicado pelo do mouse)
  if ((saved.v || 0) < 4 && saved.sens != null) { saved.touchSens ??= saved.sens; saved.touchAdsSens ??= saved.adsSens ?? 0.8; saved.padAdsSens ??= saved.adsSens ?? 0.8; saved.padSens = Math.max(0.3, Math.min(2.5, (saved.padSens ?? 1) * saved.sens)); }
  // versao 5 (07/11, pedido dele): grafico padrao = resolucao 80%, desenho medio, antisserrilhado 2x; aplica uma vez em todo mundo, depois cada um muda
  if ((saved.v || 0) < 5) { saved.res = 0.8; saved.draw = 'mid'; saved.aa = '2x'; }
  Object.assign(settings, saved, { v: 5 });
} catch { /* sem storage */ }
// 28/11 (bug dele: "deixei no alto, volta pro low"): ajuste so ficava no navegador; ao reabrir, o save da conta (velho) entrava
// por cima. Agora todo ajuste sobe pra conta junto com o resto do save
function saveSettings() { try { localStorage.setItem('rr_settings', JSON.stringify(settings)); } catch { /* */ } applySettings(); pushSoon(); }

// ---------- render ----------
const canvas = $('gl');
// 08/11 (log: 14x "Error creating WebGL context"): placa fraca/sem memoria recusa o modo de alto desempenho. Tenta de novo
// no modo padrao do navegador antes de desistir (o boot.js mostra o aviso se as duas falharem)
const renderer = (() => { try { return new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); } catch (e) { reportaErro(e, 'gl alto desempenho'); return new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'default' }); } })(); // 07/11: antisserrilhado so no composer (Ajustes > Video)
if (import.meta.env.PROD) renderer.debug.checkShaderErrors = false; // 08/11 (desempenho): a checagem lia o resultado do shader na hora e a linha principal esperava a GPU a cada material novo
// celular sem memoria de video perde o contexto do WebGL (tela fica branca/preta): segura o contexto pro
// navegador devolver (o three refaz tudo na volta) e manda o aviso pro servidor
// log 02/11: 3 celulares Android perderam o contexto no meio da partida = a "tela branca" que relataram. Agora: aviso
// na tela, resolucao cai um degrau (menos memoria de video na volta) e, se o navegador nao devolver em 5 s, recarrega
let glLostT = 0;
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  reportaErro(new Error('webgl contexto perdido'), 'gl ' + G.state + '/' + G.mode);
  $('glLost').hidden = false;
  settings.res = Math.max(0.5, Math.round((settings.res - 0.15) * 100) / 100);
  try { localStorage.setItem('rr_settings', JSON.stringify(settings)); } catch { /* */ }
  clearTimeout(glLostT);
  glLostT = setTimeout(() => location.reload(), 5000);
});
canvas.addEventListener('webglcontextrestored', () => { clearTimeout(glLostT); $('glLost').hidden = true; applySettings(); });
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
// distancia de desenho (03/11): curta pra todos; a luneta mirando enxerga longe
// 07/11 (pedido dele): volta a opcao nos Ajustes (Curta/Media/Longa); a nevoa acompanha e esconde o corte
const DRAW_DIST = { near: 75, mid: 110, far: 160, scope: 500 };
// 19/11 (pedido dele: "no Xilindro, mesmo no minimo, desenha tudo"): a distancia era em metros fixos e o Perto (75 m) e quase o
// Xilindro inteiro (80 m de lado). Agora sai da diagonal do mapa: Perto = 45%, Medio = 70%, Longe = 100% (teto nos valores de antes;
// mapa grande fica igual). Cache por mapa
const drawDist = (k) => { const A = G.M?.arena || 60, D = A * 2 * Math.SQRT2; if (k === 'scope') return DRAW_DIST.scope;
  const f = { near: [0.45, 40], mid: [0.7, 60], far: [1, 90] }[k] || [0.7, 60]; return Math.round(Math.min(DRAW_DIST[k] || DRAW_DIST.mid, Math.max(f[1], D * f[0]))); };
const camera = new THREE.PerspectiveCamera(settings.fov, 1, 0.1, 500); // 05/11: near 0,05 pra 0,1 dobra a precisao de profundidade (malha piscando de longe)
camera.rotation.order = 'YXZ';
// luneta 3D: a lente mostra esta camera ampliada (picture-in-picture)
const scopeRT = new THREE.WebGLRenderTarget(isTouch ? 384 : 640, isTouch ? 384 : 640);
scopeRT.texture.colorSpace = THREE.SRGBColorSpace;
scopeTarget.texture = scopeRT.texture;
const scopeCam = new THREE.PerspectiveCamera(20, 1, 0.5, 500);
// luneta termica: mascara de quem esta na lente (branco) por cima do mundo em preto. O mundo escreve a
// profundidade antes, entao parede tapa o calor (nada de ver atraves de parede); fumaca nao escreve, entao nao tapa.
const maskRT = new THREE.WebGLRenderTarget(isTouch ? 192 : 320, isTouch ? 192 : 320);
scopeTarget.mask = maskRT.texture;
const CHAR_LAYER = 2;
const maskBlack = new THREE.MeshBasicMaterial({ color: 0x000000 }), maskWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
const maskBg = new THREE.Color(0);
function thermalMask() {
  for (const r of G.remotes.values()) if (r.alive && r.char.root.visible) r.char.root.traverse(o => { if (!o.isSprite) o.layers.enable(CHAR_LAYER); });
  const bg = scene.background, fog = scene.fog;
  scene.background = maskBg; scene.fog = null;
  renderer.setRenderTarget(maskRT);
  scene.overrideMaterial = maskBlack; renderer.render(scene, scopeCam);
  scene.overrideMaterial = maskWhite; scopeCam.layers.set(CHAR_LAYER);
  renderer.autoClear = false; renderer.render(scene, scopeCam); renderer.autoClear = true;
  scopeCam.layers.set(0); scene.overrideMaterial = null; scene.background = bg; scene.fog = fog;
}
const vm = new ViewModel();
const lobby = new Lobby({ onReady: (v) => G.net && G.net.send({ t: 'ready', v }), onStart: () => G.net && G.net.send({ t: 'start' }), onTeam: (team) => G.net && G.net.send({ t: 'team', team }), onCfg: (cfg) => { try { localStorage.setItem('rr_lastcfg', JSON.stringify(cfg)); } catch { /* */ } G.net && G.net.send({ t: 'cfg', ...cfg }); }, onLeave: () => quitGame(), onKick: (id) => G.net && G.net.send({ t: 'kick', id }), onGiveHost: (id) => G.net && G.net.send({ t: 'giveHost', id }) });
const laserDot = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, '#fff'); gr.addColorStop(0.25, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  sp.visible = false; sp.renderOrder = 5; scene.add(sp);
  return sp;
})();
const tmpV2 = new THREE.Vector3();
// bomba de desenho: tres bananas de dinamite amarradas e um despertador com a luz que pisca
const bombMesh = (() => {
  const g = new THREE.Group();
  for (const [x, z] of [[-0.12, 0], [0.12, 0], [0, 0.11]]) { const s = ink(new THREE.CylinderGeometry(0.085, 0.085, 0.5, 12), PAL.red, 0.012); s.rotation.z = Math.PI / 2; s.position.set(0, 0.09 + (z ? 0.13 : 0), x + z * 0); s.position.z = x; s.position.y = z ? 0.22 : 0.09; g.add(s); }
  const band = ink(new THREE.BoxGeometry(0.06, 0.34, 0.36), PAL.dark, 0.008); band.position.y = 0.15; g.add(band);
  const clock = ink(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 18), PAL.white, 0.01); clock.rotation.x = Math.PI / 2; clock.position.set(0, 0.2, 0.2); g.add(clock);
  for (const s of [-1, 1]) { const bell = ink(new THREE.SphereGeometry(0.045, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0xd8b24a, 0.006); bell.position.set(s * 0.07, 0.31, 0.2); bell.rotation.z = -s * 0.5; g.add(bell); }
  const light = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3020 }));
  light.position.set(0, 0.34, 0); g.add(light);
  g.userData.light = light; g.visible = false; scene.add(g);
  return g;
})();
let bombBeep = 0;
const { composer, film, vmPass, setAA } = makePipeline(renderer, scene, camera, vm);
const menuPipe = makeMenuPipeline(renderer); // Visual e Arsenal com antisserrilhado (07/11)
// FSR 1.0 (14/11, pedido dele): Resolucao < 100% = cena menor ampliada pela AMD; a janela fica sempre no tamanho cheio
const fsr = makeFsr(renderer); fsr.attach(composer); fsr.attach(menuPipe.composer);

// resolucao: a escolhida nos Ajustes x a resolucao dinamica (10/11, pedido dele: graficos mais amplos). A dinamica baixa ate 55%
// quando o FPS cai abaixo da meta na partida e volta subindo devagar quando sobra folga
const nativePR = () => Math.min(devicePixelRatio, isTouch ? 1.5 : 2);
// tela cheia do app de PC (14/11, pedido dele): a resolucao escolhida vale DE VERDADE na tela cheia. O navegador nao troca o modo
// de video do monitor, entao a cena e desenhada nessa resolucao e ampliada pra tela inteira (FSR), igual jogo nativo em 720p
const fullResK = () => { if (!window.rrDesktop || settings.winMode !== 'full' || !settings.winSize) return 1; const w = +settings.winSize.split('x')[0]; return w ? Math.min(1, w / (innerWidth * nativePR())) : 1; };
const basePR = () => nativePR() * fullResK() * settings.res * (SS ? (SS.n > 2 ? 0.8 : 0.9) : 1);
// FSR so quando ha o que ampliar e fora da tela dividida (la cada tela ja e pequena; o custo do passe nao compensa)
const sceneScalePR = () => basePR() * dynK;
const fsrWanted = () => settings.upscale === 'fsr' && !SS && sceneScalePR() < nativePR() * 0.97;
function setPR() { fsr.on = fsrWanted(); renderer.setPixelRatio(fsr.on ? nativePR() : sceneScalePR()); }
let dynK = 1, dynN = 0, dynT = 0, lastDraw = 0, dynBad = 0, dynGood = 0, dynChg = 0;
function dynResTick(now) {
  dynN++;
  if (now - dynT < 1000) return;
  const fps = dynN * 1000 / (now - dynT); dynN = 0; dynT = now;
  if (!settings.dynRes || G.state !== 'game' || document.hidden) return;
  const goal = Math.min(+settings.fpsCap || 60, 60), was = dynK;
  // 19/11 (perfil do celular): cada troca refaz o tamanho da tela e dos alvos de desenho (~110 ms parado no celular) e o FPS que
  // oscilava em volta da meta trocava TODO segundo (travadinha por segundo). Agora: 2 s seguidos ruins pra descer (degrau maior),
  // 5 s seguidos com folga pra subir, e no minimo 4 s entre trocas
  dynBad = fps < goal * 0.85 ? dynBad + 1 : 0; dynGood = fps > goal * 0.97 ? dynGood + 1 : 0;
  if (now - dynChg < 4000) return;
  if (dynBad >= 2) dynK = Math.max(0.55, dynK - 0.12);
  else if (dynGood >= 5 && dynK < 1) dynK = Math.min(1, dynK + 0.06);
  if (dynK !== was) { dynChg = now; dynBad = dynGood = 0; setPR(); resize(); }
}
function applySettings() {
  if (G.hideFxWas !== !!settings.hideOtherFx) { const had = G.hideFxWas != null; G.hideFxWas = !!settings.hideOtherFx; if (had) reapplyOtherLooks(); }
  ARS.RET_GLOW.value = Math.max(0, Math.min(1, settings.retGlow ?? 0.1)); // brilho da reticula (14/11): vale na hora pra toda lente
  document.body.style.setProperty('--hud-k', settings.hudScale || 1); // escala da HUD (08/11)
  document.body.classList.toggle('hud-simple', settings.hudMode === 'simple'); // HUD simples (01/11): botoes extras guardados no ⋯
  setPR(); // tela dividida: 2-4 desenhos por quadro; dynK = resolucao dinamica (10/11)
  FX_Q.k = { low: 0.5, mid: 1, high: 1.4 }[settings.fxQ] ?? 1; // particulas (10/11)
  setComicTexQ(settings.texQ); // 28/11: desenho de quadrinho do mapa segue Texturas na hora
  FX_Q.low = settings.fxQ === 'low'; // 27/11 b (pedido dele): modo leve (sombra, cantos, reflexo, luzes da noite, Natal, nuvens, bonecos longe e pocas); o do mapa vale no proximo mapa
  fsr.setSharp(settings.fsrSharp ?? 0.8);
  if (!settings.dynRes && dynK !== 1) { dynK = 1; setPR(); }
  window.rrDesktop?.setAngle?.(settings.angle || 'auto'); // modo grafico do app de PC (14/11): o app usa ao reabrir
  window.rrDesktop?.setWindow(settings.winMode === 'win' ? settings.winSize : settings.winMode); // app de PC (14/11): janela com tamanho / maximizada / tela cheia
  resize();
  { const n = { off: 0, '2x': 2, '4x': 4, '8x': 8 }[settings.aa] ?? (isTouch ? 0 : 4); setAA(n); menuPipe.setAA(n); } // antisserrilhado (07/11)
  { const O = { eco: [40, 12], near: [90, 45], full: [1e9, 1e9] }[settings.outl] || [90, 45]; OUTLINE_CFG.map = O[0]; OUTLINE_CFG.thin = O[1]; CHAR_LOD.vfar = O[0]; const C = { low: [11, 20], mid: [18, 34], high: [34, 1e9] }[settings.chars] || [18, 34]; CHAR_LOD.far = C[0]; CHAR_LOD.hull = C[1]; } // 09/11
  film.uniforms.grain.value = settings.grain;
  film.uniforms.retro.value = settings.retroPx ? 0.5 : 0; // 27/11 (pedido dele): tela retro pixelada, liga/desliga na Acessibilidade; ligada = 50%
  film.uniforms.mode.value = settings.film === 'bw' ? 0 : settings.film === 'full' ? 2 : 1;
  audio.setVolumes(SS?.vol || { master: settings.master, music: settings.music, sfx: settings.sfx, vo: settings.vo ?? 0.7 }); // tela dividida: volume do PC, igual nas telas
  input.settings = settings; useBinds(settings);
  setRawMouse(settings.rawMouse);
  setFireButton(input);
  applyCrosshair($('cross'), settings);
}
function resize() {
  const w = innerWidth, h = innerHeight;
  setPR(); // entrar/sair da tela cheia muda a conta da resolucao
  renderer.setSize(w, h, false);
  composer.setSize(w, h);
  composer.setPixelRatio(sceneScalePR()); // com FSR a cena fica menor que a janela; sem ele sao iguais
  menuPipe.composer.setSize(w, h); menuPipe.composer.setPixelRatio(sceneScalePR());
  camera.aspect = w / h; camera.updateProjectionMatrix();
  vm.camera.aspect = w / h; vm.camera.updateProjectionMatrix();
  smithCam.aspect = w / h; smithCam.updateProjectionMatrix();
  film.uniforms.aspect.value = w / h;
  film.uniforms.rez.value.set(w, h).multiplyScalar(sceneScalePR()); // tela retro (Acessibilidade)
}
addEventListener('resize', resize);
// adesivo (13/11): no Arsenal, com um adesivo escolhido, o dedo/mouse EM CIMA da arma arrasta ele; fora da arma gira como sempre
let stkEdit = null, stkDrag = false; const stkRay = new THREE.Raycaster();
// previa do brilho da reticula nos Ajustes (14/11, pedido dele): o MESMO shader da lente, desenhado pelo renderer do jogo num alvo
// pequeno e copiado pro canvas da tela, em cima de um fundo de rua clara (onde a mira apagava). Reticula/cor = as da arma principal
let retPv = null;
function retPreview(cv) {
  if (!cv) return;
  const N = 160;
  if (!retPv) { const sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2); cam.position.z = 1; retPv = { sc, cam, rt: new THREE.WebGLRenderTarget(N, N), px: new Uint8Array(N * N * 4), key: '' }; }
  const lo = G.loadouts?.[settings.primary] || {}, ret = lo.ret && lo.ret !== 'auto' ? lo.ret : 'dot', col = lo.retColor || 'red', key = ret + col;
  if (retPv.key !== key) { for (const m of retPv.sc.children) m.material.dispose(); retPv.sc.clear(); const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ARS.retLensMaterial(ret, col)); m.material.uniforms.uOn.value = 1; retPv.sc.add(m); retPv.key = key; }
  const prev = renderer.getRenderTarget(), pc = renderer.getClearColor(new THREE.Color()), pa = renderer.getClearAlpha();
  renderer.setRenderTarget(retPv.rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(retPv.sc, retPv.cam);
  renderer.readRenderTargetPixels(retPv.rt, 0, 0, N, N, retPv.px); renderer.setRenderTarget(prev); renderer.setClearColor(pc, pa);
  const g = cv.getContext('2d'), W = cv.width, H = cv.height, img = new ImageData(N, N);
  for (let y = 0; y < N; y++) img.data.set(retPv.px.subarray((N - 1 - y) * N * 4, (N - y) * N * 4), y * N * 4); // alvo vem de baixo pra cima
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#e9e4d8'); bg.addColorStop(0.55, '#d8d2c4'); bg.addColorStop(1, '#bdb6a6'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = '#a9a294'; g.fillRect(W * 0.08, H * 0.22, W * 0.3, H * 0.4); g.fillStyle = '#f4f1e8'; g.fillRect(W * 0.62, H * 0.12, W * 0.3, H * 0.5); // casas de fundo
  const tmp = document.createElement('canvas'); tmp.width = tmp.height = N; tmp.getContext('2d').putImageData(img, 0, 0);
  const s = Math.min(W, H) * 0.92; g.drawImage(tmp, (W - s) / 2, (H - s) / 2, s, s);
  g.strokeStyle = '#141210'; g.lineWidth = 6; g.beginPath(); g.arc(W / 2, H / 2, s / 2 - 3, 0, 7); g.stroke(); // aro da mira
}
const smithCenterPick = () => { const g = smithHolder.children[0]; if (!g) return null; g.updateWorldMatrix(true, true); const bx = new THREE.Box3(); g.traverse(o => { if (o.isMesh && !o.userData.noFx && !o.userData.stk && !o.material?.transparent) bx.expandByObject(o); }); if (bx.isEmpty()) return null;
    const c = bx.getCenter(new THREE.Vector3()).project(smithCam), cx = (c.x + 1) / 2 * innerWidth, cy = (1 - c.y) / 2 * innerHeight;
    for (let r = 0; r <= 240; r += 12) for (let k = 0, n = r ? Math.ceil(r / 4) : 1; k < n; k++) { const a = k / n * Math.PI * 2, h = smithPick(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.6); if (h) return h; }
    return null; };
function smithPick(x, y) { const g = smithHolder.children[0]; if (!g) return null; g.updateWorldMatrix(true, true); stkRay.setFromCamera(new THREE.Vector2(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1), smithCam); return pickOnGun(g, stkRay); }
addEventListener('pointerdown', e => { if (!stkEdit || ui?.screen !== 'arsenal' || !(e.target === canvas || e.target.id === 'menu')) return; const h = smithPick(e.clientX, e.clientY); if (!h) return; stkDrag = true; e.stopImmediatePropagation(); stkEdit.move(h); }, true);
addEventListener('pointermove', e => { if (!stkDrag) return; const h = smithPick(e.clientX, e.clientY); if (h) stkEdit?.move(h); });
addEventListener('pointerup', () => { stkDrag = false; });
{ let x0 = null, smith = false; addEventListener('pointerdown', e => { if (ui?.screen === 'look' && e.target === canvas) { x0 = e.clientX; smith = false; } else if (ui?.screen === 'arsenal' && (e.target === canvas || e.target.id === 'menu')) { x0 = e.clientX; smith = true; } }); addEventListener('pointermove', e => { if (x0 !== null) { const d = (e.clientX - x0) * 0.01; if (smith) { smithDrag += d; smithIdle = 0; if (Math.abs(d) > 0.02 && !smithSeen) { smithSeen = true; try { localStorage.setItem('rr_smith_hint', '1'); } catch { /* */ } $('smithHint').hidden = true; } } else lookDrag += d; x0 = e.clientX; } }); addEventListener('pointerup', () => { x0 = null; }); }

// cena do gunsmith: arma girando num fundo de papel, cores de verdade
const smithScene = new THREE.Scene();
// 14/11 (pedido dele: fundo escuro no Arsenal, tema do Rubber Riot): a vitrine vira o PALCO de um teatro de variedades com a
// plateia apagada. Coxia tinta-marrom, canhao de luz quente atras da arma, cortina de veludo vinho nos lados com bambinela em
// cima, beira do palco de tabua embaixo e a granulacao do filme. Desenhado num canvas 2D (fica atras da interface, dentro da cena)
function smithBackdrop() {
  const W = Math.max(640, Math.round(innerWidth * 0.7)), H = Math.max(360, Math.round(innerHeight * 0.7)), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), cx = W * 0.5, cy = H * 0.44, fy = H * 0.8;
  g.fillStyle = '#17130f'; g.fillRect(0, 0, W, H);
  // canhao de luz: oval quente, mais largo que alto (a arma e comprida)
  const R = Math.max(W, H) * 0.42, sp = g.createRadialGradient(cx, cy, 0, cx, cy, R);
  sp.addColorStop(0, 'rgba(246,231,196,0.22)'); sp.addColorStop(0.5, 'rgba(246,231,196,0.08)'); sp.addColorStop(1, 'rgba(246,231,196,0)');
  g.save(); g.translate(cx, cy); g.scale(1.45, 0.82); g.fillStyle = sp; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.restore();
  // palco: tabuas em perspectiva, beira de madeira e a poca de luz no chao
  g.fillStyle = '#271c14'; g.fillRect(0, fy, W, H - fy);
  g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 2;
  for (let k = -10; k <= 10; k++) { const x0 = cx + k * W * 0.045, x1 = cx + k * W * 0.11; g.beginPath(); g.moveTo(x0, fy); g.lineTo(x1, H); g.stroke(); }
  const pool = g.createRadialGradient(cx, fy + (H - fy) * 0.35, 0, cx, fy + (H - fy) * 0.35, W * 0.32); pool.addColorStop(0, 'rgba(246,231,196,0.16)'); pool.addColorStop(1, 'rgba(246,231,196,0)');
  g.save(); g.translate(cx, fy); g.scale(1, 0.28); g.translate(-cx, -fy); g.fillStyle = pool; g.fillRect(0, fy, W, (H - fy) * 4); g.restore();
  g.fillStyle = '#3a2a1d'; g.fillRect(0, fy - 4, W, 7); g.fillStyle = '#141210'; g.fillRect(0, fy + 3, W, 3);
  // cortina: dobras verticais nos dois lados (cada dobra escuro-claro-escuro) com o traco de tinta na borda de dentro
  const cw = Math.min(W * 0.12, 220), folds = 5, fw = cw / folds;
  for (const side of [0, 1]) for (let k = 0; k < folds; k++) {
    const x = side ? W - cw + k * fw : k * fw, lg = g.createLinearGradient(x, 0, x + fw, 0);
    lg.addColorStop(0, '#22090a'); lg.addColorStop(0.45, '#5a1c15'); lg.addColorStop(0.6, '#4a1712'); lg.addColorStop(1, '#1c0808');
    g.fillStyle = lg; g.fillRect(x, 0, fw + 0.5, fy);
  }
  g.fillStyle = '#141210'; g.fillRect(cw - 2, 0, 4, fy); g.fillRect(W - cw - 2, 0, 4, fy);
  // bambinela em cima: faixa de veludo com festoes e franja de latao
  const vh = Math.min(H * 0.075, 54), n = Math.max(5, Math.round(W / 160)), sw = W / n;
  g.fillStyle = '#3d120e'; g.fillRect(0, 0, W, vh * 0.55);
  for (let k = 0; k < n; k++) { const x = k * sw; g.fillStyle = k % 2 ? '#4a1712' : '#541a14'; g.beginPath(); g.moveTo(x, vh * 0.5); g.quadraticCurveTo(x + sw / 2, vh * 1.25, x + sw, vh * 0.5); g.lineTo(x + sw, 0); g.lineTo(x, 0); g.fill();
    g.strokeStyle = '#141210'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, vh * 0.5); g.quadraticCurveTo(x + sw / 2, vh * 1.25, x + sw, vh * 0.5); g.stroke();
    g.strokeStyle = 'rgba(184,144,46,.75)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 4, vh * 0.56); g.quadraticCurveTo(x + sw / 2, vh * 1.16, x + sw - 4, vh * 0.56); g.stroke(); }
  // granulacao de filme (a mesma textura de papel do jogo, bem leve)
  const id = g.getImageData(0, 0, W, H), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const nz = (Math.random() - 0.5) * 14; d[i] += nz; d[i + 1] += nz; d[i + 2] += nz; }
  g.putImageData(id, 0, 0);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}
smithScene.background = smithBackdrop();
// 16/11 (bug dele: Arsenal com chuvisco colorido no fundo, app em OpenGL + AMD): o fundo velho era liberado na mesma hora em que o novo
// entrava, ainda preso no desenho, e a placa mostrava memoria crua. Agora o velho so sai 1 s depois, com o novo ja na tela
{ let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { const old = smithScene.background; smithScene.background = smithBackdrop(); if (typeof lookScene !== 'undefined') lookScene.background = smithScene.background; /* 19/11: Visual usa o mesmo palco */ if (old?.isTexture) setTimeout(() => old.dispose(), 1000); }, 250); }); }
smithScene.add(new THREE.HemisphereLight(0xffffff, 0x8a857c, 1.6));
const sl = new THREE.DirectionalLight(0xffffff, 2.2); sl.position.set(2, 3, 2); smithScene.add(sl);
const smithCam = new THREE.PerspectiveCamera(30, 1, 0.3, 30);
const smithHolder = new THREE.Group(); smithScene.add(smithHolder);
// 19/11 (pedido dele): troca de arma na vitrine com fade + loader. O palco e a arma sao a MESMA cena (nao da pra apagar o canvas)
// e os materiais de arma sao compartilhados (opacidade vazaria/recompilaria): um veu em DOM da cor do palco cobre a arma
const SMITH_FADE = 170;
function smithVeil(on) {
  let v = $('smithVeil');
  if (!v) { v = document.createElement('div'); v.id = 'smithVeil'; v.setAttribute('aria-hidden', 'true'); v.innerHTML = '<i class="sv-spin"></i>'; document.body.appendChild(v); }
  if (on) { // em cima da arma que esta na tela (a caixa dela projetada pela camera da vitrine); sem arma: no meio
    const g = smithHolder.children[0]; let r = null;
    if (g) { const b = new THREE.Box3().setFromObject(g), x0 = [], y0 = []; if (!b.isEmpty() && b.max.x - b.min.x < 6) { for (const cx of [b.min.x, b.max.x]) for (const cy of [b.min.y, b.max.y]) for (const cz of [b.min.z, b.max.z]) { const q = new THREE.Vector3(cx, cy, cz).project(smithCam); x0.push((q.x + 1) / 2 * innerWidth); y0.push((1 - q.y) / 2 * innerHeight); } r = [Math.min(...x0), Math.min(...y0), Math.max(...x0), Math.max(...y0)]; } }
    const cx = r ? (r[0] + r[2]) / 2 : innerWidth / 2, cy = r ? (r[1] + r[3]) / 2 : innerHeight * 0.42, w = Math.max(260, (r ? r[2] - r[0] : 600) * 1.35), h = Math.max(200, (r ? r[3] - r[1] : 260) * 1.7);
    Object.assign(v.style, { left: cx - w / 2 + 'px', top: cy - h / 2 + 'px', width: w + 'px', height: h + 'px' });
  }
  v.classList.toggle('on', !!on);
}
if (import.meta.env.DEV) window.__smith = { holder: smithHolder, cam: smithCam, pick: (x, y) => smithPick(x, y), center: () => smithCenterPick() }; // depurar adesivo
// cena do visual: o proprio boneco girando. 19/11 (pedido dele): o MESMO palco do Arsenal no fundo, com mais luz no boneco
// (no fundo escuro ele ficava apagado): luz de cima mais forte, preenchimento de frente e um contraluz quente que recorta o contorno
const lookScene = new THREE.Scene();
lookScene.background = smithScene.background;
lookScene.add(new THREE.HemisphereLight(0xffffff, 0x9a948a, 2.3));
{ const l = new THREE.DirectionalLight(0xffffff, 2.8); l.position.set(2, 3, 3); lookScene.add(l); }
{ const f = new THREE.DirectionalLight(0xfff4e0, 1.1); f.position.set(-2, 1.2, 3); lookScene.add(f); }
{ const r = new THREE.DirectionalLight(0xffd9a0, 1.6); r.position.set(0, 2.5, -3); lookScene.add(r); }
const lookCam = new THREE.PerspectiveCamera(30, 1, 0.8, 30);
let lookChar = null, lookTeamCur = null, lookDrag = 0;
// Arsenal (05/11, pedido dele): arrasta pra girar a arma e ver o outro lado. Depois de girar, ela fica onde parou por um tempo
let smithDrag = 0, smithIdle = 99, smithSway = 1, smithSeen = false; try { smithSeen = !!localStorage.getItem('rr_smith_hint'); } catch { /* */ }
let lookFx = null;
function setLookPreview(look, team) {
  if (!lookChar || lookTeamCur !== team) {
    if (lookChar) lookScene.remove(lookChar.root);
    lookChar = new Character(team, '', look); lookChar.tag.visible = false; lookChar.shadow.visible = true;
    // sem arma (03/11, pedido dele): a vitrine mostra so o boneco, na pose de maos na cintura (anim 'pose')
    lookTeamCur = team; lookScene.add(lookChar.root);
  } else lookChar.setLook(look);
}

const input = new Input(canvas);
// chat da partida online (Enter/T no PC, balao no celular); o solo nao tem
const chat = new Chat({ input, canvas, send: (m) => G.net?.send(m), canPlay: () => (G.state === 'game' && !G.paused && !replay.on) || (G.state === 'lobby' && $('menu').hidden && !$('lobby').hidden) }); // lobby tambem conversa (10/11)
input.onChat = () => (chat.isOpen ? chat.close() : chat.open());
chat.onSound = (n) => audio.play(n, { ui: true, vol: 0.8, jitter: 0.03 });
if (import.meta.env.DEV) window.__rr = { THREE, scene, renderer, get vm() { return vm; }, get G() { return G; } }; // 14/11: diagnostico de memoria de video (so no dev)
if (import.meta.env.DEV) window.__chat = chat; // teste do balao do lobby sem servidor
const qc = new QuickChat({ send: (i) => G.net?.send({ t: 'qc', i }), canPlay: () => G.state === 'game' && !G.paused && !replay.on && !chat.isOpen, keyOf: () => keyName(kbBinds(settings).quick?.[0] || 'KeyY') });
const pad = new Pad(input);
// controle ligou/desligou: aviso no canto de baixo; e o placar mostra com o que cada um joga
const devNow = () => (pad.active ? 'pad' : isTouch ? 'mob' : 'pc');
pad.onActive = () => { if (G.state === 'game' || G.state === 'lobby') G.net?.send({ t: 'dev', v: devNow() }); };
pad.onConn = (on) => {
  const el = $('padToast'); el.textContent = t(on ? 'padOn' : 'padOff'); el.classList.toggle('off', !on);
  el.hidden = false; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  clearTimeout(el.hideT); el.hideT = setTimeout(() => { el.hidden = true; }, 3200);
  audio.play('ui_click', { ui: true, vol: 0.5 });
};
const hud = new Hud();
let world, objectives, fx, brView = null, fieldView = null;

// ---------- estado do jogo ----------
// GALINHEIRO (27/11, pedido dele): a Noite dos Borroes vista de cima, igual a camera da Rubber Riot Arena (alta, inclinada, seguindo).
// O mouse continua preso (pausa e entrada iguais): um cursor VIRTUAL anda com ele e o ponto dele no chao vira a mira. O = troca pra
// primeira pessoa e volta. WASD anda em relacao a tela; o boneco vira pra mira. Dano e armas = os nossos (nada muda no servidor)
const TOP = { cur: new THREE.Vector2(0, 0.25), ray: new THREE.Raycaster(), plane: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit: new THREE.Vector3(), el: null };
// direcao da mira: primeira pessoa = camera; Galinheiro = o jeito do boneco (player.js aimDir)
function aimDirG(out) { return G.player ? G.player.aimDir(out) : camera.getWorldDirection(out); }
function topViewClass() {
  const on = !!(G.top && G.topView); document.body.classList.toggle('top-view', on);
  if (on && !TOP.el) { TOP.el = document.createElement('div'); TOP.el.id = 'topCur'; document.body.appendChild(TOP.el); }
  if (TOP.el) TOP.el.hidden = !on;
}
// anel do inimigo na mira (Galinheiro, 27/11 b): um so, criado uma vez (o warmGuns compila ele antes da partida)
function topRing() {
  if (TOP.ring) return TOP.ring;
  const g = new THREE.RingGeometry(0.6, 0.84, 32).rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xff5a3c, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.renderOrder = 3; m.raycast = () => {}; m.frustumCulled = false; m.visible = false;
  return (TOP.ring = m);
}
// 27/11 b (pedido dele): duas teclas nos Comandos: primeira pessoa (O) e camera aerea (K). Apertar a da vista atual troca pra outra
function topCamKeys(inp) {
  if (!G.top || !(inp.camFpPressed || inp.camTopPressed)) return;
  if (inp.camFpPressed && inp.camTopPressed) return; // as duas na mesma tecla (remapeadas): nao troca
  G.topView = !G.topView; // K: vai pra aerea / O: vai pra 1a pessoa; apertar a da vista em que ja esta volta pra outra
  TOP.yaw = null; topViewClass();
  hud.message(t(G.topView ? 'topOn' : 'topOff', { a: bindLabel(settings, 'camTop', 0), f: bindLabel(settings, 'camFp', 0) }), 1.8);
}
// noclip (27/11): teclas seguradas so pra subir/descer/acelerar (o andar vem do inp.moveX/moveZ de sempre)
const NC_KEYS = {};
addEventListener('keydown', (e) => {
  NC_KEYS[e.code] = true;
  if (e.code !== 'F7' || e.repeat || G.state !== 'game' || !(import.meta.env.DEV || G.M?.id === 'devlab')) return;
  e.preventDefault(); const p = G.player;
  G.noclip = G.noclip ? null : { pos: new THREE.Vector3(p.pos[0], p.pos[1] + p.eye, p.pos[2]) };
  vmPass.enabled = !G.noclip; hud.message(G.noclip ? 'Noclip ligado (F7 desliga) · WASD voa · Espaço sobe · C desce · Shift rápido' : 'Noclip desligado', 2.5);
});
addEventListener('keyup', (e) => { NC_KEYS[e.code] = false; });
addEventListener('blur', () => { for (const k in NC_KEYS) NC_KEYS[k] = false; });
const G = {
  settings, vm, camera, hud, input, loadouts: getLoadouts(), remotes: new Map(),
  net: null, player: null, myId: null, myTeam: null, snap: null, mode: 'ffa', M: getMap('vila'),
  state: 'menu', // menu | game
  paused: false, shakeAmt: 0, deathPos: null, killer: null, t: 0, timeScale: 1, slowT: 0,
  seen: new Map(), // id -> ate quando aparece no radar (atirou)
  nadeMeshes: new Map(), blimpMeshes: [], remoteLo: new Map(), remoteTracer: new Map(), remoteLook: new Map(), remoteBp: new Map(), pings: new Map(), brDrops: [], gunDrops: new Map(), ladder: GUN_LADDER, flashT: 0,
  isEnemy(r) { if (r.id === this.myId) return false; return !(MODES[this.mode].teams || this.duo) || r.team !== this.myTeam; },
  shake(a) { this.shakeAmt = Math.min(1, this.shakeAmt + a); }, // 27/11: tremor de impacto (explosao, queda, golpe); teto 1
  fireShake(a) { this.fireAmt = Math.min(0.5, (this.fireAmt || 0) + a * (this.top && this.topView ? 2.6 : 1)); }, // 27/11 b: de cima, tranco maior (pedido dele: mais frenetico) // 27/11 (pedido dele): tremor leve e reto ao atirar (separado do de explosao)
  onHitConfirm(point, head, dmg, victim) {
    if (victim) this.plafts = (this.plafts || 0) + 1; // meta da comunidade: todo acerto em boneco e um PLAFT
    hud.hitmark(head);
    audio.play(head ? 'headshot' : 'hitmarker', { vol: head ? 0.75 : 0.55, ui: true, key: 'hitm', max: 2, jitter: 0 });
    if (dmg && settings.dmgNums !== false) fx.number([point[0], point[1] + 0.3, point[2]], dmg, head); // desligavel em Jogabilidade (13/11)
    if (victim) victim.char.flinch(head);
    if (Math.random() < 0.25) fx.word(head ? 'TOING!' : ['POW!', 'BAM!', 'PAF!', 'TUM!'][Math.floor(Math.random() * 4)], point, head ? 1.6 : 1.1);
  },
};
// nivel por corpo: o corpo equipado de cada categoria decide de quem e o XP e o nivel que abre pecas
setBodyResolver((cat) => (G.loadouts?.[cat]?.body) || CATEGORY[cat]?.bodies?.[0] || null, (cat) => CATEGORY[cat]?.bodies || []);
G.fx = null;
hud.g = G; // placar da escada de armas le a escada sorteada
G.pad = pad;
// o que o jogador levou da partida (tela de fim): XP por tipo, desbloqueios e nivel de partida
function newMatchLog() { const pi = progressInfo(); return { xp: {}, unlocks: [], startXp: pi.xp, startLevel: pi.level }; }
function logXp(kind, n) { const L = G.matchLog; if (L) L.xp[kind] = (L.xp[kind] || 0) + n; }
function logUnlock(kind, name, img) { const L = G.matchLog; if (L && !L.unlocks.some(u => u.name === name)) L.unlocks.push({ kind, name, img }); }
// XP: soma na partida, mostra "+100 Nocaute" no meio da tela e avisa quando sobe de nivel
// evento de desafio: completou = XP + banner na hora
// Elite da Rovex: XP em dobro em tudo (abate, partida, desafio)
// so bot na sala (solo ou sala sem outra pessoa): XP bem menor que jogando com gente (pedido dele 30/10)
const BOTS_ONLY_XP = 0.3;
const onlyBots = () => !(G.snap?.players || []).some(p => !p.bot && p.id !== G.myId);
// fim de semana (sabado e domingo, hora local): XP em dobro em tudo, soma com o do Elite
const weekend = () => { const d = new Date().getDay(); return d === 0 || d === 6; };
// blitz (02/11): evento fixo, XP em dobro (soma com Elite e fim de semana)
// 05/11 (pedido dele): XP em dobro NAO empilha. Elite, fim de semana e Blitz valem o maior deles: quem ja esta em 2x continua em 2x
// 06/11 (pedido dele): o Elite nao da mais 2x direto; da 6 fichas por mes (Bolso). A ficha ativa vale 2x e o relogio dela so anda
// quando ela soma alguma coisa: em partida, fora do treino, fora do fim de semana e do Blitz (que ja dao 2x e nao acumulam)
const boostCounts = () => G.state === 'game' && !G.snap?.over && !G.range && !G.tutorial && !weekend() && !G.blitz;
const xpMult = () => Math.max(boostInfo().active && boostCounts() ? 2 : 1, weekend() ? 2 : 1, G.blitz ? BLITZ_XP : 1, G.hc ? HC.xp : 1, G.mode === 'bhop' ? BHOP_XP : 1) * (onlyBots() && G.mode !== 'borroes' ? BOTS_ONLY_XP : 1); // 25/11: Pulo do Gato vale XP em dobro
// Noite dos Borroes (03/11, pedido dele): abate de vilao rende bem menos que abate de gente (a noite acumula centenas)
const BOR_XP = 0.2, BOR_XP_KINDS = ['kill', 'head', 'assist'];
function wkndBadge() {
  const on = weekend(), b = $('wknd'), n = $('wkndNote');
  b.hidden = !on; if (!on) { n.hidden = true; b.setAttribute('aria-expanded', 'false'); }
}
$('wknd').onclick = (e) => { e.stopPropagation(); const n = $('wkndNote'); n.hidden = !n.hidden; $('wknd').setAttribute('aria-expanded', String(!n.hidden)); };
document.addEventListener('click', (e) => { if (!e.target.closest?.('#wkndNote')) { $('wkndNote').hidden = true; $('wknd').setAttribute('aria-expanded', 'false'); } });
wkndBadge(); setInterval(wkndBadge, 60000); // virou sabado com o jogo aberto
// evento do fim de semana (sexta a domingo): carimbo ao lado do 2x; tocar abre o cartao com o botao de jogar.
// ?evento=<id> no endereco forca um evento (teste e gravacao de Reels)
G.evNow = currentEvent;
function evBadge() {
  const id = G.evNow(), b = $('evStamp');
  b.hidden = !id; if (!id) { $('evNote').hidden = true; return; }
  $('evStampIco').innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${SKILL_ICONS[EV(id).icon] || ''}</svg>`;
  $('evStampName').textContent = t('ev_' + id); $('evNoteName').textContent = t('ev_' + id); $('evNoteDesc').textContent = t('evd_' + id);
}
// 27/11 b (pedido dele: 'um banner ou card mostrando a rotacao dos proximos modos e mapas, claro, sem sobrecarregar'): carimbo
// pequeno ao lado do evento; tocar abre a linha do tempo (agora e as 2-3 proximas trocas). Monta so ao abrir
function rotBadge() {
  const P = rotationPlan(Date.now(), 2), nx = P.find(e => e.at > Date.now());
  $('rotStampNext').textContent = nx ? rotDay(nx.at) : '';
}
const rotDay = (at) => new Date(at).toLocaleDateString(getLang() === 'pt' ? 'pt-BR' : 'en-US', { weekday: 'short', day: '2-digit', month: '2-digit', timeZone: 'America/Sao_Paulo' }).replace('.', '');
function rotFill() {
  const now = Date.now(), list = (ms) => ms.filter(k => MODES[k]).map(k => modeName(k)).join(', ');
  $('rotList').innerHTML = rotationPlan(now, 2).map(e => {
    const live = e.at <= now, when = live ? t(e.kind === 'week' ? 'rotThisWeek' : 'rotWeekendNow') : rotDay(e.at);
    const maps = e.mapsOut ? `<small>${esc(t('rotMapsOut', { m: e.mapsOut.map(id => t('map_' + id)).join(', ') }))}</small>` : '';
    return `<li class="${live ? 'live' : ''}"><em>${esc(when)}</em><span>${esc(list(e.modes))}</span>${maps}</li>`;
  }).join('');
}
rotBadge(); setInterval(rotBadge, 60000);
$('rotStamp').onclick = (e) => { e.stopPropagation(); const n = $('rotNote'); if (n.hidden) rotFill(); n.hidden = !n.hidden; $('rotStamp').setAttribute('aria-expanded', String(!n.hidden)); };
document.addEventListener('click', (e) => { if (!e.target.closest?.('#rotNote') && !$('rotNote').hidden) { $('rotNote').hidden = true; $('rotStamp').setAttribute('aria-expanded', 'false'); } });
$('evStamp').onclick = (e) => { e.stopPropagation(); const n = $('evNote'); n.hidden = !n.hidden; $('evStamp').setAttribute('aria-expanded', String(!n.hidden)); };
document.addEventListener('click', (e) => { if (!e.target.closest?.('#evNote')) { $('evNote').hidden = true; $('evStamp').setAttribute('aria-expanded', 'false'); } });
$('evPlay').onclick = () => {
  audio.play('ui_click', { ui: true }); $('evNote').hidden = true;
  let c = {}; try { c = JSON.parse(localStorage.getItem('rr_lastcfg') || '{}'); } catch { /* */ }
  const mode = ['ffa', 'tdm', 'dom', 'ctf'].includes(c.mode) ? c.mode : 'ffa';
  startGame(soloNet({ mode, map: c.map || 'auto', bots: Number.isFinite(c.bots) && c.bots > 0 ? c.bots : 7, difficulty: c.difficulty || 1, mut: G.evNow() }), settings.name || (rovexGuest() ? rovexGuestName() : t('youCap')));
};
evBadge(); setInterval(evBadge, 60000);
mountAdvent($); // 27/11 b: Calendario do Advento (carimbo na tela inicial)
mountNatalHud(); // 27/11 b: tema de Natal da tela (pisca-pisca, neve na borda, touca no titulo)
preloadLookGlb(); // 27/11 b: Touca de Noel e Cachecol (Blender) carregam no menu, nunca na partida

// uma conta, um aparelho (02/11, pedido dele): logado, o jogo avisa a Rovex a cada 60 s. Outro aparelho jogando
// com a mesma conta = popup (Contestar passa a conta pra este aparelho; o outro recebe o mesmo aviso no proximo toque)
let dupOpen = false;
function dupShow() {
  if (dupOpen) return;
  dupOpen = true;
  if (G.state === 'game' || G.state === 'lobby') quitGame();
  $('dupMsg').hidden = true; $('dupTake').disabled = false; $('dupReset').disabled = false;
  $('dupAcct').hidden = false;
  audio.play('ui_back', { ui: true });
  $('dupTake').focus();
}
async function dupCheck(tomar = false) {
  if (!rovexMe || SS) return; // tela dividida: a mesma pessoa pode estar no sofa e no celular? nao derruba a partida de todo mundo
  const r = await sessionPing(tomar);
  if (r?.outro) dupShow();
  else if (tomar || dupOpen) { dupOpen = false; $('dupAcct').hidden = true; }
}
$('dupTake').onclick = () => { audio.play('ui_click', { ui: true }); $('dupTake').disabled = true; dupCheck(true); };
$('dupReset').onclick = async () => {
  audio.play('ui_click', { ui: true }); $('dupReset').disabled = true;
  const ok = await requestReset();
  $('dupMsg').textContent = t(ok ? 'dupResetOk' : 'dupResetErr', { e: rovexMe?.email || '' }); $('dupMsg').hidden = false;
  if (!ok) $('dupReset').disabled = false;
};
setTimeout(() => dupCheck(), 1500);
setInterval(() => { if (!document.hidden) dupCheck(); }, 60000);
figSetPush(pushSoon); addEventListener('rovex-me', () => figReload()); /* 26/11: Figurinhas sobem com o save e recarregam quando a conta troca o save */
startPresence(presenceText); // Rich Presence da Rovex: modo, mapa, placar, round e K/D (src/presence.js)
document.addEventListener('visibilitychange', () => { if (!document.hidden) dupCheck(); }); // voltou pra aba: confere na hora

function chEvent(e) {
  if (G.state !== 'game' || G.tutorial || G.range) return; // treino e campo de tiro nao contam desafio
  figEvent(e); // 26/11: Figurinhas contam os mesmos eventos dos desafios
  for (const c of track(e)) {
    // elite rastreado: cada avanco aparece na tela (sem XP ainda)
    if (c.kind === 'eliteProg') { hud.eliteTrack(t('el_' + c.id, { n: c.n }), c.prog, c.n); continue; }
    if (G.matchLog && c.kind !== 'camoCh') (G.matchLog.zp ||= []).push({ k: c.kind, id: c.id }); // o fim da partida pede o deposito (desafio de camuflagem so da XP)
    c.xp *= xpMult();
    G.matchXp = (G.matchXp || 0) + c.xp;
    logXp('challenge', c.xp);
    addXp('challenge', c.xp);
    const r = c.reward;
    if (c.kind === 'elite') hud.eliteTrack(t('el_' + c.id, { n: c.n }), 1, 1, true);
    const name = r ? (r.slot === 'look' ? t('look') + ': ' + t('lk_' + r.id.replace(':', '_')) : r.slot === 'bp' ? t(r.id) : r.slot === 'tracer' ? t('s_tracer') + ': ' + t('tr_' + r.id.slice(3)) : r.slot === 'ammo' ? t('slot_ammo') + ': ' + t('am_' + r.id.slice(3)) : r.slot === 'camo' ? t('camo_' + r.id) : partName(r.slot, r.id)) : c.kind === 'mission' ? t(misKey(missionById(c.id)), { n: missionById(c.id).n, w: c.wpn ? wName(c.wpn) : '' }) : t('ch_' + c.id, { n: '', w: c.wpn ? wName(c.wpn) : '' }).replace(/\s+/g, ' ');
    const shotU = r && r.slot !== 'tracer' && r.slot !== 'look' ? { slot: r.slot, id: r.id, wpn: r.wpn || G.player?.wpn || 'smg' } : null; // 15/11: foto pela fila (fora do quadro)
    if (c.kind === 'camoCh' && c.tier) { // 27/11: Ouro e Diamante do desafio de camuflagem = cartaz grande + fanfarra
      laterShot(shotU, (img) => { logUnlock(t('chUnlocked'), name, img); hud.eliteBanner({ title: t(c.tier === 'diamond' ? 'cmcDiamond' : 'cmcGold'), name, sub: wName(c.wpn), xp: c.xp, img }); audio.fanfare(0.85); });
      G.loadouts = matchLoadouts(); sendLoadout(); continue;
    }
    if (c.kind === 'elite') {
      // elite: cartaz lendario com a arma ganha + fanfarra comica
      const bp = r && BLUEPRINTS[r.id];
      laterShot(shotU, (img) => { if (r) logUnlock(t('chUnlocked'), name, img); hud.eliteBanner({ title: t('elDone'), name: bp ? name : t('el_' + c.id, { n: '' }), sub: bp ? `${wName(bp.wpn)} · ${t('camo_' + bp.lo.camo)}` : '', xp: c.xp, img }); audio.fanfare(0.85); });
      if (r) { G.loadouts = matchLoadouts(); sendLoadout(); }
      continue;
    }
    laterShot(shotU, (img) => { if (r) logUnlock(t('chUnlocked'), name, img); hud.unlockBanner({ kind: t(c.kind === 'elite' ? 'elDone' : c.kind === 'mission' ? 'misDone' : r ? 'chUnlocked' : 'chDoneDaily'), name: name + ' +' + c.xp + ' XP' + (c.kind === 'mission' ? ' · +' + MIS_ZP + ' ZP' : ''), img }); audio.play(r ? 'unlock' : 'levelup', { vol: 0.7, ui: true, jitter: 0 }); });
    if (r) { G.loadouts = matchLoadouts(); sendLoadout(); }
  }
}

// premio do treino: um modelo de arma e uma camuflagem que o jogador ainda nao tem (sorteados uma vez so)
function tutorialReward() {
  const r = grantTutorial(() => {
    const bodies = [];
    for (const [cat, C] of Object.entries(CATEGORY)) C.bodies.forEach((id, i) => { if (i > 0 && !partUnlocked(cat, i, id)) bodies.push({ wpn: cat, body: id }); });
    const b = bodies[Math.floor(Math.random() * bodies.length)] || {};
    const camos = CAMOS.filter(c => c.req && !c.shop && !c.legend && !c.elite && !c.prestige && !camoUnlocked(b.wpn || 'smg', c));
    const c = camos[Math.floor(Math.random() * camos.length)];
    return { wpn: b.wpn || null, body: b.body || null, camo: c ? c.id : null };
  });
  return [r.body && `${partName('body', r.body)}`, r.camo && `${t('slot_camo')}: ${t('camo_' + r.camo)}`].filter(Boolean);
}

function gainXp(kind, wpn = null, mult = 1) {
  if (G.state !== 'game' || G.tutorial || G.range) return; // treino e campo de tiro nao dao XP
  if (kind === 'plant' || kind === 'defuse' || kind === 'zone' || kind === 'revive' || kind === 'blimpDown') figEvent({ type: kind }); // 26/11: Figurinhas
  // Noite dos Borroes: o jogador ganha 20% nos abates de vilao, a ARMA ganha cheio (o foco e upar arma);
  // Rascunho: a arma e a de fabrica, entao o XP vai pro modelo de fabrica (Estalo etc.), nao pro montado no Arsenal
  const night = G.mode === 'borroes', base = Math.round((XP[kind] || 0) * mult * xpMult());
  if (night && BOR_XP_KINDS.includes(kind)) mult *= BOR_XP;
  const amount = Math.round((XP[kind] || 0) * mult * xpMult());
  if (!amount && !base) return 0;
  if (onlyBots() && !night && !G.botXpWarned) { G.botXpWarned = true; hud.message(t('botsOnlyXp', { n: Math.round(BOTS_ONLY_XP * 100) }), 3); }
  G.matchXp = (G.matchXp || 0) + amount;
  logXp(kind, amount);
  const ras = night && G.snap?.bor && !G.snap.bor.art && CATEGORY[wpn] && wpn !== 'melee';
  // 08/11 (conta Cafe com Xp): o XP de arma ia SEMPRE pro modelo equipado no Arsenal. Quem jogava com a Garoa da Escada de
  // Armas, pega do chao, do caixote ou do battle royale upava o Trovao equipado e a Garoa ficava parada. Agora vai pro modelo NA MAO
  let inHand = null; try { const b = WEAPONS[wpn] && CATEGORY[wpn] ? G.player?.lo?.(wpn)?.body : null; if (b && CATEGORY[wpn].bodies.includes(b)) inHand = b; } catch { /* sem arma montada */ }
  const wx = wboostInfo().active && boostCounts() ? 2 : 1; // 19/11: ficha de XP de ARMA em dobro (so o modelo na mao; a conta nao muda)
  addXp(kind, amount, WEAPONS[wpn] ? wpn : null, ras ? (v => BM_ALL[v]?.lo.body || v)(G.boxBody?.get(G.myId)?.[wpn]) || CATEGORY[wpn].bodies[0] : inHand, (night ? base : amount) * wx);
  if (kind !== 'kill' && kind !== 'head') hud.xpPop(`+${amount} ${t('xp_' + kind)}`); // abate e cuca vao no cartao do lado da mira (hud.killTag)
  if (boostSync()) hud.message(t('boostGot'), 2.6); // subiu num nivel do Pass que paga ficha
  return amount;
}
// o que abre exatamente neste nivel (pra avisar na hora)
// o que abriu nesse nivel: [{ slot, id, wpn, name }] (camo de nivel de jogador vale pra arma em uso)
// only: 'body' = so corpos novos (nivel da categoria), 'parts' = pecas e camos (nivel do corpo equipado)
const HS_ICON = `<svg class="kf-hs" viewBox="0 0 24 24" aria-label="headshot" role="img"><circle cx="12" cy="9" r="7" fill="currentColor"/><path d="M8 15h8v5H8z" fill="currentColor"/><circle cx="9" cy="9" r="2" fill="#ece9e1"/><circle cx="15" cy="9" r="2" fill="#ece9e1"/><path d="M10 17v3m4-3v3" stroke="#ece9e1" stroke-width="1.5"/></svg>`;
function unlocksAt(wpn, wLevel, pLevel, only = null) {
  const out = [];
  const C = wpn && CATEGORY[wpn];
  if (C && wLevel) {
    const all = { body: C.bodies, scope: [null, ...C.scopes], charger: C.chargers, handle: [null, ...C.handles], laser: [null, ...LASERS] };
    const lists = only === 'body' ? { body: all.body } : only === 'parts' ? (({ body, ...rest }) => rest)(all) : all;
    for (const [slot, list] of Object.entries(lists)) list.forEach((id, i) => { if (id && i > 0 && partReq(i, id) === wLevel) out.push({ slot, id, wpn, name: partName(slot, id) }); });
    if (only !== 'body' && wLevel === partReq(1, 'convMax') && CATEGORY[wpn].bodies.some(b => convOptions(b).includes('convMax'))) out.push({ slot: 'conv', id: 'convMax', wpn, name: partName('conv', 'convMax') }); // 13/11
    if (only !== 'body') for (const [id, lv] of Object.entries(MUZZLE_LVL)) if (lv === wLevel && CATEGORY[wpn].bodies.some(b => muzzleOptions(b).includes(id))) out.push({ slot: 'muzzle', id, wpn, name: partName('muzzle', id) });
    if (only !== 'body' && wpn !== 'melee') for (const [id, lv] of Object.entries(AMMO_LVL)) if (lv === wLevel && (!AMMO[id].only || AMMO[id].only === wpn)) out.push({ slot: 'ammo', id, wpn, name: t('am_' + id) });
    if (only !== 'body') for (const c of CAMOS) if (c.req && c.req.wpn === wLevel && !c.req.player && !cgCam(wpn, c)) out.push( /* 27/11: camo do desafio de camuflagem nao abre por nivel */{ slot: 'camo', id: c.id, wpn, name: t('camo_' + c.id) });
  }
  const cur = wpn || G.player?.wpn || 'smg';
  if (pLevel) for (const c of CAMOS) if (c.req && c.req.player === pLevel) out.push({ slot: 'camo', id: c.id, wpn: CATEGORY[cur] ? cur : 'smg', name: t('camo_' + c.id) });
  return out;
}

// 15/11 (pedido dele: 'quando mato um bot da uma travada'): a foto do desbloqueio (arma montada + render no 2o contexto + leitura
// da placa) custava 50-175 ms DENTRO do quadro do abate. Agora entra numa fila: 1 foto a cada 350 ms, comecando depois do abate.
// cb recebe a imagem (ou null) na ordem em que entrou
const shotQ = []; let shotBusy = false;
function laterShot(u, cb) { shotQ.push([u, cb]); if (!shotBusy) { shotBusy = true; setTimeout(shotStep, 300); } }
async function shotStep() {
  const it = shotQ.shift(); if (!it) { shotBusy = false; return; }
  let img = null; try { img = it[0] ? await unlockShotAsync(it[0]) : null; } catch (e) { console.warn('foto do desbloqueio', e); }
  try { it[1](img); } catch (e) { console.warn('aviso do desbloqueio', e); }
  setTimeout(shotStep, 350);
}
// foto da arma com a peca nova (banner de desbloqueio)
// 19/11 (pedido dele: "matei varios e travou tudo"): a foto de camo/peca NOVA compilava os shaders dela no 2o contexto DENTRO da
// chamada: 86-255 ms de processo parado por foto (medido no Chrome com cache frio; no app de PC em D3D11 e pior), e cada abate que
// desbloqueia enfileira mais uma. Agora: monta a arma, compila em paralelo (KHR_parallel_shader_compile, o processo segue rodando
// a partida) e so desenha/le quando a placa terminou, em outra tarefa. Uma foto por vez (a da tela de morte entra na mesma fila)
let shotR = null, shotScene = null, shotCam = null, shotLock = Promise.resolve();
// lista de armas (lobby/pausa): a foto entra quando fica pronta; a mesma arma com a mesma camo usa a foto guardada
const shotCache = new Map();
function fillShots(host) {
  for (const im of host.querySelectorAll('img[data-shot]')) {
    const w = im.dataset.shot, u = { wpn: w, slot: 'camo', id: G.loadouts[w]?.camo || null }, key = w + '|' + JSON.stringify(G.loadouts[w] || {});
    if (shotCache.has(key)) { im.src = shotCache.get(key); continue; }
    unlockShotAsync(u).then(url => { if (!url) return; shotPut(key, url); if (im.isConnected) im.src = url; }).catch(() => {});
  }
}
// 19/11 b: cache das fotos com teto; a que sai solta o blob (antes ficava na memoria a sessao inteira). A tela de morte
// tambem usa (mesma arma do mesmo jeito = mesma foto, sem montar e desenhar de novo a cada morte)
function shotPut(key, url) {
  shotCache.set(key, url);
  if (shotCache.size > 40) { const k0 = shotCache.keys().next().value, u0 = shotCache.get(k0); shotCache.delete(k0); if (typeof u0 === 'string' && u0.startsWith('blob:')) setTimeout(() => URL.revokeObjectURL(u0), 5000); }
}
async function cachedShot(u) {
  const key = u.wpn + '|' + JSON.stringify(u.lo || {});
  if (shotCache.has(key)) return shotCache.get(key);
  const url = await unlockShotAsync(u); if (url) shotPut(key, url);
  return url;
}
function unlockShot(u) { const g = shotPrep(u); return g ? shotTake(g) : null; }
function unlockShotAsync(u) {
  const run = shotLock.then(async () => {
    const g = shotPrep(u); if (!g) return null;
    const rt = shotR.capabilities.isWebGL2 && shotR.readRenderTargetPixelsAsync ? shotTarget() : null;
    // compila pro MESMO alvo do desenho (saida de cor diferente = outro shader, compilado na hora). 19/11 b: o alvo vai ATIVO no
    // renderizador; passar ele como 3o argumento do compile (que e a CENA alvo) quebrava ("traverseVisible is not a function")
    // e a compilacao antecipada nao acontecia: o shader compilava na hora do desenho (a travada que esta fila existe pra evitar)
    const prevRT = shotR.getRenderTarget(); if (rt) shotR.setRenderTarget(rt);
    const done = compileSafe(shotScene, shotCam, null, 4000, shotR); shotR.setRenderTarget(prevRT); await done;
    await new Promise(r => setTimeout(r, 0)); // desenho e leitura noutra tarefa (nao soma com a montagem)
    return rt ? shotTakeAsync(g) : shotTake(g);
  });
  shotLock = run.catch(() => null);
  return run;
}
// 19/11: o toDataURL do canvas WebGL esperava a placa terminar tudo (~27 ms por foto no perfil). Aqui desenha num alvo proprio e
// le assincrono (cerca do WebGL2, como a foto da tela de morte); o PNG sai pelo toBlob (codifica fora do processo do jogo)
const SHOT_W = 260, SHOT_H = 130; let shotRT = null, shotBuf = null, shotCv = null;
function shotTarget() {
  if (!shotRT) { shotRT = new THREE.WebGLRenderTarget(SHOT_W, SHOT_H, { samples: 4 }); shotRT.texture.colorSpace = THREE.SRGBColorSpace; shotBuf = new Uint8Array(SHOT_W * SHOT_H * 4); shotCv = Object.assign(document.createElement('canvas'), { width: SHOT_W, height: SHOT_H }); }
  return shotRT;
}
async function shotTakeAsync(gun) {
  shotTarget();
  const prev = shotR.getRenderTarget(), pc = shotR.getClearColor(new THREE.Color()), pa = shotR.getClearAlpha();
  shotR.setRenderTarget(shotRT); shotR.setClearColor(0x000000, 0); shotR.clear(); shotR.render(shotScene, shotCam);
  shotR.setRenderTarget(prev); shotR.setClearColor(pc, pa); shotScene.remove(gun);
  await shotR.readRenderTargetPixelsAsync(shotRT, 0, 0, SHOT_W, SHOT_H, shotBuf);
  const g = shotCv.getContext('2d'), img = g.createImageData(SHOT_W, SHOT_H), row = SHOT_W * 4;
  for (let y = 0; y < SHOT_H; y++) img.data.set(shotBuf.subarray((SHOT_H - 1 - y) * row, (SHOT_H - y) * row), y * row); // a leitura vem de cabeca pra baixo
  g.putImageData(img, 0, 0);
  const blob = await new Promise(r => shotCv.toBlob(r, 'image/png'));
  return blob ? URL.createObjectURL(blob) : null;
}
function shotTake(gun) {
  // renderizador dividido com a Loja: a previa ao vivo usa o mesmo canvas (tamanho dela volta depois da foto)
  const live = shotR.domElement.isConnected, was = shotR.getSize(new THREE.Vector2());
  shotR.setSize(260, 130, false); shotR.setScissorTest(false);
  shotR.render(shotScene, shotCam); shotScene.remove(gun);
  const url = shotR.domElement.toDataURL();
  if (live) shotR.setSize(was.x, was.y, false);
  return url;
}
function shotPrep(u) {
  if (!CATEGORY[u.wpn]) return null;
  if (!shotR) {
    shotR = offscreen(); // dividido com a Loja (um contexto WebGL so)
    shotScene = new THREE.Scene();
    shotScene.add(new THREE.HemisphereLight(0xffffff, 0x888888, 2)); const dl = new THREE.DirectionalLight(0xffffff, 1.5); dl.position.set(3, 3, 2); shotScene.add(dl);
    shotCam = new THREE.OrthographicCamera(-1, 1, 0.5, -0.5, 0.01, 10); shotCam.position.set(3, 0.6, 0); shotCam.lookAt(0, 0, 0);
  }
  let lo = { ...(u.lo || G.loadouts[u.wpn] || {}) };
  if (u.lo) { /* arma de outra pessoa (tela de morte): do jeito que ela montou */ }
  else if (u.slot === 'bp') lo = bpLoadout(u.id);
  else if (u.slot === 'body') { lo.body = u.id; lo.charger = null; } else { if (u.onBody) { lo.body = u.onBody; lo.charger = null; } lo[u.slot] = u.id; } // peca de um modelo so: foto nele
  // mira, pente e empunhadura: a foto e' so da peca nova, sozinha (nao montada na arma)
  const gun = (u.slot === 'scope' || u.slot === 'charger' || u.slot === 'handle') && buildPartPreview(u.id, lo) || buildGun(u.wpn, lo);
  const lz = gun.userData.laser; if (lz) lz.beam.removeFromParent();
  const fxr = gun.userData.camoFx?.root; if (fxr) fxr.removeFromParent(); // a foto e da arma, sem o efeito
  const box = new THREE.Box3().setFromObject(gun), c = box.getCenter(new THREE.Vector3());
  gun.position.sub(c); shotScene.add(gun);
  const solo = !gun.userData.muzzle; // peca sozinha: mais respiro em volta
  const k = Math.max(box.max.z - box.min.z, (box.max.y - box.min.y) * 2) * (solo ? 0.8 : 0.56);
  Object.assign(shotCam, { left: -k, right: k, top: k / 2, bottom: -k / 2 }); shotCam.updateProjectionMatrix();
  return gun;
}
onProgress((e) => {
  // Rovex Pass: abriu nivel na partida = aviso na pilha, e o fim da partida lista tudo
  // trilha gratis: quem nao tem Elite ve o premio dela (quem tem ve o do premium no mesmo aviso)
  if (e.freeTo > e.freeFrom && G.state === 'game') for (let n = e.freeFrom + 1; n <= e.freeTo; n++) if (PASS_FREE[n]) { (G.matchLog.passFree ||= []).push(n); hud.push(passEvent(n, true), 'ev-unl ev-pass', 4600); audio.play('unlock', { vol: 0.8, ui: true }); }
  if (e.passUp && G.state === 'game') for (let n = e.passFrom + 1; n <= e.passUp; n++) { (G.matchLog.pass ||= []).push(n); hud.push(passEvent(n), 'ev-unl ev-pass', 4600); audio.play('unlock', { vol: 0.8, ui: true }); }
  // mestre da arma (07/11): banner-poster e chaveiro de ouro dela. Carimbo grande + aviso na lista do HUD
  if (e.mastery && G.state === 'game') { const w = partName('body', e.mastery); (G.matchLog.mastery ||= []).push(e.mastery); hud.stampText(t('mstStamp', { w })); hud.push(t('mstGot', { w }), 'ev-unl', 6000); audio.play('unlock', { vol: 0.9, ui: true }); }
  if (G.state !== 'game' || (!e.levelUp && !e.wpnUp && !e.catUp)) return;
  G.loadouts = matchLoadouts(); sendLoadout();
  // som de subir de nivel + o que desbloqueou
  audio.play('levelup', { vol: 0.85, ui: true, jitter: 0 });
  audio.duck(0.3, 1.6);
  if (e.levelUp) hud.stampText(t('levelUp', { n: e.levelUp }));
  // 14/11 (pedido dele: gancho por nivel): equipamento de campo que o nivel novo libera ganha aviso proprio (o painel de desbloqueio e so de peca de arma)
  if (e.levelUp) { const ns = Object.entries(SKILLS).filter(([, K]) => K.lvl > (e.levelFrom || 0) && K.lvl <= e.levelUp); if (ns.length) setTimeout(() => hud.message(t('skillUnl', { w: ns.map(([id]) => t('sk_' + id)).join(', ') }), 3.5), 5400); } // 25/11: skill nova avisa tambem
  if (e.levelUp) { const nf = Object.entries(FIELD).filter(([, F]) => F.lvl > (e.levelFrom || 0) && F.lvl <= e.levelUp); if (nf.length) setTimeout(() => hud.message(t('fieldUnl', { w: nf.map(([id]) => t('fd_' + id)).join(', ') }), 3.5), 1600); }
  if (e.wpnUp) hud.message(t('wpnUp', { w: e.body && CATEGORY[e.wpn]?.bodies.includes(e.body) ? partName('body', e.body) : wName(e.wpn), n: e.wpnUp }), 2.6);
  // todos os niveis ganhos de uma vez (subir 2 niveis num abate tambem anuncia o do meio)
  const got = [];
  for (let n = (e.wpnFrom || 0) + 1; e.wpnUp && n <= e.wpnUp; n++) got.push(...unlocksAt(e.wpn, n, 0, 'parts'));
  for (let n = (e.catFrom || 0) + 1; e.catUp && n <= e.catUp; n++) got.push(...unlocksAt(e.wpn, n, 0, 'body'));
  for (let n = (e.levelFrom || 0) + 1; e.levelUp && n <= e.levelUp; n++) got.push(...unlocksAt(e.wpn, 0, n));
  // tudo vai pra tela de fim; na hora, banner estilo COD um por vez (ate 3)
  // so o que existe de verdade (01/11): peca de um modelo so (akimbo, kit) mostra nele e com o nome dele; modelo travado por nivel de jogador nao entra
  for (let i = got.length - 1; i >= 0; i--) { const u = got[i]; if (u.slot === 'body' && BODY_MIN_LVL[u.id] && unlockLevel() < BODY_MIN_LVL[u.id]) got.splice(i, 1); }
  // peca de desafio (camo...) nao sai por nivel; o akimbo agora abre no ultimo nivel da arma (04/11, Nyx recebeu banner do akimbo da escopeta sem o desafio): so anuncia se o desafio dela fechou
  for (let i = got.length - 1; i >= 0; i--) { const u = got[i], ch = LOCKED_BY[u.wpn + ':' + u.id] || LOCKED_BY[u.id]; if (ch && !unlockDone(ch.id)) got.splice(i, 1); }
  for (const u of got) {
    const fits = u.slot === 'handle' ? CATEGORY[u.wpn]?.bodies.filter(b => handleFits(b, u.wpn, u.id)) : u.slot === 'conv' ? CATEGORY[u.wpn]?.bodies.filter(b => convOptions(b).includes(u.id)) : null;
    if (fits && fits.length && fits.length < CATEGORY[u.wpn].bodies.length) { u.onBody = fits[0]; u.name += ' (' + fits.map(b => partName('body', b)).join(', ') + ')'; }
  }
  if (e.wpnUp) for (let n = (e.wpnFrom || 0) + 1; n <= e.wpnUp; n++) chEvent({ type: 'wpnUp', wpn: e.wpn }); // missoes diarias (08/11)
  for (const u of got) chEvent({ type: 'unlock', slot: u.slot, wpn: u.wpn });
  got.forEach((u, i) => laterShot(u, (img) => { // 15/11: foto fora do quadro do abate (fila)
    const kind = t(u.slot === 'camo' ? 'unlCamo' : 'unlPart', { w: wName(u.wpn) });
    logUnlock(kind, u.name, img);
    if (i < 3) hud.unlockBanner({ kind, name: u.name, img, more: i === 2 && got.length > 3 ? got.length - 3 : 0 }); // entram em fila no hud
  }));
  if (got.length) audio.play('unlock', { vol: 0.8, ui: true, jitter: 0 });
});
// nome da arma de alguem (01/11, pedido dele): o do MODELO montado (o mesmo do HUD), nunca o da categoria antiga.
// Eu = minha classe/variante; outro jogador = a classe que ele mandou; bot = o modelo padrao da categoria.
// killfeed (05/11, pedido dele): atropelo com o carro, granada e explosao com o estouro
const FEED_ICO = { car: `<svg viewBox="0 0 48 48" aria-hidden="true">${DEATH_SVG.car}</svg>`, frag: `<svg viewBox="0 0 48 48" aria-hidden="true">${BOOM_SVG}</svg>`, carx: `<svg viewBox="0 0 48 48" aria-hidden="true">${BOOM_SVG}</svg>`, rpg: `<svg viewBox="0 0 48 48" aria-hidden="true">${BOOM_SVG}</svg>` };
const fmtRace = (sec) => { const m = Math.floor(sec / 60), r = sec - m * 60; return m + ':' + (r < 10 ? '0' : '') + r.toFixed(2); }; // Pulo do Gato: 0:42.31
G.fmtRace = fmtRace;
function gunName(id, wpn) {
  if (!WEAPONS[wpn]) return t('w_' + wpn);
  if (wpn === 'fists' || wpn === 'minigun') return wName(wpn);
  if (G.mode === 'gungame') { const pl = G.snap?.players?.find(x => x.id === id); const b = G.ladder[Math.min(pl?.gunLvl || 0, G.ladder.length - 1)]?.body; if (b) return partName('body', b); }
  if (G.mode === 'borroes' && G.snap?.bor && !G.snap.bor.art && CATEGORY[wpn]) { const v = G.boxBody?.get(id)?.[wpn], B = BM_ALL[v]; return B ? partName('body', B.lo.body) + ' ' + (getLang() === 'pt' ? B.pt : B.en) : partName('body', v || CATEGORY[wpn].bodies[0]); } // 27/11 b: variante da Caixa = nome da variante. Rascunho: modelo de fabrica (ou o da Caixa)
  const bp = id === G.myId ? G.player?.brBp?.[wpn] : G.remoteBp.get(id)?.[wpn];
  if (bp) return t(bp);
  const lo = id === G.myId ? G.player?.lo?.(wpn) : G.remoteLo.get(id)?.[wpn];
  const body = lo?.body || defaultLoadout(wpn)?.body;
  return body ? partName('body', body) : wName(wpn);
}
G.gunName = gunName;
G.vmScopeKind = () => vm.sight()?.kind || null; // luneta na mao (variavel: a rodinha troca o zoom)
if (import.meta.env.DEV) window.__solo = (o) => startGame(new LocalNet({ lobby: false, ...o }), 'Teste'); // teste: partida solo direto (so no dev)
// previa do podio (so no dev): ?pocPodio&map=vila abre a partida, encerra e deixa 3 min no podio pra testar
if (import.meta.env.DEV && new URLSearchParams(location.search).has('pocPodio')) (async () => {
  const q = new URLSearchParams(location.search), wait = (f) => new Promise(r => { const i = setInterval(() => { if (f()) { clearInterval(i); r(); } }, 200); });
  await new Promise(r => setTimeout(r, 3000)); document.getElementById('bootGo')?.click(); await new Promise(r => setTimeout(r, 2000));
  window.__solo({ mode: q.get('mode') || 'ffa', map: q.get('map') || 'vila', bots: 4, difficulty: 'easy', lobby: true });
  await wait(() => G.state === 'lobby' && !$('lobby').hidden); await new Promise(r => setTimeout(r, 800)); $('lbReady').click();
  await wait(() => G.state === 'game' && G.snap && G.net.core.phase === 'play'); await new Promise(r => setTimeout(r, 1500));
  const c = G.net.core; let i = 1; for (const x of c.players.values()) x.score = i++ * 10; c.players.get(G.myId).score = 9000; c.end(G.myName); c.overT = 180;
})();
window.__smithShow = (cat, lo, charm = 'none') => { smithHolder.clear(); const gun = ARS.buildGun(cat, lo); const c = new THREE.Box3().setFromObject(gun).getCenter(new THREE.Vector3()); gun.position.x -= c.x; gun.position.z -= c.z; smithHolder.add(gun); if (charm !== 'none' && cat !== 'melee') attachCharm(gun, charm, 1); };
if (import.meta.env.DEV) window.__CMP = () => composer; // bancada de custo por ajuste (16/11)
if (import.meta.env.DEV) window.__applySet = (c) => { Object.assign(settings, { draw: 'mid', outl: 'near', chars: 'mid' }, c); applySettings(); }; // bateria de desempenho
if (import.meta.env.DEV) window.__solo = (o) => startGame(new LocalNet(o), 'Teste'); // teste de desempenho (08/11): partida solo por script
if (import.meta.env.DEV) window.__soloW = (o) => startGame(soloNet({ lobby: false, ...o }), 'Teste'); // 14/11: partida solo no WORKER por script (medir os bots)
// app de PC (10/11): o Electron marca o navegador (RubberRiotDesktop no user agent); some o banner de baixar
if (/RubberRiotDesktop/.test(navigator.userAgent)) document.body.classList.add('rr-desktop');
// 16/11 (pedido dele): app de PC desatualizado -> o mesmo banner vira "Atualizar o app". App 1.0.7+ baixa, confere e
// instala sozinho (rrDesktop.update fecha o jogo e reabre na versao nova); o 1.0.6 nao sabe: baixa pelo navegador.
{
  const m = /RubberRiotDesktop\/(\d+)\.(\d+)\.(\d+)/.exec(navigator.userAgent), want = DESKTOP_APP.split('.').map(Number);
  const old = m && (() => { for (let i = 0; i < 3; i++) { const a = +m[i + 1], b = want[i] || 0; if (a !== b) return a < b; } return false; })();
  const a = old && document.getElementById('dlPromo');
  if (a) {
    a.classList.add('dl-update');
    for (const [sel, k] of [['b', 'dlUpTitle'], ['small', 'dlUpSub'], ['.ep-chip', 'dlUpChip']]) { const el = a.querySelector(sel); if (el) { el.dataset.i18n = k; el.textContent = t(k); } }
    a.onclick = (e) => {
      audio.play('ui_click', { ui: true });
      if (window.rrDesktop?.update) { e.preventDefault(); window.rrDesktop.update(); return; }
      const s = a.querySelector('small'); if (s) { s.dataset.i18n = 'dlUpOld'; s.textContent = t('dlUpOld'); } // app velho: o link abre no navegador
    };
  }
}
window.__A = ARS; window.__G = G; window.__AU = audio; window.__T = { isSharedGeo, smoothCacheSize, rigidCacheSize }; window.__R = renderer; window.__S = scene; window.__I = input; window.__C = camera; window.__VM = vm; // atalhos de depuracao
G.addXp = addXp;
G.unlockShot = (u) => unlockShot(u); G.unlockShotAsync = (u) => unlockShotAsync(u); // depuracao: foto do banner de desbloqueio

// rankeada: pontos no fim da partida (vitoria + bonus; derrota = 0; sala com bots vale menos). A tela do fim
// mostra a contagem; faixa nova vira aviso grande.
function rankEnd(won) {
  const ps = G.snap?.players || [], humans = ps.filter(p => !p.bot).length, me = ps.find(p => p.id === G.myId);
  const R = G.rankRes = rankResult(won, ps.length ? humans / ps.length : 0, (me?.score || 0) / 200);
  // faixa nova: o aviso vai dentro do bloco da rankeada na tela do fim (nada por cima do titulo)
  sendLoadout();
}
function showRankEnd() {
  const R = G.rankRes, el = $('endRank');
  el.hidden = !R; if (!R) return;
  G.rankRes = null;
  const tier = tierOf(R.after);
  $('erBadge').innerHTML = badgeSvg(tier, 44);
  $('erWhy').textContent = !R.won ? t('rkLossZero') : t('rkWhy', { b: R.base, x: R.bonus }) + (R.k < 0.999 ? ' ' + t('rkBots', { p: Math.round(R.k * 100) }) : '');
  $('erTotal').textContent = t('rkPts', { n: R.after }) + ' · ' + t('rk_' + TIERS[tier].id);
  const up = R.newPeak >= 0 ? TIERS[R.newPeak] : null;
  $('erUp').hidden = !up;
  if (up) { $('erUp').textContent = t('rkUp', { t: t('rk_' + up.id) }) + ' ' + t('rkUpSub', { r: t(up.prize) + ' + ' + (up.reward.slot === 'camo' ? t('camo_' + up.reward.id) : up.reward.tab === 'hat' ? t('lk_hat_' + up.reward.id) : t('lkt_' + up.reward.tab) + ' ' + t('rk_' + up.id)) }); setTimeout(() => audio.play('levelup', { ui: true, vol: 0.8 }), 1400); }
  const t0 = performance.now(), dur = 900 + R.delta * 40;
  const step = () => { if ($('theend').hidden) return; const k = Math.min(1, (performance.now() - t0) / dur), n = Math.round(R.delta * (1 - (1 - k) ** 3)); $('erPts').textContent = '+' + n; if (k < 1) requestAnimationFrame(step); else if (R.delta) audio.play('ding', { ui: true, vol: 0.5 }); };
  setTimeout(step, 400);
}
// efeito na tela de quem levou bala especial: fogo (borda queimando), rastreada (olho roxo pulsando),
// explosiva (clarao laranja), perfurante (rachado "atravessou"). Some sozinho; renova se levar de novo.
const ammoFxT = {};
function ammoFx(kind, secs) {
  const el = $('ammoFx'); if (!el) return;
  el.classList.add(kind); clearTimeout(ammoFxT[kind]);
  if (kind === 'trace' || kind === 'ap') $('afTxt').textContent = t(kind === 'trace' ? 'af_trace' : 'af_ap');
  ammoFxT[kind] = setTimeout(() => el.classList.remove(kind), secs * 1000);
}
// barra da escolta (topo): progresso do bonde, pontos de controle, gente no circulo e o estado
let escView = null, escCpN = -1;
function escHud(E) {
  const bar = $('escBar');
  bar.hidden = !E || G.state !== 'game';
  if (bar.hidden) return;
  const k = E.d / E.len;
  $('ebFill').style.width = (k * 100).toFixed(1) + '%'; $('ebTram').style.left = (k * 100).toFixed(1) + '%';
  if (escCpN !== E.cps.length) { escCpN = E.cps.length; $('ebCps').innerHTML = E.cps.map((c, i) => `<i style="left:${(c / E.len * 100).toFixed(1)}%">${String.fromCharCode(65 + i)}</i>`).join(''); }
  $('ebCps').querySelectorAll('i').forEach((el, i) => el.classList.toggle('done', i < E.next));
  $('ebRed').textContent = E.red; $('ebBlue').textContent = E.blue;
  const st = E.ot ? t('es_ot') : t('es_' + E.state);
  if ($('ebState').textContent !== st) $('ebState').textContent = st;
  bar.dataset.st = E.state;
  // seu papel: quem ataca no round empurra; o outro lado defende (no round 2 os lados trocam)
  const atk = E.atk || 'red';
  const role = (G.myTeam === atk ? t('es_atk') : G.myTeam ? t('es_def') : '') + (E.round === 2 ? ' · ' + t('es_r2') : '');
  if ($('ebRole').textContent !== role) { $('ebRole').textContent = role; $('ebRole').className = 'eb-role ' + (G.myTeam || ''); }
}
// troca o cenario quando a sala usa outro mapa
function setMap(id) {
  if (world && G.M.id === id) return;
  const swap = !!world && G.state !== 'loading' && G.state !== 'game'; // troca no lobby/menu (a partida ja tem a tela de carregamento dela)
  if (swap) mapCurtain(true, id);
  G.M = getMap(id);
  preloadMap(id); // ja comeca a baixar o modelo do Blender (Draco) enquanto o lobby roda
  world && world.dispose(); objectives && objectives.dispose();
  if (G.galFX) { scene.remove(G.galFX.group); G.galFX.dispose(); G.galFX = null; } // 27/11: clima do Galinheiro sai com o mapa
  world = buildWorld(scene, G.M); if (import.meta.env.DEV) window.__W = world; // teste: varredura dos mapas
  blobMesh(scene); // Q2: sombra redonda (fica na cena: o programa entra no aquecimento)
  { const w = world; w.ready.then(() => { if (world === w) try { w.bakeShadow(renderer); } catch (e) { console.warn('[sombra]', e); } }); } // Q2: sombra do sol gravada com o modelo no lugar
  objectives = buildObjectives(scene, G.M);
  brView && brView.dispose(); brView = G.brView = G.M.id === 'ilha' ? new BrView(scene, G.M) : null; // loot, caixote e iris do battle royale
  fieldView && fieldView.dispose(); fieldView = G.fieldView = new FieldView(scene); // molas, buracos e guarda-chuvas
  if (G.hookView) G.hookView.clear(); else G.hookView = makeHookView(scene, camera); // Gancho do Palco (13/11)
  escView && escView.dispose(); escView = G.escView = G.M.track ? new EscortView(scene, G.M) : null; // trilho e Bonde da Tinta (escolta)
  flash && flash.dispose(); flash = G.M.theme === 'tinteiro' ? new Flashlights(scene) : null; gunL?.dispose(); gunL = new GunLights(scene); if (import.meta.env.DEV) window.__GL = gunL; // estudio escuro: todo mundo de lanterna
  hud.setMap(G.M);
  if (swap) { // a cortina so abre com o modelo no lugar, os shaders prontos e 2 quadros desenhados (nada de peca surgindo do nada)
    const w = world, t0 = performance.now();
    Promise.race([w.ready, new Promise(r => setTimeout(r, 12000))])
      .then(() => { uploadWorld(); return compileSafe(scene, camera); }).catch(() => {})
      .then(() => new Promise(r => setTimeout(r, Math.max(0, 650 - (performance.now() - t0)))))
      .then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))
      .then(() => { if (world === w) mapCurtain(false); });
  }
}
// 09/11 (trava ao virar pro meio do Largo): cada pedaco do mapa subia pra placa de video so na primeira vez que entrava na tela. Agora sobe tudo atras da cortina
const WARM_RT = new THREE.WebGLRenderTarget(4, 4);
function uploadWorld() {
  if (!world?.root) return;
  const saved = []; world.root.traverse(o => { if (o.isMesh && o.frustumCulled) { saved.push(o); o.frustumCulled = false; } });
  const prev = renderer.getRenderTarget(); try { renderer.setRenderTarget(WARM_RT); renderer.render(scene, camera); } catch (e) { console.warn('uploadWorld', e); }
  renderer.setRenderTarget(prev); for (const o of saved) o.frustumCulled = true;
}
// 08/11 (producao: carregamento INFINITO): o compileAsync do three 0.169 estoura dentro do proprio setTimeout quando um
// material e trocado/descartado no meio (currentProgram undefined -> "reading 'isReady'") e a promessa NUNCA termina.
// Este faz o mesmo (compila e espera o navegador terminar), mas material sem programa conta como pronto e tem teto de tempo.
function compileSafe(sc, cam, target = null, maxMs = 5000, R = renderer) {
  let mats = null;
  // 19/11 (medido: 9-10 shaders compilando NO MEIO de toda partida): a partida desenha dentro do composer (textura linear) e o
  // aquecimento compilava pra tela (srgb): o programa saia diferente e compilava de novo na partida. Compila no alvo do composer
  const prevRT = R === renderer ? R.getRenderTarget() : null, rt = R === renderer && !prevRT ? composer?.readBuffer : null;
  try { if (rt) R.setRenderTarget(rt); mats = R.compile(sc, cam, target); } catch (e) { console.warn('compile falhou', e); return Promise.resolve(); } finally { if (rt) R.setRenderTarget(prevRT); }
  if (!(mats instanceof Set) || !mats.size) return Promise.resolve();
  const t0 = performance.now();
  return new Promise((res) => {
    const chk = () => {
      for (const m of mats) { let ok = true; try { const pr = R.properties.get(m)?.currentProgram; ok = !pr || typeof pr.isReady !== 'function' || pr.isReady(); } catch { ok = true; } if (ok) mats.delete(m); }
      if (!mats.size || performance.now() - t0 > maxMs) res(); else setTimeout(chk, 16);
    };
    setTimeout(chk, 0);
  });
}
// cortina da troca de mapa (07/11, pedido dele): tela escura com o nome do mapa e "Carregando" animado; some em fade
function mapCurtain(on, id) {
  let el = $('mapCurtain');
  if (!el) { el = document.createElement('div'); el.id = 'mapCurtain'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); el.innerHTML = '<b class="mc-map"></b><p class="mc-txt"><span></span><i></i><i></i><i></i></p>'; document.body.appendChild(el); }
  clearTimeout(el._t);
  if (on) { el.querySelector('.mc-map').textContent = t('map_' + id); el.querySelector('.mc-txt span').textContent = t('mapLoading'); el.hidden = false; el.classList.remove('out'); void el.offsetWidth; el.classList.add('in'); }
  else { el.classList.remove('in'); el.classList.add('out'); el._t = setTimeout(() => { el.hidden = true; }, 600); }
}

// visual dos outros: o que a pessoa mandou; bot tem o seu sorteado (fixo pelo id)
G.tip = tip; // o jogador chama a dica de primeira vez (deslizar)
// selo do equipamento de campo (centro de baixo): icone do equipado; no celular ele e' o botao (o lateral sai)
G.setFieldHud = (f) => setFieldHud(f); // depuracao/treino
function setFieldHud(f) {
  $('fieldHud').hidden = !f;
  if (f) $('fhIco').innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${SKILL_ICONS[FIELD[f].icon]}</svg>`;
  if (input.fieldBtn) input.fieldBtn.hidden = true;
}
$('fhBadge').addEventListener('pointerdown', (e) => { e.preventDefault(); input.edges?.add('FIELD'); });
const replay = G.replay = new Replay(); // camera da ultima morte antes do placar
if (import.meta.env.DEV) window.__RP = replay; // teste: estado da camera final
replay.kickOf = (w) => (WEAPONS[w]?.kick || 1) * 1.3;
G.lookOfId = (id) => (id === G.myId ? wornLook() : lookOf(G.remotes.get(id) || { id }));
G.camera = camera;
G.tracerOf = (id) => id === G.myId ? settings.tracer : G.remoteTracer.get(id) || 'chalk';

function lookOf(p) { return lookShown(G.remoteLook.get(p.id) || (p.bot ? botLook(p.id) : null)); }
// 19/11 (pedido dele: efeitos dos outros pesam, no lobby e na partida): Ajustes > Esconder efeitos dos outros = aura (fx) e skin
// animada do corpo dos OUTROS voltam pro padrao (o resto do visual fica). O seu continua como voce montou
function lookShown(L) { return L && settings.hideOtherFx && ((L.fx && L.fx !== 'none') || (L.skin && L.skin !== 'none')) ? { ...L, fx: 'none', skin: 'none' } : L; }
function reapplyOtherLooks() { for (const [id, r] of G.remotes) { if (r.mob || !r.char?.setLook) continue; const p = G.snap?.players?.find(x => x.id === id); const L = p ? lookOf(p) : lookShown(G.remoteLook.get(id)); if (L) { r.char.setLook(L); warmChar(r); } } }

// peca nova no meio da partida (arma de outro com camo que ainda nao apareceu): compila em segundo plano e so
// mostra quando o shader esta pronto. Antes a 1a aparicao de cada camo travava o quadro compilando (03/11)
function warmLater(obj) {
  if (!obj || !renderer.compileAsync || G.state !== 'game') return; // borrao (modo Borroes) nao tem suporte de arma (06/11: erro a cada quadro)
  const n = (obj.userData.warmN = (obj.userData.warmN || 0) + 1);
  const show = () => { if (obj.userData.warmN === n) obj.visible = true; };
  const p = compileSafe(obj, camera, scene); // pega os materiais agora (so percorre o que esta visivel)...
  obj.visible = false; // ...e esconde ate o shader ficar pronto
  p.then(show, show);
}

// 14/11 (pedido dele: FPS caindo de 75 pra 40 online): jogador entrando ou trocando de visual (skin animada, efeito) compilava o
// shader NA HORA da 1a aparicao: quadro de 150-370 ms. Mesmo esquema da arma: compila em segundo plano e o corpo so aparece
// pronto (no maximo 1,5 s escondido; o frameBody le r.warming)
function warmChar(r) {
  if (!r?.char || !renderer.compileAsync || G.state !== 'game') return;
  const n = (r.warmN = (r.warmN || 0) + 1);
  r.warming = true;
  const done = () => { if (r.warmN === n) r.warming = false; };
  const c = r.char, rv = c.root.visible, bv = c.body.visible; c.root.visible = c.body.visible = true; // o compile so pega o que esta visivel (atras da parede tambem conta)
  const pr = compileSafe(c.root, camera, scene, 1500);
  c.root.visible = rv; c.body.visible = bv;
  pr.then(done, done);
}

function remoteFor(p) {
  let r = G.remotes.get(p.id);
  if (!r) {
    r = { id: p.id, mob: p.mob || null, char: p.mob ? new MobChar(p.mob) : new Character(p.team, divTagText(p.dt) + p.name, lookOf(p)), drawTeam: p.team, pos: [...p.pos], target: [...p.pos], vel: [0, 0, 0], yaw: p.yaw, alive: p.alive, team: p.team, name: p.name, anim: p.anim, wpn: p.wpn, pitch: 0, speed: 0 };
    scene.add(r.char.root);
    G.remotes.set(p.id, r);
    warmChar(r);
  }
  return r;
}

audio.voBlock = () => !!G.range; // narrador NAO fala no Campo de treino (regra dele 06/11)
// legenda do narrador (06/11, pedido dele, estilo Black Ops 4): o que ele fala aparece embaixo, no idioma do jogo, enquanto ele fala
audio.onVoice = (key, dur) => {
  if (settings.voSubs === false) return;
  const el = $('voSub'); if (!el) return;
  el.innerHTML = `<b>${esc(t('vosubWho'))}:</b> ${esc(t('vosub_' + key))}`;
  el.hidden = false; el.classList.remove('out');
  clearTimeout(G.voSubT); G.voSubT = setTimeout(() => { el.classList.add('out'); G.voSubT = setTimeout(() => { el.hidden = true; }, 300); }, dur * 1000 + 400);
};
// narrador nas sequencias (06/11, pedido dele: o aviso inimigo repetia demais): no maximo uma fala de sequencia a cada 9 s
// (Torta Atomica fura a fila). Inimiga: metade das vezes o nome dela, metade um dos 6 avisos, nunca o mesmo aviso duas vezes seguidas
let voStreakAt = 0, voWarnLast = 0;
function streakVoice(kind, friendly) {
  const now = performance.now();
  if (kind !== 'nuke' && now - voStreakAt < 9000) return;
  voStreakAt = now;
  if (kind === 'nuke' || friendly || Math.random() < 0.5) return audio.voice(kind);
  let n; do n = 1 + Math.floor(Math.random() * 7); while (n === voWarnLast); // 7 avisos (13/11)
  voWarnLast = n; audio.voice(n === 1 ? 'enemystreak' : 'enemystreak' + n);
}
// narrador dos modos (06/11, pedido dele: "time azul roubou o dinheiro do cofre", "time vermelho capturou a bandeira"):
// fala o nome do TIME (vermelho/azul), nao "voce". Evento repetitivo (bolsa, ponto) no maximo 1 fala a cada 5 s;
// prio (captura, cofre aberto, bomba, rodada) fura essa espera. A fila de 1 do audio.voice segura o resto.
let voModeAt = 0;
function modeVoice(key, prio) {
  if (!key) return;
  const now = performance.now();
  if (!prio && now - voModeAt < 5000) return;
  voModeAt = now; audio.voice(key, { noBase: key.startsWith('crate_') && G.M?.heistPts?.drop === 'truck' }); // Vila Muamba: a fala original diz 'barco' (13/11)
}
const teamKey = (base, team) => team === 'red' || team === 'blue' ? base + '_' + team : null;
// trilha da partida (06/11, pedido dele): modo novo tem musica propria no tema; depois o mapa; senao sorteia entre as 4 de sempre
const MODE_TRACK = { heist: 'music_heist', trem: 'music_trem' /* 19/11: trilha propria */, smuggle: 'music_heist', borroes: 'music_borroes', arte: 'music_borroes', infect: 'music_borroes', bomb: 'music_bomb', escort: 'music_escort' };
const MAP_TRACK = { telhados: 'music_bh_telhados', picadeiro: 'music_bh_picadeiro', caixotes: 'music_bh_caixotes', montagem: 'music_bh_montagem', nanquim: 'music_bh_nanquim' /* 19/11: um tema por percurso */, deserto: 'music_deserto', ferradura: 'music_heist', moeda: 'music_heist', tinteiro: 'music_borroes', bonde: 'music_escort', apito: 'music_escort' };
function matchTrack() {
  if (G.mode === 'br' || G.duo || G.bounce) return 'music_br';
  if (G.blitz) return G.M?.id === 'deserto' ? 'music_deserto' : 'music_blitz';
  return MODE_TRACK[G.mode] || MAP_TRACK[G.M?.id] || 'music_m' + (1 + Math.floor(Math.random() * 4));
}
// Rich Presence (08/11): texto do que a pessoa faz agora; null = fora da partida (limpa a presenca)
function presenceText() {
  if (G.state !== 'game' || !G.snap) return G.state === 'lobby' ? 'No lobby · Rubber Riot' : null;
  const s = G.snap, parts = [];
  if (G.range) return 'Treinando no estande · Rubber Riot';
  if (G.tutorial) return 'No tutorial · Rubber Riot';
  parts.push(modeName(G.hc || G.mode)); parts.push(t('map_' + (G.M?.id || '')));
  const ts = s.teamScore; if (ts && G.myTeam) { const mine = ts[G.myTeam] ?? 0, other = ts[G.myTeam === 'red' ? 'blue' : 'red'] ?? 0; parts.push(`${mine} x ${other}`); }
  const rn = s.round?.n ?? s.esc?.round; if (rn) parts.push(t('roundN', { n: rn }));
  if (G.me) parts.push(`${G.me.kills || 0}/${G.me.deaths || 0} K/D`);
  return parts.join(' · ');
}
// narrador (08/11): falas que nascem da mudanca entre dois snapshots. O atraso de 400 ms deixa a fala do evento (bandeira tomada, captura) entrar primeiro; esta vai pra fila
const voLater = (key) => setTimeout(() => audio.voice(key), 400);
const zonesAllOwner = (zs) => { const z3 = (zs || []).filter(z => !z.bonus); return z3.length === 3 && z3.every(z => z.owner && z.owner === z3[0].owner) ? z3[0].owner : null; };
function voSnap(s) {
  const o = G.snap;
  if (G.state !== 'game' || G.range || G.tutorial || !o) return;
  if (!s.round && o.time > 120 && s.time <= 120 && s.time > 110) audio.voice('min2');
  if (s.mode === 'dom') { const own = zonesAllOwner(s.zones); if (own && own !== zonesAllOwner(o.zones)) voLater('zones3_' + own); }
  if (s.mode === 'ctf' && s.limit > 1) for (const tm of ['red', 'blue']) if (s.teamScore?.[tm] === s.limit - 1 && o.teamScore?.[tm] < s.limit - 1) voLater('flagwin_' + tm);
  if (s.bomb?.state === 'planted' && o.bomb?.t > 10 && s.bomb.t <= 10 && s.bomb.t > 8) audio.voice('bomb10');
  if (s.esc && o.esc && s.esc.round === o.esc.round && o.esc.d / o.esc.len < 0.85 && s.esc.d / s.esc.len >= 0.85) audio.voice('tramlast');
}
// 15/11: posicao do boneco no instante t (relogio do servidor, ms) pela fila de estados. Passou do ultimo estado: segue na mesma
// velocidade por ate 150 ms e depois espera parado (conexao caiu de verdade)
const INTERP_MS = 100;
function bufPos(b, t) {
  if (b.length === 1 || t <= b[0].t) return b[0].p;
  for (let i = b.length - 1; i > 0; i--) {
    const a = b[i - 1], c = b[i];
    if (t >= a.t && t <= c.t) { const f = (t - a.t) / Math.max(1, c.t - a.t); return [a.p[0] + (c.p[0] - a.p[0]) * f, a.p[1] + (c.p[1] - a.p[1]) * f, a.p[2] + (c.p[2] - a.p[2]) * f]; }
  }
  const a = b[b.length - 2], c = b[b.length - 1], ex = Math.min(t - c.t, 150) / Math.max(1, c.t - a.t);
  return [c.p[0] + (c.p[0] - a.p[0]) * ex, c.p[1] + (c.p[1] - a.p[1]) * ex, c.p[2] + (c.p[2] - a.p[2]) * ex];
}
function onSnap(s) {
  if (s.cfg && G.net?.ws && !G.podStay) { G.lobbyCfg = s.cfg; G.lobbyHost = s.host; G.lobbyHumans = s.players.filter(p => !p.bot && !p.mob).length; } // 19/11: Alterar partida online mesmo sem ter passado pelo lobby
  voSnap(s);
  // narrador: ultimo minuto (so em partida corrida; modo de rounds zera o relogio a cada round)
  if (G.state === 'game' && !s.round && !G.range && !G.tutorial && G.snap?.time > 60 && s.time <= 60 && s.time > 50) audio.voice('lastmin');
  G.snap = s;
  // 15/11 (pedido dele: bonecos paravam e pulavam): relogio do servidor -> relogio daqui. Guarda o pacote que chegou mais rapido
  // (menor atraso) e sobe devagar (relogios andam um pouco diferente). Sem 'sc' (servidor velho) fica como antes
  if (G.net?.ws && Number.isFinite(s.sc)) { const o = performance.now() - s.sc * 1000; G.svOff = G.svOff == null || o < G.svOff || o - G.svOff > 1000 ? o : G.svOff + (o - G.svOff) * 0.002; } // relogio do servidor recomecou (sala nova): pega o novo na hora
  if (s.mut !== G.mutSeen) { G.mutSeen = s.mut; if (s.mut && G.state === 'game') { hud.message(t('evOn', { e: t('ev_' + s.mut) }), 3.5); audio.play('ringbell', { vol: 0.6, ui: true }); } } // evento de fim de semana: anuncia na entrada
  { const wasBz = G.blitz; G.mode = s.mode; G.duo = !!s.duo; G.bounce = !!s.bounce; G.bOpen = !!s.bOpen; G.blitz = s.blitz || false; G.hc = s.hc || false; { const tp = !!s.top; if (tp !== !!G.top) { G.top = tp; G.topView = tp; topViewClass(); } if (tp && (G.skills?.length || G.field || G.streaks?.length)) { G.skills = []; G.field = null; G.streaks = []; setFieldHud(null); } } /* 27/11 b (pedido dele): Galinheiro sem skill, equipamento de campo e sequencia */ /* 27/11: Galinheiro (camera de cima) */ document.body.classList.toggle('hc', !!G.hc && G.state === 'game'); document.body.classList.toggle('hc-obj', G.hc === 'pnb_ctf' || G.hc === 'pnb_dom'); /* 25/11: P&B de objetivo mostra os marcadores */ document.body.classList.toggle('bhop', s.mode === 'bhop' && G.state === 'game'); /* 19/11: Preto no Branco (sem HUD) */ if (!wasBz && G.blitz && G.state === 'game') audio.music(true, matchTrack()); } // blitz chegou depois do inicio: troca pra trilha dele
  if (s.map && s.map !== G.M.id) setMap(s.map);
  const seen = new Set();
  for (const p of s.players) {
    if (p.id === G.myId) {
      G.me = p;
      if (G.player) {
        G.player.hp = p.hp;
        hud.hp(p.hp, 100 * (EV(s.mut)?.hp || 1) * (G.hc ? HC.hp : 1));
        hud.armor(p.armor || 0, s.mode === 'br' || p.armor > 0); // colete de campo aparece em todo modo
        document.body.classList.toggle('mode-br', s.mode === 'br');
        document.body.classList.toggle('mode-pve', s.mode === 'borroes' || s.mode === 'gungame'); // noite dos borroes: sem sequencias na tela
        if (!p.alive && G.player.alive) {
          G.player.alive = false;
          // caiu enquanto a conexao estava fora (o aviso do abate se perdeu): abre a tela de espera do mesmo jeito
          if ($('dead').hidden) { G.deathPos = [...G.player.pos]; G.killer = null; $('dead').hidden = false; document.body.classList.add('is-dead'); $('deadBy').textContent = ''; }
        }
        G.myTeam = p.team;
        document.body.classList.toggle('spawn-prot', !!p.pt && p.alive); // escudo de nascimento: borda azul na tela
        // dupla: caido (rasteja, sem atirar) ate o parceiro encher a bomba
        const down = (G.duo || G.mode === 'borroes') && p.alive && p.dn > 0; // noite dos borroes: mesmo caido da dupla
        if (down !== !!G.down) { G.down = down; document.body.classList.toggle('is-down', down); if (!down) hud.down(null); }
        if (down) hud.down({ t: p.dn, rv: (p.rv || 0) / BR.duo.revive });
        if (p.nades) G.player.nades = { ...p.nades };
      }
      continue;
    }
    seen.add(p.id);
    const r = remoteFor(p);
    // trocou de time (infectado): o boneco e' refeito na cor nova
    // 19/11 (log dele: troca de rodada do Roubo ao Trem = 16 bonecos refeitos NUM quadro so, 257 ms + 1054 ms): troca de time entra
    // numa fila e sai no maximo 2 por quadro (frameBody chama teamSwapTick). O boneco velho fica ate a vez dele (poucos quadros)
    // 20/11 (hotfix, bug dele: bot que trocou de time ficava com a cor velha: aliado com cara de inimigo, o tiro passava e ele 'nao morria'):
    // compara com o time DESENHADO (r.team ja vira o novo logo abaixo, e a fila achava que nao tinha nada pra trocar)
    if (p.team !== r.drawTeam && !r.mob && r.swapTo !== p.team) { r.swapTo = p.team; r.swapP = p; (G.teamSwapQ ||= []).push(r); }
    if (!r.alive && p.alive) r.pos = [...p.pos];
    r.leanT = p.ln || 0;
    { // 14/11 (pedido dele: 'bots lagando no offline'): o worker manda 60 estados/s e a tela roda a 75+; quadro sem estado novo = bot
      // parado 1 quadro e depois pulando. Guarda a velocidade entre estados pra o quadro do meio seguir andando (frameBody)
      const now = performance.now(), dts = (now - (r.snapT || 0)) / 1000, o = r.target;
      r.sv = o && dts > 0.004 && dts < 0.2 && Math.hypot(p.pos[0] - o[0], p.pos[2] - o[2]) < 3 ? [(p.pos[0] - o[0]) / dts, (p.pos[1] - o[1]) / dts, (p.pos[2] - o[2]) / dts] : null;
      r.snapT = now;
    }
    // 15/11: online, cada estado entra numa fila com o horario do servidor; o quadro desenha 100 ms atras, andando liso entre dois
    // estados. Atraso de ate ~100 ms na conexao (ou no PC) nao aparece mais como boneco parado e depois pulando
    if (G.net?.ws && Number.isFinite(s.sc)) {
      const b = r.buf ||= [], l = b[b.length - 1], t = s.sc * 1000;
      if (!p.alive || (l && (t <= l.t || Math.hypot(p.pos[0] - l.p[0], p.pos[1] - l.p[1], p.pos[2] - l.p[2]) > 6))) b.length = 0; // morreu, renasceu ou teletransportou: sem deslizar
      b.push({ t, p: [...p.pos] }); if (b.length > 12) b.shift();
    } else r.buf = null;
    r.target = [...p.pos]; r.yaw = p.yaw; r.pitch = p.pitch; r.anim = p.anim; r.alive = p.alive; r.team = p.team; r.gh = !!p.gh;
    r.kills = p.kills; r.hp = p.hp; r.dn = p.dn || 0; r.rv = p.rv || 0;
    if (r.mob) { r.mh = p.mh; r.hk = p.hk; r.char.setHp(p.hp / (p.mh || 1)); if (p.mob === 'reiTinteiro') r.char.boss({ lid: p.hk ? 1 : 0 }); }
    if (p.pt && p.alive && !r.prot && fx) { r.prot = fx.protBubble(); r.char.root.add(r.prot); } // escudo de nascimento: bolha em volta
    if (r.prot) r.prot.visible = !!p.pt && p.alive;
    const rbp = G.mode === 'br' ? G.remoteBp.get(p.id)?.[p.wpn] : null;
    const ras = G.mode === 'borroes' && G.snap?.bor && !G.snap.bor.art && CATEGORY[p.wpn] && p.wpn !== 'melee'; // Rascunho: todo mundo com a arma de fabrica (pistola = Estalo)
    const rb = ras && G.boxBody?.get(p.id)?.[p.wpn];
    const lo = G.mode === 'gungame' ? { body: G.ladder[Math.min(p.gunLvl || 0, G.ladder.length - 1)].body } : ras ? ((G.rasLo ||= {})[p.wpn + rb] ||= boxLoadout(p.wpn, rb)) : rbp ? bpLoadout(rbp) : G.remoteLo.get(p.id)?.[p.wpn] || null;
    const loKey = p.wpn + JSON.stringify(lo);
    r.lo = lo; r.ad = p.ad || 0; r.ca = p.ca || 0;
    if (r.headGone && p.alive) { r.headGone = false; if (r.char?.head) r.char.head.visible = true; } // 27/11 b: renasceu com a cabeca de volta (headshot estoura)
    if (r.char.gun?.userData.provisional && arsenalLoaded()) r.loKey = null; // 08/11: arma montada com pacote faltando: remonta a certa
    if (r.loKey !== loKey) { const was = r.wpn; r.loKey = loKey; r.wpn = p.wpn; r.char.setWeapon(p.wpn, lo); warmLater(r.char.gunHolder); if (was && was !== p.wpn && r.char.gun?.userData.saber) { r.char.gun.userData.saber.ignite(); audio.play('saber_on', { pos: r.pos, vol: 0.6, key: 'sbo' + p.id, max: 1 }); } }
  }
  for (const [id, r] of G.remotes) if (!seen.has(id)) { scene.remove(r.char.root); freeChar(r.char); G.remotes.delete(id); }
  // granadas voando
  const alive = new Set();
  for (const n of s.nades || []) {
    alive.add(n.id);
    let m = G.nadeMeshes.get(n.id);
    if (!m) { m = n.kind === 'ammobox' ? ammoboxMesh() : fx.nadeMesh(n.kind); scene.add(m); G.nadeMeshes.set(n.id, m); m.position.fromArray(n.pos); }
    m.userData.to = n.pos;
    if (n.d) { m.userData.rocket = true; m.lookAt(m.position.x - n.d[0], m.position.y - n.d[1], m.position.z - n.d[2]); } // foguete: ogiva (-Z) pra onde vai
  }
  for (const [id, m] of G.nadeMeshes) if (!alive.has(id)) { scene.remove(m); G.nadeMeshes.delete(id); }
  // dirigiveis
  const bl = s.blimps || [];
  // dirigivel nasce ja la no alto (antes nascia na origem e subia do chao)
  // casa pelo id: agora tem dirigivel e balao bombardeiro (pela posicao na lista um virava o outro)
  const blIds = new Set(bl.map(b => b.id));
  // 14/11 (pedido dele): o bombardeiro que acaba o tempo tambem cai murchando (antes sumia de uma vez); o resto sai como sempre
  G.blimpMeshes = G.blimpMeshes.filter(m => { if (blIds.has(m.userData.id)) return true; if (m.userData.heli && G.state === 'game') { (G.wrecks ||= []).push({ m, t: 0, leave: true }); return false; } /* 25/11: helicoptero acaba o tempo e vai embora subindo */ if (m.userData.bomber && G.state === 'game') (G.wrecks ||= []).push({ m, t: 0, vy: 0, spin: (Math.random() < 0.5 ? -1 : 1) * (0.6 + Math.random() * 0.5), boomT: 0.15, s0: m.scale.clone() }); else scene.remove(m); return false; });
  for (const b of bl) {
    let m = G.blimpMeshes.find(x => x.userData.id === b.id);
    if (m?.userData.heli?.fallback && heliReady()) { const old = m; m = heliMesh(old.userData.team); m.position.copy(old.position); m.rotation.copy(old.rotation); Object.assign(m.userData, { ...old.userData, heli: m.userData.heli, hitR: m.userData.hitR }); scene.remove(old); scene.add(m); G.blimpMeshes[G.blimpMeshes.indexOf(old)] = m; } // 25/11: nasceu antes do helicoptero.glb chegar = troca pelo modelo
    const at = b.k === 'sentry' ? [b.pos[0], b.pos[1] + 1, b.pos[2]] : b.k === 'beacon' ? [b.pos[0], b.pos[1] + 0.4, b.pos[2]] : b.pos; // sentinela: centro do corpo (o tiro mira ali)
    if (!m) { m = b.k === 'beacon' ? beaconMesh(b.team) : b.k === 'sentry' ? sentryMesh(b.team) : b.k === 'bomber' ? bomberMesh(b.team) : b.k === 'heli' ? heliMesh(b.team) : fx.blimpMesh(b.team); if (b.k === 'heli') { m.rotation.order = 'YXZ'; m.rotation.y = b.yaw || 0; } /* 26/11: rumo, depois arfagem e rolagem (inclinacao certa pros dois lados) */ m.position.fromArray(at); m.userData.bomber = b.k === 'bomber'; if (b.k === 'sentry') m.rotation.y = b.yaw || 0; scene.add(m); G.blimpMeshes.push(m); }
    Object.assign(m.userData, { to: at, id: b.id, owner: b.owner, team: b.team, hp: b.hp, yaw: b.yaw, kind: b.k });
  }
  G.strikes?.sync(s, (x, z) => floorAt(G.M, x, z));
  { // carro da Captura de Bandeira (04/11): meu lugar; virei motorista = a fisica passa a rodar aqui (sem atraso)
    const ck = (s.cars || []).find(k => k.seats.includes(G.myId));
    G.mySeat = ck ? { id: ck.id, seat: ck.seats.indexOf(G.myId), hp: ck.hp } : null;
    document.body.classList.toggle('driving', G.mySeat?.seat === 0); // motorista: sem arma e sem municao na tela
    if (G.mySeat?.seat === 0) { if (!G.myCar || G.myCar.id !== ck.id) G.myCar = { id: ck.id, pos: [...ck.pos], yaw: ck.yaw, spd: ck.spd, vy: 0, steer: 0 }; }
    else G.myCar = null;
  }
  // Roube o Cofre: cofre, van, bolsas e barra; quem esta com a bolsa fica lento e so de pistola (player.js)
  if (s.heist) { G.heistView ||= new HeistView(scene); G.heistView.siteOf ||= (i) => (G.M?.lootCars ? carSite(G.M, CAR_IDS[i]) : null); G.heistView.doorsOf ||= (i) => (G.M?.lootCars ? carDoors(G.M, CAR_IDS[i]) : []); /* 26/11: todas as portas */ /* 25/11: ponto da bomba de cada vagao */ if (s.heist.kind === 'train' && G.heistView) G.heistView.trainSt = s.heist.tr?.[0] ?? 2; G.heistView.sync(s.heist, (id) => id === G.myId ? G.player?.pos : G.remotes.get(id)?.pos, G.myId); if (G.player) { const mine = s.heist.bags.some(b => b[1] === 1 && b[2] === G.myId); if (s.heist.kind === 'smuggle') { if (mine && !G.player.crated) hud.message(t('smCarry'), 2.6); G.player.crated = mine; G.player.bagged = false; } else { const jw = mine && s.heist.bags.some(b => b[1] === 1 && b[2] === G.myId && b[5]); if (jw && !G.player.jeweled) hud.message(t('trJewelCarry'), 2.6); G.player.jeweled = jw; G.player.crated = false; G.player.bagged = mine; if (G.player.bagged && G.player.wpn !== 'pistol') G.player.equip('pistol'); } } }
  else if (G.heistView) { G.heistView.dispose(); G.heistView = null; if (G.player) { G.player.bagged = false; G.player.crated = false; G.player.jeweled = false; } }
  // Noite dos Borroes: portas, armas na parede, leite, pocas, bolas de tinta e rolos
  if (s.bor) { if (!G.borView) { G.borView = new BorView(scene, G.M); G.borView.setNames((w) => gunName(G.myId, w), (w) => G.player?.lo(w)); } G.borView.sync(s.bor); }
  else if (G.borView) { G.borView.dispose(); G.borView = null; hud.prompt(null); }
  if (G.state === 'game') hud.score(s, G.me, s.players);
}

// parceiro caido (03/11, pedido dele): selo vermelho em cima dele, visto atraves da parede, com o tempo que falta,
// a distancia e a bomba enchendo; fora da tela gruda na borda com seta apontando
const _dv = new THREE.Vector3(), _dm = new Map();
function downMarks() {
  const on = G.state === 'game' && (G.duo || G.mode === 'borroes') && G.player;
  const seen = new Set();
  if (on) for (const r of G.remotes.values()) {
    if (r.mob || !r.alive || !(r.dn > 0) || r.team !== G.myTeam) continue;
    seen.add(r.id);
    let el = _dm.get(r.id);
    if (!el) {
      el = document.createElement('div'); el.className = 'down-mark';
      el.style.cssText = 'position:absolute;left:0;top:0;z-index:6;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:2px;font:13px "Bowlby One",sans-serif;color:#faf8f2;text-shadow:0 2px 0 #141210;transform:translate(-50%,-100%)';
      el.innerHTML = '<i style="font-style:normal;font-size:20px;line-height:1;transition:none">▼</i><b style="background:#c23a2a;border:3px solid #141210;border-radius:10px;padding:2px 9px;box-shadow:0 3px 0 #141210;white-space:nowrap"></b><span style="width:64px;height:6px;border:2px solid #141210;border-radius:4px;background:#141210;overflow:hidden"><u style="display:block;height:100%;width:0;background:#f2c14e"></u></span>';
      document.getElementById('hud').appendChild(el); _dm.set(r.id, el);
    }
    _dv.set(r.pos[0], r.pos[1] + 1.4, r.pos[2]).project(camera);
    const behind = _dv.z > 1, W = innerWidth, H = innerHeight;
    let x = (_dv.x * 0.5 + 0.5) * W, y = (-_dv.y * 0.5 + 0.5) * H;
    if (behind) { x = W - x; y = H - y; }
    const m = 60, off = behind || x < m || x > W - m || y < m + 40 || y > H - m;
    let ang = 0;
    if (off) { // gruda na borda e a seta aponta pra ele
      const cx = W / 2, cy = H / 2, dx = x - cx, dy = y - cy, k = Math.min((W / 2 - m) / Math.abs(dx || 1e-6), (H / 2 - m - 20) / Math.abs(dy || 1e-6));
      x = cx + dx * k; y = cy + dy * k; ang = Math.atan2(dy, dx) * 180 / Math.PI - 90;
    }
    el.style.left = x.toFixed(0) + 'px'; el.style.top = y.toFixed(0) + 'px';
    el.children[0].style.transform = `rotate(${off ? ang + 180 : 0}deg)`; el.children[0].style.order = off ? -1 : 0;
    const d = Math.round(Math.hypot(r.pos[0] - G.player.pos[0], r.pos[2] - G.player.pos[2]));
    const txt = `${t('down_tag')} ${Math.ceil(r.dn)}s · ${d}m`;
    if (el.children[1].textContent !== txt) el.children[1].textContent = txt;
    el.children[2].firstChild.style.width = Math.min(100, (r.rv || 0) / BR.duo.revive * 100).toFixed(0) + '%';
    el.style.opacity = r.dn < 8 && Math.floor(G.t * 4) % 2 ? '0.45' : '1'; // pouco tempo: pisca
  }
  for (const [id, el] of _dm) if (!seen.has(id)) { el.remove(); _dm.delete(id); }
}

// banner (07/11, pedido dele): o NICK de verdade (o seu tambem, nao "Voce") e o nivel de quem e o banner
function nickOf(id) { if (id === G.myId) return settings.name || rovexMe?.name || (rovexGuest() ? rovexGuestName() : t('youCap')); return nameOf(id); }
function lvlOf(id) { if (id === G.myId) return progressInfo().level; return G.snap?.players?.find(x => x.id === id)?.lvl || 0; }
function nameOf(id) {
  if (id === G.myId) return t('youCap');
  const p = G.snap?.players.find(x => x.id === id);
  return p ? (p.mob ? t('mob_' + p.mob) : p.name) : '?';
}
function teamCls(id) {
  const p = G.snap?.players.find(x => x.id === id);
  return p?.team === 'red' ? 'r' : p?.team === 'blue' ? 'b' : '';
}
function posOf(id) {
  if (id === G.myId && G.player) return G.player.pos;
  return G.remotes.get(id)?.pos;
}

function onEvent(e) {
  const inGame = G.state === 'game';
  G.tutorial?.onEvent(e); G.range?.onEvent(e);
  if (e.k === 'spawn') G.boxBody?.delete(e.id); // renasceu so com a Estalo: o modelo da Caixa vai embora
  switch (e.k) {
    case 'spawn':
      if (e.id === G.myId && G.player) {
        if (inGame) audio.play('poof', { ui: true, vol: 0.3, key: 'poof', max: 1 });
        // camo reativa: o estagio vem da sequencia do servidor. Quem morreu volta do 0; quem sobreviveu a
        // rodada da bomba (todo mundo renasce na rodada nova) mantem o estagio
        const meSnap = G.snap?.players?.find(o => o.id === G.myId);
        G.reactStage = Math.min(3, Math.floor((meSnap?.streak || 0) / 2));
        $('specBar').hidden = true; $('dead').classList.remove('spec');
        if (e.team) G.myTeam = e.team;
        if (e.mode) G.mode = e.mode; // o modo da sala pode ter acabado de mudar (o kit depende dele)
        if (G.pendingLo) { G.pendingLo = false; G.loadouts = matchLoadouts(); } // montagem guardada vale agora
        vm.freezeCosm(!G.range && !G.tutorial); // 28/11: adesivos e contador da vida inteira = os de agora
        G.player.spawn(e);
        if (G.loNow) { G.loNow = false; G.player.rearm?.(); }
        G.shieldT = 0; vm.umbOn = false; G.ringWait = false; G.bounceBack = false;
        if (G.mode === 'br' && inGame) setTimeout(() => tip('ping'), 9000); // marcacao: dica de primeira vez (depois da do modo)
        if (e.air && G.bounce) hud.alert(t('bounceDrop'), t(settings.autoChute ? 'bounceDropAuto' : (isTouch ? 'bounceDropTouch' : 'bounceDropKey')), 'red');
        if (!G.inRing || e.pos[2] < (G.M.ring?.c[2] ?? 1e9) - 10) G.inRing = false; // saiu do ringue
        { const mx = 100 * (EV(G.snap?.mut)?.hp || 1) * (G.hc ? HC.hp : 1); hud.hp(mx, mx); } hud.weapon(G.player);
        $('dead').hidden = true; document.body.classList.remove('is-dead');
        G.deathPos = null;
      } else if (inGame) fx.puff([e.pos[0], 1, e.pos[2]], 5, 0.8, 0xece9e1, 0.6);
      break;
    case 'boom': // bala explosiva estourou no alvo
      if (inGame && e.at) { fx.puff(e.at, 8, 0.8, 0x2a2724, 0.6); fx.word('POF!', e.at, 1.5, 0.55); audio.play('explosion', { pos: e.at, vol: 0.35, rate: 1.6, key: 'boom', max: 2 }); }
      break;
    case 'shot': {
      if (e.id === G.myId) break;
      if (e.id !== 'blimp' && !isSilenced(G.remoteLo.get(e.id)?.[e.wpn])) G.seen.set(e.id, G.t + 2.2); // 13/11 (pedido dele): silenciador (posto ou de fabrica) nao acende no minimapa; outro bocal ou sem bocal acende
      else { const bm = G.blimpMeshes.find(m => m.userData.dg && m.position.distanceToSquared(tmpV.fromArray(e.o)) < 900); if (bm) { bm.userData.aim = e.e; bm.userData.dg.aim(e.e, 1); bm.updateMatrixWorld(true); e.o = bm.userData.dg.muzzle.getWorldPosition(new THREE.Vector3()).toArray(); } } // o tiro sai da boca da metralhadora
      const r = G.remotes.get(e.id);
      r?.char?.fanShot?.(); // 23/11: fanning do revolver com Turbo visto de fora
      if (G.specVm && G.specVm.startsWith(e.id + '|') && !G.player?.alive) vm.fire((WEAPONS[e.wpn]?.kick || 1) * 1.3);
      const rBody = G.remoteBp.get(e.id)?.[e.wpn] ? null : G.remoteLo.get(e.id)?.[e.wpn]?.body, rvBody = e.wpn === 'pistol' && (rBody === 'pistol_10' || rBody === 'pistol_5') /* Bico Longo virou revolver (06/11) */, aaBody = e.wpn === 'shotgun' && rBody === 'shotgun_3', rBeam = !!r && G.remoteLo.get(e.id)?.[e.wpn]?.conv === 'raio' && !!CONV_KITS[rBody]?.raio?.beam /* 28/11: Carga de Laser vista de fora = so o feixe */, lzBody = (e.wpn === 'pistol' && rBody === LASER_BODY) || rBeam;
      const rTr = lzBody ? 'laser' : tracerOf(G.remoteLo.get(e.id)?.[e.wpn]), rSnd = lzBody ? 'laser' : rvBody ? 'revolver' : rBody === 'pistol_13' && e.wpn === 'pistol' ? 'revolver2' : aaBody ? 'aa12' : audio.gunSound(rBody, e.wpn); // som proprio do modelo
      const rSilOn = isSilenced(G.remoteLo.get(e.id)?.[e.wpn]), rSil = rSilOn && !lzBody ? (INTEGRAL_SIL.includes(rBody) ? audio.gunSound(rBody, null) : null) || audio.silSound(SIL_AS_RIFLE.includes(rBody) ? 'rifle' : e.wpn) : null; /* 25/11: VKS e VSS usam o silenciador dos fuzis */ // 13/11: silenciador de fabrica (Psiu, Sussurro) = tiro abafado proprio
      audio.play(rSil || rSnd, { pos: e.o, vol: inGame ? 0.75 : 0.12, key: 'rgun' + e.id, max: 2, muffle: rSilOn && !rSil, dry: !!rSil });
      const rg = r?.char.gun?.userData; if (rg?.drum) rg.drum.rotation.z += Math.PI / 3; // tambor do revolver gira no boneco tambem
      r?.char?.fired?.(); // 19/11: atirou = sai do idle (olhada na arma)
      if (rBeam && e.e) { r.beamT = 0.16; r.beamEnd = e.e; }
      if (e.e) {
        const mz = r?.char.gun?.userData.muzzle;
        const o = mz ? mz.getWorldPosition(new THREE.Vector3()).toArray() : e.o;
        if (!rBeam) fx.bullet(o, e.e, rTr, e.wpn);
        if (G.top && G.topView && inGame && !rSilOn) { const a = (TOP.mzA ||= new THREE.Vector3()).fromArray(o), b = (TOP.mzB ||= new THREE.Vector3()).fromArray(e.e).sub(a).normalize(); fx.muzzle(a, b, 0.8); } // 27/11 b: parceiro atirando visto de cima tambem clareia
        if (inGame) replay.shot(performance.now() / 1000, { id: e.id, o, e: e.e, tracer: rTr, wpn: e.wpn, snd: rSnd });
        if (Math.random() < 0.5) fx.impact(e.e, null);
      }
      break;
    }
    case 'swing': { if (inGame) replay.swing(performance.now() / 1000, e.id); const r = G.remotes.get(e.id); r?.char.swing?.(); if (r?.wpn === 'melee' && isSaber(r.lo?.body)) audio.play('saber_swing', { pos: r.pos, vol: 0.6, key: 'sbs' + e.id, max: 1 }); break; } // golpe visto de fora (01/11)
    case 'borSpit': case 'borSummon': { const r = G.remotes.get(e.id); r?.char.swing?.(); break; } // vilao atacando de longe: mesmo bote
    case 'borLeap': { const r = G.remotes.get(e.id); r?.char.leap?.(); break; }
    case 'hurt':
      if (inGame && !G.tutorial && !G.range && e.a === G.myId && e.v !== G.myId && e.wpn) wpnTrack(e.wpn, G.player?.lo(e.wpn)?.body, { dmg: Math.round(e.dmg || 0) });
      if (inGame && G.matchLog) { const L = G.matchLog; if (e.a === G.myId && e.v !== G.myId) { L.dmg = (L.dmg || 0) + (e.dmg || 0); L.hits = (L.hits || 0) + 1; if (e.head) L.heads = (L.heads || 0) + 1; } else if (e.v === G.myId) L.taken = (L.taken || 0) + (e.dmg || 0); } // tela de fim (08/11)
      if (e.v === G.myId && G.player && e.burn) {
        // 14/11 (pedido dele: queimar na termobarica parecia tiroteio): o fogo da dano a cada quadro e cada dano tocava o som de
        // tiro + tranco de camera. Queimando: so o laco de fogo (some 0,5 s depois do ultimo dano), vermelho na tela e o fogo na lente
        G.burnT = 0.5; audio.loop('burn', 0.55);
        G.hurtFlash = Math.min(0.6, (G.hurtFlash || 0) + e.dmg / 90);
        ammoFx('fire', 2.4);
      } else if (e.v === G.myId && G.player) {
        audio.play('hit', { vol: 0.7, key: 'hurt', max: 2 });
        G.hurtFlash = Math.min(1, (G.hurtFlash || 0) + e.dmg / 60);
        // tranco de FPS (pedido dele 30/10): a camera pula de leve pra cima e tomba pro lado do tiro, volta com mola
        const kick = 0.01 + Math.min(0.018, e.dmg / 3000);
        G.kickP = (G.kickP || 0) + kick; G.kickR = G.kickR || 0;
        if (e.from) {
          const dx = e.from[0] - G.player.pos[0], dz = e.from[2] - G.player.pos[2];
          const rel = -(Math.atan2(-dx, -dz) - G.player.yaw);
          hud.hurtFrom(rel);
          G.kickR += Math.sin(rel) * kick * 0.9; // tiro da direita tomba pra esquerda
          // 27/11 (pedido dele, ideia do COD): o tranco tira a MIRA do lugar (nao volta sozinho): sobe e empurra pro lado oposto ao
          // tiro. Mirando (ADS) tira menos. Granada/explosao pesa mais
          const fl = (0.012 + Math.min(0.03, e.dmg / 1600)) * (e.am === 'boom' ? 1.6 : 1) * (1 - 0.45 * (G.player.adsK || 0));
          G.player.pitch = Math.min(1.5, G.player.pitch + fl * (0.6 + Math.random() * 0.4)); G.player.yaw -= Math.sin(rel) * fl * 0.8 + (Math.random() - 0.5) * fl * 0.5;
        }
        G.shake(0.08 + Math.min(0.2, e.dmg / 300) + (e.am === 'boom' ? 0.15 : 0));
        if (e.burn || e.am === 'fire') ammoFx('fire', 2.4);
        if (e.am === 'trace') ammoFx('trace', AMMO.trace.mark);
        if (e.am === 'boom') ammoFx('boom', 0.7);
        if (e.am === 'ap') ammoFx('ap', 0.9);
      } else if (e.a !== G.myId) G.remotes.get(e.v)?.char.flinch(e.head);
      if (e.burn && inGame) { const q = e.v === G.myId ? null : posOf(e.v); if (q) fx.puff([q[0], q[1] + 1.2, q[2]], 3, 0.4, 0xff7a1a, 0.45); }
      break;
    case 'assist':
      if (e.id === G.myId) { gainXp('assist'); chEvent({ type: 'assist' }); audio.play('ding', { ui: true, vol: 0.35, key: 'ding', max: 1 }); }
      break;
    case 'kill': {
      if (e.wpn === 'trem' && inGame) modeVoice('train_crushed');
      if (inGame && !G.tutorial && !G.range) { if (e.v === G.myId) { statAdd('deaths'); figEvent({ type: 'death' }); } if (e.a === G.myId && e.streak) statMax('bestStreak', e.streak); } // Perfil; 26/11: Figurinhas (Saco de Pancada, Sem Arranhao)
      if (inGame && G.matchLog && e.a === G.myId && e.v !== G.myId) { const L = G.matchLog; L.best = Math.max(L.best || 0, e.streak || 0); if (e.head) L.headKills = (L.headKills || 0) + 1; }
      if (e.v === G.myId && (G.mode === 'bomb' || G.mode === 'br') && !G.bounceBack) { $('specBar').hidden = false; $('dead').classList.add('spec'); } // sem renascer: assiste
      if (e.v === G.myId) G.inRing = false; // perdeu no ringue: a parede da iris volta pra quem assiste
      const vPos = e.pos || posOf(e.v);
      if (inGame) replay.setKill(performance.now() / 1000, e, vPos, G.myId);
      // 20/11: morte longe (> 70 m, alem da nevoa) nao solta efeito nenhum (ninguem enxerga); o som de morte continua
      const vFar = vPos && camera.position.distanceToSquared(tmpV.fromArray(vPos)) > 70 * 70 && e.v !== G.myId && e.a !== G.myId;
      if (vPos && inGame && !vFar) {
        fx.puff([vPos[0], vPos[1] + 0.8, vPos[2]], 9, 1.1, 0xece9e1, 0.9);
        fx.splat([vPos[0], vPos[1], vPos[2]], 1.8);
        fx.stars([vPos[0], vPos[1] + 1.2, vPos[2]]);
        fx.word(['PLAFT!', 'SPLASH!', 'CATAPLOFT!'][Math.floor(Math.random() * 3)], [vPos[0], vPos[1] + 2, vPos[2]], 2.2, 0.9);
        audio.play('death', { pos: [vPos[0], vPos[1] + 1, vPos[2]], vol: 0.8, key: 'death', max: 3 });
        // 27/11 b (pedido dele: headshot = a cabeca estoura e voa liquido de borracha, comico, sem pesar): a cabeca some e sai um
        // chafariz de tinta preta e gotas creme pra cima, 3 pocas em volta e a palavra. So efeitos em lote ja aquecidos (puff/splat/word):
        // nenhuma malha, material ou shader novo. Volta a cabeca quando ele renasce (snap)
        if (e.head && e.v !== G.myId) {
          const r = G.remotes.get(e.v), hy = vPos[1] + 1.65; if (r?.char?.head) { r.char.head.visible = false; r.headGone = true; }
          fx.puff([vPos[0], hy, vPos[2]], 14, 0.55, 0x141210, 0.85); fx.puff([vPos[0], hy + 0.2, vPos[2]], 8, 0.38, 0xece9e1, 0.7);
          for (let i = 0; i < 3; i++) { const a = Math.random() * Math.PI * 2, d = 0.8 + Math.random() * 1.2; fx.splat([vPos[0] + Math.cos(a) * d, vPos[1], vPos[2] + Math.sin(a) * d], 0.7 + Math.random() * 0.5); }
          fx.word(['POP!', 'PLOC!', 'BLURP!'][Math.floor(Math.random() * 3)], [vPos[0], hy + 0.9, vPos[2]], 2.0, 0.8);
          audio.play('head_pop', { pos: [vPos[0], hy, vPos[2]], vol: 0.85, key: 'hpop', max: 2 }); // som da ElevenLabs (scripts/gen-sfx.mjs)
        }
      }
      const wn = gunName(e.a, e.wpn);
      // 16/11 (pedido dele): killfeed SEM tag de divisao (fica no placar, lobby e etiqueta)
      const html = e.a ? `<span class="${teamCls(e.a)}">${esc(nameOf(e.a))}</span> ${e.head ? t('f_head') : t('f_kill')} <span class="${teamCls(e.v)}">${esc(nameOf(e.v))}</span> <small>(${esc(wn)})</small>${FEED_ICO[e.wpn] ? `<i class="kf-ico">${FEED_ICO[e.wpn]}</i>` : ''}${e.head ? HS_ICON : ''}` : `<span class="${teamCls(e.v)}">${esc(nameOf(e.v))}</span> ${t('f_self')}`;
      if (inGame && G.mode !== 'borroes') hud.feed(html, e.a === G.myId || e.v === G.myId); // noite dos borroes: sem killfeed (pedido dele)
      if (inGame && !G.tutorial && !G.range) { if (e.a === G.myId && e.v !== G.myId) wpnTrack(e.wpn, G.player?.lo(e.wpn)?.body, { k: 1, hk: e.head ? 1 : 0 }); if (e.v === G.myId && G.player?.wpn) wpnTrack(G.player.wpn, G.player.lo(G.player.wpn)?.body, { d: 1 }); } // Arsenal: numeros de cada arma
      if (e.a === G.myId && inGame) {
        if (e.v !== G.myId) hud.hitmark(!!e.head, true); // hitmarker de abate (13/11)
        if (e.v !== G.myId) setTimeout(() => { const w = G.player?.wpn; if (w) vm.kcKills?.(wpnTracked(w, G.player.lo(w)?.body).k || 0); }); // contador de abates na arma (depois do wpnTrack do mesmo evento)
        { // 25/11: mecanica do abate pros desafios de camo (colateral = 2o abate do mesmo tiro, deslizando, no ar, de longe, sem mirar, logo depois de fisgar)
          const P = G.player, now = performance.now(), col = e.v !== G.myId && G.lastKillT && now - G.lastKillT < 90 && G.lastKillW === e.wpn; if (e.v !== G.myId) { G.lastKillT = now; G.lastKillW = e.wpn; }
          const far = !!(vPos && P?.pos && Math.hypot(vPos[0] - P.pos[0], vPos[2] - P.pos[2]) > 40);
          chEvent({ type: 'kill', wpn: e.wpn, head: !!e.head, streak: e.streak || 0, body: P?.lo(e.wpn)?.body, collat: !!col, slide: (P?.slideT || 0) > 0, air: P ? !P.onGround && !P.hook : false, far, hip: (P?.adsK ?? 1) < 0.3, hooked: (P?.hookFoeT || 0) > now - 4000 }); // body: desafio de um modelo (gadgets)
        }
        G.player?.scavenge?.(); // skill catador
        // multiabate: 3 derrubados em 4 s (desafio de elite)
        const now = performance.now() / 1000;
        G.multi = (G.multi || []).filter(x => now - x < 4); G.multi.push(now);
        if (G.multi.length === 2) chEvent({ type: 'double' }); // missao diaria: abate duplo (08/11)
        if (G.multi.length >= 3) { G.multi = []; chEvent({ type: 'multi' }); }
        // camuflagem reativa: sobe de estagio a cada 2 abates nessa vida (2, 4, 6)
        const st = Math.min(3, Math.floor((e.streak || 0) / 2));
        if (st > (G.reactStage || 0)) {
          G.reactStage = st;
          const cm = CAMOS.find(c => c.id === G.loadouts[G.player?.wpn]?.camo);
          if (cm?.react) { hud.message(t('reacted', { n: st }), 1.6); audio.play('unlock', { vol: 0.5, ui: true, rate: 1.2 + st * 0.1 }); }
        }
        const kxp = (gainXp('kill', e.wpn) || 0) + (e.head ? gainXp('head', e.wpn) || 0 : 0);
        if (e.v !== G.myId) hud.killTag(nameOf(e.v), kxp, !!e.head); // 13/11 (pedido dele): nome de quem caiu + XP do lado da mira
        const kw = t('killWords');
        hud.stampText(kw[Math.floor(Math.random() * kw.length)], t('streak')[e.streak] || (e.head ? t('headTag') : ''));
        audio.play('killstamp', { vol: 0.6, ui: true });
        G.shake(0.12);
      }
      if (e.v === G.myId && G.player) {
        G.player.alive = false;
        G.deathPos = [...G.player.pos];
        // mira do toque e um botao liga/desliga: morreu mirando, renasce sem mira (gun game reclamava)
        input.touch.ads = false; input.adsLatch = false; input.adsBtn?.classList.remove('on'); G.player.adsK = 0;
        $('dead').hidden = false; document.body.classList.add('is-dead');
        $('deadBy').textContent = e.wpn === 'trem' ? t('trDeadBy') : e.a ? t('killedYou', { n: nameOf(e.a) }) : t('selfKill'); // 19/11 b: ficou dentro do trem quando ele partiu
        G.killer = e.a;
        audio.stopKey('gun');
        // kill cam em quadrinhos (so quando alguem te pegou; iris, queda e bigorna propria nao)
        const kr = e.a && e.a !== G.myId ? G.remotes.get(e.a) : null, cm = $('comic');
        cm.hidden = true;
        { const db = $('deadBnr'); db.hidden = !(e.a && e.a !== G.myId && e.bn); if (!db.hidden) { db.innerHTML = bannerHtml(e.bn, { name: nickOf(e.a), lvl: lvlOf(e.a) || kr?.lvl || 0 }); $('deadBy').textContent = ''; } } // o banner ja diz quem foi (pedido dele 05/11)
        if (kr?.pos && inGame) {
          const wn = gunName(e.a, e.wpn), dpos = G.deathPos, life = G.lifeN = (G.lifeN || 0) + 1;
          // quadro do meio: a arma de quem te pegou, inteira e de lado, com o nome do modelo (pedido dele 01/11)
          const kbp = G.remoteBp.get(e.a)?.[e.wpn];
          const klo = kbp ? bpLoadout(kbp) : G.mode === 'gungame' ? { body: G.ladder[Math.min(G.snap?.players?.find(x => x.id === e.a)?.gunLvl || 0, G.ladder.length - 1)]?.body } : G.remoteLo.get(e.a)?.[e.wpn] || defaultLoadout(e.wpn);
          // foto lida da placa sem travar (03/11): a tira entra quando fica pronta, se voce ainda estiver na tela de morte
          shootPanels(renderer, scene, { pos: kr.pos, yaw: kr.yaw || 0 }).then(async imgs => {
            if (life !== G.lifeN || G.player?.alive || G.state !== 'game') return;
            imgs[1] = CATEGORY[e.wpn] ? await cachedShot({ wpn: e.wpn, lo: klo }).catch(() => null) : null; // 19/11: compila em paralelo (sem travar); 19/11 b: do cache
            if (life !== G.lifeN || G.player?.alive || G.state !== 'game') return;
            const kLvl = G.snap?.players?.find(x => x.id === e.a)?.lvl || kr.lvl || null, kVar = klo?.cvName || (klo?.ws ? t('ws_' + klo.ws) : kbp ? t(kbp) : null); // nivel de quem te pegou e a variante/skin da arma dele
            cm.innerHTML = stripHtml(imgs, { killer: nameOf(e.a), wpn: wn, lvl: kLvl, variant: kVar, hp: e.ahp, dist: Math.round(Math.hypot(kr.pos[0] - dpos[0], kr.pos[2] - dpos[2])), head: e.head, t, icon: DEATH_SVG[e.wpn] || null });
            cm.hidden = false; paintKc(cm); cm.classList.remove('in'); void cm.offsetWidth; cm.classList.add('in');
            audio.play('comic', { ui: true, vol: 0.55 });
          });
        }
      }
      break;
    }
    // Pulo do Gato (19/11): o servidor manda de volta pro inicio (caiu ou chegou); a posicao aqui vale na hora
    case 'bhReset': {
      // 19/11 (pedido dele): o chao do percurso mata. Respingo do tema onde a pessoa caiu (eu e os outros) e o clarao de dano
      const Fl = FLOOR[G.M?.bh?.skin] || FLOOR.telhados, was = e.id === G.myId ? G.player?.pos : G.remotes.get(e.id)?.pos;
      if (e.why === 'fall' && inGame && was) { const at = [was[0], 1.4, was[2]]; fx.puff(at, 10, 1.2, Fl.puff, 0.9); fx.word(Fl.word, [at[0], at[1] + 1.6, at[2]], 1.8, 0.7); audio.play(Fl.snd === 'burn' ? 'explosion' : 'whoosh', { pos: at, vol: 0.5, rate: Fl.snd === 'burn' ? 2.2 : 0.7, key: 'bhfl', max: 2 }); }
      if (e.id === G.myId && G.player) {
        G.player.pos = [...e.pos]; G.player.vel = [0, 0, 0]; G.player.yaw = e.yaw ?? G.player.yaw; G.player.onGround = true;
        if (e.why === 'fall' && inGame) { hud.message(t('bhDie_' + (G.M?.bh?.skin || 'telhados')), 1.6); G.hurtFlash = 0.8; G.shake(0.35); }
      }
      break;
    }
    case 'bhGo': if (inGame) { hud.stampText(t('bhGo'), ''); audio.play('ui_click', { ui: true, vol: 0.9 }); } break; // 19/11: saiu da largada = relogio correndo
    case 'bhDone': {
      const tt = fmtRace(e.t);
      if (e.id === G.myId && inGame && !G.tutorial && !G.range) figEvent({ type: 'bhDone', rec: !!e.rec }); // 26/11: Figurinhas (Gato de Telhado, Cronometro Quebrado)
      if (e.id === G.myId && inGame) { hud.stampText(t(e.rec ? 'bhRecord' : 'bhFinish'), tt); audio.play(e.rec ? 'levelup' : 'unlock', { ui: true, vol: 0.8, jitter: 0 }); }
      else if (inGame) hud.feed(`<span class="${teamCls(e.id)}">${esc(nameOf(e.id))}</span> ${t('bhFeed', { t: tt })}`, false);
      break;
    }
    case 'reload':
      if (inGame && e.id !== G.myId) audio.play('reload', { pos: e.pos, vol: 0.55, key: 'rrl' + e.id, max: 1 });
      break;
    case 'throw':
      if (inGame && e.id !== G.myId) audio.play('whoosh', { pos: posOf(e.id) || null, vol: 0.4 });
      break;
    case 'bounce':
      if (inGame) audio.play('step2', { pos: e.pos, vol: 0.5, rate: 1.6, key: 'bnc', max: 3 });
      break;
    case 'flame': // lanca-chamas de outro (o meu desenha na hora em que aperto)
      if (inGame && e.id !== G.myId && e.o && e.d) { fx.flame(e.o, e.d); if (Math.random() < 0.5) audio.play('flamer', { pos: e.o, vol: 0.5, key: 'flamer', max: 2 }); }
      break;
    case 'projOut': // Especiais (25/11): XM25 / Besta de outro jogador
      if (inGame && e.id !== G.myId) audio.play(audio.gunSound(G.remoteLo.get(e.id)?.special?.body, 'shotgun'), { pos: e.pos, vol: 0.85, key: 'proj', max: 3 });
      break;
    case 'boltHit': // flecha da Besta: faisca e estalo onde bateu
      if (inGame) { fx.impact(e.pos, null); audio.play('hit', { pos: e.pos, vol: 0.45, key: 'bolt', max: 2 }); }
      break;
    case 'rocketOut': // Bazuca de outro: o chiado sai de onde ele esta
      if (inGame && e.id !== G.myId) audio.play('rocket', { pos: e.pos, vol: 0.9, key: 'rocket', max: 3 });
      break;
    case 'rocketBoom': { // foguete estourou: explosao grande, KABUM! e, no acerto direto, o boneco voa
      if (!inGame) break;
      fx.explosion(e.pos); if (!e.small) fx.explosion([e.pos[0] + 0.8, e.pos[1] + 0.7, e.pos[2]]); fx.word(e.small ? 'BUM!' : 'KABUM!', [e.pos[0], e.pos[1] + 1.4, e.pos[2]], e.small ? 1.4 : 2.4, 0.9); // small: granada do XM25 (25/11)
      audio.play('explosion', { pos: e.pos, vol: 1, key: 'boom', max: 3 });
      if (G.player && G.player.alive) {
        const p = G.player.pos, c = [p[0], p[1] + 0.9, p[2]], d = Math.hypot(c[0] - e.pos[0], c[1] - e.pos[1], c[2] - e.pos[2]);
        if (d < 34) G.shake(0.95 * Math.pow(1 - d / 34, 1.2)); // 27/11 (pedido dele): Rojao/RPG perto treme forte
        if (d < 5.5) { const k = (1 - d / 5.5) * 9 / Math.max(d, 0.6); G.player.impulse([(c[0] - e.pos[0]) * k, 3 + (1 - d / 5.5) * 5, (c[2] - e.pos[2]) * k]); }
      }
      break;
    }
    case 'boom': {
      fx.explosion(e.pos);
      if (e.big) { fx.explosion([e.pos[0] + 1.5, e.pos[1] + 1, e.pos[2]]); fx.explosion([e.pos[0] - 1.5, e.pos[1] + 2, e.pos[2] + 1]); G.shake(0.6); }
      audio.play('explosion', { pos: e.pos, vol: inGame ? 1 : 0.2, key: 'boom', max: 3 });
      if (G.player && G.player.alive) {
        const p = G.player.pos, c = [p[0], p[1] + 0.9, p[2]];
        const d = Math.hypot(c[0] - e.pos[0], c[1] - e.pos[1], c[2] - e.pos[2]);
        if (d < 28) G.shake(0.8 * Math.pow(1 - d / 28, 1.2)); // 27/11 (pedido dele): granada perto treme forte
        if (d < 6.5) { const k = (1 - d / 6.5) * 9 / Math.max(d, 0.6); G.player.impulse([(c[0] - e.pos[0]) * k, 3 + (1 - d / 6.5) * 5, (c[2] - e.pos[2]) * k]); }
      }
      break;
    }
    case 'flash': {
      fx.flashBang(e.pos);
      audio.play('headshot', { pos: e.pos, vol: 0.9, rate: 1.8 });
      if (G.player && G.player.alive) {
        // cega quem tem linha de visao, mais forte olhando pra ela
        const eye = G.player.eyePos();
        const d = Math.hypot(eye[0] - e.pos[0], eye[1] - e.pos[1], eye[2] - e.pos[2]);
        if (d < 15 && hasLOS(G.M, eye, e.pos)) {
          const f = aimDirG(new THREE.Vector3()); // Galinheiro: pra onde o boneco olha
          const to = new THREE.Vector3(e.pos[0] - eye[0], e.pos[1] - eye[1], e.pos[2] - eye[2]).normalize();
          const face = Math.max(0, f.dot(to));
          G.flashT = Math.max(G.flashT, (0.8 + face * 2.6) * (1 - d / 15) + 0.3);
          audio.duck(0.15, G.flashT);
        }
      }
      break;
    }
    case 'anvilWarn':
      if (inGame) { for (const pos of e.list) fx.anvilWarn(pos); audio.play('whoosh', { vol: 0.6, rate: 0.6 }); }
      break;
    case 'anvil':
      fx.anvil(e.pos);
      setTimeout(() => audio.play('pan', { pos: e.pos, vol: 1, rate: 0.7 }) || audio.play('explosion', { pos: e.pos, vol: 0.7, rate: 1.3 }), 180);
      if (G.player && Math.hypot(G.player.pos[0] - e.pos[0], G.player.pos[2] - e.pos[2]) < 18) G.shake(0.3);
      break;
    case 'nuke':
      // a torta caiu: clarao branco + tremor pra todo mundo
      if (inGame) {
        G.flashT = Math.max(G.flashT, 1.4); G.shake(0.9);
        audio.play('explosion', { ui: true, vol: 1, rate: 0.55 }); audio.play('pan', { ui: true, vol: 0.9, rate: 0.6 });
        if (e.id === G.myId) hud.alert(t('nukeHit'), t('nukeHitSub', { n: e.n }), 'blue');
      }
      break;
    case 'streakWait': // o servidor recusou (outra sequencia no ar)
      if (inGame) { hud.message(t(e.kind === 'gap' ? 'streakGap' : 'streakWait', { s: t('s_' + e.kind), n: e.n }), 1.8); audio.play('empty', { ui: true, vol: 0.5 }); }
      break;
    case 'streakReady':
      // Torta Atomica na mao de alguem (01/11): alarme comico pra sala inteira + aviso de quem pegou
      if (e.kind === 'nuke' && inGame) { audio.play('nukealarm', { ui: true, vol: 0.7, jitter: 0 }); if (e.id !== G.myId) hud.message(t('nukeGot', { n: nameOf(e.id) }), 3); }
      if (e.id === G.myId && inGame) { hud.message(t('streakReady', { s: t('s_' + e.kind), k: t(pad.active ? 'how_pad' : isTouch ? 'how_touch' : 'how_kb') }), 2.4); audio.play('pickup', { vol: 0.7, ui: true, rate: 0.8 }); }
      break;
    // Roube o Cofre
    case 'heistCrack':
      if (inGame && e.state === 'crack') audio.play('safetick', { pos: G.snap?.heist?.vault, vol: 0.8, key: 'safe', max: 1 });
      break;
    case 'heistOpen':
      if (inGame) { const atk = G.snap?.heist?.atk === G.myTeam; hud.alert(t('hsOpen'), t(atk ? 'hsOpenSub' : 'hsDefSub'), atk ? (G.myTeam || 'red') : 'enemy'); audio.play('siren', { vol: 0.9, ui: true, key: 'siren', max: 1 }); modeVoice('vault', true); }
      break;
    case 'heistBag':
      if (!inGame) break;
      const sm = G.snap?.heist?.kind === 'smuggle';
      if (e.act === 'bank') { const k = teamKey(sm ? 'crate' : 'cash', G.snap?.heist?.atk); if (k) modeVoice(k); } // narrador: "time X roubou o dinheiro"
      if (e.act === 'bank' && e.id === G.myId && !G.tutorial && !G.range) figEvent({ type: 'bank', jw: !!e.jw }); // 26/11: Figurinhas (Dedos de Seda, Brilho no Bolso)
      if (e.act === 'take') { if (e.id === G.myId) { if (!sm && !e.jw) hud.message(t('hsYouBag'), 2.4); audio.play('pickup', { ui: true, vol: 0.7 }); } else hud.message(t('hsTake', { n: nameOf(e.id) }), 1.8); }
      else if (e.act === 'drop') { hud.message(t('hsDrop'), 1.8); audio.play('land', { pos: e.pos, vol: 0.8 }); }
      else if (e.act === 'return') hud.message(t('hsReturn'), 1.8);
      else if (e.act === 'bank' && sm) { hud.message(t('smBank', { n: e.money, q: G.snap?.heist?.quota || 5, s: e.bonus }), 2.6); audio.play('pickup', { ui: true, vol: 0.8 }); if (e.id === G.myId) gainXp('streak'); }
      else if (e.act === 'bank') { { const f = (n) => Number(n || 0).toLocaleString('pt-BR'); const q = G.snap?.heist?.quota || HEIST.quota; hud.message(e.jw ? t('trBankJ', { m: f(e.money), q: f(q), s: e.bonus }) : t('hsBank', { v: f(e.v || HEIST.bagValue), m: f(e.money), q: f(q), s: e.bonus }), 2.6); } /* valor de verdade da bolsa e o total (04/11: dizia 1000) */ audio.play('cashreg', { vol: 0.85, ui: true, key: 'cash', max: 2 }); if (e.id === G.myId) gainXp('streak'); }
      break;
    // Roubo ao Trem (19/11 b): chegada, portas e partida
    case 'trainSoon': if (inGame) { hud.alert(t('trSoonT'), t('trSoonS'), 'enemy'); modeVoice('train_soon', true); audio.play('trainwhistle', { pos: [-40, 3, 0], vol: 0.55 }); } break;
    case 'trainArrive': if (inGame) hud.message(t('trArrive'), 2.4); break;
    case 'trainOpen': if (inGame) { const atk = e.atk === G.myTeam; hud.alert(t('trOpenT'), t(atk ? 'trOpenAtk' : 'trOpenDef'), atk ? (G.myTeam || 'red') : 'enemy'); modeVoice('train_open', true); } break;
    case 'trBomb': if (inGame) { // 25/11 (pedido dele): bomba na porta dos vagoes de saque
      const atk = G.myTeam === G.snap?.heist?.atk, car = t('trCar_' + e.car);
      if (e.act === 'plant') { hud.alert(t('trBombPlantT', { c: car }), t(atk ? 'trBombPlantAtk' : 'trBombPlantDef', { s: e.fuse || 20 }), atk ? (G.myTeam || 'red') : 'enemy'); audio.play('flag', { ui: true, vol: 0.7, rate: 0.8 }); modeVoice('bombplant', true); if (e.id === G.myId) gainXp('plant'); }
      else if (e.act === 'defuse') { hud.feed(esc(t('trBombDefused', { n: nameOf(e.id), c: car }))); modeVoice('bombdefuse', true); if (e.id === G.myId) gainXp('defuse'); }
      else if (e.act === 'boom') { audio.play('tr_breach', { ui: true, vol: 0.8, key: 'trbreach', max: 1 }); /* 26/11: aviso de porta arrombada */ fx.explosion(e.pos); fx.explosion([e.pos[0] + 0.9, e.pos[1] + 1.2, e.pos[2] + 1.2]); fx.explosion([e.pos[0] - 0.9, e.pos[1] + 2, e.pos[2] + 1.6]); fx.word('KABUM!', [e.pos[0], e.pos[1] + 3, e.pos[2]], 2.4, 0.9); audio.play('explosion', { pos: e.pos, vol: 1, rate: 0.8, key: 'boom', max: 3 }); G.shake(0.5); hud.message(t('trBombOpen', { c: car }), 2.6); }
    } break;
    case 'trainClosing': if (inGame) { hud.alert(t('trCloseT'), t('trCloseS'), 'enemy'); modeVoice('train_closing', true); G.shake(0.12); } break;
    case 'trainEject': if (inGame && e.id === G.myId && G.player) { G.player.pos = [...e.pos]; G.player.vel = [0, 0, 0]; G.player.onGround = true; hud.message(t('trEjected'), 2.6); audio.play('whoosh', { ui: true, vol: 0.6 }); G.shake(0.3); } break;
    case 'trainLeave': if (inGame) hud.message(t('trLeave'), 2.2); break;
    case 'trainGone': if (inGame) { hud.message(t('trGone'), 2.4); modeVoice('train_gone'); } break;
    case 'heistPass': // Contrabando: o caixote voa (arco desenhado pelo HeistView)
      if (inGame) { G.heistView?.pass(e); audio.play('whoosh', { pos: e.from, vol: 0.7 }); if (e.to === G.myId) hud.message(t('smCatch'), 1.8); }
      break;
    case 'heistRound':
      if (inGame) { const mine = e.win === G.myTeam; hud.alert(t('hsWinR', { t: t(e.win === 'red' ? 'h_red' : 'h_blue') }), t(e.why === 'quota' ? (G.snap?.heist?.kind === 'smuggle' ? 'smWhyQuota' : 'hsWhyQuota') : e.why === 'train' ? 'hsWhyTrain' : 'hsWhyTime') + ` · ${e.wins.red} x ${e.wins.blue}`, mine ? (G.myTeam || 'red') : 'enemy'); audio.play(mine ? 'win' : 'lose', { ui: true, vol: 0.6 }); const k = teamKey('round', e.win); if (k) modeVoice(k, true); }
      break;
    case 'heistNew':
      if (inGame) { const atk = e.atk === G.myTeam; const smq = G.snap?.heist?.kind === 'smuggle', trq = G.snap?.heist?.kind === 'train'; hud.alert(t(atk ? 'hsAtk' : 'hsDef'), t(atk ? (smq ? 'smAtkSub' : trq ? 'trAtkSub' : 'hsAtkSub') : (smq ? 'smDefSub' : trq ? 'trDefSub' : 'hsDefSub')), atk ? (G.myTeam || 'red') : 'enemy'); }
      break;
    case 'trainWarn': // trem desgovernado: apito e aviso (o trilho vermelho vem pelo estado)
      if (inGame) { audio.play('trainwhistle', { pos: [e.a[0], 1, e.a[1]], vol: 1, key: 'train', max: 1 }); hud.message(t('trainWarn'), 2.4); }
      break;
    case 'fireDrop': // balao bombardeiro largou fogo
      if (inGame) { G.strikes?.fireDrop(e.o, e.at); if (Math.random() < 0.35) audio.play('firedrop', { pos: e.at, vol: 0.6, key: 'fdrop', max: 3 }); }
      break;
    case 'erase': // mao do animador apagou alguem
      if (inGame) { fx.word(t('erased'), [e.pos[0], e.pos[1] + 2.2, e.pos[2]], 2.4, 0.9); fx.puff([e.pos[0], e.pos[1] + 1, e.pos[2]], 8, 1, PAL.white, 0.7); audio.play('eraser', { pos: e.pos, vol: 0.9, key: 'erase', max: 2 }); G.strikes?.erased(e.id, e.pos); if (e.id === G.myId) G.strikes?.paper(); }
      break;
    case 'blimpDown': // dirigivel estourado a tiro: explode, some e a sala pode chamar outra sequencia
      if (!inGame) break;
      fx.explosion(e.pos); fx.explosion([e.pos[0] + 2, e.pos[1] - 1, e.pos[2] + 1]); fx.explosion([e.pos[0] - 2, e.pos[1] + 1, e.pos[2] - 2]);
      if (!e.sentry) wreckBlimp(e.pos, !!e.heli); // 10/11 (pedido dele): o dirigivel cai explodindo em vez de sumir
      fx.word(e.sentry ? 'CRAC!' : 'KABUM!', e.pos, e.sentry ? 1.6 : 3, 0.9);
      if (e.sentry && e.id === G.myId) hud.message(t(e.beacon ? 'beaconDown' : 'sentryDown'), 2.2);
      if (e.beacon && e.owner === G.myId) hud.message(t('beaconLost'), 2.4);
      audio.play('explosion', { pos: e.pos, vol: 0.9, key: 'blimpx', max: 1 });
      hud.message(t(e.plane ? 'planeDownMsg' : e.heli ? 'heliDownMsg' : 'blimpDownMsg', { w: nameOf(e.id), o: nameOf(e.owner) }), 2.6);
      if (e.id === G.myId) gainXp('blimpDown');
      break;
    case 'streak':
      if (inGame) {
        const mine = e.id === G.myId, ally = (MODES[G.mode].teams || G.duo) && e.team === G.myTeam;
        if (mine) { gainXp('streak'); vm.callStreak(e.kind); chEvent({ type: 'streak', kind: e.kind }); }
        if (e.kind === 'hand') G.strikes?.paper(); // a tela vira folha de papel pra todo mundo
        if (e.kind === 'heli') audio.play('helirotor', { vol: 0.9, ui: true, key: 'heli', max: 1 }); /* 25/11 */ if (e.kind === 'plane' || e.kind === 'bomber') audio.play(e.kind === 'plane' ? 'planefly' : 'bomberdrone', { vol: e.kind === 'bomber' ? 1 : 0.8, ui: true, key: e.kind, max: 1 });
        // Torta Atomica: aviso grande pra todo mundo, com o nome de quem pediu
        if (e.kind === 'nuke') hud.alert(t(mine ? 'nukeYou' : ally ? 'nukeAlly' : 'nukeEnemy', { n: nameOf(e.id) }), t(mine ? 'nukeYouSub' : ally ? 'nukeAllySub' : 'nukeEnemySub', { t: e.delay || 6 }), mine || ally ? 'blue' : 'red');
        else hud.push(`${bannerHtml(e.bn, { name: nickOf(e.id), lvl: lvlOf(e.id) })}<small>${esc(t(mine || ally || isTouch ? 'streakAlly' : 'streakEnemy', { s: t('s_' + e.kind), n: nameOf(e.id) }))}</small>`, 'ev-bnr' + (mine || ally ? '' : ' foe'), 3200);
        audio.play(mine || ally ? 'flag' : 'capture', { vol: 0.7, ui: true });
        streakVoice(e.kind, mine || ally);
      }
      break;
    case 'look':
      if (e.id !== G.myId) { G.remoteLook.set(e.id, e.look); { const rl = G.remotes.get(e.id); if (rl) { rl.char.setLook(lookShown(e.look)); warmChar(rl); } } }
      break;
    case 'ladder': // escada de armas sorteada pra partida
      G.ladder = e.list.map(b => ({ wpn: wpnOfBody(b), body: b })); G.ladderId = e.id;
      if (inGame && e.id) hud.message(t('gg_' + e.id), 2.6);
      break;
    case 'brBp': // variante que alguem pegou no battle royale (os outros veem o modelo dela)
      if (e.id !== G.myId) { const m = G.remoteBp.get(e.id) || {}; if (e.bp) m[e.wpn] = e.bp; else delete m[e.wpn]; G.remoteBp.set(e.id, m); }
      break;
    case 'lo':
      if (e.id !== G.myId) { G.remoteLo.set(e.id, e.los || {}); audio.preloadGuns(Object.values(e.los || {}).map(l => l?.body)); G.remoteTracer.set(e.id, e.tracer || 'chalk'); }
      break;
    // ---------- equipamento de campo ----------
    case 'field': {
      const pos = e.id === G.myId ? G.player?.pos : posOf(e.id);
      if (e.kind === 'hook' && e.foe === G.myId && e.to && inGame && G.player) { G.player.yanked(e.to); hud.message(t('hookYanked', { n: nameOf(e.id) }), 1.8); } // 25/11: fui fisgado
      if (e.kind === 'hook' && e.id !== G.myId && e.at && inGame) G.hookView?.remote(() => { const h = G.remotes.get(e.id)?.char?.handL; if (h?.parent) return h.getWorldPosition(new THREE.Vector3()); const q = posOf(e.id); return q ? new THREE.Vector3(q[0], q[1] + 1.7, q[2]) : null; }, e.at); // 13/11: a corda sai da mao que segura (pose do gancho) // corda de quem lancou
      if (e.id === G.myId) { if (e.kind === 'hole' && G.player) G.player.holeCd = Math.max(G.player.holeCd || 0, 1.1); /* buraco abre e da 1 s pra ver onde ficou, depois puxa quem ficar em cima (08/11) */ G.fieldK = e.kind === 'hook' && e.left > 0 ? 1 : 0; G.fieldUsedT = G.t; if (e.kind === 'umbrella') { G.shieldT = FIELD.umbrella.dur; vm.umbOn = true; } if (e.kind === 'stim') { vm.stim(); G.stimBoostT = FIELD.stim.boostT; if (G.player) G.player.switchT = Math.max(G.player.switchT, 1.1); } /* arma guardada: nao atira nem recarrega ate a injecao acabar */ if (e.kind === 'vest') hud.message(t('vestOn'), 1.4); }
      // estimulante = chiado da bomba de ar; colete = o som de pegar item (sem som proprio ainda)
      if (inGame && !(e.kind === 'hook' && e.id === G.myId)) audio.play(e.kind === 'anvil' ? 'anvilfall' : e.kind === 'stim' ? 'pump' : e.kind === 'vest' ? 'pickup' : e.kind === 'hook' ? 'whoosh' : e.kind, { pos: e.kind === 'anvil' && e.at ? e.at : pos, vol: 0.75 });
      break;
    }
    case 'vestBreak': if (e.id === G.myId && inGame) { hud.message(t('vestBreak'), 1.6); audio.play('balloon', { ui: true, vol: 0.5, rate: 1.3 }); } break;
    case 'fieldFail': if (e.id === G.myId && inGame) { hud.message(t(e.why === 'akimbo' ? 'fieldAkimbo' : e.why === 'hookFar' ? 'hookFar' : e.why === 'hookCd' ? 'hookCd' : 'fieldFail'), 1.6); audio.play('empty', { vol: 0.4 }); } break;
    case 'fieldReady': if (e.id === G.myId && inGame) { G.fieldK = 1; audio.play('fieldready', { ui: true, vol: 0.5 }); hud.stampText(t('fieldStamp', { w: t('fd_' + G.field) }), t('fieldStampSub')); } break; // mesmo carimbo do 'Virou panqueca' (04/11)
    case 'tomaPick': if (e.id === G.myId && inGame) { hud.message(t('tomaPick'), 1.4); audio.play('pickup', { ui: true, vol: 0.5 }); } break;
    case 'umbBreak': { // guarda-chuva levou tiro demais: estoura e some
      const q = e.id === G.myId ? G.player?.pos : posOf(e.id);
      if (e.id === G.myId) { G.shieldT = 0; vm.umbOn = false; if (inGame) hud.message(t('umbBreak'), 1.6); }
      if (q && inGame) { fx.word('PLOFT!', [q[0], q[1] + 1.4, q[2]], 1.6, 0.6); audio.play('balloon', { pos: q, vol: 0.7, rate: 0.8 }); }
      break;
    }
    case 'block': {
      const q = e.v === G.myId ? G.player?.pos : posOf(e.v);
      if (q && inGame) { fx.word('PLINK!', [q[0], q[1] + 1.4, q[2]], 1.2, 0.45); audio.play('pan', { pos: q, vol: 0.5, rate: 1.4, key: 'block', max: 2 }); }
      break;
    }
    case 'boing': fieldView?.bounce(G.snap?.field?.springs?.find(s => Math.hypot(s[1] - e.pos[0], s[3] - e.pos[2]) < 0.1)?.[0]); if (inGame) audio.play('spring', { pos: e.pos, vol: 0.6 }); break;
    case 'slurp': if (inGame) { audio.play('hole', { pos: e.to, vol: 0.6 }); fx.puff([e.to[0], e.to[1] + 0.5, e.to[2]], 6, 0.6, 0x141210, 0.5); } break;
    // ---------- battle royale ----------
    case 'loot': G.brLoot = e.list; brView?.setLoot(e.list); G.brCrates = e.list.filter(l => l[1] === 'crate').map(l => [l[3], l[5]]); break;
    case 'qc': { // Chat Rapido (10/11): cada um le no proprio idioma; balao em cima de quem falou
      const text = t('qc_' + e.i); if (!text || e.i == null) break;
      if (chat.logOn) chat.add({ ...e, text }, e.id === G.myId, !!(MODES[G.mode]?.teams || G.duo) && G.isEnemy({ id: e.id, team: e.team }));
      const r = G.remotes.get(e.id);
      if (r && r.alive && inGame) fx.word(text, [r.pos[0], r.pos[1] + 2.5, r.pos[2]], 0.9, 2.4);
      else if (e.id === G.myId && !chat.logOn) hud.message(text, 2);
      if (e.id !== G.myId) audio.play('ui_hover', { ui: true, vol: 0.4, rate: 1.2 });
      break;
    }
    case 'chat': chat.add(e, e.id === G.myId, !!(MODES[G.mode]?.teams || G.duo) && G.isEnemy({ id: e.id, team: e.team })); if (e.id !== G.myId && G.state !== 'lobby') audio.play('ui_click', { ui: true, vol: 0.35 }); break; /* lobby toca o chat_pop do balao */
    case 'escRound': if (inGame) { const mine = G.myTeam === e.atk; hud.alert(t('es_round2'), t(e.done ? 'es_r2SubDone' : 'es_r2Sub', { n: e.mark }) + ' ' + t(mine ? 'es_youAtk' : 'es_youDef'), mine ? 'red' : 'blue'); audio.play('ringbell', { ui: true, vol: 0.6 }); } break;
    case 'ping': // marcacao (minha ou do parceiro)
      if (e.off) { G.pings.delete(e.id); break; }
      G.pings.set(e.id, { pos: e.pos, kind: e.kind, label: e.label, t: G.t + 10 });
      if (inGame) audio.play('ui_hover', { ui: true, vol: e.id === G.myId ? 0.45 : 0.7, rate: e.kind === 'enemy' ? 1.3 : 1, key: 'ping', max: 1 });
      break;
    case 'drop':
      G.brDrops = [...G.brDrops.filter(d => d.t > G.t), { pos: e.pos, t: G.t + (e.fall || 6) + 1 }];
      brView?.drop(e.pos, e.fall);
      if (inGame) { hud.alert(t('br_drop'), t('br_dropSub'), 'red'); audio.play('flag', { ui: true, vol: 0.45 }); modeVoice('supply'); }
      break;
    case 'loot1':
      if (e.by === G.myId && inGame) {
        if (e.kind === 'armor') tip('armor');
        if (e.kind === 'crate') tip('crate');
        if (e.kind !== 'wpn') hud.message(t('br_got_' + e.kind), 1.6);
        audio.play('pickup', { ui: true, vol: 0.5 });
      }
      break;
    // ---------- ringue de boxe ----------
    // dupla: caiu (fica no chao), parceiro comecou a encher a bomba, levantou
    case 'down': {
      if (!inGame) break;
      const mine = e.id === G.myId, mate = !mine && G.snap?.players.find(o => o.id === e.id)?.team === G.myTeam;
      hud.feed(t(mine ? 'duo_feedMe' : 'duo_feed', { n: esc(nameOf(e.id)) }));
      if (mine) { tip(G.mode === 'borroes' ? 'borroes' : 'duo'); hud.alert(t('duo_downMe'), t('duo_downMeSub'), 'red'); audio.play('death', { ui: true, vol: 0.5, rate: 0.7 }); }
      else if (mate) { hud.alert(t('duo_downMate', { n: nameOf(e.id) }), t(isTouch ? 'duo_pumpTouch' : G.pad?.active ? 'duo_pumpPad' : 'duo_pump'), 'red'); audio.play('hurt', { ui: true, vol: 0.5 }); }
      if (e.pos) fx.word('UFA!', [e.pos[0], e.pos[1] + 1.4, e.pos[2]], 1.4, 0.7);
      break;
    }
    case 'pump':
      if (inGame) { const at = posOf(e.id); audio.play('pump', at ? { pos: [at[0], at[1] + 0.5, at[2]], vol: 0.8 } : { ui: true, vol: 0.6 }); }
      break;
    case 'revive': {
      if (!inGame) break;
      hud.feed(t('duo_revFeed', { a: esc(nameOf(e.by)), n: esc(nameOf(e.id)) }));
      if (e.id === G.myId) hud.alert(t('duo_upMe'), t('duo_upMeSub', { n: nameOf(e.by) }), 'blue');
      else if (e.by === G.myId) { hud.message(t('duo_upDone', { n: nameOf(e.id) }), 2); gainXp('revive'); }
      if (e.pos) { fx.puff([e.pos[0], e.pos[1] + 1, e.pos[2]], 8, 1, 0xece9e1, 0.7); fx.word('BOING!', [e.pos[0], e.pos[1] + 2, e.pos[2]], 1.8, 0.8); }
      audio.play('spring', e.pos ? { pos: e.pos, vol: 0.7 } : { ui: true, vol: 0.5 });
      break;
    }
    case 'bounceWait': // bate-volta: caiu, mas volta do ceu
      if (e.id === G.myId) { G.bounceBack = true; if (inGame) tip('bounce'); }
      break;
    case 'ringWait':
      if (e.id === G.myId && inGame) { G.ringWait = true; $('deadBy').textContent = t('ring_wait'); tip('ring'); }
      break;
    case 'ring':
      if (inGame) {
        if (brView) brView.cheer = 2.5;
        if (e.a === G.myId || e.b === G.myId) { G.ringWait = false; G.inRing = true; ringCut(); hud.alert(t('ring_go'), t('ring_vs', { a: nameOf(e.a), b: nameOf(e.b) }), 'red'); audio.play('ringbell', { ui: true, vol: 0.8 }); audio.play('crowd', { ui: true, vol: 0.45 }); }
      }
      break;
    case 'ringWin':
      if (e.id === G.myId) G.inRing = false;
      if (inGame && e.id === G.myId) { hud.alert(t('ring_back'), t('ring_backSub'), 'red'); audio.play('balloon', { ui: true, vol: 0.7 }); audio.play('crowd', { ui: true, vol: 0.4 }); }
      if (inGame && e.pos) fx.puff([e.pos[0], e.pos[1] + 2, e.pos[2]], 8, 1, 0xa83a2c, 0.7);
      break;
    case 'iris':
      if (inGame && e.state === 'shrink') tip('iris');
      if (inGame && e.state === 'shrink') { hud.alert(t('br_irisGo'), t('br_irisGoSub'), 'red'); audio.play('iris', { ui: true, vol: 0.5 }); }
      break;
    case 'brleft':
      if (inGame && e.v === G.myId) hud.alert(t('br_place', { n: e.place }), t('br_placeSub'), 'red');
      else if (inGame && e.n <= 3 && e.n > 1) hud.message(t('br_lastN', { n: e.n }), 2);
      break;
    case 'take': if (e.id === G.myId && G.player) { const was = G.player.wpn, back = G.player.lastWpn; G.player.take(e.wpn); if (e.wpn === 'rpg' && was === 'rpg') { G.player.equip(G.player.owned.includes(back) ? back : G.player.owned[0]); hud.weapon(G.player); } } break; // Bazuca acabou: volta pra arma de antes
    case 'gunDrop': { // arma largada de quem morreu (some em 10 s)
      if (!inGame) break;
      // hotfix 0.20.2 (travada ao matar): montar a arma do zero custava ~14 ms NO QUADRO do abate. Agora: molde por arma+pecas,
      // montado uma vez (no tempo ocioso se ainda nao existe) e clonado (clone divide malha e material com o molde)
      const lo = e.lo ? { ...e.lo, laser: null } : null, k = dropKey(e.wpn, e.lo), id = e.id;
      const place = (tpl) => { if (!tpl || G.state !== 'game' || G.gunDrops.has(id) || G.gunGoneEarly?.delete(id)) return; const gun = cloneBare(tpl); gun.position.set(0, 0, 0);
      const g = new THREE.Group(); gun.scale.setScalar(1.5); gun.rotation.set(0, Math.random() * 6.28, Math.PI / 2); g.add(gun);
      g.position.set(e.pos[0], e.pos[1] + 0.18, e.pos[2]); g.userData = { born: G.t, y: e.pos[1] + 0.18, wpn: e.wpn, name: e.lo?.cvName || (e.lo?.body ? partName('body', e.lo.body) : wName(e.wpn)), pos: e.pos };
      g.userData.shared = true; scene.add(g); G.gunDrops.set(id, g); };
      const tpl = DROP_TPL.get(k);
      if (tpl) place(tpl);
      else (window.requestIdleCallback || ((f) => setTimeout(f, 30)))(() => { let t = DROP_TPL.get(k); if (!t) { t = buildGun(e.wpn, lo); if (!t) return; DROP_TPL.set(k, t); } place(t); }, { timeout: 400 });
      break;
    }
    case 'gunGone': {
      const g = G.gunDrops.get(e.id);
      if (g) { scene.remove(g); if (!g.userData.shared) disposeGun(g); G.gunDrops.delete(e.id); } // clone do molde: malha e material ficam com o molde
      else (G.gunGoneEarly ||= new Set()).add(e.id); // pegaram antes do molde ficar pronto: nao coloca depois
      if (e.by === G.myId) audio.play('pickup', { vol: 0.7, ui: true });
      break;
    }
    case 'give':
      if (e.id === G.myId && G.player && e.pick) { // pegou do chao: fica com a montagem de quem largou ate morrer
        // arma de bot vem sem montagem: e a de fabrica (a que ele tinha na mao), nunca a da sua conta (03/11)
        G.player.pickLo = { ...(G.player.pickLo || {}), [e.wpn]: e.lo || defaultLoadout(e.wpn) };
        G.player.give(e.wpn, false); G.player.equip(e.wpn, true); hud.weapon(G.player);
        hud.message(t('gunPicked', { w: e.lo?.cvName || (e.lo?.body ? partName('body', e.lo.body) : wName(e.wpn)) }), 2);
        break;
      }
      if (e.id === G.myId && G.player && e.wpn === 'rpg') { G.player.give('rpg', false); G.player.equip('rpg'); hud.weapon(G.player); break; } // Bazuca: entra junto das suas armas (o force apagava todas, 03/11)
      if (e.id === G.myId && G.player && e.refill) { G.player.give(e.wpn, false); hud.weapon(G.player); break; }
      if (e.id === G.myId && G.player && G.mode === 'borroes') { G.player.give(e.wpn, false); G.player.equip(e.wpn, true); hud.weapon(G.player); audio.play('pickup', { vol: 0.6, ui: true }); break; } // noite: compra entra junto das outras (o force apagava a Estalo)
      if (e.id === G.myId && G.player && G.mode === 'infect') { G.player.give(e.wpn, true, !!e.force); hud.weapon(G.player); break; }
      if (e.id === G.myId && G.player) {
        G.player.forced = G.mode === 'gungame';
        if (e.body) G.player.ggBody = e.body;
        if (G.mode === 'br') { // variante (caixote ou chao): troca o modelo e os bonus; comum tira a variante
          G.player.pickLo = { ...(G.player.pickLo || {}) }; if (e.lo) G.player.pickLo[e.wpn] = e.lo; else delete G.player.pickLo[e.wpn]; // arma do chao: o modelo dela
          const had = G.player.brBp[e.wpn] || null;
          if (e.bp) G.player.brBp[e.wpn] = e.bp; else delete G.player.brBp[e.wpn];
          if (e.bp) { G.player.give(e.wpn, false); G.player.equip(e.wpn, true); hud.weapon(G.player); hud.message(t('brVariant', { n: t(e.bp) }), 2.6); audio.play('pickup', { vol: 0.6, ui: true }); break; } // ja na mao, com o modelo da variante
          if (had && G.player.wpn === e.wpn) G.player.equip(e.wpn, true); // trocou variante pela comum
        }
        G.player.give(e.wpn, true, !!e.force);
        hud.weapon(G.player);
        audio.play('pickup', { vol: 0.6, ui: true });
        hud.message(t(e.force ? 'newGun' : 'gotGun', { w: gunName(G.myId, e.wpn) }), 1.6);
      }
      break;
    case 'pickup':
      if (e.by === G.myId && !e.active) audio.play('pickup', { vol: 0.5, ui: true, rate: 1.2 });
      break;
    case 'flag': {
      if (!inGame) break;
      hud.message(t('fl_' + e.act, { w: e.who, t: t(e.team === 'red' ? 'flagRed' : 'flagBlue') }), 2.6);
      if (e.who && e.who === G.myName) { gainXp(e.act === 'cap' ? 'flagCap' : e.act === 'return' ? 'flagReturn' : ''); if (e.act === 'cap') chEvent({ type: 'flagCap' }); }
      audio.play(e.act === 'cap' ? 'flag' : 'capture', { vol: 0.7, ui: true });
      { const other = e.team === 'red' ? 'blue' : 'red'; // e.team = dono da bandeira; quem pega/captura e o outro time
        if (e.act === 'cap') modeVoice(teamKey('flagcap', e.by || other), true);
        else if (e.act === 'take') modeVoice(teamKey('flagtake', other));
        else if (e.act === 'return' && e.who) modeVoice('flagback'); }
      break;
    }
    case 'esc': // escolta: o bonde mudou de estado
      if (inGame && e.state === 'back') hud.message(t('es_back'), 2);
      if (inGame && e.state === 'contest') audio.play('ui_hover', { ui: true, vol: 0.5, rate: 0.8, key: 'esc', max: 1 });
      break;
    case 'ggDown': // escada de armas: abate de faca derruba a vitima um degrau
      if (inGame && e.id === G.myId) { hud.message(t('ggDownMe', { n: nameOf(e.by) }), 3); audio.play('lose', { ui: true, vol: 0.5, rate: 1.4 }); }
      else if (inGame && e.by === G.myId) { hud.message(t('ggDownThem', { n: nameOf(e.id) }), 3); audio.play('comic', { ui: true, vol: 0.6 }); }
      break;
    case 'escCp':
      if (inGame) { hud.message(t('es_cp', { n: e.n, o: e.of, b: e.bonus }), 3); audio.play('capture', { vol: 0.7, ui: true }); modeVoice('checkpoint', true); if (G.myTeam === 'red') gainXp('zone'); }
      break;
    case 'escPass': // round 2 passou a marca do round 1: so aviso, a partida segue
      if (inGame) { hud.message(t('es_pass'), 3); audio.play('capture', { vol: 0.7, ui: true }); }
      break;
    case 'escOt':
      if (inGame) { hud.message(t('es_ot'), 3); audio.play('ringbell', { vol: 0.6, ui: true }); modeVoice('overtime', true); }
      break;
    case 'carBoom': // carro estourado a tiro (04/11): explosao grande no lugar dele
      if (!inGame) break;
      fx.explosion(e.pos); fx.explosion([e.pos[0] + 1.2, e.pos[1] + 0.8, e.pos[2]]); fx.explosion([e.pos[0] - 1.2, e.pos[1] + 0.5, e.pos[2] + 1]);
      fx.word('KA-BUM!', e.pos, 2.6, 0.9); G.shake?.(0.5);
      audio.play('explosion', { pos: e.pos, vol: 1, key: 'carx', max: 1 });
      break;
    case 'runOver':
      if (inGame) { fx.word('ATROPELADO!', [e.pos[0], e.pos[1] + 1.6, e.pos[2]], 1.8, 0.8); audio.play('splat', { pos: e.pos, vol: 0.9 }); }
      break;
    case 'thermo': // termobarica: explosao e fogo no chao por dur s
      if (!inGame) break;
      fx.explosion(e.pos); audio.play('explosion', { pos: e.pos, vol: 0.85, rate: 0.85, key: 'boom', max: 3 });
      (G.fires ||= []).push({ pos: e.pos, t: e.dur || 5, acc: 0 });
      break;
    case 'goo': // Grudenta (19/11): estoura em gosma rosa e a poca fica dur s
      if (!inGame) break;
      fx.splat(e.pos, 2.2, 0xe0507f); fx.puff([e.pos[0], e.pos[1] + 0.3, e.pos[2]], 7, 0.45, 0xe0507f, 0.5); audio.play('splat', { pos: e.pos, vol: 1, rate: 0.7 }); audio.play('slurp', { pos: e.pos, vol: 0.7, rate: 0.8 });
      { const m = fx.gooPool(e.pos, e.r || NADES.goo.pool); scene.add(m); (G.goos ||= []).push({ pos: e.pos, r: e.r || NADES.goo.pool, t: e.dur || NADES.goo.time, dur: e.dur || NADES.goo.time, mine: e.owner === G.myId || (!!e.tm && e.tm === G.myTeam), m }); }
      break;
    case 'smoke': // fumaca: nuvem grossa que tapa a visao por dur s
      if (inGame) { (G.smokeFx ||= []).push(smokeCloud(e.pos, e.dur || 12)); audio.play('pump', { pos: e.pos, vol: 0.6, rate: 0.6 }); }
      break;
    case 'tomaHit': if (inGame) { fx.word('TOC!', e.pos, 1.4, 0.6); audio.play('splat', { pos: e.pos, vol: 0.9 }); } break;
    case 'beacon': if (inGame && e.id === G.myId) hud.message(t('beaconSet'), 2.2); break;
    case 'abxSet': if (inGame && e.id === G.myId) hud.message(t('abxSet'), 2.2); break;
    case 'abxTake': if (inGame && e.id === G.myId) { G.player.abxGot(e.nades); vm.grab(); hud.message(t('abxTaken'), 1.8); } else if (inGame) audio.play('pickup', { pos: e.pos, vol: 0.4 }); break;
    case 'beaconSpawn': if (inGame && e.id === G.myId) hud.message(t('beaconSpawn'), 2); break;
    case 'zoneBonus':
      if (inGame) { hud.alert(t(e.on ? 'zbOnT' : 'zbOffT'), t(e.on ? 'zbOn' : 'zbOff'), e.on ? 'gold' : 'red'); audio.play(e.on ? 'ringbell' : 'ui_back', { vol: 0.7, ui: true }); }
      break;
    case 'zone':
      if (inGame) {
        hud.message(t('zoneTaken', { z: e.id, t: t(e.team === 'red' ? 'h_red' : 'h_blue') }), 2); audio.play('capture', { vol: 0.6, ui: true });
        { const k = teamKey(/^[ABC]$/.test(e.id) ? 'zone_' + e.id.toLowerCase() : 'zone', e.team); if (k) modeVoice(k); } // A, B e C tem fala propria; a extra D usa a generica
        const z = G.M.zones.find(q => q.id === e.id), p = G.player;
        if (z && p && p.alive && e.team === G.myTeam && Math.hypot(p.pos[0] - z.pos[0], p.pos[2] - z.pos[2]) < z.r + 0.5) gainXp('zone');
      }
      break;
    case 'rankSync': { // 11/11 (seguranca): o rp de verdade e o que o servidor gravou na conta
      rankSync(Number(e.rp), Number(e.games));
      if (G.rankRes && Number.isFinite(e.rp)) G.rankRes.after = e.rp | 0; // tela do fim mostra o total do servidor
      break;
    }
    case 'notReady': // host tentou iniciar com gente sem dar pronto
      $('lbStatus').textContent = t('notReady', { n: e.n });
      break;
    case 'teamNo': // pedido de troca de time recusado (pausa)
      hud.message(t('teamNo_' + e.why, { n: e.n }), 2.6); audio.play('ui_back', { ui: true });
      break;
    case 'teamSwap':
      if (e.id === G.myId) { G.myTeam = e.team; hud.message(t('teamSwapYou', { t: t(e.team === 'red' ? 'h_red' : 'h_blue') }), 2.6); }
      else if (inGame) hud.feed(esc(t('teamSwapThem', { n: e.name, t: t(e.team === 'red' ? 'h_red' : 'h_blue') })));
      break;
    case 'msg':
      if (inGame) hud.feed(esc(e.key ? t(e.key, { n: e.name }) : e.text));
      if (inGame && ['joined', 'left', 'leftAfk', 'kicked'].includes(e.key) && e.name !== G.myName) chat.sys(t(e.key, { n: e.name })); // entrou/saiu: aparece no chat tambem (03/11)
      break;
    // Noite dos Borroes: avisos de onda, compras e a Caixa de Surpresas do Nanquim
    case 'borWave': if (inGame) modeVoice(e.boss ? 'boss' : 'wave', true); if (inGame) hud.alert(G.snap?.bor?.goal ? t('bor_goal', { n: e.n, g: G.snap.bor.goal }) : t('bor_wave', { n: e.n }), e.boss ? t('bor_boss', { n: t('mob_' + e.boss) }) : '', 'red'); break;
    case 'borClear': if (inGame) hud.alert(t('bor_clear', { n: e.n }), t('bor_clearSub'), 'blue'); break;
    case 'borDoor': if (inGame) hud.message(t('bor_doorFeed', { a: nameOf(e.by), r: t('bor_room_' + e.id) }), 2.6); break;
    // chefoes (03/11): o servidor ja mandava, o cliente nao mostrava nada
    case 'borBeam': { // Projecionista: warn 1 = lente acendendo (atire nela!), warn 0 = facho saiu
      const r = G.remotes.get(e.id);
      r?.char.boss?.(e.warn ? { warn: true } : { fire: true });
      if (!inGame) break;
      if (e.warn) { hud.alert(t('bor_beam'), '', 'red'); audio.play('chargeup', { pos: r?.pos, vol: 0.8, jitter: 0 }); }
      else { audio.play('laser', { pos: r?.pos, vol: 0.9, rate: 0.6, jitter: 0 }); if (r?.pos) fx.word('FLASH!', [r.pos[0], r.pos[1] + 6, r.pos[2]], 3, 0.7); }
      break;
    }
    case 'borFreeze': // o facho pegou alguem: congela o quadro
      if (e.id === G.myId && inGame) { hud.alert(t('bor_frozen'), '', 'blue'); audio.play('iris', { ui: true, vol: 0.7, rate: 1.4 }); G.flashT = Math.max(G.flashT, 0.35); G.shake(0.25); }
      else { const r = G.remotes.get(e.id); if (r?.pos && inGame) fx.word('CLIC!', [r.pos[0], r.pos[1] + 2.2, r.pos[2]], 1.4, 0.6); }
      break;
    case 'borSlam': { // Rei Tinteiro: warn 1 = pena erguida (PULA!), warn 0 = onda no chao
      const r = G.remotes.get(e.id);
      if (e.warn) { r?.char.swing?.(); if (inGame) { hud.alert(t('bor_slam'), '', 'red'); audio.play('whoosh', { pos: r?.pos, vol: 0.9, rate: 0.7, jitter: 0 }); } break; }
      const at = e.at || r?.pos; if (!at || !inGame) break;
      fx.splat([at[0], at[1], at[2]], 7, 0x141210); fx.puff([at[0], at[1] + 0.4, at[2]], 12, 3.2, 0x2a2724, 0.8);
      fx.word('KA-BLAM!', [at[0], at[1] + 3, at[2]], 3.4, 0.8);
      audio.play('explosion', { pos: at, vol: 0.9, rate: 0.7 });
      G.shake(0.7);
      break;
    }
    case 'borPhase': { // Rei Tinteiro mudou de fase: 2 = chuva de tinta, 3 = tampa aberta (olho exposto)
      G.remotes.get(e.id)?.char.boss?.({ lid: e.n >= 3 });
      if (inGame && e.n >= 2) { hud.alert(t(e.n >= 3 ? 'bor_phase3' : 'bor_phase2'), '', 'red'); audio.play('nukealarm', { ui: true, vol: 0.45, jitter: 0 }); G.shake(0.4); }
      break;
    }
    case 'borBuy': if (inGame && e.id === G.myId) hud.message(t('bor_bought', { w: gunName(e.id, e.wpn) }), 2); break;
    case 'borMilk': if (inGame && e.id === G.myId) hud.message(t('bor_milkDone'), 2); break;
    case 'borPoor': if (inGame) hud.message(t('bor_poor', { n: Math.max(1, e.need - (G.me?.cs || 0)) }), 1.8); break;
    case 'borWait': if (inGame) hud.message(t('bor_wait', { n: e.s }), 1.8); break;
    case 'borBox': if (inGame && e.id === G.myId) hud.message(t('bor_boxSpin'), 2.6); break;
    case 'borBoxGot': if (inGame) { if (e.body) { G.boxBody ||= new Map(); G.boxBody.set(e.id, { ...(G.boxBody.get(e.id) || {}), [e.wpn]: e.body }); if (e.id === G.myId && G.player?.wpn === e.wpn) { G.player.equip(e.wpn, true); hud.weapon(G.player); } } hud.message(t('bor_boxGot', { a: nameOf(e.id), w: gunName(e.id, e.wpn) }), 2.6); } break;
    case 'borBoxMove': if (inGame) hud.alert(t('bor_boxMove', { r: t('bor_room_' + (G.M?.bor?.box[e.at]?.room || 'hub')) }), '', 'blue'); break;
    case 'borDrop': if (inGame) audio.play('pickup', { vol: 0.5, ui: true, rate: 1.4 }); break;
    case 'borPower': if (inGame) { hud.alert(t('dr_' + e.d), `${t('bor_dropBy', { a: nameOf(e.by) })} · ${t('drd_' + e.d)}`, 'blue'); audio.play('unlock', { vol: 0.7, ui: true, jitter: 0 }); if (e.d === 'borracha') G.shake(0.6); } break; // G.shake e funcao (03/11: virava numero e o tiro quebrava: sem som e sem dano)
    case 'borPowerEnd': if (inGame) hud.message(t('bor_dropEnd', { n: t('dr_' + e.d) }), 2); break;
    case 'end':
      if (inGame) {
        G.slowT = 1.4;
        const iWon = e.winner === G.myTeam || e.winner === G.myName;
        if (G.matchLog) G.matchLog.won = iWon;
        if (iWon) { gainXp('win'); chEvent({ type: 'win' }); }
        // ta-da ou trombone triste, por cima da musica abaixada
        audio.duck(0.3, 2.2); setTimeout(() => audio.play(iWon ? 'win' : 'lose', { ui: true, vol: 0.6, jitter: 0, key: 'end', max: 1 }), 350);
        if (!G.range && !G.tutorial) setTimeout(() => audio.voice(iWon ? 'win' : e.winner ? 'lose' : 'tie'), 1500); // narrador fecha a partida depois da fanfarra
        chEvent({ type: 'match', map: G.map, mode: G.mode });
        gainXp('match');
        if (G.snap?.ranked) rankEnd(iWon); // 25/11: todo modo PvP vale rank
        // repassa o abate final de cinema e so depois o placar
        G.endInfo = { winner: e.winner, top: e.top || [], lob: !!G.snap?.lob };
        if (document.body.classList.contains('hudedit')) { closeHudEditor(true); $('pause').hidden = true; G.paused = false; } // 08/11: acabou com o editor da HUD aberto: salva o que ajustou e fecha antes do podio
        setTimeout(() => { if (G.state !== 'game' || !G.endInfo) return; if (!replay.play(G, scene, fx, audio, wornLook(), () => { document.body.classList.remove('replay'); showPodium(); })) { showPodium(); return; } cineTag(); document.body.classList.add('replay'); }, 900);
      }
      break;
    case 'dance': podium.setDance(e.id, e.d); audio.dance(e.d); podium.humanSound = true; if (e.id === G.myId) podButtons(e.d); break;
    case 'mv': matchVote.event(e); break;
    case 'mvFail': matchVote.fail(e); break;
    case 'restart': {
      // 08/11 (pedido dele): sala com lobby e outro apertou "Voltar": quem nao apertou continua no podio (a sala ja esta no lobby)
      if ((podium.on || replay.on) && G.endInfo?.lob && !G.podLeaving && G.state === 'game') { G.podStay = true; break; }
      podLeave();
      break;
    }
    case 'start':
      if (G.podStay) podLeave(true); // host comecou a proxima: quem ficou no podio vai junto
      if (e.map) setMap(e.map);
      if (e.mode) { G.mode = e.mode; G.duo = !!e.duo; G.bounce = !!e.bounce; } // jogo rapido: a proxima vem em outro modo e mapa
      if (G.state === 'lobby') beginMatch(false);
      break;
    // todo mundo carregou: 3, 2, 1
    case 'countdown':
      G.countEnd = performance.now() + (e.s ?? 3.5) * 1000;
      // apresentacao do time na contagem (so modos de equipe, fora do treino)
      if (inGame && INTRO_MODES.includes(G.mode) && !G.duo && !G.tutorial && !G.range && !G.cineCam) G.intro = { t: 0, dur: Math.max(1.6, Math.min(3.3, (e.s ?? 3.5) - 0.2)) };
      break;
    case 'infected': {
      if (!inGame) break;
      const mine = e.id === G.myId;
      if (mine) { G.myTeam = 'red'; hud.alert(t(e.first ? 'inf_firstYou' : 'inf_you'), t(e.first ? 'inf_firstSub' : 'inf_youSub'), 'red'); audio.play('death', { ui: true, vol: 0.6, rate: 0.8 }); }
      else if (e.first) hud.alert(t('inf_first', { n: nameOf(e.id) }), '', 'red');
      if (e.first) modeVoice('outbreak', true);
      else hud.feed(esc(t('inf_got', { n: nameOf(e.id) })));
      if (!mine) audio.play('capture', { ui: true, vol: 0.5 });
      break;
    }
    case 'lastStand':
      if (!inGame) break;
      modeVoice('lastone', true);
      if (e.id === G.myId) { hud.alert(t('inf_lastYou'), t('inf_lastSub'), 'blue'); audio.play('flag', { ui: true, vol: 0.8 }); }
      else hud.alert(t('inf_last', { n: nameOf(e.id) }), '', G.myTeam === 'red' ? 'red' : 'blue');
      break;
    case 'survive':
      if (e.id === G.myId) { gainXp('survive'); audio.play('ding', { ui: true, vol: 0.3, rate: 1.2, key: 'ding', max: 1 }); }
      break;
    // ---------- plantar a bomba ----------
    case 'round':
      if (!inGame) break;
      G.spec = { i: 0, map: false };
      for (const r of G.remotes.values()) r.char.root.visible = true;
      hud.alert(t('roundN', { n: e.n }), t(G.myTeam === 'red' ? (e.carrier === G.myId ? 'bombYouCarry' : 'bombAtkGoal') : 'bombDefGoal'), G.myTeam === 'red' ? 'red' : 'blue');
      audio.play('go', { ui: true, vol: 0.5, key: 'count', max: 1 });
      break;
    case 'roundEnd': {
      if (!inGame) break;
      const won = e.winner === G.myTeam;
      hud.alert(t(won ? 'roundWon' : 'roundLost'), t('why_' + e.why), e.winner === 'red' ? 'red' : 'blue');
      if (e.why !== 'defuse') { const k = teamKey('round', e.winner); if (k) modeVoice(k, true); } // desarme: a fala do desarme ja conta a rodada
      audio.play(won ? 'flag' : 'capture', { ui: true, vol: 0.8 });
      if (won) { gainXp('roundWin'); chEvent({ type: 'win' }); }
      break;
    }
    case 'halftime':
      if (inGame) { hud.message(t('bombHalf'), 3); audio.play('capture', { ui: true, vol: 0.55 }); }
      break;
    case 'bomb':
      if (!inGame) break;
      if (e.act === 'plant') { hud.message(t('bombPlanted', { s: e.site }), 2.6); audio.play('flag', { ui: true, vol: 0.7, rate: 0.8 }); modeVoice('bombplant', true); if (e.id === G.myId) gainXp('plant'); }
      else if (e.act === 'defuse') { hud.feed(esc(t('bombDefusedBy', { n: nameOf(e.id) }))); modeVoice('bombdefuse', true); if (e.id === G.myId) gainXp('defuse'); }
      else if (e.act === 'drop') hud.feed(esc(t('bombDropFeed')));
      else if (e.act === 'take' && e.id === G.myId) { hud.message(t('bombCarry'), 2); audio.play('pickup', { ui: true, vol: 0.6 }); }
      break;
  }
}

// letreiro do replay: quem derrubou quem no abate final
function cineTag() {
  const K = replay.kill;
  $('cineKind').textContent = t('finalKill');
  { const cb = $('cineBnr'); cb.hidden = !K.bn; if (K.bn) cb.innerHTML = bannerHtml(K.bn, { name: nickOf(K.a), lvl: lvlOf(K.a) || G.remotes.get(K.a)?.lvl || 0 }); } // 06/11 (pedido dele): nome e nivel de quem fez o abate final, igual ao cartao de quem te derrubou
  const v = `<span class="${teamCls(K.v)}">${esc(nameOf(K.v))}</span>`;
  $('cineWho').innerHTML = K.a && K.a !== K.v ? t('finalKillBy', { a: `<span class="${teamCls(K.a)}">${esc(nameOf(K.a))}</span>`, v }) : t('finalSelf', { v });
}

// meta da comunidade: no fim da partida soma os seus PLAFTs no contador da semana e mostra a barra.
// Bateu a meta na semana em que voce jogou: ganha o set Ouro da Borracha (fica no save pra sempre)
function metaShow(m, mine) {
  const el = $('endMeta'); if (!m) { el.hidden = true; return; }
  el.hidden = false;
  $('emBar').style.width = Math.min(100, m.n / m.goal * 100).toFixed(1) + '%';
  $('emNum').textContent = `${Math.min(m.n, m.goal).toLocaleString()} / ${m.goal.toLocaleString()}`;
  $('emYou').textContent = mine ? t('metaYou', { n: mine }) : '';
  el.classList.toggle('done', !!m.done);
}
function metaClaim(m) {
  if (!m?.done || m.week !== metaWeek()) return;
  if (!grantMeta(m.week)) return;
  const name = t('camo_plaftgold') + ' + ' + t('lk_hat_capcrown'), img = unlockShot({ slot: 'camo', id: 'plaftgold', wpn: settings.primary || 'smg' });
  audio.fanfare?.(0.8);
  // na tela do fim entra na lista "Liberado nesta partida" (o banner do HUD ficava atras do titulo)
  if (!$('theend').hidden) { $('endUnlTitle').textContent = t('endUnl'); $('endUnl').insertAdjacentHTML('afterbegin', `<li>${img ? `<img alt="" src="${img}">` : ''}<small>${esc(t('metaDone'))}</small><b>${esc(name)}</b></li>`); }
  else hud.unlockBanner({ kind: t('metaDone'), name, img });
}
async function sendMeta() {
  const mine = Math.min(G.plafts || 0, META.perMatch);
  if (!G.tutorial && !G.range) statAdd('plafts', G.plafts || 0); // Perfil
  G.plafts = 0;
  if (G.tutorial || G.range) { $('endMeta').hidden = true; return; }
  const m = mine ? await metaPost(mine) || await metaGet() : await metaGet();
  metaShow(m, mine); metaClaim(m);
}

// cartaz de PROCURADO: o melhor da partida (mais pontos) com o visual e a arma dele
async function makePoster() {
  const b = $('endPoster'); if (b.disabled) return;
  const top = [...(G.snap?.players || [])].sort((a, c) => c.score - a.score || c.kills - a.kills)[0];
  if (!top) return;
  b.disabled = true; const label = b.querySelector('span').textContent; b.querySelector('span').textContent = t('shareWait');
  try {
    const me = top.id === G.myId, r = G.remotes.get(top.id);
    // fundo: o mapa da partida, como esta na tela agora (desfocado no cartaz). Renderiza e copia no mesmo quadro
    let bg = null;
    try { renderer.render(scene, camera); bg = await createImageBitmap(canvas); } catch { /* sem fundo */ }
    // nome: o do jogador (conta Rovex / ajuste), nao "Voce"
    const blob = await wantedPoster({
      bg, name: me ? (rovexMe?.name || settings.name || (rovexGuest() ? rovexGuestName() : top.name)) : top.name, kills: top.kills, map: t('map_' + G.M.id), team: top.team || null,
      look: me ? wornLook() : r ? lookOf(r) : lookOf(top), wpn: me ? G.player?.wpn : top.wpn,
      lo: me ? G.loadouts?.[G.player?.wpn] : G.remoteLo.get(top.id)?.[top.wpn] || null,
    });
    await shareFile(blob, `procurado-${String(top.name).replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.png`, t('shareTxt'));
  } catch (e) { console.warn('cartaz', e); }
  b.disabled = false; b.querySelector('span').textContent = label;
}
$('endPoster').onclick = () => { audio.play('ui_click', { ui: true }); makePoster(); };

// clipe da jogada: repassa o seu ultimo abate (ou o final) gravando a tela em pe e entrega o arquivo
async function makeClip() {
  const b = $('endClip'); if (b.disabled || replay.on || !window.MediaRecorder) return;
  const K = replay.clipKill(); if (!K) return;
  b.disabled = true; const label = b.querySelector('span').textContent; b.querySelector('span').textContent = t('shareWait');
  const keep = replay.kill; replay.kill = K;
  $('theend').hidden = true; document.body.classList.add('replay');
  let rec = null;
  try { rec = G.clipRec = new ClipRec(canvas, audio.ctx, audio.master); } catch (e) { console.warn('clipe', e); }
  const ok = rec && replay.play(G, scene, fx, audio, wornLook(), async () => {
    G.clipRec = null; document.body.classList.remove('replay'); $('theend').hidden = false; replay.kill = keep;
    const blob = await rec.stop();
    const ext = /mp4/.test(blob.type) ? 'mp4' : 'webm';
    try { await shareFile(blob, `rubber-riot-clipe.${ext}`, t('shareTxt')); } catch (e) { console.warn('clipe', e); }
    b.disabled = false; b.querySelector('span').textContent = label;
  }, true);
  if (!ok) { G.clipRec = null; rec?.stop(); document.body.classList.remove('replay'); $('theend').hidden = false; replay.kill = keep; b.disabled = false; b.querySelector('span').textContent = label; }
}
$('endClip').onclick = () => { audio.play('ui_click', { ui: true }); makeClip(); };

// podio (05/11, pedido dele): os 3 melhores depois da camera final; quem esta nele aperta pra dançar
const DROP_TPL = new Map(); // moldes das armas largadas (hotfix 0.20.2)
// clone do three copia o userData com JSON.parse(JSON.stringify): o da arma guarda texturas e virava imagem base64 a cada abate
// (medido 0.20.2: 13-52 ms no quadro do abate). A arma no chao nao precisa dele: tira, clona, devolve
const cloneBare = (src) => { const keep = []; src.traverse(o => { keep.push([o, o.userData]); o.userData = {}; }); try { return src.clone(true); } finally { for (const [o, u] of keep) o.userData = u; } };
const dropKey = (w, lo) => w + '|' + JSON.stringify(lo ? { ...lo, laser: null } : null);
const podium = G.podium = new Podium();
let podEquip = [], podPrev = [];
const PAD_HINT = { LEFT: '←', UP: '↑', RIGHT: '→', DOWN: '↓' };
function podPress(i) { const d = podEquip[i], E = G.endInfo; if (!podium.on || !d || !E?.top.includes(G.myId)) return; audio.play('ui_click', { ui: true }); G.net?.send({ t: 'dance', d }); }
addEventListener('keydown', (e) => { if (!podium.on || e.repeat) return; const kb = kbBinds(settings); for (let i = 0; i < 3; i++) if (kb['dance' + (i + 1)]?.includes(e.code)) { e.preventDefault(); podPress(i); } });
function podPad() { const g = [...(navigator.getGamepads?.() || [])].find(Boolean); if (!g) return; const P = padBinds(settings); for (let i = 0; i < 3; i++) { const b = PAD_BTN[P['dance' + (i + 1)]], on = !!g.buttons[b]?.pressed; if (on && !podPrev[i]) podPress(i); podPrev[i] = on; } }
let podTimer = 0;
function endInputOff() { // acabou: solta o mouse e para os controles (antes mexer o mouse ainda girava a camera e a roda nao rolava a tela)
  input.enabled = false; input.keys.clear(); input.mouse.fire = input.mouse.ads = false; input.touch.fire = false;
  if (document.pointerLockElement) document.exitPointerLock();
  setTouchBoard(false);
}
function podButtons(cur) { document.querySelectorAll('#podDances [data-dance]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dance === cur))); }
// 09/11 (pedido dele): nada do modo fica entre a camera e o podio (bonde e trilho da Escolta, bandeiras, zonas, cofre, carros, molas)
function podProps(on) { if (objectives?.root) objectives.root.visible = on; if (G.heistView?.root) G.heistView.root.visible = on; if (fieldView?.root) fieldView.root.visible = on; if (G.carView) for (const v of G.carView.cars.values()) v.g.visible = on; G.escView?.setStage(!on); }
function stopPodium() { audio.danceStop(); clearInterval(podTimer); podTimer = 0; if (podium.on) { podProps(true); camera.fov = settings.fov; camera.updateProjectionMatrix(); for (const m of G.blimpMeshes) m.visible = true; if (G.strikes) G.strikes.root.visible = true; for (const g of G.gunDrops.values()) g.visible = true; for (const k of objectives?.pickups || []) k.g.visible = true; } podium.stop(); $('podium').hidden = true; document.body.classList.remove('on-podium'); }
function showPodium() {
  const E = G.endInfo; if (!E || G.state !== 'game') return;
  const players = G.snap?.players || []; E.players = [...players].filter(p => !p.mob).sort((a, b) => b.score - a.score);
  const gunOf = (id, p) => { const w = id === G.myId ? G.player?.wpn : p.wpn, ok = WEAPONS[w] && !WEAPONS[w].melee && w !== 'fists', wpn = ok ? w : 'rifle'; return { wpn, lo: !ok || G.mode === 'gungame' ? null : id === G.myId ? G.player?.lo?.(wpn) : G.remoteLo.get(id)?.[wpn] || null }; }; // quem terminou de faca segura o fuzil padrao
  const people = E.top.map(id => { const p = players.find(x => x.id === id); return p && { id, name: p.name, team: p.team, bot: !!p.bot, look: id === G.myId ? wornLook() : lookOf(p), ...gunOf(id, p) }; }).filter(Boolean);
  const spot = G.M && podiumSpot(G.M);
  if (G.tutorial || G.range || !people.length || !spot) { showEnd(E.winner); return; }
  endInputOff();
  const eq = podEquip = wornDances(settings), kb = kbBinds(settings), hintOf = (i) => isTouch ? '' : `<kbd>${pad.active ? PAD_HINT[padBinds(settings)['dance' + (i + 1)]] || padBinds(settings)['dance' + (i + 1)] : keyName(kb['dance' + (i + 1)]?.[0] || '')}</kbd>`;
  $('podDances').innerHTML = eq.map((id, i) => `<button type="button" data-dance="${id}">${hintOf(i)}${t('dn_' + id)}</button>`).join('');
  document.querySelectorAll('#podDances [data-dance]').forEach(b => { b.onclick = () => { audio.play('ui_click', { ui: true }); G.net?.send({ t: 'dance', d: b.dataset.dance }); }; });
  $('podDances').hidden = !E.top.includes(G.myId); podButtons(null);
  // 08/11 (pedido dele): nada de voltar sozinho; o botao so aparece depois de 8 s e quem quiser fica no podio
  G.podLeaving = false; G.podStay = false; G.podLobbyMsg = null;
  const backAt = performance.now() + POD_BACK_MS;
  $('podBack').hidden = true; $('podBack').disabled = false; $('podBack').textContent = t(E.lob ? 'endToLobby' : 'podSeeStats');
  $('podium').hidden = false; document.body.classList.add('on-podium');
  podium.onBot = (d) => { if (!podium.humanSound) audio.dance(d); }; podium.humanSound = false;
  podium.start(scene, G.M, spot, people);
  const tick = () => {
    if ($('podBack').hidden && performance.now() >= backAt) $('podBack').hidden = false;
    // jogo rapido: a proxima partida vem sozinha (a sala segue); sala com lobby nao tem relogio nenhum
    $('podTime').textContent = E.lob || G.podStay ? '' : t('podNextIn', { n: Math.max(1, Math.ceil(G.snap?.overT ?? 0)) });
  };
  tick(); podTimer = setInterval(tick, 250);
}
const POD_BACK_MS = 8000;
$('podBack').onclick = () => {
  audio.play('ui_click', { ui: true });
  const E = G.endInfo; if (!E) return;
  if (!E.lob) { stopPodium(); showEnd(E.winner); return; } // jogo rapido: vai pro placar (a proxima chega no tempo da sala)
  if (G.podStay) { podLeave(); return; } // a sala ja voltou pro lobby: so sai do podio
  // 20/11 (pedido dele: "eu mesmo escolho"): avisa o servidor e ja vai pro lobby na hora. Antes esperava o 'restart' da sala, que
  // nunca chegava quando outro ja tinha levado a sala pro lobby (o servidor ignora o toLobby fora do fim de partida) e travava em "Esperando os outros"
  G.podLeaving = true; G.net?.send({ t: 'toLobby' }); podLeave();
};
// sai do podio/fim pro lobby (restart da sala, botao de quem ficou no podio, ou a proxima comecando: quiet = sem placar)
function podLeave(quiet = false) {
  const E = G.endInfo; G.endInfo = null; G.podStay = false; G.podLeaving = false; // o lobby abre com o placar da partida (sala sem lobby ja mostrou antes da proxima)
  if (replay.on) { replay.stop(scene); document.body.classList.remove('replay'); }
  stopPodium();
  $('theend').hidden = true;
  $('endXp')?.remove();
  if (G.state !== 'game') return;
  backToLobby();
  const lm = G.podLobbyMsg; G.podLobbyMsg = null; if (lm) onMsg(lm);
  if (!quiet && E?.lob && !G.tutorial && !G.range) { G.endInfo = E; showEnd(E.winner); G.endInfo = null; }
}

function showEnd(winner) {
  funil('terminou');
  const inf = G.mode === 'infect', bor = G.mode === 'borroes' && G.snap?.bor;
  const solo = bor && (G.snap?.players || []).filter(p => !p.mob && !p.bot).length < 2;
  const won = bor ? (winner === 'red' ? `${t('bor_win')} (${t('bor_winSub', { g: bor.goal || bor.wave })})` : t(solo ? 'bor_endSolo' : 'bor_end', { n: bor.wave }))
    : inf ? t(winner === 'red' ? 'inf_winInf' : 'inf_winSurv') : winner === 'red' ? t('winRed') : winner === 'blue' ? t('winBlue') : winner === 'empate' ? t('draw') : t('winName', { n: winner });
  $('endWin').textContent = won;
  const ps = (G.endInfo?.players || [...(G.snap?.players || [])].filter(p => !p.mob).sort((a, b) => b.score - a.score)).slice(0, 8);
  // 08/11 (pedido dele): placar com nocautes, quedas, assistencias e pontos de cada um + o resumo completo da sua partida
  const all = G.endInfo?.players || [...(G.snap?.players || [])].filter(p => !p.mob).sort((a, b) => b.score - a.score);
  $('endBoard').innerHTML = `<div class="eb-head"><span>${t('ebPlayer')}</span><b>${t('ebK')}</b><b>${t('ebD')}</b><b>${t('ebA')}</b><b>${t('ebPts')}</b></div>`
    + ps.map((p, i) => `<div class="${p.id === G.myId ? 'me' : ''}"><span><em>${i + 1}</em>${p.dt ? divChip(p.dt) : ''}${esc(p.name)}</span><b>${p.kills | 0}</b><b>${p.deaths | 0}</b><b>${p.assists | 0}</b><b>${Math.round(p.score || 0)}</b></div>`).join('');
  renderEndMe(all);
  // progresso: XP por tipo, nivel subindo na barra e tudo o que liberou
  const L = G.matchLog || newMatchLog();
  const total = Object.values(L.xp).reduce((a, b) => a + b, 0);
  $('endXpList').innerHTML = Object.entries(L.xp).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<li><span>${esc(t('xp_' + k))}</span><span>+${v}</span></li>`).join('');
  const unl = [...L.unlocks, ...(L.pass || []).map(n => ({ kind: t('passTitle'), name: passName(PASS[n - 1]), art: passArt(PASS[n - 1]) })), ...(L.passFree || []).map(n => ({ kind: t('passFree'), name: passName(PASS_FREE[n]), art: passArt(PASS_FREE[n]) }))]; // vao pro slide (endslides.js)
  $('endUnlTitle').textContent = t('endNothing'); $('endUnlTitle').hidden = unl.length > 0;
  renderEndPass(L.pass);
  if (!G.tutorial && !G.range) renderEndFigs(); // 26/11: Figurinhas ganhas nesta partida
  if (!G.tutorial && !G.range) renderEndZp(L);
  G.matchXp = 0;
  if (document.body.classList.contains('game-smith')) { // acabou com o Arsenal aberto: fecha e vale o que montou
    document.body.classList.remove('game-smith'); $('menu').hidden = true; ui.go('home');
    G.loadouts = matchLoadouts(); sendLoadout();
  }
  $('theend').hidden = false;
  $('endClip').hidden = !window.MediaRecorder || !replay.clipKill(); // so com abate pra repassar
  endInputOff();
  animateEndXp(L.startXp, L.startXp + total, total);
  sendMeta();
  showRankEnd();
  audio.play('flag', { vol: 0.8, ui: true });
  // sala com lobby (solo e de amigos): nada de contagem, o botao leva de volta pro lobby
  const lob = !!G.snap?.lob;
  startEndSlides(unl, lob ? Infinity : Math.max(1, (G.snap?.overT ?? 9) - 1) * 1000);
  $('endLobby').hidden = !lob; $('endLobby').disabled = false; $('endLobby').textContent = t('endClose'); // o placar abre em cima do lobby: so fecha
  if (lob) { $('endNext').textContent = ''; return; }
  const endAt = performance.now() + Math.max(1, (G.snap?.overT ?? 9) - 1) * 1000;
  const tick = () => { if ($('theend').hidden) return; const n = Math.max(0, Math.round((endAt - performance.now()) / 1000)); $('endNext').textContent = t('nextIn', { n }); if (n > 0) setTimeout(tick, 1000); };
  tick();
}

// Figurinhas (26/11): confere os marcos da conta e mostra as ganhas na partida, uma por uma, com o contador subindo
function figCtx() {
  const pi = progressInfo(), dl = dailyToday();
  return { level: pi.level, prestige: pi.prestige || 0, mastery: wpnMaxCount(), buys: rovexMe?.rrOwned?.length || 0, elite: !!rovexMe?.elite, supporter: !!rovexMe?.supporter,
    dailyAll: dl.length > 0 && dl.every(c => c.done), day: new Date().toISOString().slice(0, 10), modesAll: Object.keys(MODES).filter(m => !m.startsWith('pnb') && !m.startsWith('blitz') && m !== 'arte'), // playlists (P&B, Blitz) contam pelo modo base
    ...(unlockAllOn() ? {} : figOwnAll()) };
}
// 26/11 (marcos que faltavam): todas as armas (todo modelo de toda categoria aberto), todas as camuflagens (as que se ganham jogando
// ou comprando com ZP: progresso, desafio, conta e Loja; Elite, Apoiador, Pass, rankeada, prestigio, lendaria, meta e Mercado Negro
// ficam de fora porque nao dependem so de jogar), todas as skins de personagem da Loja e o Mercado Negro do dia (as 5 da vitrine na conta)
const FIG_CATS = ['pistol', 'smg', 'rifle', 'shotgun', 'sniper', 'lmg', 'special', 'melee']; // mesmas do Arsenal (ui.js CATS)
const FIG_CAMO_OUT = (c) => c.id === 'none' || c.elite || c.supporter || c.pass || c.rank != null || c.prestige || c.legend || c.meta || c.bm;
function figOwnAll() {
  const cats = FIG_CATS.filter(c => CATEGORY[c]);
  const gunsAll = cats.every(c => CATEGORY[c].bodies.every((id, i) => partUnlocked(c, i, id)));
  const camosAll = CAMOS.filter(c => !FIG_CAMO_OUT(c)).every(cm => cats.some(c => camoUnlocked(c, cm)));
  const owned = Array.isArray(rovexMe?.rrOwned) && rovexMe.rrOwned.length > 0;
  const skinsAll = owned && Object.keys(SHOP_ITEMS).filter(id => SHOP_ITEMS[id].kind === 'skin' && !eliteOnly(id)).every(id => (SHOP_ITEMS[id].give || []).every(shopOwned));
  return { gunsAll, camosAll, skinsAll }; // Limpa-Balcao saiu com o Mercado Negro fechado (26/11 noite)
}
function renderEndFigs() {
  const el = $('endFigs'); if (!el) return;
  try { figCheck(figCtx()); } catch { /* conta ainda carregando */ }
  const got = figMatchGot(); el.hidden = !got.length; if (!got.length) { el.innerHTML = ''; return; }
  el.innerHTML = `<small class="ef-t">${esc(t('figTitle'))}</small><b class="ef-n">+0</b><div class="ef-row"></div>`;
  const row = el.querySelector('.ef-row'), num = el.querySelector('.ef-n');
  got.forEach((g, i) => setTimeout(() => { if ($('theend').hidden) return; row.insertAdjacentHTML('beforeend', figCard(g.id, g.tier)); num.textContent = '+' + (i + 1); audio.play('ding', { ui: true, vol: 0.4, rate: 1 + i * 0.05, key: 'fig', max: 2 }); }, 700 + i * 380));
}

// resumo da sua partida (08/11): numeros do servidor (nocautes/quedas/assistencias/pontos) + o que o cliente contou (dano, cabeca, sequencia)
function renderEndMe(all) {
  const box = $('endMe'); if (!box) return;
  const me = all.find(p => p.id === G.myId), L = G.matchLog || {};
  if (!me || G.tutorial || G.range) { box.hidden = true; return; }
  const k = me.kills | 0, d = me.deaths | 0, pos = all.indexOf(me) + 1;
  const tiles = [
    ['ems_pos', `${pos}º`, t('ems_posOf', { n: all.length })],
    ['ems_k', k], ['ems_d', d], ['ems_a', me.assists | 0], ['ems_pts', Math.round(me.score || 0)],
    ['ems_kd', (d ? k / d : k).toFixed(2)],
    ['ems_dmg', Math.round(L.dmg || 0)], ['ems_taken', Math.round(L.taken || 0)],
    ['ems_hits', L.hits | 0], ['ems_head', L.heads | 0], ['ems_headk', L.headKills | 0], ['ems_best', L.best | 0],
  ];
  box.innerHTML = tiles.map(([key, v, sub]) => `<div class="em-t"><small>${t(key)}</small><b>${v}</b>${sub ? `<em>${sub}</em>` : ''}</div>`).join('');
  box.hidden = false;
}

// barra de XP enchendo do XP de antes da partida ate o de agora (vira o nivel no caminho)
function animateEndXp(from, to, gained) {
  const lvlOf = (xp) => { let n = 1; while (levelXp(n + 1) <= xp && n < MAX_LEVEL) n++; return n; };
  const t0 = performance.now(), dur = Math.min(2200, 600 + gained * 0.9);
  let shownLvl = lvlOf(from);
  const step = () => {
    if ($('theend').hidden) return;
    const k = Math.min(1, (performance.now() - t0) / dur), e = 1 - (1 - k) ** 3;
    const xp = from + (to - from) * e, lv = lvlOf(xp);
    const into = xp - levelXp(lv), need = Math.max(1, levelXp(lv + 1) - levelXp(lv));
    $('endBar').style.width = Math.min(100, into / need * 100).toFixed(1) + '%';
    $('endXpNum').textContent = '+' + Math.round(gained * e) + ' XP';
    const b = $('endLvl');
    b.textContent = lv;
    if (lv > shownLvl) { shownLvl = lv; b.classList.remove('up'); void b.offsetWidth; b.classList.add('up'); audio.play('levelup', { ui: true, vol: 0.6 }); }
    $('endLvlTxt').textContent = lv > lvlOf(from) ? t('endLvlUp', { n: lv }) : t('endLvl', { n: lv });
    if (k < 1) requestAnimationFrame(step);
  };
  step();
}

function onMsg(m) {
  if (m.t === 'snap') onSnap(m);
  else if (m.t === 'latr') { G.myPing = Math.round(performance.now() - m.c); PERF.pmax = Math.max(PERF.pmax || 0, G.myPing); } // ping do Tab (15/11: e o pior dos 10 s pro relatorio)
  else if (m.t === 'ev') { const a0 = performance.now(); onEvent(m); perfEv(m, performance.now() - a0); }
  else if (m.t === 'kicked') { // host tirou da sala ou ficou parado demais: volta pro menu com o aviso (sem reconectar)
    G.kickedWhy = m.why === 'afk' ? 'kickedAfk' : 'kickedHost';
    if (G.net) G.net.onclose = () => {};
    quitGame().then(() => { ui.go('mp'); $('mpErr').textContent = t(G.kickedWhy); });
  }
  else if (m.t === 'welcome') {
    G.myId = m.id; G.myTeam = m.team; G.mode = m.mode; G.duo = !!m.duo; G.bounce = !!m.bounce;
    if (m.map) setMap(m.map);
    sendLoadout();
    // partida ja rolando: pula o lobby
    if (m.phase === 'play' && G.state === 'lobby') beginMatch(true);
  } else if (m.t === 'lobby') {
    if (G.podStay) { G.podLobbyMsg = m; G.lobbyCfg = m.cfg; return; } // ainda no podio: aplica quando ele voltar
    // 04/11 (hotfix): no lobby nao chega snapshot, entao balao/sentinela da partida anterior ficavam parados no ceu
    if (G.blimpMeshes.length) { while (G.blimpMeshes.length) scene.remove(G.blimpMeshes.pop()); G.strikes?.clear(); }
    if (m.map) setMap(m.map);
    if (m.mode) { G.mode = m.mode; G.duo = !!m.duo; } // o host pode ter trocado o modo
    G.lobbyCfg = m.cfg; G.lobbyHost = m.host; G.lobbyHumans = m.players.filter(p => !p.bot).length; // horario do lobby (07/11); host e sala: Alterar partida (08/11)
    if (G.state === 'lobby') { lobby.render(m, G.myId); syncLobbyPick(m.duo ? 'duo' : m.bounce ? 'bounce' : m.mode); }
    duoLineup(m);
  }
}

// zoom de verdade da luneta (07/11, pedido dele: a Militar de 3,8x parecia 1x). A lente mostra a imagem INTEIRA do scopeCam
// dentro do circulo, entao o aumento depende do tamanho do circulo na tela: aumento = (fracao da tela que a lente ocupa /
// fov da luneta) / (1 / fov normal). Antes era so fov / zoom: com o olho mais longe da mira (regra de 07/11, camera fora da
// arma) a lente encolheu na tela e os 3,8x viraram ~1,4x. Mede a lente pela camera da arma a cada quadro.
const _lc = new THREE.Vector3(), _lt = new THREE.Vector3(), _lu = new THREE.Vector3();
function scopeFov(zoom) {
  const L = vm.gun?.userData?.scope?.lens, cam = vm.camera, r = L?.geometry?.parameters?.radius;
  if (!L || !cam || !r) return settings.fov / zoom;
  L.updateWorldMatrix(true, false); cam.updateMatrixWorld();
  L.getWorldPosition(_lc);
  _lu.set(0, 1, 0).applyQuaternion(cam.quaternion); // pra cima da tela
  const sc = _lt.setFromMatrixScale(L.matrixWorld).y || 1;
  _lt.copy(_lc).addScaledVector(_lu, r * sc);
  const a = _lc.project(cam).y, b = _lt.project(cam).y, frac = Math.abs(b - a); // raio em NDC = fracao da altura da tela (diametro / altura)
  if (!(frac > 0.01) || frac > 1.5) return settings.fov / zoom;
  return Math.max(1, Math.min(settings.fov, settings.fov * frac / zoom));
}

// lobby da Dupla (31/10): os dois da dupla no meio da tela, com o visual de cada um e a arma na mao, de frente
// pra camera (estilo lobby de battle royale). Ficam na cena do mapa, presos na frente da camera do lobby.
const lineup = { key: '', chars: [] };
// camada propria desenhada por cima do mapa (arvore e poste do mapa nao tampam a dupla)
const lineupScene = new THREE.Scene();
lineupScene.add(new THREE.HemisphereLight(0xffffff, 0x8a857c, 1.6));
{ const l = new THREE.DirectionalLight(0xffffff, 2.2); l.position.set(2, 3, 3); lineupScene.add(l); }
function duoLineup(m) {
  const me = m?.players?.find(p => p.id === G.myId);
  const mate = me && m.duo && me.team ? m.players.find(p => p.id !== G.myId && p.team === me.team) : null;
  const ids = m?.duo && me ? [G.myId, mate?.id || null] : [];
  const key = ids.join('|') + '|' + (mate ? JSON.stringify(lookOf(mate)) : '') + JSON.stringify(wornLook());
  if (key === lineup.key) return;
  lineup.key = key;
  for (const c of lineup.chars) lineupScene.remove(c.root);
  lineup.chars = [];
  if (!ids.length) return;
  const prim = PRIMARIES.includes(settings.primary) ? settings.primary : 'smg';
  const make = (name, look, wpn, lo) => {
    const c = new Character('red', name, look);
    try { c.setWeapon(wpn, lo); } catch { /* arsenal carregando */ }
    lineupScene.add(c.root); lineup.chars.push(c);
  };
  make(settings.name || rovexMe?.name || (rovexGuest() ? rovexGuestName() : t('youCap')), wornLook(), prim, G.loadouts?.[prim] || null);
  if (mate) make(mate.name, lookOf(mate), mate.bot ? 'rifle' : (G.remoteLo.get(mate.id) ? Object.keys(G.remoteLo.get(mate.id))[0] || 'smg' : 'smg'), mate.bot ? null : G.remoteLo.get(mate.id)?.[Object.keys(G.remoteLo.get(mate.id) || {})[0]] || null);
}
function lineupFrame(dt) {
  if (!lineup.chars.length) return;
  // tela pequena (celular deitado): os paineis do lobby ja ocupam tudo, a dupla so atrapalharia
  const show = G.state === 'lobby' && $('menu').hidden && innerWidth >= 900 && innerHeight >= 520;
  const f = camera.getWorldDirection(new THREE.Vector3()), r = new THREE.Vector3().crossVectors(f, camera.up).normalize();
  const n = lineup.chars.length;
  lineup.chars.forEach((c, i) => {
    c.root.visible = show;
    if (!show) return;
    // no centro da tela, a 9 m (cabem inteiros com o nome em cima), um de cada lado, virados de leve um pro outro
    // perto da camera e menor (na frente do cenario: arvore e poste do mapa nao tampam)
    const side = n === 1 ? 0 : (i === 0 ? -0.62 : 0.62);
    const at = camera.position.clone().addScaledVector(f, 5).addScaledVector(r, side);
    at.y -= 0.75; c.root.scale.setScalar(0.55);
    c.root.position.copy(at);
    c.root.rotation.y = Math.atan2(camera.position.x - at.x, camera.position.z - at.z) + Math.PI + (i === 0 ? -0.3 : 0.3);
    c.update(dt, { anim: 'idle', speed: 0, alive: true, t: G.t });
    const lz = c.gun?.userData.laser; if (lz) lz.beam.material.uniforms.uOn.value = 0; // sem feixe atravessando o lobby
  });
}

// avisa o servidor da classe e das pecas (os outros veem a sua arma montada)
function matchLoadouts() {
  const all = getLoadouts();
  for (const c of Object.keys(CATEGORY)) all[c] = unlockedLoadout(c, all[c], partUnlocked, camoUnlocked, CAMOS);
  return all;
}

// troca de arma/montagem na partida: o servidor guarda e aplica no renascimento; a arma na mao tambem so troca la
function applyLoadoutLater(quiet) {
  if (G.range || G.tutorial || !G.player?.alive) { G.loadouts = matchLoadouts(); sendLoadout(); if (vm.cosm) vm.freezeCosm(true); G.player?.rearm(); return; } // morto/treino: ja vale
  G.pendingLo = true; G.loNow = true; sendLoadout();
  if (!quiet) hud.message(t('loNextSpawn'), 2.2);
}
function sendLoadout() {
  if (!G.net) return;
  const los = {};
  for (const w of ['pistol', 'smg', 'rifle', 'shotgun', 'sniper', 'lmg', 'special', 'melee']) { const { saved, ...lo } = G.loadouts[w] || {}; los[w] = lo; } // a memoria por modelo nao vai pro servidor
  // skills passivas equipadas (so as que o nivel ja abriu); o jogador aplica as de mao, o servidor as de regra
  G.streaks = pickStreaks(settings.streaks); G.lethal = LETHALS.includes(settings.lethal) ? settings.lethal : 'frag'; G.tactical = TACTICALS.includes(settings.tactical) && unlockLevel() >= (NADES[settings.tactical].lvl || 0) ? settings.tactical : 'flash'; // aba Granadas (04/11)
    // escolhidas na aba Sequencias do Arsenal (02/11)
  G.skills = (settings.skills || []).filter(s => SKILLS[s] && unlockLevel() >= SKILLS[s].lvl).slice(0, SKILL_SLOTS);
  // equipamento de campo (um so; o nivel tem que ter liberado). O botao de toque mostra o icone dele.
  G.field = G.tutorial?.fieldOverride || (FIELD[settings.field] && unlockLevel() >= FIELD[settings.field].lvl ? settings.field : null); // treino: a Mola emprestada vale
  if (G.top) { G.skills = []; G.field = null; G.streaks = []; } // 27/11 b: Galinheiro sem skill, campo e sequencia (o servidor tambem zera)
  setFieldHud(G.field);
  G.net.send({ t: 'loadout', dt: myDivTag(), primary: settings.primary, los, lvl: progressInfo().level, ul: unlockLevel(), prest: progressInfo().prestige, tracer: settings.tracer, elite: !!rovexMe?.elite, rk: myTier(), skills: G.skills, field: G.field, bn: myBanner(), streaks: G.streaks, lethal: G.lethal, tactical: G.tactical, now: !!(G.range || G.tutorial) }); // now: campo de treino/tutorial trocam na hora; na partida vale no proximo renascimento
  if (G.tutorial?.fieldOverride) { const me = G.net.core?.players.get(G.myId); if (me) me.field = G.tutorial.fieldOverride; } // o servidor local checa o nivel; no treino passa
  G.net.send({ t: 'look', look: wornLook() }); // visual do boneco (os outros veem)
  G.net.send({ t: 'dev', v: devNow() });
  vm.setGloves?.(wornLook());
}

// ---------- marcacao (ping) do battle royale ----------
// mirando num inimigo marca ele; num item do chao marca o item; senao marca o lugar. Marcar de novo
// perto da sua marcacao apaga.
function makePing(p) {
  const o = p.eyePos(), d = aimDirG(new THREE.Vector3()).toArray(); // Galinheiro: marca onde o cursor aponta
  const hit = p.traceTargets(o, d, 150);
  let ping = null;
  if (hit.player) ping = { kind: 'enemy', pos: [...hit.player.pos], label: t('pg_enemy') };
  else {
    let best = null, bt = Math.min(hit.dist, 80);
    for (const [, kind, wpn, x, y, z, bp, , lbody] of G.brLoot || []) {
      const v = [x - o[0], y + 0.9 - o[1], z - o[2]], along = v[0] * d[0] + v[1] * d[1] + v[2] * d[2];
      if (along <= 0 || along > bt + 2) continue;
      const perp = Math.hypot(v[0] - d[0] * along, v[1] - d[1] * along, v[2] - d[2] * along);
      if (perp < 0.9 + along * 0.012 && (!best || along < best.along)) best = { along, pos: [x, y, z], label: kind === 'wpn' ? (bp ? t(bp) : lbody ? partName('body', lbody) : wName(wpn)) : t('pg_' + kind) };
    }
    ping = best ? { kind: 'item', pos: best.pos, label: best.label } : { kind: 'spot', pos: hit.point, label: '' };
  }
  const mine = G.pings.get(G.myId);
  if (mine && mine.t > G.t && Math.hypot(mine.pos[0] - ping.pos[0], mine.pos[2] - ping.pos[2]) < 2.5) { G.net?.send({ t: 'ping', off: true }); return; }
  G.net?.send({ t: 'ping', ...ping });
}

// ---------- iris ----------
const irisEl = $('iris');
// transicao pro ringue: a iris fecha no boneco e abre la dentro, com o sino
function ringCut() {
  iris(6, 380).then(() => { audio.play('ringbell', { ui: true, vol: 0.8 }); setTimeout(() => iris(150, 700), 220); });
}

function iris(to, dur = 650) {
  return new Promise(res => {
    const from = parseFloat(irisEl.dataset.r ?? '150');
    const t0 = performance.now();
    const step = () => {
      const k = Math.min(1, (performance.now() - t0) / dur);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const r = from + (to - from) * e;
      irisEl.dataset.r = r;
      irisEl.style.setProperty('--ir', r + 'vmax');
      if (k < 1) requestAnimationFrame(step); else res();
    };
    step();
  });
}

// ---------- sessoes ----------
let attract = null;
function startAttract() {
  if (G.net instanceof WorkerNet) G.net.close(); // 14/11: partida solo que acabou fecha o worker dela (nada de processo esquecido)
  attract = soloNet({ mode: 'ffa', map: natalOn() ? 'paodemel' : 'vila' /* 27/11 b (pedido dele): no Natal o fundo do menu e a Vila Pao de Mel */, bots: 8, difficulty: 0.9, lobby: false }, { endless: true }); // 08/11: a partida de fundo nao acaba; 14/11: bots do menu no worker
  attract.onmsg = onMsg;
  G.net = attract;
  setMap('vila');
}

const myBanner = () => (bannerOpen(settings.banner) ? settings.banner : BANNER_DEFAULT);
const freeChar = (c) => (c.dispose ? c.dispose() : disposeGun(c.gun)); // boneco saiu pra sempre: libera a placa (09/11)
function clearRemotes() {
  replay.reset(scene); document.body.classList.remove('replay');
  G.burnT = 0; audio.loop('burn', 0); // saiu queimando: o fogo nao segue tocando no menu
  for (const r of G.remotes.values()) { scene.remove(r.char.root); freeChar(r.char); }
  G.remotes.clear();
  vm.freezeCosm(false); // fora da partida: adesivo e contador seguem o Arsenal na hora
  for (const g of G.gunDrops.values()) { scene.remove(g); if (!g.userData.shared) disposeGun(g); } G.gunDrops.clear(); G.gunGoneEarly?.clear(); for (const t of DROP_TPL.values()) disposeGun(t); DROP_TPL.clear(); // moldes das armas largadas morrem com a partida
  for (const m of G.nadeMeshes.values()) scene.remove(m);
  G.nadeMeshes.clear();
  while (G.blimpMeshes.length) scene.remove(G.blimpMeshes.pop()); for (const w of G.wrecks || []) scene.remove(w.m); G.wrecks = [];
  G.strikes?.clear();
  if (G.heistView) { G.heistView.dispose(); G.heistView = null; }
  if (G.borView) { G.borView.dispose(); G.borView = null; }
  G.remoteLo.clear();
}

async function startGame(net, name, mpArgs = null) {
  audio.init();
  audio.play('iris', { vol: 0.6, ui: true });
  await iris(0, 600);
  clearRemotes();
  if (attract && attract !== net) attract.close?.(); // 14/11: o worker da partida de fundo fecha
  attract = null;
  G.loadouts = matchLoadouts();
  if (G.net && G.net !== net && G.net instanceof WorkerNet) G.net.close(); // partida solo anterior (jogar de novo): fecha o worker dela
  G.net = net;
  G.player = new Player(G);
  G.snap = null; G.me = null; G.matchXp = 0; G.myName = name; G.lobbyCfg = null; G.lobbyHost = null; matchVote.reset();
  net.onmsg = onMsg;
  net.onclose = () => reconnect(name, mpArgs);
  G.state = 'lobby';
  try { await net.connect(name); } catch (e) { G.state = 'menu'; await iris(150, 500); throw e; }
  // jogo rapido: o servidor escolheu a sala; reconectar volta pra ela pelo codigo
  if (mpArgs?.quick && net.room) Object.assign(mpArgs, { room: net.room, quick: false, join: true });
  $('menu').hidden = true;
  if (G.state === 'lobby') lobby.show();
  chat.enable(net instanceof WsNet, false); // chat da sala ja no lobby (10/11, pedido dele)
  lobbyPickMode = null;
  lobby.setRoom(mpArgs?.room || null, !!rovexMe);
  audio.music(true, menuTrack());
  iris(150, 800);
}

// Aquecimento: monta as armas que podem aparecer na mao (classe + faca; no gun game a escada toda) na cena
// da arma e compila os visuais durante o carregamento. Sem isso o celular compilava o shader da camo na
// 1a vez que a arma surgia (travada da faca no gun game).
// 10/11 (pedido dele: carregamento demorando e travando no Firefox): uma etapa por vez com respiro entre elas (a tela de
// carregamento continua animando), so as skins de quem esta na partida e teto de 8 s no total: passou, entra assim mesmo
const breathe = () => new Promise(r => setTimeout(r, 0));
// 27/11 b: Noite dos Borroes sem Arte-Final (Galinheiro/Rascunho): 3 variantes antigas de amostra (parada, animada e lendaria)
// cobrem os programas da camo parametrica das 122 (o resto muda so numero no uniform)
function boxWarmList() {
  if (G.mode !== 'borroes' || G.snap?.bor?.art) return [];
  const ids = Object.keys(BM_ALL), leg = ids.find(id => BM_ALL[id].rar === 'lendario');
  return [...new Set([ids[0], ids[2], leg].filter(Boolean))].map(id => [BM_ALL[id].wpn, boxLoadout(BM_ALL[id].wpn, id)]);
}
function warmGuns() { return Promise.race([warmGunsNow(), new Promise(r => setTimeout(r, 8000))]); }
async function warmGunsNow() {
  try {
    warmDeathFx(renderer, camera); // shaders das mortes lendarias (08/11). 19/11: no COMECO (no fim, o teto de 8 s deixava pra depois da partida abrir)
    const seen = new Set(); // escada com o mesmo modelo repetido: monta uma vez so
    const list = (G.mode === 'gungame' ? G.ladder.map(u => [u.wpn, { ...(G.loadouts[u.wpn] || {}), body: u.body }]).filter(([w, lo]) => { const k = w + ':' + lo.body + ':' + (lo.camo || ''); if (seen.has(k)) return false; seen.add(k); return true; })
      : [...new Set([...PRIMARIES, 'pistol', 'melee'])].map(w => [w, G.loadouts[w]]));
    for (const [w, lo] of boxWarmList()) list.push([w, lo]); // 27/11 b: variantes antigas da Caixa (camo parametrica) compilam aqui, nao ao abrir a Caixa
    const grp = new THREE.Group(); grp.position.set(0, 0, -1);
    for (const [w, lo] of list) { const gun = buildGun(w, lo); if (gun) grp.add(gun); }
    vm.scene.add(grp);
    await compileSafe(vm.scene, vm.camera);
    vm.scene.remove(grp); loadProgress(0.6, 0.72);
    await breathe();
    const cast = await warmCast(); loadProgress(0.72, 0.95); // 14/11: bonecos e armas dos bots/jogadores prontos antes de abrir (eram montados no meio da partida: 100-700 ms parado)
    // 03/11 (bateria de desempenho): a cena da partida tambem (mapa, bonecos e armas de quem ja esta na sala) + as
    // 8 skins animadas. Sem isso a 1a imagem compilava tudo junto: 0,5 s (contra todos) a 1 s (noite) de tela parada.
    // compileAsync usa a compilacao paralela do navegador (KHR_parallel_shader_compile): o carregamento nao trava
    const skins = new THREE.Group(), tiny = new THREE.BoxGeometry(0.01, 0.01, 0.01);
    const wornSkins = new Set([wornLook()?.skin, ...[...G.remotes.values()].map(r => lookOf(r)?.skin)]); // 09/11: celular so compila as skins em uso (sao 29 programas)
    for (const id of Object.keys(SKIN_CODE)) if (wornSkins.has(id)) skins.add(new THREE.Mesh(tiny, skinMat(id))); // 10/11: PC tambem so as em uso (eram 29 programas, o grosso da espera)
    skins.position.copy(camera.position); scene.add(skins);
    let fxWarmFrom = fx.list.length, warmSmoke = null; // efeitos disparados so pra compilar (saem no finally)
    const airs = [fx.blimpMesh('red'), fx.protBubble(), bomberMesh('red'), heliMesh('red'), ...[planeMesh, trainMesh, sentryMesh, beaconMesh].map(f => { try { return f('red'); } catch { return null; } }), ...[handMesh, ammoboxMesh, anvilMesh].map(f => { try { return f(); } catch { return null; } })].filter(Boolean); for (const a of airs) { a.position.copy(camera.position); scene.add(a); } // 08/11: a 1a chamada do dirigivel compilava na hora e travava o celular. 19/11 (medido: 1a chamada do Biplano travava 159 ms; Sentinela, Mao e Trem tambem): todas as sequencias entram aqui
    { const c = camera.position, d = camera.getWorldDirection(new THREE.Vector3()), o = c.clone().addScaledVector(d, 3), e = o.clone().addScaledVector(d, 20); // balas em lote (cada estilo), fumaca e bigorna: programas prontos antes do 1o tiro
      for (const st of ['chalk', 'plasma', 'fire', 'laser']) fx.bullet(o.toArray(), e.toArray(), st, 'rifle'); fx.puff(o.toArray(), 1, 0.2); fx.bb?.update(0.001); fx.pb?.update(0.001);
      // 19/11 (log do jogo dele: quique de granada 773 ms, flash 122 ms e +4 shaders no meio do Roubo ao Trem): TODO efeito dispara uma
      // vez aqui, compila junto com o mapa e sai antes da partida abrir
      fxWarmFrom = fx.list.length; const q = o.toArray(), tryFx = (f) => { try { f(); } catch { /* efeito que nao existe neste modo */ } };
      tryFx(() => fx.muzzle(o, d, 1)); /* 27/11 b: clarao do cano do Galinheiro */ tryFx(() => { const r = topRing(); r.position.copy(o); r.visible = true; airs.push(r); scene.add(r); }); /* e o anel do alvo */ tryFx(() => fx.explosion(q)); tryFx(() => fx.flashBang(q)); tryFx(() => fx.splat(q)); tryFx(() => fx.stars(q)); tryFx(() => fx.word('PÁ!', q, 1, 0.1)); for (const w of ['POP!', 'PLOC!', 'BLURP!']) tryFx(() => fx.word(w, q, 1, 0.1)); /* 27/11 b: palavras do headshot */ tryFx(() => fx.gooPool(q));
      tryFx(() => { warmSmoke = smokeCloud(q, 0.1); });
      tryFx(() => { const dw = deathWarmGroup(); dw.position.copy(o); airs.push(dw); scene.add(dw); }); // 26/11 noite: efeitos das mortes na cena da partida
      tryFx(() => { const bg = beamGroup(); if (bg.parent !== scene) scene.add(bg); bg.position.copy(o); bg.visible = true; }); // 27/11: feixe da Carga de Laser (fica na cena, escondido)
      tryFx(() => { const cw = comicWarmGroup(); cw.position.copy(o); airs.push(cw); scene.add(cw); }); // 27/11: texturas de quadrinho do mapa (o .glb pode chegar depois do aquecimento)
      for (const k of ['frag', 'smoke', 'flash', 'thermo', 'goo', 'tomahawk', 'rocket']) tryFx(() => { const n = fx.nadeMesh(k); if (n) { n.position.copy(o); airs.push(n); scene.add(n); } });
      if (G.snap?.dk != null) tryFx(() => world?.setNight?.(true)); } // 26/11 noite: clima dinamico vai anoitecer no meio: lampioes, halos e lua compilam aqui (o quadro seguinte volta pro horario certo)
    await breathe();
    // elenco na frente da camera: sobe pra placa e compila junto com o mapa (14/11: a 1a aparicao subia as malhas no meio da partida)
    if (cast) { cast.position.copy(camera.position).add(camera.getWorldDirection(new THREE.Vector3()).multiplyScalar(4)); scene.add(cast); }
    // 27/11 (teste de FPS: 3 programas '|night' no meio da partida): com o clima dinamico a noite chega durante a partida e o boneco
    // troca pro material noturno ali. Agora o elenco ja compila com ele aqui, e os materiais ficam guardados (WARM_KEEP.night)
    if (cast && G.snap?.dk != null) nightChar(cast.userData.nightAll = { root: cast }, true); // grupo inteiro: bonecos E armas soltas (a pintura da arma na mao tambem vira noturna)
    const bhHid = []; // pecas das armadilhas escondidas (jato apagado) que entram so pra compilar
    try {
      // 19/11: Pulo do Gato sem lobby (solo) criava armadilhas e chao no 1o quadro da partida (compilava ali): agora entram aqui
      if (G.M?.bh && (!G.bhTraps || G.bhTraps.M !== G.M)) { G.bhTraps?.dispose(); G.bhTraps = new BhTrapView(scene, G.M); G.bhTraps.M = G.M; G.bhFloor?.dispose(); G.bhFloor = new BhFloor(scene, G.M); }
      G.bhTraps?.root?.traverse(o => { if (!o.visible) { o.visible = true; bhHid.push(o); } }); // jato comeca apagado: o compile pula o invisivel
      uploadWorld(); // 09/11: mapa inteiro sobe pra placa aqui, nao na primeira vez que entra na tela
      await compileSafe(scene, camera); loadProgress(0.95, 1);
    } finally {
      scene.remove(skins); tiny.dispose(); for (const a of airs) scene.remove(a);
      for (const f of fx.list.splice(fxWarmFrom)) { scene.remove(f.obj); try { f.done?.(f.obj); } catch { /* */ } } // efeitos do aquecimento saem (o programa fica: keepPrograms)
      beamHide();
      if (warmSmoke) { scene.remove(warmSmoke.grp); WARM_KEEP.smoke = warmSmoke.mat; warmSmoke = null; } // 26/11 noite (teste de FPS): o material fica vivo; descartado, o programa saia e a 1a fumaca da partida recompilava
      for (const o of bhHid) o.visible = false;
      // o elenco SEMPRE sai da cena (mesmo com erro): fica so o compartilhado, ja na placa
      if (cast) { const keep = []; if (cast.userData.nightAll) { cast.traverse(o => { if (o.userData.dayMat) { keep.push(o.material); o.material = o.userData.dayMat; delete o.userData.dayMat; } }); cast.userData.nightAll = null; } // material noturno fica vivo (o programa nao sai)
        if (keep.length) { for (const m of WARM_KEEP.night || []) if (!keep.includes(m)) m.dispose(); WARM_KEEP.night = keep; }
        scene.remove(cast); for (const o of cast.userData.chars) freeChar(o); for (const g of cast.userData.guns) { const k = g.userData.dropKey; if (k && !DROP_TPL.has(k)) { cast.remove(g); DROP_TPL.set(k, g); } else disposeGun(g); } cast.clear(); } // 0.20.2: arma ja montada vira molde da arma largada
    }
  } catch (e) { console.warn('aquecimento das armas falhou', e); }
}

// 14/11 (desempenho medido no app real: travada de 705 ms quando bot nascia): o carregamento monta UMA VEZ cada boneco e cada
// modelo de arma que a partida vai usar e joga fora. O que fica e so o contorno de cada forma (cache do smoothGeo, compartilhado):
// quando o bot nasce de verdade, a montagem acha tudo pronto. So o que precisa: os bots desta partida (id fixo = visual fixo),
// os jogadores da sala e os modelos que bot pode sortear nas armas do modo. Fatias de ~12 ms com respiro (a tela continua animando)
async function warmCast() {
  try {
    let t0 = performance.now(); const tIni = t0, CAP = 2500; // teto: o que nao deu tempo monta na hora (como antes), o resto do carregamento nao atrasa
    const slice = async () => { if (performance.now() - t0 > 12) { await breathe(); t0 = performance.now(); } return performance.now() - tIni > CAP; };
    // visuais: os bots que podem entrar (bot1..bot18 cobre a sala cheia e as reposicoes) + quem ja esta na sala
    const looks = new Map();
    for (let i = 1; i <= 18; i++) { const L = botLook('bot' + i); looks.set(JSON.stringify(L), L); }
    for (const L0 of G.remoteLook.values()) { const L = lookShown(L0); if (L) looks.set(JSON.stringify(L), L); }
    const cast = new THREE.Group(); cast.userData.chars = []; cast.userData.guns = [];
    let i = 0; const spot = (o) => { o.position.set((i % 6) * 0.9 - 2.5, 0, -Math.floor(i / 6) * 0.9); i++; cast.add(o); };
    for (const L of looks.values()) { const c = new Character('red', '', L); cast.userData.chars.push(c); spot(c.root); if (await slice()) break; }
    // armas: modelos que bot sorteia (so das armas do modo) + as montagens dos jogadores da sala
    const pool = botBodyPool(), cats = G.mode === 'gungame' ? [] : Object.keys(pool); // gun game: a escada ja foi montada acima
    const builds = [];
    for (const los of G.remoteLo.values()) for (const [w, lo] of Object.entries(los || {})) if (lo) builds.push([w, lo]); // jogadores da sala primeiro (certeza de uso)
    for (const w of cats) { builds.push([w, null]); for (const body of pool[w]) builds.push([w, { body }]); }
    for (const x of boxWarmList()) builds.push(x); // 27/11 b: a mesma variante na mao dos outros
    const seen = new Set();
    for (const [w, lo] of builds) { const k = w + JSON.stringify(lo); if (seen.has(k)) continue; seen.add(k); try { const g = buildGun(w, lo); if (g) { if (!lo?.laser) g.userData.dropKey = dropKey(w, lo); cast.userData.guns.push(g); spot(g); } } catch { /* */ } if (await slice()) break; }
    if (G.loadTimes) G.loadTimes.elenco = Math.round(performance.now() - tIni);
    return cast;
  } catch (e) { console.warn('aquecimento do elenco falhou', e); return null; }
}

// 14/11 (medido no app: 802 ms de travada montando arma de outro jogador; o corte do pente e o contorno da 1a vez sao caros):
// no MENU, so nas sobras de tempo de cada quadro (requestIdleCallback), monta uma vez cada modelo que bot sorteia e a montagem de
// quem ja esteve na sala. Fica so o cache (contorno, corte do pente); o carregamento da partida acha pronto e nao bate no teto
let idleWarmDone = false;
function idleWarmGuns() {
  if (idleWarmDone) return; idleWarmDone = true;
  const pool = botBodyPool(), list = [];
  for (const w of Object.keys(pool)) for (const body of pool[w]) list.push([w, { body }]);
  const ric = window.requestIdleCallback || ((f) => setTimeout(() => f({ timeRemaining: () => 8 }), 50));
  const step = (dl) => {
    if (G.state !== 'menu') { ric(step, { timeout: 2000 }); return; } // 19/11 (perfil: montava arma DURANTE a partida, 4-5% da CPU): so no menu
    let forced = dl.didTimeout ? 1 : 0; // 19/11: sem sobra de quadro (menu desenhando sem parar) o navegador chama por tempo esgotado: monta 1 mesmo assim
    while (list.length && (dl.timeRemaining() > 6 || forced-- > 0)) { const [w, lo] = list.shift(); try { disposeGun(buildGun(w, lo)); } catch { /* */ } }
    if (list.length) ric(step, { timeout: 600 });
  };
  ric(step, { timeout: 4000 });
  idleWarmFx(); // 19/11: shaders em paralelo (antes esperavam todos os modelos de bot)
}
// 19/11 (pedido dele: compilar TODOS os shaders na tela inicial): ainda no menu, nas sobras de tempo, um de cada coisa que aparece
// na partida compila contra a LUZ e a NEVOA da cena do jogo (o programa depende delas): armas que voce equipou, skins de corpo,
// bolha de nascimento, mancha de tinta, sequencias, mortes lendarias. Com o keepPrograms o programa fica pra sessao toda e o
// carregamento da partida acha quase tudo pronto. So roda com o menu parado (G.state 'menu'); no carregamento espera
let fxWarmDone = false;
const WARM_KEEP = {}; // exemplares vivos (fora da cena) que seguram o numero do shader no three: ver idleWarmFx
async function idleWarmFx() {
  if (fxWarmDone || !renderer.compileAsync) return; fxWarmDone = true;
  const ric = window.requestIdleCallback || ((f) => setTimeout(f, 50));
  const calm = async () => { while (G.state !== 'menu') await new Promise(r => setTimeout(r, 700)); await new Promise(r => ric(r, { timeout: 3000 })); };
  const at = () => camera.position.clone().add(camera.getWorldDirection(new THREE.Vector3()).multiplyScalar(4));
  const run = async (objs, sc, cam) => { // compila o grupo com a luz/nevoa de 'sc' sem colocar nada na cena
    await calm(); const g = new THREE.Group(); for (const o of objs) if (o) g.add(o); g.position.copy(at());
    g.updateMatrixWorld(true); await compileSafe(g, cam, sc, 4000); return g;
  };
  try {
    await calm(); warmDeathFx(renderer, camera); // barato (3 shaders): primeiro
    const coarse = matchMedia?.('(pointer: coarse)').matches; // celular: so as skins em uso (cada uma e um programa)
    const tiny = new THREE.BoxGeometry(0.01, 0.01, 0.01), skinIds = coarse ? [wornLook()?.skin].filter(id => SKIN_CODE[id]) : Object.keys(SKIN_CODE);
    await run(skinIds.map(id => new THREE.Mesh(tiny, skinMat(id))), scene, camera); tiny.dispose();
    const splat = new THREE.Mesh(new THREE.PlaneGeometry(0.01, 0.01), new THREE.MeshBasicMaterial({ transparent: true, polygonOffset: true, polygonOffsetFactor: -3, depthWrite: false })); // mesmo programa da mancha de tinta (fx.splat)
    const mk = (f, a) => { try { return a === undefined ? f() : f(a); } catch { return null; } };
    await run([fx.protBubble(), splat, mk(fx.blimpMesh.bind(fx), 'red'), mk(bomberMesh, 'red'), mk(heliMesh, 'red'), mk(planeMesh, 'red'), mk(trainMesh, 'red'), mk(sentryMesh, 'red'), mk(beaconMesh, 'red'), mk(handMesh), mk(ammoboxMesh), mk(anvilMesh)], scene, camera);
    splat.geometry.dispose(); splat.material.dispose(); // o programa fica (keepPrograms)
    // Pulo do Gato: chao mortal (shader proprio com nevoa) e armadilhas (o jato comeca apagado: liga so pra compilar).
    // NAO descarta: o three apaga o numero do codigo do shader quando o ultimo material com ele e descartado, e o proximo
    // chao ganhava numero novo = compilava de novo em toda partida. Um exemplar vivo fora da cena segura o numero
    { const hold = WARM_KEEP.bh = new THREE.Group(); mk(() => new BhFloor(hold, getMap('telhados'))); mk(() => new BhTrapView(hold, getMap('telhados')));
      hold.traverse(o => { o.visible = true; }); await run([hold], scene, camera); }
    // armas que voce usa (com camo), na cena da arma na mao
    await calm(); const LO = mk(matchLoadouts) || {}, guns = [...new Set([...PRIMARIES, 'pistol', 'melee'])].map(w => mk(() => buildGun(w, LO[w])));
    const grp = await run(guns, vm.scene, vm.camera); for (const g of grp.children.slice()) disposeGun(g);

  } catch (e) { console.warn('aquecimento do menu falhou', e); }
}

// todo mundo pronto: intertitulo de carregamento e entra na partida
async function beginMatch(join) {
  if (G.state !== 'lobby') return;
  G.state = 'loading'; $('theend').hidden = true; // placar da partida anterior aberto no lobby
  if (ui.fromLobby?.()) { $('menu').hidden = true; ui.go('home'); sendLoadout(); } // comecou com o arsenal aberto: vai com o que montou
  lobby.hide();
  const lt0 = performance.now(), LT = G.loadTimes = {}; // tempo de cada etapa da carga (10/11: medir o que demora)
  await runLoading({ map: G.M.id, mode: G.duo ? 'duo' : G.bounce ? 'bounce' : G.hc || G.mode, join, range: !!G.range, tut: !!G.tutorial, min: G.tutorial ? 3400 : 1600 }); // 25/11: Campo de tiro e Tutorial com o carregamento proprio
  LT.cortina = Math.round(performance.now() - lt0);
  if (G.state !== 'loading') return;
  loadProgress(0.15, 0.45); await preloadMap(G.M.id); LT.mapa = Math.round(performance.now() - lt0); loadProgress(0.45, 0.6); // 06/11 (pedido dele): a partida so abre com o mapa do Blender no lugar (nada de caixa trocando na frente dele)
  await warmGuns(); LT.armas = Math.round(performance.now() - lt0);
  // 15/11: 1a foto de desbloqueio ainda no carregamento (cria o 2o contexto e compila os shaders dele); a do meio da partida sai leve
  try { unlockShot({ wpn: CATEGORY[settings.primary] ? settings.primary : 'smg' }); } catch { /* */ }
  loadProgress(1); hideLoading(); LT.total = Math.round(performance.now() - lt0);
  G.state = 'game'; PERF.matches++;
  funil('jogou');
  audio.music(true, matchTrack());
  G.plafts = 0; G.gadgetTold = null; G.gadgetShown = null; G.stimBoostT = 0; G.pings = new Map(); G.brDrops = []; G.matchLog = newMatchLog(); figMatchStart(); G.matchXp = 0; G.botXpWarned = false; if (weekend() && !G.tutorial) setTimeout(() => hud.message(t('wkndOn'), 3), 2500); setTimeout(() => { if (G.blitz && G.state === 'game') hud.message(t('blitzOn'), 3); }, 5000); G.countEnd = 0; G.spec = { i: 0, map: false };
  input.mode = G.mode; setFireButton(input); // botoes do modo (usar, inclinar, marcar) valem a partir desta partida
  // avisa o servidor que carregou: quando o ultimo avisar, sai a contagem pra todo mundo
  G.net?.send({ t: 'loaded' });
  // dicas de primeira vez (uma vez so cada): modo, equipamento e balas especiais da classe
  setTimeout(() => {
    if (G.mode === 'br') tip(G.bounce ? 'bounce' : 'br');
    if (G.duo) tip('duo');
    if (G.field) tip('field');
    if (Object.values(G.loadouts || {}).some(l => l?.ammo)) tip('ammo');
  }, 2500);
  document.body.classList.add('ingame');
  chat.enable(G.net instanceof WsNet, true);
  $('hud').hidden = false;
  input.enabled = true;
  document.body.classList.toggle('bombmode', G.mode === 'bomb');
  if (isTouch) { buildTouch(input, $('touch')); try { await document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }); G.fsWanted = true; await screen.orientation?.lock?.('landscape'); } catch { /* sem tela cheia */ } }
  else if (!SS) lockPointer(canvas); // sem gesto: a pausa pede o clique
  iris(150, 500);
}

// fim de partida: volta pro lobby da mesma sala
function backToLobby() {
  G.state = 'lobby';
  audio.music(true, menuTrack());
  G.paused = false;
  input.enabled = false;
  document.body.classList.remove('ingame', 'mode-br', 'is-dead', 'stim-rush'); if (!isTouch) document.body.classList.remove('touchmode'); /* 08/11: no celular o visual de toque fica (antes voltava pro layout de PC: cartaz espremido, banners cortados) */ G.stimFx = false; chat.enable(G.net instanceof WsNet, false); /* 10/11: o chat da sala continua no lobby */
  ui.closePauseFriends?.(); $('hud').hidden = true; $('pause').hidden = true; $('dead').hidden = true; $('theend').hidden = true; $('touch').hidden = true; document.body.classList.remove('game-smith'); setTouchBoard(false);
  if (document.pointerLockElement) document.exitPointerLock();
  clearRemotes();
  lobby.show();
  lobbyPickMode = null;
  syncLobbyPick(G.duo ? 'duo' : G.bounce ? 'bounce' : G.mode);
}

// Apresentacao do time (01/11): na contagem de inicio dos modos de equipe a camera passa pela frente de cada
// colega (do mais longe pro mais perto) numa curva so, sem parar em ninguem, e pousa exatamente na sua primeira
// pessoa. Todo mundo esta parado na contagem, entao os pontos da curva ficam firmes. Atirar/pular pula a cena.
const INTRO_MODES = ['tdm', 'escort', 'bomb', 'ctf', 'dom'];
const introQ = new THREE.Quaternion(), introE = new THREE.Euler(0, 0, 0, 'YXZ'), introM = new THREE.Matrix4();
const introP = new THREE.Vector3(), introUp = new THREE.Vector3(0, 1, 0);
// tomada com parede/telhado entre a camera e o time: sobe a camera ate ver (no maximo +12 m)
function clearShot(pos, at) {
  for (let up = 0; up <= 12; up += 2) {
    const o = [pos.x, pos.y + up, pos.z], d = [at.x - o[0], at.y - o[1], at.z - o[2]], L = Math.hypot(...d);
    if (raycast(G.M, o, d.map(v => v / L), L).dist >= L - 0.5) return new THREE.Vector3(o[0], o[1], o[2]);
  }
  return pos;
}
// voce na cena de inicio (01/11): o jogador local so tem a arma da primeira pessoa, entao nas tomadas do time
// aparecia um buraco no seu lugar. Boneco temporario com o seu visual e a sua arma, some no pouso.
let introMe = null, introMeKey = '';
function introMeSync(dt, p, show, pose = null) {
  if (!show) { if (introMe) introMe.root.visible = false; return; }
  const look = wornLook(), lo = p.lo?.(p.wpn) || null, key = (G.myTeam || '') + JSON.stringify(look);
  if (!introMe || introMeKey !== key) {
    if (introMe) scene.remove(introMe.root);
    introMe = new Character(G.myTeam || 'red', '', look); introMe.tag.visible = false; introMe.wpnKey = '';
    scene.add(introMe.root); introMeKey = key;
  }
  const wk = p.wpn + JSON.stringify(lo);
  if (introMe.wpnKey !== wk) { try { introMe.setWeapon(p.wpn, lo); } catch { /* arma ainda carregando */ } introMe.wpnKey = wk; }
  introMe.root.visible = true;
  introMe.root.position.set(p.pos[0], p.pos[1], p.pos[2]);
  introMe.root.rotation.y = pose ? pose.yaw : p.yaw;
  introMe.update(dt, { anim: pose?.anim || 'idle', pitch: p.pitch, alive: true, speed: pose?.speed || 0, t: G.t, steer: pose?.steer, aimOff: pose?.aimOff });
}
function introCam(dt, p, inp) {
  const I = G.intro;
  if (G.state !== 'game' || inp.firePressed || inp.jumpPressed || performance.now() > G.countEnd + 300) { G.intro = null; document.body.classList.remove('intro-cam'); return; }
  if (!p.alive) return; // nasce um instante depois da contagem comecar: o relogio da cena so anda com voce em pe
  I.t += dt;
  if (I.t >= I.dur) { G.intro = null; document.body.classList.remove('intro-cam'); return; }
  // 3 tomadas numa curva so (pedido dele 01/11: nada de pular de colega em colega): plano aberto alto do mapa
  // atras da base, desce pra um angulo de frente pro time inteiro (o time nasce junto) e pousa na sua primeira pessoa
  const team = [...G.remotes.values()].filter(r => r.alive && r.pos && !G.isEnemy(r));
  const all = [p.pos, ...team.map(r => r.pos)];
  const cx = all.reduce((a, q) => a + q[0], 0) / all.length, cz = all.reduce((a, q) => a + q[2], 0) / all.length;
  const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
  const center = new THREE.Vector3(cx, p.pos[1] + 1.1, cz);
  const spread = Math.max(4, ...all.map(q => Math.hypot(q[0] - cx, q[2] - cz)));
  const shot = (pos, at) => ({ pos, at });
  // 1) plano do mapa: alto e longe, atras e de lado do time, olhando por cima dele pro campo
  const first = shot(clearShot(new THREE.Vector3(cx - fx * 20 + fz * 14, p.pos[1] + 13, cz - fz * 20 - fx * 14), center), new THREE.Vector3(cx + fx * 24, p.pos[1] + 2, cz + fz * 24));
  // 2) o time inteiro de frente, um pouco de cima, na distancia que cabe todo mundo
  const tk = Math.min(6.5, Math.max(4.5, spread * 1.2 + 2.5));
  const teamShot = shot(clearShot(new THREE.Vector3(cx + fx * tk - fz * 3, p.pos[1] + 1.9, cz + fz * tk + fx * 3), center), center);
  // travelling curto de lado, ainda de frente pro time (o time fica mais tempo na tela)
  const teamShot2 = shot(clearShot(new THREE.Vector3(cx + fx * (tk - 1) + fz * 3, p.pos[1] + 1.7, cz + fz * (tk - 1) - fx * 3), center), center);
  // 3) atras do seu ombro, ja quase na sua altura (prepara o pouso sem girar de uma vez)
  const eye = new THREE.Vector3(p.pos[0], p.pos[1] + p.eye, p.pos[2]);
  const over = shot(new THREE.Vector3(p.pos[0] - fx * 2.4 + fz * 0.8, p.pos[1] + p.eye + 0.6, p.pos[2] - fz * 2.4 - fx * 0.8), new THREE.Vector3(p.pos[0] + fx * 12, p.pos[1] + p.eye, p.pos[2] + fz * 12));
  const look = new THREE.Vector3(-Math.sin(p.yaw) * Math.cos(p.pitch), Math.sin(p.pitch), -Math.cos(p.yaw) * Math.cos(p.pitch));
  const last = { pos: eye, at: eye.clone().addScaledVector(look, 12) };
  const pts = [first, teamShot, teamShot2, over, last];
  // tempo: anda devagar no comeco e desacelera no pouso (sem parada no meio)
  const k = I.t / I.dur, e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
  // tempo de cada trecho: chega no time em 40% da cena, fica nele, e pousa (o ultimo trecho e curto)
  const TK = [0, 0.28, 0.58, 0.86, 1], n = pts.length - 1;
  let i = 0; while (i < n - 1 && e > TK[i + 1]) i++;
  const u = Math.min(1, Math.max(0, (e - TK[i]) / (TK[i + 1] - TK[i])));
  // Catmull-Rom na posicao E no ponto olhado: a camera nunca para nem gira aos trancos entre as tomadas
  const cr = (key, out) => {
    const P = (j) => pts[Math.max(0, Math.min(n, j))][key];
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2), u2 = u * u, u3 = u2 * u;
    return out.set(0, 0, 0).addScaledVector(p0, -0.5 * u3 + u2 - 0.5 * u).addScaledVector(p1, 1.5 * u3 - 2.5 * u2 + 1)
      .addScaledVector(p2, -1.5 * u3 + 2 * u2 + 0.5 * u).addScaledVector(p3, 0.5 * u3 - 0.5 * u2);
  };
  camera.position.copy(cr('pos', introP));
  camera.up.set(0, 1, 0); camera.lookAt(cr('at', tmpV));
  // pouso exato na sua mira (o ultimo trecho termina olhando pro mesmo lugar, isso so tira qualquer sobra)
  if (k > 0.97) { introE.set(p.pitch, p.yaw, 0); introQ.setFromEuler(introE); camera.quaternion.slerp(introQ, (k - 0.97) / 0.03); }
  camera.fov = settings.fov; camera.updateProjectionMatrix();
  vmPass.enabled = k > 0.9; // a arma entra so no pouso
  introMeSync(dt, p, k <= 0.9); // o seu boneco nas tomadas; no pouso a camera entra nele e ele some
  document.body.classList.toggle('intro-cam', k < 0.9); // cena de cinema: o HUD some (menos a contagem)
}

// conexao caiu: tenta voltar pra mesma sala algumas vezes antes de desistir
async function reconnect(name, mpArgs) {
  if (G.state !== 'game' || !mpArgs) return;
  for (let i = 1; i <= 6; i++) {
    hud.message(t('reconnecting', { n: i }), 2);
    await new Promise(r => setTimeout(r, 1500));
    if (G.state !== 'game') return;
    const net = new WsNet(mpArgs);
    try {
      await net.connect(name);
      clearRemotes();
      G.net = net; net.onmsg = onMsg; net.onclose = () => reconnect(name, mpArgs);
      hud.message(t('reconnected'), 2);
      return;
    } catch { /* tenta de novo */ }
  }
  quitGame();
  setTimeout(() => alert(t('connLost')), 50);
}

async function quitGame() {
  if (SS) { G.net?.close(); return; } // tela dividida: sair encerra a sessao de todo mundo (a pagina de cima volta pra escolha)
  G.flashT = 0; G.hurtFlash = 0; G.endInfo = null; stopPodium();
  await iris(0, 450);
  const fromRange = G.range; if (fromRange) { G.range.dispose(); G.range = null; if (fromRange.primary !== undefined && settings.primary !== fromRange.primary) { settings.primary = fromRange.primary; saveSettings(); } }
  if (G.tutorial) { if (G.tutorial.finished) try { localStorage.setItem('rr_tutorial_done', '1'); } catch { /* */ } G.tutorial.dispose(); G.tutorial = null; }
  G.state = 'menu';
  G.paused = false;
  const n = G.net; G.net = null;
  n && n.close();
  G.player = null; G.myId = null; G.me = null;
  clearRemotes();
  document.body.classList.remove('ingame', 'mode-br', 'is-dead', 'stim-rush'); if (!isTouch) document.body.classList.remove('touchmode'); /* 08/11: no celular o visual de toque fica (antes voltava pro layout de PC: cartaz espremido, banners cortados) */ G.stimFx = false; chat.enable(false);
  ui.closePauseFriends?.(); $('hud').hidden = true; $('pause').hidden = true; $('dead').hidden = true; $('theend').hidden = true; $('touch').hidden = true; document.body.classList.remove('game-smith'); setTouchBoard(false);
  lobby.hide(); hideLoading();
  $('menu').hidden = false;
  input.enabled = false;
  if (document.pointerLockElement) document.exitPointerLock();
  // 03/11 (hotfix, pedido dele): voltar da partida NAO sai da tela cheia (no celular voltava com as barras do navegador)
  audio.music(true, menuTrack());
  startAttract();
  if (fromRange) ui.go('arsenal', false, fromRange.cat); else ui.go('home'); // campo de treino volta pro Arsenal (o que estava bloqueado continua)
  iris(150, 700);
}

// lobby: escolher a principal antes de comecar (nao existe na escada de armas nem no infectado)
let lobbyPickMode = null;
function syncLobbyPick(mode) {
  // escada de armas e infectado: a arma vem do jogo, ninguem escolhe
  const off = mode === 'gungame' || mode === 'infect' || mode === 'bhop'; // 19/11 (pedido dele): Pulo do Gato e so a faca, sem Arsenal
  $('lbPick').hidden = off;
  if (off || lobbyPickMode === mode) return;
  lobbyPickMode = mode;
  renderLobbyPick();
}
function openLobbySmith() {
  audio.play('ui_click', { ui: true });
  $('lobby').hidden = true; $('menu').hidden = false;
  ui.go('arsenal', 'lobby', PRIMARIES.includes(settings.primary) ? settings.primary : PRIMARIES[0]);
}
// skills e desafios da sala (02/11, pedido dele): mesma tela do menu, por cima do lobby; voltar devolve pra sala
function openLobbyScreen(name) {
  audio.play('ui_click', { ui: true });
  $('lobby').hidden = true; $('menu').hidden = false;
  ui.go(name, 'lobby');
}
function closeLobbySmith(ready) {
  if ($('menu').hidden) return;
  tipClose(); // dica da tela de cima (skills) nao fica em cima da sala
  $('menu').hidden = true; ui.go('home');
  if (G.state === 'game') { // aberto da pausa: a arma montada vale no PROXIMO renascimento (pedido dele 03/11) e volta pro tiroteio
    applyLoadoutLater();
    $('hud').hidden = false; document.body.classList.remove('game-smith');
    if (ready) setPaused(false); else { $('pause').hidden = false; renderPausePick(); } // Esc/voltar: cai na pausa (Esc nao destrava o mouse)
    return;
  }
  sendLoadout(); renderLobbyPick();
  if (G.state !== 'lobby') return; // a partida ja comecou
  $('lobby').hidden = false;
  if (ready && !lobby.isHost && !lobby.ready) $('lbReady').click();
}
function renderLobbyPick() {
  const list = PRIMARIES;
  if (!list.includes(settings.primary)) { settings.primary = list[0]; saveSettings(); sendLoadout(); }
  $('lbSmith').onclick = openLobbySmith;
  $('lbSkills').onclick = () => openLobbyScreen('skills');
  $('lbCh').onclick = () => openLobbyScreen('challenges');
  // nome proprio do modelo montado em cada principal
  $('lbPickList').innerHTML = list.map(w => `<button role="radio" aria-checked="${settings.primary === w}" data-w="${w}"><img alt="" data-shot="${w}"><span>${G.loadouts[w]?.body ? partName('body', G.loadouts[w].body) : wName(w)}</span></button>`).join('');
  fillShots($('lbPickList')); // 19/11: fotos das armas pela fila sem trava (antes: 7 armas montadas e compiladas na hora, partida rodando atras)
  $('lbPickList').querySelectorAll('button').forEach(b => b.onclick = () => {
    settings.primary = b.dataset.w; saveSettings(); sendLoadout();
    audio.play('pickup', { ui: true, vol: 0.5 });
    $('lbPickList').querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', x === b));
  });
}

// pausa: escolher a principal (troca na hora) ou abrir o Arsenal inteiro por cima da partida
function openGameSmith() {
  audio.play('ui_click', { ui: true });
  $('pause').hidden = true; $('hud').hidden = true; $('menu').hidden = false;
  document.body.classList.add('game-smith'); // esconde os botoes de toque e a tela de derrubado enquanto monta
  ui.go('arsenal', 'game', PRIMARIES.includes(settings.primary) ? settings.primary : PRIMARIES[0]);
}
function renderPausePick() {
  // escada de armas nao escolhe; infectado (vermelho) so tem a lamina; sobrevivente nao pega sniper
  const off = G.mode === 'gungame' || G.mode === 'infect' || !!EV(G.snap?.mut)?.kit; // evento com armas fixas tambem
  $('pausePick').hidden = off || G.mode === 'br'; // battle royale: a principal vem do chao, mas as pecas valem
  $('pauseSmith').hidden = off || !!G.tutorial || !!G.range;
  $('rangePick').hidden = !G.range; $('rangeBack').hidden = !G.range; $('quit').hidden = !!G.range;
  if (G.range) { $('pausePick').hidden = true; renderRangePick(); return; }
  $('pauseSmith').onclick = openGameSmith;
  if (off) return;
  const list = PRIMARIES;
  $('pkList').innerHTML = list.map(w => `<button role="radio" aria-checked="${settings.primary === w}" data-w="${w}"><img alt="" data-shot="${w}"><span>${G.loadouts[w]?.body ? partName('body', G.loadouts[w].body) : wName(w)}</span></button>`).join('');
  fillShots($('pkList')); // 19/11: fotos das armas pela fila sem trava (antes: 7 armas montadas e compiladas na hora, partida rodando atras)
  $('pkList').querySelectorAll('button').forEach(b => b.onclick = () => {
    settings.primary = b.dataset.w; saveSettings(); applyLoadoutLater(true);
    audio.play('pickup', { ui: true, vol: 0.5 });
    hud.message(t('nextSpawn', { w: G.loadouts[b.dataset.w]?.body ? partName('body', G.loadouts[b.dataset.w].body) : wName(b.dataset.w) }), 2);
    renderPausePick();
  });
}

// inimigo na mira: o mais perto dentro de um cone do tamanho do corpo, sem parede na frente; o nome fica mais 0,4 s depois que a mira sai
const _aimF = new THREE.Vector3(), _aimT = new THREE.Vector3();
function aimedEnemy() {
  if (G.state !== 'game' || !G.player?.alive) return null;
  aimDirG(_aimF); const _aimO = G.top && G.topView ? new THREE.Vector3(...G.player.eyePos()) : camera.position; // Galinheiro: a mira sai do boneco
  let best = null, bd = 1e9;
  for (const r of G.remotes.values()) {
    if (!r.alive || !r.pos || !G.isEnemy(r)) continue;
    _aimT.set(r.pos[0], r.pos[1] + 1.05, r.pos[2]).sub(_aimO);
    const d = _aimT.length(); if (d > 120 || d >= bd || _aimT.dot(_aimF) <= 0) continue;
    if (_aimT.cross(_aimF).length() / 1 > Math.max(0.55, d * 0.012)) continue; // distancia da linha da mira ate o corpo, com folga pequena de longe
    best = r; bd = d;
  }
  if (best && !hasLOS(G.M, _aimO.toArray(), [best.pos[0], best.pos[1] + 1.05, best.pos[2]])) best = null;
  if (best) { G.aimFoe = best; G.aimFoeT = G.t + 0.4; }
  return (G.aimFoeT || 0) > G.t && G.aimFoe?.alive ? G.aimFoe : null;
}
// 25/11 (pedido dele): inimigo na linha do gancho (o mais perto, com visao); o = olho, d = direcao da mira (unitaria)
G.hookFoe = (o, d, range) => {
  if (G.state !== 'game') return null;
  let best = null, bd = 1e9, bid = null;
  for (const [id, r] of G.remotes) {
    if (!r.alive || !r.pos || !G.isEnemy(r)) continue;
    const cx = r.pos[0] - o[0], cy = r.pos[1] + 1.05 - o[1], cz = r.pos[2] - o[2], k = cx * d[0] + cy * d[1] + cz * d[2];
    if (k <= 0 || k > range || k >= bd) continue;
    if (Math.hypot(cx - d[0] * k, cy - d[1] * k, cz - d[2] * k) > Math.max(0.7, k * 0.03)) continue; // fora da linha da mira
    best = r; bd = k; bid = id;
  }
  if (!best) return null;
  const p = [best.pos[0], best.pos[1] + 1.05, best.pos[2]];
  return hasLOS(G.M, o, p) ? { id: bid, p, dist: Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]) } : null;
};
function setPaused(p) {
  if (p && G.endInfo) return; // acabou a partida: sem menu de pausa por cima do podio
  if (G.state !== 'game') return;
  G.paused = p;
  if (p) renderPausePick();
  $('pauseHud').hidden = !isTouch;
  $('pauseMatch').hidden = !matchVote.canEdit();
  // trocar de time (02/11): so em modo de time escolhivel e com sala de verdade (o servidor confere vaga e espera de 6 min)
  $('pauseTeam').hidden = !(MODES[G.mode]?.teams && !G.duo && !['infect', 'bomb', 'br'].includes(G.mode) && !G.tutorial && !G.range && !SS);
  $('pause').hidden = !p;
  input.enabled = !p;
  if (p) { input.keys.clear(); input.mouse.fire = input.mouse.ads = false; input.touch.fire = false; }
  if (!p && !isTouch && !SS) lockPointer(canvas);
}
document.addEventListener('pointerlockchange', () => {
  if (G.state === 'game' && !isTouch && !document.pointerLockElement && !G.paused && $('theend').hidden && !chat.isOpen && !G.endInfo) setPaused(true); // G.endInfo: partida acabou (camera final e podio soltam o mouse sem pausar)
});
// celular: tocar no placar de cima abre o Tab; tocar fora dele fecha (dentro dele rola a lista)
function setTouchBoard(on) { input.touchBoard = on; document.body.classList.toggle('board-open', on); }
document.addEventListener('pointerdown', (e) => {
  if (G.state !== 'game' || e.pointerType === 'mouse') { if (input.touchBoard) setTouchBoard(false); return; }
  if (G.paused) return;
  const inR = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
  if (input.touchBoard) { if (!inR($('board'))) setTouchBoard(false); e.stopPropagation(); return; } // nao vira tiro nem giro de camera
  // selo do equipamento: fica embaixo da camada de toque, entao o toque nele e lido aqui (antes nunca chegava)
  if (!$('fieldHud').hidden && inR($('fhBadge'))) { input.edges.add('FIELD'); e.stopPropagation(); return; }
  if (inR($('scorePlaque'))) { setTouchBoard(true); e.stopPropagation(); }
}, true);
$('resume').onclick = () => { audio.play('ui_click', { ui: true }); setPaused(false); };
$('quit').onclick = () => { audio.play('ui_back', { ui: true }); quitGame(); };
initPocket(() => settings, () => { if (G.state === 'game') hud.message(t('boostOn'), 2.4); });
$('pauseFriends').onclick = () => { audio.play('ui_click', { ui: true }); ui.openPauseFriends({ room: G.net?.ws && G.net.room ? G.net.room : null, leave: () => quitGame() }); }; // Amigos na pausa (16/11)
$('goPocket').onclick = openPocket; $('pausePocket').onclick = openPocket; $('lbPocket').onclick = openPocket;
$('pauseSettings').onclick = () => { $('pause').hidden = true; $('menu').hidden = false; ui.go('settings', true); };

// ---------- dica leve na tela (01/11, pedido dele, estilo COD) ----------
// borda na frente = escalar (o recarregar fica no aviso de municao do hud). Mostra o botao do aparelho em uso (teclado, controle, toque).
let hintEl = null, hintKey = '', hintT = 0;
function ctxHint(dt, p) {
  hintT -= dt; if (hintT > 0) return; hintT = 0.12;
  let k = null;
  if (G.state === 'game' && p.alive && !G.paused && !G.intro && !replay.on && !p.mantle) {
    // municao: o aviso embaixo da mira (hud.ammoAlert) ja cuida; aqui so a escalada
    if (p.onGround && !p.crouch && !(p.slideT > 0) && !G.mySeat && p.mantleSpot?.()) k = 'climb';
  }
  const dev = pad.active ? 1 : isTouch ? 2 : 0, key = k ? k + dev : '';
  if (key === hintKey) return;
  hintKey = key;
  if (!hintEl) { hintEl = document.createElement('div'); hintEl.className = 'ctx-hint'; hintEl.setAttribute('aria-live', 'polite'); $('hud').appendChild(hintEl); }
  hintEl.hidden = !k;
  if (!k) return;
  hintEl.innerHTML = `<kbd>${keyLabel('jump', dev)}</kbd><span>${t('hintClimb')}</span>`;
}

// ---------- campo de treino ----------
// qualquer modelo, ate o bloqueado: o seu modelo vai com a sua montagem; os outros com o padrao do corpo (so nesta partida)
function rangeLoadout(cat, body) {
  if (cat === 'melee') return { body, camo: null };
  return { body, scope: cat === 'sniper' ? nativePart(body, 'scope') : freeScope(cat, body), charger: nativePart(body, 'charger'), handle: null, paint: null, accent: null, camo: null, m1: 1 };
}
function rangeEquip(cat, body) {
  const P = G.player; if (!G.range || !CATEGORY[cat]) return;
  G.range.cat = cat; G.range.body = body;
  const mine = matchLoadouts()[cat]; // a SUA montagem (pecas, camo, pintura, bocal) quando e o mesmo modelo
  G.loadouts[cat] = mine?.body === body ? { ...mine } : { ...rangeLoadout(cat, body), ...(getLoadouts()[cat]?.saved?.[body] || {}) }; // outro modelo: o que voce montou nele antes (memoria por modelo)
  if (PRIMARIES.includes(cat)) settings.primary = cat; // so na memoria; o salvo volta na saida
  sendLoadout();
  if (!P) return;
  P.rearm();
  if (P.owned.includes(cat)) { const st = P.stats(cat); P.ammo[cat] = { ...(P.ammo[cat] || {}), mag: st.mag, reserve: 999 }; P.equip(cat, true); }
}
let rangeCat = null;
function renderRangePick() {
  const R = G.range; if (!R) return;
  const cats = ['pistol', ...PRIMARIES, 'melee'].filter((c, i, a) => CATEGORY[c] && a.indexOf(c) === i);
  rangeCat = cats.includes(rangeCat) ? rangeCat : R.cat;
  $('rgTabs').innerHTML = cats.map(c => `<button role="tab" aria-selected="${c === rangeCat}" data-c="${c}">${t('cat_' + c)}</button>`).join('');
  $('rgTabs').querySelectorAll('button').forEach(b => b.onclick = () => { rangeCat = b.dataset.c; audio.play('ui_click', { ui: true }); renderRangePick(); });
  const bodies = CATEGORY[rangeCat].bodies;
  $('rgList').innerHTML = bodies.map(id => `<button role="radio" aria-checked="${R.cat === rangeCat && R.body === id}" data-b="${id}"><span>${partName('body', id)}</span></button>`).join('');
  $('rgList').querySelectorAll('button').forEach(b => b.onclick = () => {
    rangeEquip(rangeCat, b.dataset.b); audio.play('pickup', { ui: true, vol: 0.5 });
    hud.message(t('swapNow', { w: partName('body', b.dataset.b) }), 1.6);
    setPaused(false);
  });
}
function startRange(cat, body) {
  if (!CATEGORY[cat]) return;
  G.range = new Range(G, cat, body); G.range.scene = scene; // placas de distancia do estande vao na cena
  G.range.primary = settings.primary; // devolve a principal salva na saida
  rangeCat = cat;
  $('menu').hidden = true;
  const rangeNet = new LocalNet({ mode: 'ffa', map: 'estande', bots: 0, lobby: false, limit: 9999, time: 3600 }); // 14/11 (pedido dele): estande proprio, nao mais a Vila
  rangeNet.core.noDrops = true; // campo de treino: alvo nao larga arma (19/11: estava dentro do comentario da linha de cima e nao rodava)
  startGame(rangeNet, settings.name || (rovexGuest() ? rovexGuestName() : t('youCap'))).catch(() => { G.range?.dispose(); G.range = null; });
}
$('rangeBack').onclick = () => { audio.play('ui_back', { ui: true }); quitGame(); };

// ---------- menus ----------
const ui = initMenus({
  settings, saveSettings,
  // treino guiado na Vila: partida solo sem lobby, sem bots (os bonecos entram no passo de tiro)
  onTutorial: () => {
    try { localStorage.setItem('rr_tutorial_seen', '1'); } catch { /* */ } // primeira vez so abre sozinho uma vez
    G.tutorial = new Tutorial(G, { setHud: (m) => { settings.hudMode = m; saveSettings(); }, quit: () => quitGame(), reward: tutorialReward, setPing: (on) => { if (input.pingBtn) input.pingBtn.hidden = !on; }, setField: (f) => {
      const me = G.net?.core?.players.get(G.myId); if (me) me.field = f;
      if (G.tutorial) G.tutorial.fieldOverride = f;
      G.field = f; G.fieldK = 1; if (me) me.fieldCharge = 1; // treino: a Mola emprestada ja vem cheia
      setFieldHud(f);
    } });
    const tutNet = new LocalNet({ mode: 'ffa', map: 'vila', bots: 0, lobby: false, limit: 500, time: 1800 }); tutNet.core.noDrops = true;
    startGame(tutNet, settings.name || (rovexGuest() ? rovexGuestName() : t('youCap'))).catch(() => { G.tutorial?.dispose(); G.tutorial = null; });
  },
  onRange: (cat, body) => startRange(cat, body),
  bindsChanged: () => { input.kbMap = null; input.padMap = null; },
  onSolo: ({ mode, map, bots, difficulty, limit, time }) => startGame(soloNet({ mode, map, bots, difficulty, limit, time }), settings.name || (rovexGuest() ? rovexGuestName() : t('youCap'))),
  onMp: (args) => startGame(new WsNet(args), args.name, args),
  onLook: (look, team) => setLookPreview(look, team),
  previewDeath: (on) => { G.lookDeath = !!on; },
  previewDance: (id) => { if (id === G.lookDance?.id) return; G.lookDance = id ? { id, t: 0 } : null; lookFx?.clear(); if (id) audio.dance(id); else audio.danceStop(); },
  // vitrine: o feixe do laser e' curto (o de 12 m da partida cruzava a tela inteira); so mostra a cor saindo do cano
  // adesivos: editar ao vivo na arma da vitrine (ui.js chama)
  stkEdit: (ed) => { stkEdit = ed; if (!ed) stkDrag = false; },
  smithStickers: (list) => applyStickers(smithHolder.children[0], list),
  smithNudge: (st, dz, dy) => smithHolder.children[0] ? nudgeOnGun(smithHolder.children[0], st, dz, dy) : null,
  // 14/11 (pedido dele: no Trombone clicar no adesivo nao fazia nada): o centro da caixa da arma inteira (com feixe do laser e vaos) caia
  // fora da malha e o raio errava. Centro so das pecas de verdade e, se errar, procura em espiral em volta ate achar a arma
  smithCenterPick: () => smithCenterPick(),
  retPreview: (cv) => retPreview(cv),
  smithHide: (on) => { smithHolder.visible = !on; }, // 25/11: Granadas/Sequencias escondem a arma do palco
  onSmith: (gun, cat, charm, extra, key) => { const smithId = (G.smithN = (G.smithN || 0) + 1), fade = !!gun && key !== G.smithKey, t0 = fade ? performance.now() : -1e9; G.smithKey = key; if (fade) smithVeil(true); /* 19/11 (pedido dele): a antiga some num veu da cor do palco, loader no meio, e a nova aparece quando o shader fica pronto */ if (fade) setTimeout(() => { if (smithId !== G.smithN || G.smithShown === smithId) return; /* 22/11 (bug dele: a arma aparecia 1 instante e sumia): os dois timers caem no mesmo ms; se a nova ja entrou, nao apaga ela */ for (const o of smithHolder.children) disposeGun(o); smithHolder.clear(); }, SMITH_FADE); /* a antiga sai da memoria ja no escuro, sem esperar a nova */ const swap = () => { if (smithId !== G.smithN) { disposeGun(gun); return; } const wait = SMITH_FADE - (performance.now() - t0); if (wait > 0) { setTimeout(swap, wait); return; } for (const o of smithHolder.children) disposeGun(o); smithHolder.clear(); G.smithShown = smithId; if (!gun) { smithVeil(false); return; } const lz = gun.userData.laser; if (lz) lz.beam.scale.z = 0.35; gun.userData.saber?.ignite(); if (gun.userData.sword) gun.rotation.z += Math.PI / 2; /* 07/11 (pedido dele): espada de pe na vitrine, face da lamina pra camera (deitada so se via o fio) */ gun.updateMatrixWorld(true); { const bm = lz?.beam, bp = bm?.parent; bp?.remove(bm); const c = new THREE.Box3().setFromObject(gun).getCenter(new THREE.Vector3()); bp?.add(bm); gun.position.x -= c.x; gun.position.z -= c.z; } /* gira em torno do meio da arma, nao do cabo. 19/11 (bug dele): o feixe do laser (metros) entrava na conta e a arma com laser girava pela ponta */ smithHolder.add(gun); if (cat !== 'melee') { attachCharm(gun, charm ?? wornLook().charm, 1); attachKc(gun, extra?.kc, extra?.kills || 0); applyStickers(gun, extra?.stk); } requestAnimationFrame(() => smithVeil(false)); }; if (!gun) { swap(); return; } compileSafe(gun, smithCam, smithScene, 3000).then(swap, swap); },
  onBackFromSettingsInGame: () => { $('menu').hidden = true; $('pause').hidden = false; },
  // arsenal aberto do lobby: aplica a arma montada e volta pra sala (ready = ja marca pronto)
  onBackToLobby: (ready) => closeLobbySmith(ready),
  lobbyHost: () => lobby.isHost,
  inGame: () => G.state === 'game',
  inRoom: () => G.state === 'game' || lobby.open, // a partida de fundo do menu nao conta
  roomCode: () => (G.net && $('lbRoomCode')?.textContent) || null,
  leave: () => quitGame(),
  // 28/11 (bug dele): no meio da partida a montagem nova entrava aqui na hora e trocar de arma ja aplicava. Vivo na partida:
  // fica guardada e vale no proximo renascimento (applyLoadoutLater ao sair do Arsenal da o aviso)
  loadoutsChanged: (l) => { if (G.state === 'game' && G.player?.alive && !G.range && !G.tutorial) { G.pendingLo = true; G.loNow = true; return; } G.loadouts = l; },
});
if (import.meta.env.DEV) window.__UI = ui; // teste: abrir telas direto (so no dev)

// ---------- loop ----------
let last = performance.now();
let menuT = 0;
const tmpV = new THREE.Vector3();
// 08/11 (desempenho): boneco fora da tela ou muito longe nao recalcula as ~100 pecas todo quadro (trocar updateMatrixWorld corta a descida na arvore)
const NO_MATRIX = () => {}, tmpF = new THREE.Vector3(), camFr = new THREE.Frustum(), camPV = new THREE.Matrix4(), chSph = new THREE.Sphere();

// granada cozinhando: tracejado (bolinhas) com a mesma fisica do servidor ate o pavio que sobra, e um anel
// onde ela estoura. Tinta preta (o filtro do jogo tira a cor, branco sumia no chao); pisca no fim do pavio.
const ARC_DOTS = 70, arcDots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0x141210 }), ARC_DOTS);
arcDots.frustumCulled = false; arcDots.visible = false; scene.add(arcDots);
const arcRing = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.72, 32), new THREE.MeshBasicMaterial({ color: 0x141210, side: THREE.DoubleSide }));
arcRing.rotation.x = -Math.PI / 2; arcRing.visible = false; scene.add(arcRing);
const arcM = new THREE.Matrix4();
function nadeArc(p) {
  const c = p?.alive && !G.paused && p.cook;
  arcDots.visible = arcRing.visible = !!c;
  if (!c) return;
  const left = NADES[c.kind].fuse - c.t, d = aimDirG(tmpV); if (G.top && G.topView) { d.y = 0.38; d.normalize(); } const dA = d.toArray(); // Galinheiro: o arco que vai sair (mesmo do player.js)
  const n = nadeLaunch(p.pos, dA, c.kind), dt = 1 / 60;
  let t = 0, run = -0.9, k = 0, prev = [...n.pos]; // a primeira bolinha so depois de ~1,3 m (colada na camera virava um borrao)
  while (t < left && t < 6) {
    nadeStep(G.M, n, dt); t += dt;
    run += Math.hypot(n.pos[0] - prev[0], n.pos[1] - prev[1], n.pos[2] - prev[2]); prev = [...n.pos];
    if (run >= 0.45 && k < ARC_DOTS) { run = 0; arcM.makeTranslation(n.pos[0], n.pos[1], n.pos[2]); arcDots.setMatrixAt(k++, arcM); } // uma bolinha a cada 45 cm
  }
  arcDots.count = k; arcDots.instanceMatrix.needsUpdate = true;
  arcDots.visible = arcRing.visible = left > 0.7 || Math.floor(left * 10) % 2 === 0; // fim do pavio: pisca
  arcRing.position.set(n.pos[0], n.pos[1] + 0.06, n.pos[2]);
  arcRing.scale.setScalar(c.kind === 'frag' ? NADES.frag.radius / 6.5 : 1);
}
// erro dentro do quadro nao pode congelar a tela: o clarao (Torta, flash) apaga ANTES de tudo, o erro vai
// pro servidor com o estado da partida e o proximo quadro roda normal (01/11: tela branca da Torta da Nyx)
// 14/11 (pedido dele: ver o desempenho de quem joga, ex. a NYX no PC dela): a cada 10 s de partida online manda FPS, quadros
// lentos, travadas (>100 ms), chamadas de desenho do quadro inteiro, shaders, memoria e a placa. O servidor so anota no log
// 14/11 b (pedido dele: "bem detalhado, TODAS as metricas"): tempo da logica x do desenho, travadas por faixa, tarefas longas do
// navegador, chamadas de desenho por quadro (media/pico), bateria (notebook fora da tomada economiza), aparelho, ajustes e estado
const PERF = { fev: [], worst: [], last: null, ft: [], cpu: [], rnd: [], dr: [], t0: 0, gpu: null, start: performance.now(), lt: 0, ltMs: 0, matches: 0, prog0: -1, bat: null, evMs: {}, evN: {}, snd: 0, fxMax: 0, shotAt: -1e9, slowShot: 0, slow: 0, rShots: 0 };
// 19/11 (fila: "FPS cai quando os OUTROS atiram"): o que roda junto. Tempo de cada tipo de evento do servidor (tiro dos outros,
// acerto, explosao...), sons tocados, efeitos vivos e quantos quadros lentos (>50 ms) cairam ate 150 ms depois de um tiro dos outros
const PD = { ev: [], ms: [], dr: [], sp: [], by: {}, t0: 0, prog0: -1, snd: 0, n: 0 }; // log de desempenho do dev (.perf/live.log): antes do perfEv e do audio.play que usam
function perfEv(m, ms) { const k = m.k || '?'; if (import.meta.env.DEV) PD.ev.push(k); if (PERF.fev.length < 12) PERF.fev.push(k); PERF.evMs[k] = (PERF.evMs[k] || 0) + ms; PERF.evN[k] = (PERF.evN[k] || 0) + 1; if (k === 'shot' && m.id !== G.myId) { PERF.shotAt = performance.now(); PERF.rShots++; } }
{ const play0 = audio.play.bind(audio); audio.play = (...a) => { PERF.snd++; PD.snd++; return play0(...a); }; }
try { new PerformanceObserver((l) => { for (const e of l.getEntries()) { PERF.lt++; PERF.ltMs += e.duration; } }).observe({ type: 'longtask', buffered: false }); } catch { /* navegador sem longtask */ }
try { navigator.getBattery?.().then(b => { PERF.bat = b; }).catch(() => {}); } catch { /* */ }
// 15/11: a cada 100 ms agenda uma tarefa e mede quanto ela atrasou. Atraso alto = o app (quadro atras de quadro) segurou a fila,
// e a mensagem da rede espera na mesma fila. Atraso baixo com 'gap' alto = foi a conexao
{ let due = performance.now() + 100; setInterval(() => { const n = performance.now(); PERF.tq = Math.max(PERF.tq || 0, n - due); due = n + 100; }, 100); }
renderer.info.autoReset = false; // conta o quadro inteiro (o composer desenha em varias passadas); zera no inicio de cada quadro
const pq = (a, p) => +(a[Math.min(a.length - 1, Math.floor(a.length * p))] || 0).toFixed(1);
// telemetria (16/11, pedido dele): Ajustes > Graficos. Canto superior esquerdo: FPS, ping, perda de pacotes e horario
const TEL = { n: 0, t0: 0, fps: 0 };
function telemTick(now) {
  const el = $('telem'); if (!el) return;
  document.body.classList.toggle('tel-on', !!settings.telemetry); // minimapa desce pra nao ficar embaixo da telemetria
  if (!settings.telemetry) { if (!el.hidden) el.hidden = true; return; }
  TEL.n++; if (now - TEL.t0 < 500) return;
  TEL.fps = Math.round(TEL.n * 1000 / (now - TEL.t0)); TEL.n = 0; TEL.t0 = now;
  const net = G.net, online = !!net?.ws, me = G.snap?.players?.find(x => x.id === G.myId);
  const got = net?.snapN || 0, lost = net?.snapLost || 0, loss = online && got + lost > 0 ? lost / (got + lost) * 100 : 0;
  if (online && got + lost > 400) { net.snapN = Math.round(got / 2); net.snapLost = Math.round(lost / 2); } // janela que anda: o numero acompanha o agora
  const ping = !online ? t('telLocal') : me?.pg ? me.pg + ' ms' : '–';
  const L = document.documentElement.lang === 'en' ? 'en-US' : 'pt-BR';
  el.hidden = false;
  el.innerHTML = `<span><b>${TEL.fps}</b> ${t('qps')}</span><span>${t('telPing')} <b class="${online && me?.pg > 150 ? 'bad' : ''}">${ping}</b></span><span>${t('telLoss')} <b class="${loss > 2 ? 'bad' : ''}">${online ? loss.toFixed(1) + '%' : '0%'}</b></span><span><b>${new Date().toLocaleTimeString(L)}</b></span>`;
}
// DEV: captura de picos por quadro (>22 ms) com os eventos de rede vistos naquele quadro; manda a cada ~3 s pra /__perf/log (vite.config.js)

function perfDev(ms, now) {
  if (!(ms > 0 && ms < 5000)) return;
  const calls = renderer.info.render.calls, evn = PD.ev.length;
  PD.ms.push(ms); PD.dr.push(calls);
  if (evn) { for (let i = 0; i < evn; i++) { const k = PD.ev[i], b = PD.by[k] || (PD.by[k] = { n: 0, sum: 0, max: 0 }); b.n++; b.sum += ms; if (ms > b.max) b.max = ms; } }
  if (ms > 22 && PD.sp.length < 60) PD.sp.push({ t: Math.round(now), ms: +ms.toFixed(1), calls, ev: PD.ev.slice(), fx: fx?.list?.length || 0, pm: G.progMid?.length ?? -1, prog: renderer.info.programs?.length || 0 });
  PD.ev.length = 0;
  if (!PD.t0) PD.t0 = now;
  if (now - PD.t0 < 3000) return;
  const a = PD.ms.slice().sort((x, y) => x - y), n = a.length, d = PD.dr, q = (p) => +a[Math.min(n - 1, Math.floor(n * p))].toFixed(1);
  let ds = 0, dm = 0; for (let i = 0; i < d.length; i++) { ds += d[i]; if (d[i] > dm) dm = d[i]; }
  let s = 0; for (let i = 0; i < n; i++) s += a[i];
  const prog = renderer.info.programs?.length || 0;
  const rec = { at: new Date().toISOString(), n, fps: +(1000 * n / s).toFixed(1), p50: q(0.5), p99: q(0.99), max: +a[n - 1].toFixed(1), drAvg: +(ds / n).toFixed(1), drMax: dm, prog, newProg: PD.prog0 < 0 ? 0 : prog - PD.prog0, fx: fx?.list?.length || 0, snd: PD.snd, mode: G.mode, map: G.M?.id, by: PD.by, spikes: PD.sp.slice(), };
  PD.prog0 = prog; PD.t0 = now; PD.ms.length = PD.dr.length = PD.sp.length = 0; PD.by = {}; PD.snd = 0;
  try { fetch('/__perf/log', { method: 'POST', body: JSON.stringify(rec), keepalive: true }).catch(() => {}); } catch { /* sem rede */ }
}
function perfTick(ms, now) {
  if (G.state !== 'game' || document.hidden) { PERF.ft.length = PERF.cpu.length = PERF.rnd.length = PERF.dr.length = 0; PERF.t0 = now; PERF.lt = PERF.ltMs = 0; PD.t0 = 0; PD.ev.length = 0; return; }
  if (ms > 0 && ms < 5000) { PERF.ft.push(ms); PERF.dr.push(renderer.info.render.calls); if (ms > 50) { PERF.slow++; if (now - PERF.shotAt < 150) PERF.slowShot++; } }
  { // 20/11 (hotfix, travadas de ~800 ms no Trem que o headless nao reproduz): os 3 piores quadros da janela com o que nasceu neles
    const I = renderer.info, cur = [I.programs?.length || 0, I.memory.textures, I.memory.geometries], L = PERF.last || cur; PERF.last = cur;
    if (ms > 60 && ms < 10000) { PERF.worst.push({ ms, s: `${Math.round(ms)}ms p+${cur[0] - L[0]} t+${cur[1] - L[1]} g+${cur[2] - L[2]} ${PERF.fev.join(',')}`.slice(0, 88) }); PERF.worst.sort((x, y) => y.ms - x.ms); PERF.worst.length = Math.min(3, PERF.worst.length); }
    PERF.fev.length = 0;
  }
  PERF.fxMax = Math.max(PERF.fxMax, fx?.list?.length || 0);
  if (import.meta.env.DEV) perfDev(ms, now);
  if (now - PERF.t0 < 10000) return;
  const a = PERF.ft.sort((x, y) => x - y), n = a.length, cpu = PERF.cpu.sort((x, y) => x - y), rnd = PERF.rnd.sort((x, y) => x - y), dr = PERF.dr.sort((x, y) => x - y);
  const lt = PERF.lt, ltMs = PERF.ltMs; PERF.t0 = now; PERF.ft = []; PERF.cpu = []; PERF.rnd = []; PERF.dr = []; PERF.lt = PERF.ltMs = 0;
  const worst = {}; PERF.worst.forEach((w, i) => { worst['w' + (i + 1)] = w.s; }); PERF.worst = [];
  const evTop = Object.entries(PERF.evMs).sort((x, y) => y[1] - x[1]).slice(0, 5).map(([k, v]) => k + ':' + PERF.evN[k] + ':' + v.toFixed(0)).join(' '), ev = { evTop: evTop.slice(0, 90), snd: PERF.snd, fxMax: PERF.fxMax, rShots: PERF.rShots, slow: PERF.slow, slowShot: PERF.slowShot }; // o servidor so aceita numero e texto curto
  PERF.evMs = {}; PERF.evN = {}; PERF.snd = 0; PERF.fxMax = 0; PERF.rShots = 0; PERF.slow = 0; PERF.slowShot = 0;
  if (n < 10) return;
  const sum = a.reduce((s, x) => s + x, 0), I = renderer.info, P = G.player;
  if (PERF.gpu == null) { try { const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'); PERF.gpu = String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)).slice(0, 90); } catch { PERF.gpu = '?'; } }
  const prog = I.programs?.length || 0, newProg = PERF.prog0 < 0 ? 0 : Math.max(0, prog - PERF.prog0); PERF.prog0 = prog;
  let near = 0, far = 0; const cp = camera.position; for (const r of G.remotes.values()) { if (!r.char?.root?.visible) continue; const d = Math.hypot(r.pos[0] - cp.x, r.pos[2] - cp.z); if (d < 18) near++; else far++; }
  const cv = renderer.domElement, B = PERF.bat;
  // 16/11 (banner de recomendacao grafica): o FPS medido fica guardado no aparelho, online e no solo (antes so media online)
  const fpsNow = Math.round(n * 1000 / sum), cpuNow = +(pq(cpu, .5) + pq(rnd, .5)).toFixed(1);
  try { const L = JSON.parse(localStorage.getItem('rr_perf_last') || '{}'), w = (L.w || []).slice(-29); w.push([fpsNow, cpuNow]); localStorage.setItem('rr_perf_last', JSON.stringify({ w, at: Date.now(), map: G.M?.id || '' })); } catch { /* */ }
  if (!G.net?.ws) return; // solo: so guarda aqui, sem relatorio pro servidor
  const gap = Math.round(G.net.gapMax || 0), pmax = PERF.pmax || 0, tq = Math.round(PERF.tq || 0); G.net.gapMax = 0; PERF.pmax = 0; PERF.tq = 0;
  G.net.send({ t: 'perf',
    // 15/11: rede x PC. gap = maior buraco entre estados (normal ~50-70), pmax = pior ping, tq = maior atraso do app pra rodar uma tarefa da fila
    gap, pmax, tq,
    ...worst, // 20/11: os 3 piores quadros ('802ms p+1 t+0 g+3 kill,shot': shader/textura/geometria novos + eventos do quadro)
    ...ev, // 19/11: eventos da janela [tipo, quantos, ms], sons, efeitos vivos (pico), tiros dos outros, quadros lentos e quantos logo apos tiro dos outros
    // quadro
    fps: Math.round(n * 1000 / sum), p50: pq(a, .5), p95: pq(a, .95), p99: pq(a, .99), max: Math.round(a[n - 1]), f50: a.filter(x => x > 50).length, f100: a.filter(x => x > 100).length, f250: a.filter(x => x > 250).length, frames: n,
    js50: pq(cpu, .5), js99: pq(cpu, .99), draw50: pq(rnd, .5), draw99: pq(rnd, .99), lt, ltMs: Math.round(ltMs),
    // desenho e memoria da placa
    calls: pq(dr, .5), calls95: pq(dr, .95), callsMax: dr[dr.length - 1] || 0, tris: I.render.triangles, prog, newProg, geo: I.memory.geometries, tex: I.memory.textures,
    heap: Math.round((performance.memory?.usedJSHeapSize || 0) / 1048576), heapMax: Math.round((performance.memory?.jsHeapSizeLimit || 0) / 1048576),
    // cena e estado
    map: G.M?.id, mode: G.mode, night: !!G.nightOn, rem: G.remotes.size, near, far, smoke: G.smokeFx?.length || 0, drops: G.gunDrops?.size || 0, air: G.blimpMeshes?.length || 0,
    alive: !!P?.alive, ads: (P?.adsK || 0) > 0.6, scope: !!G.scopeDrawn, pod: !!podium.on, rep: !!replay.on, wpn: P?.wpn || '',
    min: Math.round((now - PERF.start) / 60000), matches: PERF.matches,
    // ajustes de video
    res: settings.res, pr: +renderer.getPixelRatio().toFixed(2), dynK: +dynK.toFixed(2), cvW: cv.width, cvH: cv.height, cap: +settings.fpsCap || 0, aa: settings.aa, outl: settings.outl, chars: settings.chars,
    fxQ: settings.fxQ, drawD: settings.draw, scopeQ: settings.scopeQ, dynRes: !!settings.dynRes, film: settings.film, grain: settings.grain, preset: settings.gfxPreset,
    // aparelho
    gpu: PERF.gpu, cores: navigator.hardwareConcurrency || 0, ram: navigator.deviceMemory || 0, scrW: screen.width, scrH: screen.height, dpr: +devicePixelRatio.toFixed(2),
    bat: B ? Math.round(B.level * 100) : -1, plug: B ? !!B.charging : null, app: /RubberRiotDesktop|Electron/.test(navigator.userAgent) ? 'pc' : isTouch ? 'touch' : 'web' });
}
// 15/11 (bug dele: bonecos param e pulam so no app de PC): o app roda sem limite de FPS (sem vsync) e o Chromium emendava quadro
// atras de quadro; as mensagens do servidor ficavam ate 2,5 s presas na fila (relatorio: tq/gap). No app, o proximo quadro passa
// pela fila de tarefas antes: o que chegou da rede roda primeiro. rr_noyield=1 no localStorage desliga (pra comparar)
const YIELD = /RubberRiotDesktop|Electron/.test(navigator.userAgent) && (() => { try { return localStorage.getItem('rr_noyield') !== '1'; } catch { return true; } })();
const nextFrame = () => requestAnimationFrame(frame);
// 19/11 (pedido dele: compilar TODOS os shaders no inicio e nunca travar na partida): o three destroi o programa quando o
// ultimo material que usa ele e descartado (mancha, bolha, efeito de morte...) e o proximo igual COMPILA DE NOVO. Aqui todo
// programa que ja compilou ganha +1 uso e fica pra sessao toda (alguns KB cada, ~100 programas). G.progMid (dev) conta
// programa compilado com a partida rolando: o aquecimento tem que deixar isso em zero
let keptN = 0;
function keepPrograms() {
  const P = renderer.info.programs; if (!P || (P.length === keptN && (!keptN || P[keptN - 1].__rrKeep))) return;
  for (const p of P) if (!p.__rrKeep) { p.__rrKeep = true; p.usedTimes++; if (G.state === 'game' && !G.intro) (G.progMid ||= []).push(p.name + ' ' + String(p.cacheKey).slice(0, 120)); }
  keptN = P.length;
}
function frame() {
  if (YIELD) setTimeout(nextFrame, 0); else requestAnimationFrame(frame);
  const now = performance.now();
  const cap = +settings.fpsCap || 0; // limite de FPS (10/11); 0 = sem limite (no app de PC o navegador nao trava em 60)
  if (cap && now - lastDraw < 1000 / cap - 1.5) return;
  perfTick(now - lastDraw, now); telemTick(now); keepPrograms(); renderer.info.reset();
  lastDraw = now; dynResTick(now); HOSE_FRAME.n++;
  const realDt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!Number.isFinite(G.flashT)) G.flashT = 0;
  G.flashT = Math.max(0, G.flashT - realDt);
  film.uniforms.flash.value = G.state === 'game' ? Math.min(1, G.flashT) * (settings.flashK ?? 1) : 0; // 27/11: Acessibilidade > clarao
  const jsT0 = performance.now();
  try { frameBody(now, realDt); } catch (e) {
    reportaErro(e, 'frame ' + G.state + '/' + G.mode + '/' + (ui.screen || ''));
    // o quadro quebrou antes de desenhar: desenha assim mesmo (senao a tela congelava no ultimo quadro, branco do
    // clarao da flash/Torta ou da abertura: 02/11, tela branca permanente e tela branca ao comecar)
    try { composer.render(realDt); } catch { /* */ }
  }
  PERF.cpu.push(performance.now() - jsT0); // tempo de CPU do quadro inteiro (logica + envio do desenho)
}
// selo do XP em dobro embaixo do placar (06/11): contando, pausado (com o motivo) ou escondido
function boostHud(realDt) {
  const B = boostInfo(), on = B.active && G.state === 'game' && !G.range && !G.tutorial, el = $('xpChip');
  if (on && boostCounts()) boostTick(realDt * 1000);
  if (wboostInfo().active && G.state === 'game' && !G.range && !G.tutorial && boostCounts()) wboostTick(realDt * 1000); // ficha de arma: mesmo relogio
  // 08/11 (pedido dele): avisa ao entrar na partida e some; a ficha continua contando sem nada na tela
  if (!on) G.xpChipUntil = 0; else if (!G.xpChipUntil) G.xpChipUntil = performance.now() + 5000;
  const show = on && performance.now() < G.xpChipUntil;
  const wShow = wboostInfo().active && G.state === 'game' && !G.range && !G.tutorial && (!G.wxpChipUntil || performance.now() < G.wxpChipUntil);
  document.body.classList.toggle('xp2', show || wShow); // uma troca so por quadro (os dois selos)
  if (!el) return; el.hidden = !show; if (!show) return;
  const why = G.snap?.over ? '' : weekend() ? t('boostPauseWknd') : G.blitz ? t('boostPauseBlitz') : '';
  const s = Math.ceil(B.ms / 1000), txt = why || `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ':' : ''}${String(Math.floor(s / 60) % 60).padStart(Math.floor(s / 3600) ? 2 : 1, '0')}:${String(s % 60).padStart(2, '0')}`;
  if (el.dataset.t !== txt) { el.dataset.t = txt; el.classList.toggle('paused', !!why); el.querySelector('.t').textContent = txt; }
}
// 19/11 (pedido dele): selo da ficha de XP de ARMA do lado do da conta (mesma regra: aparece 5 s ao entrar/usar e some)
function wboostHud() {
  const B = wboostInfo(), on = B.active && G.state === 'game' && !G.range && !G.tutorial, el = $('wxpChip'); if (!el) return;
  if (!on) G.wxpChipUntil = 0; else if (!G.wxpChipUntil) G.wxpChipUntil = performance.now() + 5000;
  const show = on && performance.now() < G.wxpChipUntil;
  el.hidden = !show; if (!show) return;
  if (!el.dataset.ic) { el.dataset.ic = '1'; el.querySelector('.lb').textContent = t('wxpChip'); }
  const why = G.snap?.over ? '' : weekend() ? t('boostPauseWknd') : G.blitz ? t('boostPauseBlitz') : '';
  const s = Math.ceil(B.ms / 1000), txt = why || `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ':' : ''}${String(Math.floor(s / 60) % 60).padStart(Math.floor(s / 3600) ? 2 : 1, '0')}:${String(s % 60).padStart(2, '0')}`;
  if (el.dataset.t !== txt) { el.dataset.t = txt; el.classList.toggle('paused', !!why); el.querySelector('.t').textContent = txt; }
}
function useBoostNow() {
  if (!boostUse()) { hud.message(t('boostNone'), 2.2); return; }
  hud.message(t('boostOn'), 2.4); audio.play('unlock', { ui: true, vol: 0.6, jitter: 0 });
}
G.useBoost = useBoostNow;
addEventListener('rovex-me', () => { if (boostSync()) hud.message(t('boostGot'), 2.6); });
addEventListener('rr-toast', (e) => hud.message(e.detail, 3.2)); // aviso vindo de fora (Instagram, 10/11)
addEventListener('keydown', (e) => { if (e.repeat || G.state !== 'game' || /INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) return; if (kbBinds(settings).boost?.includes(e.code)) useBoostNow(); });
// Desafio Elite (09/11): 1 pulso por minuto so em partida, com a aba aberta e o boneco tendo se mexido (AFK nao conta)
let eliteT = 0, eliteOff = false, elitePos = null;
function eliteTick(dt) {
  if (eliteOff || G.state !== 'game' || document.hidden || !rovexMe || rovexMe.elite || SS) return;
  if ((eliteT += dt) < 60) return;
  eliteT = 0;
  const P = G.player, now = P ? P.pos[0].toFixed(1) + P.pos[2].toFixed(1) + (P.yaw || 0).toFixed(2) : null, moved = now !== elitePos; elitePos = now;
  if (!moved) return;
  elitePulso().then(j => { if (!j) return; if (!j.elegivel || j.feito) eliteOff = true; if (j.ganhou) { hud.message(t('ech_won'), 5); audio.play('unlock', { vol: 0.9, ui: true }); loadMe?.(); } });
}
function teamSwapTick() {
  const Q = G.teamSwapQ; if (!Q?.length) return;
  for (let n = 0; n < 2 && Q.length; n++) {
    const r = Q.shift(), p = r.swapP; if (!p || r.swapTo == null) continue;
    const to = r.team; // o time mais novo (o snapshot pode ter mudado de novo enquanto esperava na fila)
    if (!G.remotes.has(r.id) || r.drawTeam === to) { r.swapTo = null; continue; }
    scene.remove(r.char.root); freeChar(r.char); r.char = new Character(to, divTagText(p.dt) + p.name, lookOf(p)); scene.add(r.char.root); r.loKey = null; r.drawTeam = to; r.swapTo = null; warmChar(r);
  }
}
function frameBody(now, realDt) {
  teamSwapTick();
  boostHud(realDt); wboostHud();
  // camera lenta no abate final
  if (G.slowT > 0) G.slowT -= realDt;
  G.timeScale += ((G.slowT > 0 ? 0.25 : 1) - G.timeScale) * Math.min(1, realDt * 8);
  let dt = realDt * G.timeScale;
  if (replay.on) dt = replay.tick(realDt, scene); else if (G.state === 'game') replay.record(now / 1000, G);
  G.t += dt;
  camoTime.value = (camoTime.value + realDt) % 600; // tempo curto: numero grande perde precisao no shader do celular
  updateCamoFx(realDt);
  eliteTick(realDt);
  film.uniforms.time.value = G.t;

  if (ui.screen === 'look' && G.state === 'menu' && lookChar) {
    menuT += realDt;
    lookChar.root.rotation.y = Math.PI + Math.sin(menuT * 0.45) * 0.7 + lookDrag;
    if (G.lookDance) { const L = G.lookDance; L.t += realDt; if (L.t >= danceLen(L.id)) { G.lookDance = null; lookFx?.clear(); } }
    if (G.lookDeath) { const T = (menuT % 2.8); lookChar.update(realDt, T < 1.2 ? { anim: 'pose', alive: true, speed: 0, t: menuT, pitch: 0 } : { anim: 'pose', alive: false, speed: 0, t: menuT, pitch: 0 }); } else
    lookChar.update(realDt, G.lookDance ? { anim: 'dance', dance: G.lookDance.id, danceT: G.lookDance.t, alive: true, speed: 0, t: menuT, pitch: 0 } : { anim: 'pose', alive: true, speed: 0, t: menuT, pitch: 0 });
    if (G.lookDance) (lookFx ||= new DanceFx(lookScene)).tick(lookChar, G.lookDance.id, G.lookDance.t); lookFx?.update(realDt);
    // o boneco no meio do espaco livre a esquerda do cartao (mede o cartao de verdade)
    lookCam.aspect = innerWidth / innerHeight;
    const free = Math.max(160, $('scr-look').getBoundingClientRect().left - 12);
    const tanH = Math.tan(THREE.MathUtils.degToRad(lookCam.fov / 2));
    const z = Math.max(6.6, 1.5 / ((free / innerWidth) * tanH * lookCam.aspect));
    lookCam.position.set(0, 1.45, z); lookCam.lookAt(0, 1.3, 0);
    lookCam.setViewOffset(innerWidth, innerHeight, innerWidth / 2 - free / 2, 0, innerWidth, innerHeight);
    lookCam.updateProjectionMatrix();
    menuPipe.render(lookScene, lookCam);
    pad.poll(realDt, false); // controle no Visual
    return;
  }
  if (ui.screen === 'arsenal' && (G.state === 'menu' || ((G.state === 'lobby' || G.state === 'game') && !$('menu').hidden))) {
    if (G.state !== 'menu') { G.net && G.net.update(realDt); } // a partida segue rodando por tras
    menuT += realDt;
    if (stkEdit) smithIdle = 0; // editando adesivo: a arma para de balancar sozinha
    smithIdle += realDt; smithSway += ((smithIdle > 5 ? 1 : 0) - smithSway) * Math.min(1, realDt * 3);
    smithHolder.rotation.y = Math.sin(menuT * 0.5) * 0.6 * smithSway - Math.PI / 2 + 0.25 + smithDrag;
    { // o chaveiro fica no lado que esta de frente pra camera: na vitrine ele nunca some atras da arma
      const g = smithHolder.children[0], C = g?.userData.charm, want = Math.sin(smithHolder.rotation.y) < 0 ? 1 : -1;
      if (C && C.side !== want) attachCharm(g, C.id, want);
    }
    smithHolder.position.y = Math.sin(menuT * 1.3) * 0.01;
    tickCharm(smithHolder.children[0], realDt);
    // camuflagem reativa na vitrine: passa pelos 4 estagios (na partida sobe a cada 2 abates)
    smithHolder.traverse(o => { const u = o.material?.userData?.u?.uReact; if (u) u.value = Math.floor(menuT / 1.6) % 4; });
    const narrow = innerWidth < 760 && !(innerHeight <= 620 && innerWidth >= 560 && innerWidth > innerHeight) /* deitado = layout compacto (08/11) */, cod = !narrow && innerHeight > 520;
    if (narrow) { smithCam.position.set(0, -0.42, 2.9); smithCam.lookAt(0, -0.44, 0); }
    else if (cod) {
      // estilo COD (04/11): a arma grande no vao entre o nome e as fileiras de baixo, a esquerda dos status
      const stkOn = !$('stkPane').hidden, open = !$('pickWrap').hidden, top = (stkOn ? document.querySelector('#scr-arsenal .card-head') : $('equipBar')).getBoundingClientRect().bottom + 6, bot = (stkOn ? $('stkPane') : open ? $('pickWrap') : $('slotList')).getBoundingClientRect().top - 6;
      const free = Math.max(200, 2 * ((stkOn ? innerWidth : $('statBars').getBoundingClientRect().left) - innerWidth / 2) - 24), hgt = Math.max(120, bot - top); // 05/11: centralizada na tela (estava jogada pra esquerda)
      const tanH = Math.tan(THREE.MathUtils.degToRad(smithCam.fov / 2)), W = free / innerWidth, Hh = hgt / innerHeight;
      const z = Math.max(1.5, 1.2 / (W * 2 * tanH * smithCam.aspect), 0.5 / (Hh * 2 * tanH)); // 1,2: no balanco o cano nao entra embaixo dos status
      const sx = 0, sy = -(1 - (top + bot) / innerHeight) * z * tanH;
      const k = 1 - Math.exp(-9 * realDt); // abrir a lista de pecas desliza a arma, sem pulo
      G.smCam = G.smCam ? [G.smCam[0] + (sx - G.smCam[0]) * k, G.smCam[1] + (sy - G.smCam[1]) * k, G.smCam[2] + (z - G.smCam[2]) * k] : [sx, sy, z];
      smithCam.position.set(G.smCam[0], G.smCam[1] + 0.1, G.smCam[2]);
      smithCam.lookAt(G.smCam[0], G.smCam[1], 0);
    } else {
      // a arma inteira no meio do espaco livre a esquerda do painel (mede o painel de verdade)
      const free = Math.max(160, $('scr-arsenal').getBoundingClientRect().left - 12);
      const tanH = Math.tan(THREE.MathUtils.degToRad(smithCam.fov / 2));
      const fit = 1.6 / ((free / innerWidth) * 2 * tanH * smithCam.aspect); // arma + folga do balanco no vao
      const z = Math.max(2.4, fit), ndc = free / innerWidth - 1;              // centro do vao em NDC
      const sx = -ndc * z * tanH * smithCam.aspect;
      smithCam.position.set(sx, 0.12, z);
      smithCam.lookAt(sx, 0, 0);
    }
    // gravacao de video (05/11): camera e arma da vitrine escolhidas de fora (captura/rec-armas.cjs); no jogo normal fica parado
    if (window.__smithShot) { const o = window.__smithShot; smithCam.position.set(o[0], o[1], o[2]); smithCam.lookAt(0, o[3] || 0, 0); }
    menuPipe.render(smithScene, smithCam);
    pad.poll(realDt, false); // controle no Arsenal (antes saia daqui sem ler o controle)
    return;
  }

  pad.poll(realDt, G.state === 'game' && !G.paused);
  G.net && G.net.update(dt);
  if (G.state === 'lobby') lobby.frame();
  lineupFrame(realDt);
  world.update(G.t, dt);
  world.snow?.update(G.t || 0, camera, innerHeight, { low: 0.35, mid: 0.7, high: 1 }[settings.fxQ] ?? 0.7); // 27/11 b: neve do mapa (so 2 uniforms por quadro)
  world.cull?.(camera.position); // Floresta: miolo do estudio some quando a camera esta na mata
  G.strikes?.update(dt, G.t, G.blimpMeshes);
  if (G.heistView && G.state === 'lobby') { G.heistView.dispose(); G.heistView = null; if (G.player) { G.player.bagged = false; G.player.crated = false; } } // 05/11: voltou pro lobby, o cofre da rodada anterior sai (senao trocar de modo mantinha ele)
  if (G.heistView) { G.heistView.update(dt, G.t); G.heistView.hud(G.snap?.heist, G.myTeam, G.state === 'game'); }
  // Roubo ao Trem (19/11 b): o trem anda (trainview.js) e a colisao do mapa acompanha (sem trem, aberto, fechado)
  if (G.M?.trainDoors && G.snap?.heist?.tr) { if (!G.trainView || G.trainView.M !== G.M) { G.trainView?.dispose(); G.trainView = new TrainView(scene, G.M); } G.trainView.update(dt, G.snap.heist, fx, audio); G.M.boxes = trainBoxesFor(G.M, G.snap.heist); }
  else if (G.trainView) { G.trainView.dispose(); G.trainView = null; }
  // Pulo do Gato (19/11): armadilhas de tempo; pegou = arremessado (o empurrao entra na fisica do meu boneco)
  if (G.M?.bh && (G.state === 'game' || G.state === 'lobby')) { // 19/11 c (pedido dele): no lobby o mapa aparece igual (armadilha e chao), so sem empurrar
    if (!G.bhTraps || G.bhTraps.M !== G.M) { G.bhTraps?.dispose(); G.bhTraps = new BhTrapView(scene, G.M); G.bhTraps.M = G.M; G.bhFloor?.dispose(); G.bhFloor = new BhFloor(scene, G.M); }
    G.bhTraps.update(dt, G.snap?.sc, G.state === 'game' && !G.paused && G.player?.alive && !G.intro ? G.player : null, (T, at) => { audio.play(T.kind === 'stomp' ? 'anvilfall' : 'whoosh', { vol: 0.7, ui: true, rate: T.kind === 'jet' ? 1.4 : 1 }); G.shake(0.35); fx.word(T.kind === 'jet' ? 'FIUU!' : T.kind === 'stomp' ? 'PLAFT!' : 'PÁ!', [at.x, at.y + 0.8, at.z], 1.4, 0.5); });
    G.bhFloor?.update(dt, G.bhTraps.clock || 0);
  } else if (G.bhTraps) { G.bhTraps.dispose(); G.bhTraps = null; G.bhFloor?.dispose(); G.bhFloor = null; }
  downMarks();
  if (G.borView) {
    G.borView.update(dt, G.t);
    const P = G.player, ok = G.state === 'game' && P?.alive && !G.down;
    let pr = ok ? G.borView.prompt(P.pos, P.owned, isTouch ? t('bor_holdTouch') : t('bor_hold', { k: G.pad?.active ? 'X' : 'E' })) : null;
    // parceiro caido perto: segurar usar levanta (mesma bomba da dupla)
    G.pumpMate = null;
    if (ok) for (const r of G.remotes.values()) {
      if (r.mob || !r.alive || !(r.dn > 0) || r.team !== G.myTeam || (r.pos[0] - P.pos[0]) ** 2 + (r.pos[2] - P.pos[2]) ** 2 > BR.duo.reviveR ** 2) continue;
      G.pumpMate = r;
      pr = r.rv > 0 ? t('duo_pumping', { p: Math.min(99, Math.round(r.rv / BR.duo.revive * 100)) }) : t(isTouch ? 'duo_pumpTouch' : G.pad?.active ? 'duo_pumpPad' : 'duo_pump');
    }
    hud.prompt(pr);
    if (input.useBtn) input.useBtn.classList.toggle('can', !!pr); // toque: a mao pulsa quando da pra comprar/abrir/levantar ali
  }
  objectives.update(G.t, G.snap, G.mode, (id) => id === G.myId ? { me: true } : G.remotes.get(id), hud.dc?.id);
  escView?.update(G.t, dt, G.snap?.esc); escHud(G.snap?.esc);
  fieldView?.update(G.t, dt, G.snap, G.remotes);
  // Gancho do Palco (13/11): corda, e a mira da ponta em tempo real (verde alcanca, vermelho longe demais) com barra cheia
  if (G.hookView) {
    G.hookView.update(dt);
    // 13/11 (pedido dele): nada do gancho dentro da mira da arma (so fora do ADS); depois de uma ganchada, 3 s de espera com contagem
    const cdLeft = Math.max(0, ((G.player?.hookCd || 0) - performance.now()) / 1000);
    const HA = G.player?.hookAim, show = G.state === 'game' && G.field === 'hook' && (G.fieldK ?? 0) >= 1 && !!HA && !G.player?.hook && G.player?.alive && !G.killcam && !podium.on && !replay.on && (G.player?.adsK ?? 0) < 0.3; // 14/11 (pedido dele): no podio/replay do fim nada do gancho
    G.hookView.marker(show && !HA.none && cdLeft <= 0, HA?.foe ? [HA.p[0], HA.p[1] + 1.25, HA.p[2]] : HA?.p, HA?.ok); // 25/11: mirando num inimigo o icone do gancho vai pra cima dele
    const hr = $('hookRet');
    if (hr) {
      const pill = show && cdLeft > 0; // 13/11 b (pedido dele): na mira so o pontinho; a pilula so aparece contando a espera
      if (hr.hidden === pill) hr.hidden = !pill;
      if (pill) {
        const ok = !!HA.ok && cdLeft <= 0, txt = cdLeft > 0 ? Math.ceil(cdLeft) + ' s' : ok ? Math.round(HA.dist) + ' m' : t('hookFar');
        hr.classList.toggle('far', !ok); hr.classList.toggle('cd', cdLeft > 0); if (hr.lastChild.textContent !== txt) hr.lastChild.textContent = txt;
        if (!hr.dataset.ico) { hr.firstChild.innerHTML = HOOK_ICONS.phishing; hr.dataset.ico = '1'; }
      }
    }
  }
  // barra do equipamento (enche com pontos e abates, vem do servidor no snapshot); guarda-chuva fecha sozinho
  if (G.shieldT > 0 && (G.shieldT -= dt) <= 0) vm.umbOn = false;
  if (G.field) {
    const meS = G.snap?.players?.find(p => p.id === G.myId);
    if (meS && meS.fc != null && !(G.t - (G.fieldUsedT ?? -9) < 0.6 && meS.fc >= 100)) G.fieldK = meS.fc / 100; // logo depois de usar o snapshot velho ainda diz cheio (antes travava em 0 se a carga voltasse cheia sem o aviso)
    const k = G.fieldK ?? 0, cool = k < 1, fh = $('fieldHud');
    $('fhBadge').style.setProperty('--cd', (k * 100).toFixed(1) + '%');
    if (cool) { const n = Math.floor(k * 100) + '%'; if ($('fhCd').textContent !== n) $('fhCd').textContent = n; }
    if (cool !== fh.classList.contains('cooling')) {
      fh.classList.toggle('cooling', cool);
      if (!cool) { // ficou pronto: vai pro centro de baixo, estala e volta pro canto
        fh.classList.remove('pop'); void fh.offsetWidth; fh.classList.add('pop', 'announce');
        clearTimeout(G.fhT); G.fhT = setTimeout(() => fh.classList.remove('announce'), 1800);
      }
    }
    if (isTouch) { const rd = t('fhReadyTag'); if (fh.dataset.rd !== rd) fh.dataset.rd = rd; } // celular: selo pronto pulsa com a etiqueta
    const key = isTouch ? '' : G.pad?.active ? t('fh_pad') : 'Z';
    if ($('fhKey').textContent !== key) $('fhKey').textContent = key;
  }
  if (brView) {
    brView.setZone(G.mode === 'br' && !G.inRing ? G.snap?.br : null); brView.update(G.t, dt, camera); // no ringue a parede da iris some (ela fica logo atras)
    // fora da iris: pelicula queimando na borda da tela + aviso; area nova: nome dela no meio da tela
    const Z = G.mode === 'br' && G.state === 'game' ? G.snap?.br : null, P = G.player;
    const out = !!(Z && P?.alive && Math.hypot(P.pos[0] - Z.c[0], P.pos[2] - Z.c[1]) > Z.r);
    // arma no chao com as 2 principais ocupadas: avisa que segurando E troca pela da mao
    let pr = null;
    if (Z && P?.alive) {
      const prims = P.owned.filter(w => ['smg', 'rifle', 'shotgun', 'sniper', 'lmg', 'special', 'minigun'].includes(w));
      // 14/11 (pedido dele): tambem a MESMA classe com outro modelo (o servidor agora troca, shared/br.js); nome = o modelo do CHAO (it[8])
      const floorName = (l) => l[6] ? t(l[6]) : l[8] ? partName('body', l[8]) : wName(l[2]);
      const near = (l) => l[1] === 'wpn' && l[2] !== 'pistol' && (l[3] - P.pos[0]) ** 2 + (l[5] - P.pos[2]) ** 2 < 2.6;
      const it = (G.brLoot || []).find(l => near(l) && (P.owned.includes(l[2]) ? floorName(l) !== gunName(G.myId, l[2]) : prims.length >= 2));
      if (it) {
        tip('swap');
        const mine = P.owned.includes(it[2]) ? it[2] : prims.includes(P.wpn) ? P.wpn : prims[0];
        pr = t(isTouch ? 'br_swapTouch' : G.pad?.active ? 'br_swapPad' : 'br_swap', { a: gunName(G.myId, mine), b: floorName(it) });
      }
    }
    // dupla: parceiro caido perto = segurar usar enche a bomba de bicicleta
    G.pumpMate = null;
    if (G.duo && P?.alive && !G.down) {
      for (const r of G.remotes.values()) {
        if (!r.alive || !(r.dn > 0) || r.team !== G.myTeam) continue;
        if ((r.pos[0] - P.pos[0]) ** 2 + (r.pos[2] - P.pos[2]) ** 2 > BR.duo.reviveR ** 2) continue;
        G.pumpMate = r;
        pr = r.rv > 0 ? t('duo_pumping', { p: Math.min(99, Math.round(r.rv / BR.duo.revive * 100)) }) : t(isTouch ? 'duo_pumpTouch' : G.pad?.active ? 'duo_pumpPad' : 'duo_pump');
      }
    }
    hud.prompt(pr);
    if (out !== G.irisOut) { G.irisOut = out; document.getElementById('irisOut').classList.toggle('on', out); if (out) hud.message(t('br_outside'), 2.2); }
    if (Z && P?.alive) {
      const A = G.M.areas?.find(a => Math.hypot(P.pos[0] - a.pos[0], P.pos[2] - a.pos[2]) < a.r);
      if (A && A.name !== G.brArea) hud.message(t('area_' + A.name), 2.4);
      G.brArea = A ? A.name : null;
    }
  }
  fx.update(dt);
  // armas largadas: giram devagar, piscam nos 2 s finais e somem sozinhas se o aviso do servidor se perder
  if (G.player) { // gadget de baixo do cano: plaquinha com o tanque/cartuchos e o botao de toque so quando tem
    const gid = G.player.alive ? G.player.gadgetId() : null;
    if (gid !== G.gadgetShown) {
      G.gadgetShown = gid; document.body.classList.toggle('has-gadget', !!gid);
      if (gid && !(G.gadgetTold ||= new Set()).has(gid)) { G.gadgetTold.add(gid); hud.message(t(isTouch ? 'gdHintTouch' : 'gdHint', { g: t(gid), k: bindLabel(settings, 'gadget', G.pad?.active ? 1 : 0) }), 3); } // 1a vez na partida: diz o botao
    }
    hud.gadget(gid, gid === 'gd_flame' ? G.player.flameFuel / GADGETS.gd_flame.fuel : G.player.ubShells, { ...settings, padActive: !!G.pad?.active, on: !!G.player.gadgetOn });
  }
  { const rk = vm.gun?.userData.rocket; if (rk && G.player) rk.visible = (G.player.ammo?.[G.player.wpn]?.mag || 0) > 0 && !(G.player.reloadT > 0); } // Bazuca: foguete na boca (26/11: tambem a das Especiais)
  // 28/11 (relatorio do Estaleiro com 16: 300-480 chamadas): arma largada longe (~6 chamadas cada, ate 15 no chao) nao desenha; a 22 m ela tem poucos pixels
  for (const [id, g] of G.gunDrops) { const age = G.t - g.userData.born, q = g.userData.pos, dropFar = (q[0] - camera.position.x) ** 2 + (q[2] - camera.position.z) ** 2 > (G.scopeDrawn ? 1e9 : 484) /* luneta: aparece */; g.rotation.y += dt * 0.8; g.position.y = g.userData.y + Math.sin(G.t * 3 + id) * 0.04; g.visible = !dropFar && (age < 8 || Math.floor(age * 8) % 2 === 0); if (age > 11) { scene.remove(g); disposeGun(g); G.gunDrops.delete(id); } }
  for (const m of G.nadeMeshes.values()) { const to = m.userData.to, moving = to && m.position.distanceToSquared(tmpV.fromArray(to)) > 0.0004; if (moving) { if (m.userData.spin) m.rotation.x -= dt * 16; else m.rotation.z -= dt * 6; } else if (m.userData.spin) m.rotation.x = -Math.PI / 2; } // gira so no ar; no chao fica deitada
  tickNadeFx(dt);
  // noite no banco (07/11): o servidor sorteia (snap.nt); o cenario troca a luz e os bonecos ganham brilho proprio
  // 14/11 (medido no app: menu a 34 FPS depois das 18h): isto rodava em todo quadro e dizia 'dia' fora da partida, o menu dizia
  // 'noite' (relogio) e os bonecos trocavam de material a cada quadro, recompilando shader sem parar. Agora so na partida
  if (G.state === 'game') { const night = !!G.snap?.nt || !!G.forceNight; /* forceNight: so teste */ if (G.snap?.dk != null && !G.forceNight) { const tk = G.snap.dk; G.dayK = G.dayK == null || Math.abs(tk - G.dayK) > 0.08 ? tk : G.dayK + Math.max(-0.012 * dt, Math.min(0.012 * dt, tk - G.dayK)); world?.setDayK?.(G.dayK); } /* 26/11 noite: clima dinamico (dia -> entardecer -> noite). 27/11 (pedido dele: fading linear, sem degrau): o cliente anda sozinho ate o valor do servidor, um pouco por quadro (0,012/s, o dobro do mais rapido que a partida anda) */ else world?.setNight?.(night); if (night !== G.nightOn) G.nightOn = night; for (const r of G.remotes.values()) nightChar(r.char, night); }
  // 27/11: clima do Galinheiro (so nesse modo)
  if (G.state === 'game' && G.top && G.M?.theme === 'tinteiro') { if (!G.galFX) { G.galFX = makeGalFX(G.M); scene.add(G.galFX.group); } G.galFX.update(G.t || 0, realDt); }
  else if (G.galFX && !G.top) { scene.remove(G.galFX.group); G.galFX.dispose(); G.galFX = null; }
  // Q2 (27/11): sombra redonda embaixo dos bonecos, dos itens no pedestal e dos caixotes/itens do battle royale (1 chamada)
  if (G.state === 'game') {
    blobBegin();
    for (const r of G.remotes.values()) { const R = r.char?.root; if (r.alive && R?.visible) blobAdd(R.position.x, R.position.y, R.position.z, 0.5); }
    for (const p of objectives?.pickups || []) if (p.g.visible) blobAdd(p.g.position.x, p.g.position.y - 0.9 + 0.125, p.g.position.z, 0.5, true);
    if (brView?.items) for (const it of brView.items.values()) { const g = it.g; if (g?.visible) blobAdd(g.position.x, g.position.y, g.position.z, 0.45); }
    blobEnd();
  } else blobClear();
  for (const m of G.nadeMeshes.values()) if (m.userData.to) { m.position.lerp(tmpV.fromArray(m.userData.to), Math.min(1, dt * 18)); if (m.userData.rocket) { if (!m.userData.noTrail && Math.random() < dt * 30) fx.puff(m.position.toArray(), 1, 0.35, 0x8a8478, 0.5); } else m.rotation.x += dt * 8; } // foguete nao gira: solta fumaca
  for (const m of G.blimpMeshes) if (m.userData.to) {
    if (m.userData.bomber) { // dirigivel bombardeiro (04/11): aparece e vai embora esmaecendo perto da borda do mapa
      if (!m.userData.fadeMats) { m.userData.fadeMats = []; m.traverse(o => { if (o.isMesh && o.material) { o.material = o.material.clone(); m.userData.fadeMats.push(o.material); } }); }
      const r = Math.hypot(m.position.x, m.position.z), A = G.M?.arena || 60, op = THREE.MathUtils.clamp((A + 40 - r) / 32, 0, 1);
      // 08/11: so vira transparente enquanto esmaece. Transparente o tempo todo, casco e contorno (mesmo centro) trocavam de ordem
      // a cada quadro e o balao piscava
      const fading = op < 0.995;
      if (m.userData.fading !== fading) { m.userData.fading = fading; for (const mt of m.userData.fadeMats) { mt.transparent = fading; mt.depthWrite = !fading; mt.needsUpdate = true; } }
      for (const mt of m.userData.fadeMats) mt.opacity = fading ? op : 1;
      m.visible = op > 0.01;
    }
    const dg = m.userData.dg;
    if (dg) { // dirigivel (08/11): helices giram, leme balanca, metralhadora segue o ultimo alvo; furado solta fumaca no motor
      for (const p of dg.props) p.rotation.z += dt * 24;
      dg.rudder.rotation.y = Math.sin(G.t * 0.7) * 0.24;
      if (m.userData.aim) dg.aim(m.userData.aim, Math.min(1, dt * 10));
      if ((m.userData.hp ?? 100) < 50 && Math.random() < dt * 16) fx.puff(dg.props[m.userData.hp < 25 ? 1 : 0].getWorldPosition(tmpV).toArray(), 1, 0.7, 0x2a2622, 0.9);
    }
    const hl = m.userData.heli;
    if (hl) { // Helicoptero (25/11)
      m.position.lerp(tmpV.fromArray(m.userData.to), Math.min(1, dt * 5));
      let d = (m.userData.yaw || 0) - m.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); m.rotation.y += d * Math.min(1, dt * 4);
      // 26/11 (pedido dele): inclinacao de helicoptero pela fisica do voo: velocidade pra frente embica o nariz, curva rola pra dentro, acelerar embica mais
      const H = (hl.fl ||= { px: m.position.x, pz: m.position.z, v: 0, yr: 0, py: m.rotation.y }), sdt = Math.max(dt, 1e-3);
      const v = Math.hypot(m.position.x - H.px, m.position.z - H.pz) / sdt; let dy = m.rotation.y - H.py; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      const acc = (v - H.v) / sdt; H.v += (v - H.v) * Math.min(1, dt * 3); H.yr += (dy / sdt - H.yr) * Math.min(1, dt * 3); H.px = m.position.x; H.pz = m.position.z; H.py = m.rotation.y;
      const roll = THREE.MathUtils.clamp(-H.yr * H.v * 0.09, -0.55, 0.55), pitch = -THREE.MathUtils.clamp(0.04 + H.v * 0.022 + acc * 0.02, -0.1, 0.38);
      m.rotation.z += (roll - m.rotation.z) * Math.min(1, dt * 2.2); m.rotation.x += (pitch - m.rotation.x) * Math.min(1, dt * 2.2);
      if (hl.rotor) hl.rotor.rotation.y += dt * 26; if (hl.tail) hl.tail.rotation.x += dt * 34;
      if ((m.userData.hp ?? 100) < 50 && Math.random() < dt * (m.userData.hp < 25 ? 22 : 10)) fx.puff(m.position.toArray(), 1, 0.8, 0x2a2622, 0.9);
      continue;
    }
    if (m.userData.sentry) { m.position.fromArray(m.userData.to); let d = (m.userData.yaw || 0) - m.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); m.rotation.y += d * Math.min(1, dt * 10); continue; } // parada: so gira pra mira
    const prev = m.position.clone();
    m.position.lerp(tmpV.fromArray(m.userData.to), Math.min(1, dt * 4));
    if (prev.distanceToSquared(m.position) > 1e-4) m.lookAt(m.position.clone().add(m.position.clone().sub(prev)));
    m.rotateY(Math.PI);
  }

  if (G.snap?.cars) (G.carView ||= new CarView(scene)).update(dt, G.snap.cars, G.myCar);
  else if (G.carView) { G.carView.dispose(); G.carView = null; }
  camFr.setFromProjectionMatrix(camPV.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const aimedFoe = aimedEnemy();
  // 14/11 (BR com 49 bots): boneco bem atras da camera nao desenha o corpo (cone da tela + 35 graus de folga, pra virada rapida nao
  // mostrar ninguem faltando na borda). O three percorria e testava cada pecinha de 49 bonecos todo quadro
  const camF = camera.getWorldDirection(tmpF), tvF = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2), frLim = Math.atan(Math.hypot(tvF, tvF * camera.aspect)) + 0.61;
  const lodK = Math.min(1, (G.scopeDrawn ? Math.tan(THREE.MathUtils.degToRad(scopeCam.fov) / 2) : tvF) / Math.tan(THREE.MathUtils.degToRad(settings.fov || 90) / 2)); // luneta: o detalhe vale pela distancia que APARECE (4x = 4x mais perto)
  for (const r of G.remotes.values()) {
    if (replay.on && r.frozen) { r.frozen = false; delete r.char.root.updateMatrixWorld; }
    if (replay.on && replay.pose(r, r.id)) continue;
    const k = 1 - Math.exp(-14 * dt);
    const ox = r.pos[0], oz = r.pos[2];
    const ex = r.sv && G.net?.w ? Math.min(0.05, (performance.now() - r.snapT) / 1000) : 0; // solo no worker: segue a velocidade ate 50 ms entre um estado e outro
    const ip = r.buf?.length && G.svOff != null && r.alive ? bufPos(r.buf, performance.now() - G.svOff - INTERP_MS) : null;
    if (ip) { const k2 = 1 - Math.exp(-40 * dt); r.pos[0] += (ip[0] - r.pos[0]) * k2; r.pos[1] += (ip[1] - r.pos[1]) * k2; r.pos[2] += (ip[2] - r.pos[2]) * k2; } // so apara a correcao
    else { r.pos[0] += (r.target[0] + (ex && r.sv[0] * ex) - r.pos[0]) * k; r.pos[1] += (r.target[1] + (ex && r.sv[1] * ex) - r.pos[1]) * k; r.pos[2] += (r.target[2] + (ex && r.sv[2] * ex) - r.pos[2]) * k; }
    r.speed = r.speed * 0.8 + (Math.hypot(r.pos[0] - ox, r.pos[2] - oz) / Math.max(dt, 1e-3)) * 0.2;
    r.char.root.position.fromArray(r.pos);
    let dy = r.yaw - r.char.root.rotation.y;
    while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    r.char.root.rotation.y += dy * k;
    r.lean = (r.lean || 0) + ((r.leanT || 0) - (r.lean || 0)) * k; r.char.root.rotation.z = -r.lean * 0.3; // inclinado (plantar a bomba)
    const rs = G.carView?.seatOf(r.id); // sentado no carro: vai grudado no lugar (o carro ja suavizado), motorista de frente
    if (rs) { r.pos = [...rs.pos]; r.char.root.position.fromArray(r.pos); r.char.root.rotation.y = rs.yaw; r.speed = 0; r.steer = rs.steer; let o = r.yaw - rs.yaw; r.aimOff = Math.atan2(Math.sin(o), Math.cos(o)); } else { r.steer = 0; r.aimOff = 0; } // sentado: corpo preso no banco
    const camD = camera.position.distanceTo(tmpV.fromArray(r.pos));
    // longe (battle royale com 50): o esqueleto anima 10x por segundo em vez de todo quadro; de perto nada muda
    r.animAcc = (r.animAcc ?? Math.random() * 0.1) + dt; // 14/11: cada um comeca numa fase (antes os 40 de longe animavam todos no MESMO quadro, a cada 6: travada)
    // 09/11 (mapas de cidade): boneco atras de predio nao desenha. 4 raios (cabeca, peito, ombros), confere a cada 5 quadros; depois de visto fica 0,4 s garantido (nada de piscar na quina)
    if (G.state === 'game' && G.M && r.alive && camD > 9 && !replay.on && !r.char.seated) {
      if (((r.occN = (r.occN || 0) + 1) + (r.occOff ??= Math.floor(Math.random() * 5))) % 5 === 0) {
        const cp = camera.position.toArray(), sx = Math.cos(r.yaw || 0) * 0.65, sz = -Math.sin(r.yaw || 0) * 0.65, y = r.pos[1];
        if (hasLOS(G.M, cp, [r.pos[0], y + 1.8, r.pos[2]]) || hasLOS(G.M, cp, [r.pos[0], y + 1.0, r.pos[2]]) || hasLOS(G.M, cp, [r.pos[0] + sx, y + 1.3, r.pos[2] + sz]) || hasLOS(G.M, cp, [r.pos[0] - sx, y + 1.3, r.pos[2] - sz])) r.seenT = G.t;
        r.occl = G.t - (r.seenT ?? -9) > 0.4;
      }
    } else { r.occl = false; r.seenT = G.t; }
    const behind = camD > 9 && G.state === 'game' && !replay.on && frLim < Math.PI && (r.pos[0] - camera.position.x) * camF.x + (r.pos[1] + 1 - camera.position.y) * camF.y + (r.pos[2] - camera.position.z) * camF.z < camD * Math.cos(Math.min(Math.PI, frLim + Math.asin(Math.min(1, 3 / camD))));
    const hideB = !!(r.occl || behind || r.warming); if (r.char.body.visible === hideB) r.char.body.visible = !hideB;
    const chStep = (!r.occl || !!r.char.draw) && ((camD < 70 && (!FX_Q.low || camD < 30 || r.animAcc >= 0.033) && camFr.intersectsSphere(chSph.set(tmpV.set(r.pos[0], r.pos[1] + 1, r.pos[2]), 4))) || r.animAcc >= 0.1 || replay.on); // 27/11 b: modo leve, longe = metade das vezes // fora da tela: a vez dele vem 10x por segundo
    if (chStep) { r.animAcc = Math.min(r.animAcc, 0.1); try { r.char.update(r.animAcc, { anim: r.anim, pitch: r.pitch, alive: r.alive, speed: r.speed, t: G.t, airH: r.pos[1], steer: r.steer, aimOff: r.aimOff }); } catch (e) { reportaErro(e, 'boneco ' + G.mode + '/' + (r.wpn || '')); } r.animAcc = 0 } // 15/11: erro num boneco nao para o quadro (travava todo mundo)
    if (chStep === !!r.frozen) { r.frozen = !chStep; if (r.frozen) r.char.root.updateMatrixWorld = NO_MATRIX; else delete r.char.root.updateMatrixWorld; }
    const bh = (G.state === 'game' && EV(G.snap?.mut)?.bigHead) || 1; // evento Cabecao
    r.headK = bh; // area do tiro na cuca acompanha (shared/map.js rayPlayer)
    if (r.char.headK !== bh) { r.char.headK = bh; r.char.head.scale.setScalar(bh); }
    r.char.lod(camD * lodK);
    r.char.tag.visible = !G.hc && r.alive && G.state === 'game' && (r.team && r.team === G.myTeam || r === aimedFoe); // 09/11 (pedido dele): nome do inimigo so com ele na mira; 19/11: Preto no Branco sem nome nenhum
    if (r.team && r.team === G.myTeam) r.char.sharpTag(renderer);
  }
  { let bi = 0; for (const r of G.remotes.values()) { if (!(r.beamT > 0)) continue; r.beamT -= dt; const mz = r.char?.gun?.userData.muzzle; if (!mz || !r.alive || !r.beamEnd) continue; beamRemote(bi++, mz.getWorldPosition(BEAM_A), BEAM_B.fromArray(r.beamEnd)); } beamRemoteHideFrom(bi); } // 28/11: feixe da Carga de Laser dos outros
  { const tp = G.top && G.topView && G.player?.alive ? G.player : null, F = TOP.fl ||= { pos: new THREE.Vector3(), dir: new THREE.Vector3() }; if (tp) { tp.aimDir(F.dir); tp.topMuzzle(F.dir, F.pos).setY(tp.pos[1] + 1.35); } flash?.update(camera, G.remotes, G.myTeam, G.state !== 'game' || !!G.player?.alive, tp ? F : null); } // Galinheiro: lanterna sai do boneco (vetores reaproveitados: nada novo por quadro)
  { const P0 = G.player; gunL?.update(dt, camera, G.remotes, !flash && G.state === 'game' && !!P0?.alive && !!vm.gun?.userData.laser?.light && !P0.sprint && !P0.tac && !replay.on); } // no Tinteiro escuro a lanterna de sempre ja ilumina

  let scopeOn = false;
  if (G.state === 'game' && G.player) {
    const inp = input.read();
    if (inp.pause) setPaused(!G.paused);
    const p = G.player;
    G.pumping = !!(G.pumpMate && inp.use); // enchendo a bomba: fica parado em cima do parceiro
    // carro (04/11): perto do carro do time aparece "E entrar"; dentro, "E sair"
    let carPr = null;
    if (G.snap?.cars && p.alive && !G.down) {
      const kb = bindLabel(settings, 'use', G.pad?.active ? 1 : 0);
      if (G.mySeat) { carPr = t(isTouch ? 'carOutTouch' : 'carOut', { k: kb }) + ' · ' + t('carHp', { n: G.mySeat.hp ?? 100 }); if (inp.use && !G.useWas) G.net?.send({ t: 'car', act: 'exit' }); }
      else {
        const n = G.carView?.near(p.pos), ck = n && G.snap.cars.find(k => k.id === n.id && k.team === G.myTeam);
        if (ck) { carPr = t(isTouch ? 'carInTouch' : 'carIn', { k: kb, n: ck.seats.filter(Boolean).length }); if (inp.use && !G.useWas) G.net?.send({ t: 'car', act: 'enter' }); }
      }
    }
    if (carPr) { hud.prompt(carPr); if (input.useBtn) input.useBtn.hidden = false; }
    else if (G.carPrompt) { hud.prompt(null); if (input.useBtn && G.mode !== 'bomb' && G.mode !== 'br' && G.mode !== 'borroes') input.useBtn.hidden = true; }
    G.carPrompt = !!carPr;
    // Cofre/Contrabando (07/11, pedido dele): a sacola/caixote so vem apertando a acao; perto do cofre aberto ou de uma no chao aparece o aviso
    let bagPr = null;
    const H = G.snap?.heist;
    if (H && !carPr && p.alive && !G.down && G.myTeam === H.atk && !(G.player.bagged || G.player.crated)) {
      const K = heistCfg(H), d2 = (q, r) => q && (q[0] - p.pos[0]) ** 2 + (q[2] - p.pos[2]) ** 2 < r * r && Math.abs(q[1] - p.pos[1]) < 2.5;
      const trOk = !H.tr || H.tr[0] === TR.open; // trem: so com ele parado e aberto
      const jwHere = trOk && H.lux && (!H.cars || H.cars[1][0] === 2) && H.bags.some(b => b[1] === 0 && b[5]) && d2(H.lux, K.takeR); // 25/11: com bombas, so depois de explodir o luxo // trem: joias no vagao de luxo (livres desde o comeco)
      if (jwHere) bagPr = t(isTouch ? 'jewelTakeTouch' : 'jewelTake', { k: bindLabel(settings, 'use', G.pad?.active ? 1 : 0) });
      else if ((trOk && H.open && H.bags.some(b => b[1] === 0 && !b[5] && !b[6]) && d2(H.vault, K.takeR)) || (trOk && H.mail && H.cars?.[0][0] === 2 && H.bags.some(b => b[1] === 0 && b[6]) && d2(H.mail, K.takeR)) || H.bags.some(b => b[1] === 2 && d2(b[3], K.touchR))) bagPr = t(H.kind === 'smuggle' ? (isTouch ? 'crateTakeTouch' : 'crateTake') : (isTouch ? 'bagTakeTouch' : 'bagTake'), { k: bindLabel(settings, 'use', G.pad?.active ? 1 : 0) });
    }
    // 25/11 (pedido dele): bomba nos vagoes. Ataque perto da porta lacrada = segurar pra plantar; defesa perto da bomba = segurar pra desarmar
    if (H?.cars && !carPr && !bagPr && p.alive && !G.down && H.tr?.[0] === TR.open && G.M?.lootCars && !(G.player.bagged || G.player.crated)) {
      const K = heistCfg(H), sites = (G.M._bombSites ||= CAR_IDS.map(k => carDoors(G.M, k).map(o => o.site))), key = bindLabel(settings, 'use', G.pad?.active ? 1 : 0);
      for (let i = 0; i < 3 && !bagPr; i++) {
        const st = H.cars[i][0], s = st === 1 ? sites[i][Math.max(0, H.cars[i][3] ?? 0)] : sites[i].find(o => (o[0] - p.pos[0]) ** 2 + (o[2] - p.pos[2]) ** 2 <= K.siteR * K.siteR && Math.abs(o[1] - p.pos[1]) <= 2.5); // 26/11: qualquer porta (desarmar: a plantada)
        if (!s || (s[0] - p.pos[0]) ** 2 + (s[2] - p.pos[2]) ** 2 > K.siteR * K.siteR || Math.abs(s[1] - p.pos[1]) > 2.5) continue;
        if (st === 0 && G.myTeam === H.atk && H.bags.some(b => b[1] === 0 && (i === 0 ? b[6] : i === 1 ? b[5] : !b[5] && !b[6]))) bagPr = t(isTouch ? 'trPlantTouch' : 'trPlant', { k: key, c: t('trCar_' + CAR_IDS[i]) });
        else if (st === 1 && G.myTeam !== H.atk) bagPr = t(isTouch ? 'trDefuseTouch' : 'trDefuse', { k: key });
      }
    }
    if (bagPr) { hud.prompt(bagPr); if (input.useBtn) input.useBtn.hidden = false; }
    else if (G.bagPrompt) { hud.prompt(null); if (input.useBtn) input.useBtn.hidden = true; }
    G.bagPrompt = !!bagPr;
    // arma no chao (03/11): perto aparece "E pegar X"; so pega apertando usar (antes trocava sozinho ao passar)
    if (G.gunDrops.size && p.alive && G.mode !== 'br' && !carPr && !bagPr) {
      let near = null, best = 2.2 * 2.2;
      for (const [id, g] of G.gunDrops) { const q = g.userData.pos, d2 = (q[0] - p.pos[0]) ** 2 + (q[2] - p.pos[2]) ** 2; if (d2 < best && Math.abs(q[1] - p.pos[1]) < 1.6) { best = d2; near = [id, g]; } }
      G.dropNear = near ? near[0] : null;
      if (near) {
        hud.prompt(t(isTouch ? 'gunTakeTouch' : 'gunTake', { k: bindLabel(settings, 'use', G.pad?.active ? 1 : 0), w: near[1].userData.name }));
        if (inp.use && !G.useWas) G.net?.send({ t: 'pickGun', id: near[0] });
      } else if (G.dropPrompt) hud.prompt(null);
      G.dropPrompt = !!near;
      if (input.useBtn && G.mode !== 'bomb' && G.mode !== 'borroes') input.useBtn.hidden = !near; // toque: botao de usar aparece perto da arma
    } else if (G.dropPrompt) { hud.prompt(null); G.dropPrompt = false; if (input.useBtn && G.mode !== 'bomb' && G.mode !== 'br' && G.mode !== 'borroes') input.useBtn.hidden = true; }
    G.useWas = !!inp.use;
    if (G.M) G.M.dyn = [...(G.snap?.esc ? [trainBox(G.M, G.snap.esc.d)] : G.snap?.heist ? heistBoxes(G.snap.heist, G.M) : G.snap?.bor ? borDoorBoxes(G.M, G.snap.bor.doors) : []), ...propBoxes(G.snap?.blimps, G.snap?.cars)]; // bonde (01/11), cofre e van (03/11) e portas fechadas da noite solidos: voce nao atravessa e a bala para
    // NOCLIP (27/11, pedido dele: voar pela partida sem mexer no boneco): o boneco recebe so o olhar (fica parado, sem pulo, tiro
    // nem animacao de andar); a camera voa solta. F7 liga/desliga (dev e mapa de teste)
    if (!G.paused) topCamKeys(inp);
    if (TOP.ring) TOP.ring.visible = false; // anel do alvo: so o bloco da vista de cima acende (caiu, morreu ou 1a pessoa = some)
    if (G.noclip) {
      if (!G.paused) p.update(dt, { lookX: inp.lookX, lookY: inp.lookY, touchLookX: inp.touchLookX, touchLookY: inp.touchLookY, padLookX: inp.padLookX, padLookY: inp.padLookY, moveX: 0, moveZ: 0 });
      const N = G.noclip, K = NC_KEYS, sp = (K.ShiftLeft || K.ShiftRight ? 32 : 11) * realDt, cy = Math.cos(p.yaw), sy = Math.sin(p.yaw), cp = Math.cos(p.pitch);
      const f = inp.moveZ || 0, r = inp.moveX || 0, u = (K.Space ? 1 : 0) - (K.KeyC || K.ControlLeft ? 1 : 0);
      N.pos.x += (-sy * cp * f + cy * r) * sp; N.pos.y += (Math.sin(p.pitch) * f + u) * sp; N.pos.z += (-cy * cp * f - sy * r) * sp;
    } else if (G.top && G.topView && !G.paused && p.alive && !G.intro) {
      const W = innerWidth || 1, H = innerHeight || 1, sens = settings.sens || 1;
      // 27/11 (pedido dele: direcionais no controle e no toque): analogico direito do controle ou o dedo do lado direito da tela
      // = mira twin-stick (a direcao da inclinacao, na tela). O cursor vai pra 6 m nessa direcao (marcador de acerto junto)
      const pS = G.pad?.active ? Math.hypot(G.pad.sx || 0, G.pad.sy || 0) : 0, tS = Math.hypot(input.touchAimX || 0, input.touchAimY || 0);
      const ax = pS > 0.25 ? G.pad.sx : tS > 0.15 ? input.touchAimX : 0, az = pS > 0.25 ? G.pad.sy : tS > 0.15 ? input.touchAimY : 0;
      if (ax || az) { const l = Math.hypot(ax, az); tmpV.set(p.pos[0] + ax / l * 6, p.pos[1] + 1.0, p.pos[2] + az / l * 6).project(camera); TOP.cur.set(Math.max(-0.98, Math.min(0.98, tmpV.x)), Math.max(-0.95, Math.min(0.95, tmpV.y))); }
      else { // mouse: so a parte do mouse (a do controle e a do toque tem o caminho de cima)
        const mx = (inp.lookX || 0) - (inp.padLookX || 0) - (inp.touchLookX || 0), my = (inp.lookY || 0) - (inp.padLookY || 0) - (inp.touchLookY || 0);
        if (Math.abs(mx) + Math.abs(my) > 2) TOP.mT = G.t || 0; // mexeu o mouse = esta mirando (regra da corrida abaixo)
        TOP.cur.x = Math.max(-0.98, Math.min(0.98, TOP.cur.x + mx * 2 / W * sens));
        TOP.cur.y = Math.max(-0.95, Math.min(0.95, TOP.cur.y - my * 2 / H * sens));
      }
      TOP.plane.constant = -(p.pos[1] + 1.0); TOP.ray.setFromCamera(TOP.cur, camera); // ponto no chao, na altura do peito
      // 27/11 b (pedido dele: 'mirar no inimigo da uma leve destacada, sem sugar FPS'): o inimigo mais perto do raio do cursor ganha
      // um anel no pe. Conta de distancia ponto-raio (sem raycast em malha) e um anel so, aquecido no warmGuns
      { let tg = null, best = 1.2 * 1.2; for (const r of G.remotes.values()) { if (!r.alive || r.dn > 0 || !G.isEnemy(r)) continue; const q = r.char?.root?.position, d2 = TOP.ray.ray.distanceSqToPoint(q ? tmpV2.set(q.x, q.y + 1, q.z) : tmpV2.set(r.pos[0], r.pos[1] + 1, r.pos[2])); if (d2 < best) { best = d2; tg = r; } }
        const R = topRing(); R.visible = !!tg; if (tg) { if (R.parent !== scene) scene.add(R); const q = tg.char?.root?.position; R.position.set(q ? q.x : tg.pos[0], (q ? q.y : tg.pos[1]) + 0.07, q ? q.z : tg.pos[2]); const s = 1 + Math.sin((G.t || 0) * 9) * 0.07; R.scale.set(s, 1, s); } }
      let aimYaw = p.yaw, aimPitch = p.pitch;
      if (TOP.ray.ray.intersectPlane(TOP.plane, TOP.hit)) {
        const dx = TOP.hit.x - p.pos[0], dz = TOP.hit.z - p.pos[2], hd = Math.hypot(dx, dz);
        if (hd > 0.4) { aimYaw = Math.atan2(-dx, -dz); aimPitch = Math.atan2(p.pos[1] + 1.0 - (p.pos[1] + p.eye), Math.max(1, hd)); }
      }
      { const cx = (TOP.cur.x + 1) / 2 * W, cyy = (1 - TOP.cur.y) / 2 * H; if (TOP.el) TOP.el.style.transform = 'translate(' + cx + 'px,' + cyy + 'px)'; document.body.style.setProperty('--tcx', cx + 'px'); document.body.style.setProperty('--tcy', cyy + 'px'); } // marcador de acerto vai junto (CSS)
      // 27/11 b (pedido dele: 'mira livre com o mouse; so correndo vira pra direcao, e linear, sem prender nas 8 direcoes'):
      // andando/parado = o corpo olha pro cursor (anda pra qualquer lado sem virar); correndo (Shift) = gira pra direcao da corrida
      // em velocidade constante (16 rad/s, ~0,2 s pra meia volta); atirando = vira na hora pro cursor (o tiro sai onde voce aponta)
      const wx = inp.moveX || 0, wz = -(inp.moveZ || 0), mv = Math.hypot(wx, wz) > 0.15, shoot = !!(inp.fire || inp.firePressed);
      // 27/11 b (pedido dele): correndo e MIRANDO pra fora da frente da corrida = a corrida cai e o boneco vira pra mira; mirando pra frente
      // (ate ~55 graus da direcao da corrida) segue correndo. Mirando = botao de mira, analogico direito (controle/toque) ou mouse mexido ha pouco
      const aiming = !!(inp.ads || inp.adsHeld) || pS > 0.25 || tS > 0.15 || (G.t || 0) - (TOP.mT ?? -9) < 0.35;
      const runYaw = Math.atan2(-wx, -wz), offRun = Math.abs(Math.atan2(Math.sin(aimYaw - runYaw), Math.cos(aimYaw - runYaw))) > 0.95;
      const run = mv && !!inp.sprint && !shoot && !(aiming && offRun);
      if (TOP.yaw == null) TOP.yaw = p.yaw;
      if (shoot || !run && Math.abs(Math.atan2(Math.sin(aimYaw - TOP.yaw), Math.cos(aimYaw - TOP.yaw))) < 0.02) TOP.yaw = aimYaw;
      else { const tg = run ? Math.atan2(-wx, -wz) : aimYaw; let d = tg - TOP.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); const st = (run ? 16 : 28) * dt; TOP.yaw += Math.abs(d) <= st ? d : Math.sign(d) * st; }
      p.yaw = TOP.yaw; p.pitch = run ? 0 : aimPitch;
      const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw), I = TOP.inp ||= {};
      Object.assign(I, inp); I.lookX = I.lookY = I.padLookX = I.padLookY = I.touchLookX = I.touchLookY = 0; I.moveZ = wx * -sy + wz * -cy; I.moveX = wx * cy + wz * -sy;
      if (run) I.ads = I.adsHeld = false; else if (mv && inp.sprint && !shoot) I.sprint = false; // mira pra frente nao derruba a corrida; mira pra tras derruba (a corrida volta quando a mira voltar pra frente)
      p.update(dt, I);
    } else if (!G.paused) p.update(dt, inp);
    ctxHint(realDt, p);
    modeTipsTick(realDt, G, p, inp, p.alive && !G.paused && !G.intro && !replay.on && !G.tutorial && !G.range && !(G.snap?.freeze > 0) && !G.over); // dicas do modo (07/11)
    nadeArc(p);
    if (G.range && !G.paused) { if (p.alive && !(G.snap?.freeze > 0)) { G.range.begin(); if (!G.range.armed) { G.range.armed = true; rangeEquip(G.range.cat, G.range.body); } } G.range.update(realDt); }
    if (G.tutorial && !G.paused) { if (p.alive && !(G.snap?.freeze > 0)) G.tutorial.begin(); G.tutorial.update(dt, inp); }
    hud.heat(p.wpn === 'lmg' && p.alive && p.heatable ? p.heat : 0, p.hot);
    if (G.net?.ws && (G.latT = (G.latT || 0) - dt) <= 0) { G.latT = 2; G.net.send({ t: 'lat', c: performance.now(), ms: G.myPing || 0 }); } // ping no Tab: mede a cada 2 s
    hud.board(inp.board, G.snap, G.snap?.players || [], G.myId, inp.board && !G.tutorial ? ui.chRows() : null);
    const W = WEAPONS[p.wpn];
    const g = vm.gun?.userData;
    document.body.classList.toggle('has-canted', !!g?.canted);
    const big = vm.sight()?.big;
    const zoom = p.zoomNow || W.zoom || 1;
    // luneta 3D: fora da lente so um zoom leve; dentro da lente, o zoom de verdade
    const outer = big ? 1.2 : zoom;
    G.stimBoostT = Math.max(0, (G.stimBoostT || 0) - realDt);
    // estimulante (03/11, pedido dele): o FOV cresce 5% em ESCALA (antes somava graus fixos) e liga as linhas de velocidade
    const stimOn = G.stimBoostT > 0 && p.alive;
    // escala de FOV igual a do Black Ops 2 (04/11, pedido dele): multiplica o FOV do mundo parado e mirando, entao a mira fecha menos a imagem. Luneta cheia segue com o zoom dela
    const fovS = 1 + ((settings.fovScale || 1) - 1) * (vm.sight()?.big ? 1 - p.adsK : 1);
    // deslize (Q9, pedido dele 27/11): o FOV abre um pouquinho em rampa LINEAR (entra em ~0,18 s, volta em ~0,35 s), sem estalo; mirando nao abre
    const slideOn = p.alive && p.slideT > 0;
    G.slideFovK = Math.min(1, Math.max(0, (G.slideFovK || 0) + (slideOn ? realDt / 0.18 : -realDt / 0.35)));
    const slideFov = 5 * G.slideFovK * (1 - p.adsK);
    const fovT = Math.min(125, (settings.fov + (p.tac ? 12 : p.sprint ? 6 : 0) + slideFov) * (stimOn ? 1.05 : 1) / (1 + (outer - 1) * p.adsK) * fovS);
    if (stimOn !== !!G.stimFx) { G.stimFx = stimOn; document.body.classList.toggle('stim-rush', stimOn); }
    // distancia de desenho: Curta/Media/Longa nos Ajustes (07/11). Luneta (zoom grande mirando) enxerga longe e a nevoa abre junto
    const longEye = (big || zoom >= 3) && p.adsK > 0.5;
    const dd = longEye ? DRAW_DIST.scope : drawDist(settings.draw);
    if (camera.far !== dd) camera.far = dd;
    // nevoa: comeca na metade da distancia e fecha antes do corte (nada some de repente). rrBase: a nevoa do proprio mapa (Tinteiro e Docas tem a deles, mais fechada)
    if (scene.fog) { const b = scene.fog.rrBase ||= [scene.fog.near, scene.fog.far]; const ff = longEye ? Math.min(b[1], dd * 0.96) : Math.min(b[1], dd * 0.94); scene.fog.far = ff; scene.fog.near = Math.min(b[0], ff * 0.45); }
    OUTLINE_FAR.value = scene.fog && !longEye ? Math.min(OUTLINE_CFG.map, scene.fog.near + (scene.fog.far - scene.fog.near) * 0.8) : 1e9; // contorno so de perto (07/11): a 80% da nevoa ele ja quase nao aparece
    if ((++G.outlTick || (G.outlTick = 1)) % 4 === 0) cullOutlines(scene, camera.position, OUTLINE_FAR.value < 1e8 ? OUTLINE_FAR.value : 1e9); // 14/11: contorno longe nem vai pra placa
    camera.fov += (fovT - camera.fov) * (1 - Math.exp(-14 * realDt));
    camera.updateProjectionMatrix();
    // escala de FOV (04/11, pedido dele): 1x = como sempre; acima disso a arma fica mais longe do olho, parada e mirando (o mundo nao muda)
    vm.fovK = settings.fovScale || 1;
    vm.camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(vm.fovK * Math.tan(THREE.MathUtils.degToRad((settings.vmFov - p.adsK * 12) / 2)))); vm.camera.updateProjectionMatrix();
    G.shakeAmt *= Math.exp(-7 * realDt);
    const sh = G.shakeAmt;
    if (p.alive) {
      // balanco de cabeca curto e so na vertical (o grosso do balanco e' da arma, como no COD)
      const bob = (p.onGround && Math.hypot(p.vel[0], p.vel[2]) > 2 ? Math.abs(Math.sin(p.stepPhase)) * (p.sprint ? 0.03 : 0.016) * (1 - p.adsK) : 0) * (settings.bobK ?? 1); // 27/11: Acessibilidade > balanco
      camera.position.set(p.pos[0], p.pos[1] + p.eye - bob, p.pos[2]);
      if (G.noclip) camera.position.copy(G.noclip.pos); // noclip: a camera esta solta
      // inclinar: a cabeca sai de lado ate 0,5 m (menos se tiver parede ali) e a camera tomba junto
      if (Math.abs(p.lean || 0) > 0.01) {
        const s = Math.sign(p.lean), rx = Math.cos(p.yaw) * s, rz = -Math.sin(p.yaw) * s;
        const room = raycast(G.M, camera.position.toArray(), [rx, 0, rz], 0.8).dist;
        const off = Math.min(Math.abs(p.lean) * 0.5, Math.max(0, room - 0.25));
        camera.position.x += rx * off; camera.position.z += rz * off;
      }
      G.kickP = (G.kickP || 0) * Math.exp(-11 * realDt); G.kickR = (G.kickR || 0) * Math.exp(-9 * realDt);
      // 27/11 (pedido dele): tremor de explosao CONTINUO (soma de senos, nao pula de quadro em quadro), forte perto e
      // suave longe (quadrado do impacto), com um tico de deslocamento; tremor do tiro = vaivem reto e curto na vertical.
      // Os dois escalam pela aba Acessibilidade (0 = desligado)
      G.shT = (G.shT || 0) + realDt; G.fireAmt = (G.fireAmt || 0) * Math.exp(-24 * realDt);
      const T = G.shT, A = sh * sh * (settings.shakeK ?? 1), F = G.fireAmt * (settings.fireShakeK ?? 1);
      const nP = Math.sin(T * 31) * 0.6 + Math.sin(T * 17.3 + 1.7) * 0.4, nY = Math.sin(T * 27.1 + 3.1) * 0.6 + Math.sin(T * 13.7) * 0.4, nR = Math.sin(T * 23.3 + 0.6) * 0.7 + Math.sin(T * 41) * 0.3;
      camera.position.y += A * 0.05 * nY; camera.position.x += A * 0.035 * nR;
      camera.rotation.set(p.pitch + G.kickP + A * 0.045 * nP + F * 0.014 * Math.sin(T * 62), p.yaw + A * 0.04 * nY, p.roll + G.kickR - (p.lean || 0) * 0.16 + A * 0.06 * nR);
    } else if ((G.mode === 'bomb' || G.mode === 'br') && !G.bounceBack) { // bate-volta voltando do ceu: tela de morte normal com a contagem
      // fora da rodada: assiste um colega em primeira pessoa ou o mapa de cima (battle royale: qualquer um vivo)
      const list = [...G.remotes.values()].filter(r => r.alive && (G.mode === 'br' || !G.isEnemy(r)));
      const S = G.spec || (G.spec = { i: 0, map: false });
      // segue a pessoa pelo id: pela posicao na lista, a camera pulava de gente sempre que alguem morria ou
      // entrava/saia do ringue (ficava "flicando", 01/11). So troca no Proximo ou quando ela sai de cena.
      list.sort((a, b) => String(a.id).localeCompare(String(b.id)));
      let at = list.findIndex(o => o.id === S.id);
      if (inp.firePressed || inp.jumpPressed || S.i !== S.iSeen) { at = at < 0 ? 0 : (at + 1) % list.length; S.iSeen = S.i; }
      if (at < 0 && list.length) at = 0;
      const r = list.length ? list[at] : null;
      S.id = r?.id ?? null;
      if (inp.mapPressed || inp.wheel) S.map = !S.map;
      for (const o of G.remotes.values()) o.char.root.visible = true;
      if (G.ringWait && G.M.ring) {
        // esperando o ringue: camera de plateia olhando a lona
        const R = G.M.ring.c;
        camera.position.lerp(tmpV.set(R[0] + 11, R[1] + 6, R[2] + 11), 1 - Math.exp(-3 * realDt));
        camera.lookAt(R[0], R[1] + 1, R[2]);
      } else if (r && !S.map) {
        r.char.root.visible = false;
        camera.position.set(r.pos[0], r.pos[1] + 1.55, r.pos[2]);
        camera.rotation.set(r.pitch || 0, r.yaw, 0);
        // a arma de quem esta sendo assistido na primeira pessoa, com a luva do visual dele
        const sk = r.id + '|' + r.loKey;
        if (G.specVm !== sk) { G.specVm = sk; vm.setWeapon(r.wpn, G.mode === 'gungame' ? null : G.remoteLo.get(r.id)?.[r.wpn] || null, true); vm.setGloves(lookOf(r)); }
        G.specR = r;
      } else {
        const A = G.M.arena;
        camera.position.lerp(tmpV.set(0, A * 1.35, A * 0.75), 1 - Math.exp(-3 * realDt));
        camera.lookAt(0, 0, 0);
      }
      $('deadBy').textContent = r && !S.map ? t('specWatching', { n: r.name }) : t('specMap');
      $('deadT').textContent = G.mode === 'br' ? t(G.ringWait ? 'ring_waitSub' : 'br_placeSub') : t('bombOutRound');
      $('deadGo').hidden = true;
    } else if (G.deathPos) {
      const kp = G.killer && posOf(G.killer);
      const look = kp ? tmpV.set(kp[0], kp[1] + 1, kp[2]) : tmpV.set(G.deathPos[0], G.deathPos[1], G.deathPos[2]);
      camera.position.lerp(new THREE.Vector3(G.deathPos[0], G.deathPos[1] + 5, G.deathPos[2] + 3), 1 - Math.exp(-2 * realDt));
      camera.lookAt(look);
      const me = G.me;
      const canGo = me && !me.alive && me.respawnT <= 0;
      $('deadT').textContent = me && me.respawnT > 0 ? t(G.bounceBack ? 'bounceIn' : 'backIn', { n: Math.ceil(me.respawnT) }) : canGo ? t('autoIn', { n: Math.max(1, Math.ceil(5 + me.respawnT)) }) : '';
      $('deadGo').hidden = !canGo; $('dead').classList.toggle('can', !!canGo);
      if (canGo && (inp.jumpPressed || inp.firePressed)) G.net?.send({ t: 'respawn' });
    }
    // 13/11 (pedido dele): marcar (B) vale em todo modo. Controle: o direcional esquerdo e do gadget quando ele esta na arma
    if (inp.pingPressed && !(inp.gadgetPressed && G.gadgetShown) && p.alive && G.state === 'game') makePing(p);
    if (inp.quickPressed && G.state === 'game' && !(p.adsK > 0.3 && vm.gun?.userData.canted)) qc.toggle(); // Chat Rapido (mirando com a mira 45 o direcional e dela)
    const SR = !p.alive && G.specR && G.specR.alive && !G.spec?.map ? G.specR : null; G.specR = null;
    const RPV = replay.vmState(); // camera final em primeira pessoa: a arma de quem matou, no tempo da gravacao
    if (RPV) vm.update(RPV);
    else if (SR) { // espectador: a arma do outro anda e corre como a dele
      const sp = SR.speed || 0, run = SR.anim === 'sprint' || SR.anim === 'tac';
      vm.update({ dt: realDt, moving: sp > 1.5 && SR.anim !== 'jump', speed: sp, sprint: run, tac: SR.anim === 'tac', ads: 0, crouch: SR.anim === 'crouch', air: SR.anim === 'jump', pistolSprint: run && SR.wpn === 'pistol', lookDX: 0, lookDY: 0, firing: false });
    } else vm.update({ dt: realDt, moving: Math.hypot(p.vel[0], p.vel[2]) > 1.5 && p.onGround, speed: Math.hypot(p.vel[0], p.vel[2]), sprint: (p.sprint && !p.firing) || !!p.crated || G.mySeat?.seat === 0, /* caixote nas maos: arma abaixada (pose de corrida) */ tac: p.tac, ads: p.adsK, crouch: p.crouch, slide: p.slideT > 0, air: !p.onGround, pistolSprint: p.sprint && p.wpn === 'pistol', lookDX: settings.gunSway === false && !isTouch ? 0 : inp.lookX, lookDY: settings.gunSway === false && !isTouch ? 0 : inp.lookY, firing: p.firing, gadget: (p.gadgetPoseT || 0) > 0, reloadPaused: p.reloadT > 0 && (p.sprint || p.tac) && !G.skills?.includes('pique') });
    // RPV: a camera final usa a arma de quem matou (04/11, hotfix: sem isso a sua arma voltava pra mao dele no meio do replay)
    if (!SR && !RPV && G.specVm && p.alive) { G.specVm = null; vm.setWeapon(p.wpn, p.lo(p.wpn), true); vm.setGloves(wornLook()); } // voltou: a sua arma e a sua luva
    vmPass.enabled = (p.alive || !!SR) && !G.down && G.mySeat?.seat !== 0; // caido: sem arma na mao; dirigindo: maos no volante
    const inAir = p.alive && p.air && G.bounce;
    if (inAir !== G.chuteHud) { G.chuteHud = inAir; $('chuteHud').hidden = !inAir; }
    if (inAir) {
      const h = Math.max(0, Math.round(p.pos[1] - floorAt(G.M, p.pos[0], p.pos[2])));
      const k = (p.chute ? 'o' : 'f') + h;
      if (k !== G.chuteK) {
        G.chuteK = k;
        $('chuteAlt').textContent = h + ' m';
        $('chuteTxt').textContent = t(p.chute ? (isTouch ? 'chuteCutTouch' : 'chuteCutKey') : (isTouch ? 'chuteOpenTouch' : 'chuteOpenKey'));
        document.body.classList.toggle('chute-open', !!p.chute);
      }
    } else if (G.chuteK) { G.chuteK = ''; document.body.classList.remove('chute-open'); }
    // camera de cinema (so gravacao de video, definida pelo console/gravador): comanda a camera e tira a arma da mao
    if (G.cineCam) { G.cineCam(camera, realDt, G); vmPass.enabled = false; }
    if (G.intro) introCam(realDt, p, inp);
    // no carro (04/11, pedido dele): terceira pessoa, atras e acima do carro, olhando pra onde voce mira; o seu boneco
    // aparece sentado (corpo preso no banco, so braco e arma seguem a mira)
    const seatV = G.mySeat && p.alive && !G.intro && !replay.on && !G.cineCam ? G.carView?.seatOf(G.myId) : null;
    if (seatV) {
      const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), cp = Math.cos(p.pitch), base = [p.pos[0], p.pos[1] + 1.6, p.pos[2]];
      const want = [base[0] - fx * cp * 6.2, base[1] + 1.4 - Math.sin(p.pitch) * 4, base[2] - fz * cp * 6.2];
      const hit = raycast(G.M, base, [want[0] - base[0], want[1] - base[1], want[2] - base[2]].map((v, _, a) => v / Math.hypot(...a)), 7.5); // parede atras: camera encosta nela
      const dd = Math.min(1, Math.max(0.2, (hit.dist - 0.4) / Math.hypot(want[0] - base[0], want[1] - base[1], want[2] - base[2])));
      camera.position.set(base[0] + (want[0] - base[0]) * dd, base[1] + (want[1] - base[1]) * dd, base[2] + (want[2] - base[2]) * dd);
      camera.lookAt(base[0] + fx * cp * 8, base[1] + Math.sin(p.pitch) * 8, base[2] + fz * cp * 8);
      vmPass.enabled = false;
      let off = p.yaw - seatV.yaw; off = Math.atan2(Math.sin(off), Math.cos(off));
      introMeSync(realDt, p, true, { anim: seatV.i === 0 ? 'drive' : 'seat', yaw: seatV.yaw, steer: seatV.steer, aimOff: off });
    } else if (G.top && G.topView && p.alive && !G.intro && !replay.on && !G.cineCam) {
      const port = camera.aspect < 1, up = port ? 21 : 15.5, back = port ? 13.5 : 10.5; // 27/11 (pedido dele: mais angulado): a mesma inclinacao da Arena (~56 graus)
      TOP.cam ||= new THREE.Vector3(p.pos[0], p.pos[1], p.pos[2]); TOP.cam.lerp(tmpV.set(p.pos[0], p.pos[1], p.pos[2] - 0.8), 1 - Math.pow(0.002, realDt));
      camera.position.set(TOP.cam.x, TOP.cam.y + up, TOP.cam.z + back); camera.lookAt(TOP.cam.x, TOP.cam.y, TOP.cam.z);
      if (G.shakeAmt > 0.01) { camera.position.x += (Math.random() - 0.5) * G.shakeAmt * 0.4; camera.position.z += (Math.random() - 0.5) * G.shakeAmt * 0.4; }
      // 27/11 b (pedido dele: 'mais shake de tiro, mais frenetico'): cada tiro da um tranco pra tras (contra a mira) e um tremido
      // rapido de lado; rajada continua vira vibracao. Escala pela Acessibilidade (tremor do tiro); sem nada novo por quadro
      { const F = (G.fireAmt || 0) * (settings.fireShakeK ?? 1); if (F > 0.002) { const T = G.shT || 0, fx0 = -Math.sin(p.yaw), fz0 = -Math.cos(p.yaw), j = Math.sin(T * 71) * 0.6 + Math.sin(T * 43 + 1.3) * 0.4, k = Math.sin(T * 59 + 0.7);
        camera.position.x += -fx0 * F * 3.2 + fz0 * j * F * 2.6; camera.position.z += -fz0 * F * 3.2 - fx0 * j * F * 2.6; camera.position.y += k * F * 1.6; } }
      if (camera.fov !== 46) { camera.fov = 46; camera.updateProjectionMatrix(); }
      // nevoa medida do boneco (a camera fica a ~19 m: a nevoa do Tinteiro, 3 a 30 m, escurecia ate voce): em volta nitido, o resto some no escuro
      if (scene.fog) { const cd = camera.position.distanceTo(tmpV.set(p.pos[0], p.pos[1], p.pos[2])); scene.fog.near = cd - 2; scene.fog.far = cd + 24; }
      vmPass.enabled = false;
      const hs = Math.hypot(p.vel[0], p.vel[2]), anim = G.down ? 'down' /* 27/11 b (pedido dele): caido deita e rasteja */ : !p.onGround ? 'jump' : p.slideT > 0 ? 'slide' : p.reloadT > 0 ? 'reload' : p.crouch ? 'crouch' : hs > 1 ? 'run' : 'idle'; // 27/11 b (pedido dele): de cima, correr = corrida normal (sem a pose de disparada)
      introMeSync(realDt, p, true, { anim, yaw: p.yaw, speed: hs, aimOff: 0 });
    } else if (!G.intro && introMe?.root.visible) introMeSync(0, p, false);
    if (replay.on) { replay.camera(camera, realDt, G, vm); vmPass.enabled = replay.fpVm; }
    { const ci = replay.on && replay.introT > 0; if (ci !== G.cineIntro) { G.cineIntro = ci; document.body.classList.toggle('cine-intro', ci); } } // 26/11: abertura BO4
    for (const gg of [vm.gun, vm.gun2]) { const ru = gg?.userData.mat?.userData?.u?.uReact; if (ru) ru.value = G.reactStage || 0; } // 14/11 (pedido dele): akimbo reagia so na direita; a esquerda (gun2) tem pintura propria
    // ponto do laser no mundo: onde o centro da mira bate
    if (g?.laser && !g.laser.light && p.alive && !replay.on) { // lanterna nao faz ponto
      const d = G.top && G.topView ? aimDirG(tmpV2) : vm.laserDir ? tmpV2.copy(vm.laserDir).applyQuaternion(camera.quaternion) : camera.getWorldDirection(tmpV2), o = p.eyePos(); /* Galinheiro: o ponto do laser vai pro cursor */ // 26/11: correndo, na direcao do cano
      const hit = p.traceTargets(o, d.toArray(), 120);
      laserDot.position.set(hit.point[0] - d.x * 0.04, hit.point[1] - d.y * 0.04, hit.point[2] - d.z * 0.04);
      laserDot.material.color.setHex(g.laser.color);
      const sc = 0.07 + hit.dist * 0.0035; laserDot.scale.set(sc, sc, 1);
      laserDot.visible = true;
    } else laserDot.visible = false;
    hud.frame(p, realDt, settings);
    { // 13/11 (pedido dele): aviso de quem pegou objetivo/sequencia SEMPRE abaixo do painel do objetivo do modo (Contrabando, Cofre, Bonde, Bomba...)
      const now = performance.now();
      if (now - (G.evTopT || 0) > 1000) { G.evTopT = now; // 19/11: 1x por s (getBoundingClientRect força layout)
        const ev = $('evStack'); let low = 0;
        for (const id of ['hsBar', 'escBar', 'bombBar']) { const e = $(id); if (!e || e.hidden || getComputedStyle(e).display === 'none') continue; const r = e.getBoundingClientRect(); if (r.height && r.left < innerWidth / 2 + 120 && r.right > innerWidth / 2 - 120 && r.top < innerHeight * 0.4) low = Math.max(low, r.bottom); }
        const want = low ? Math.round(low + 8) + 'px' : ''; if (ev && ev.style.top !== want) ev.style.top = want;
        // equipamento de campo (13/11, pedido dele: menor e fora do meio): no PC ao lado da vida, no celular ao lado do analogico
        // 13/11 (pedido dele): PC volta pro centro de baixo como era; so o celular encaixa ao lado do analogico
        const fh = $('fieldHud'), anchor = isTouch ? document.querySelector('#touch .stick') : null;
        if (fh && !isTouch && fh.classList.contains('docked')) fh.classList.remove('docked');
        if (isTouch) applyHudPieces(document.body.classList.contains('hudedit') ? heLayout : settings.hudLayout); // peca criada depois (minimapa, sequencias) ganha o lugar salvo
        if (fh && anchor) { const r = anchor.getBoundingClientRect(); if (r.width) { fh.classList.add('docked'); fh.style.setProperty('--fh-x', Math.round(r.right + 14) + 'px'); fh.style.setProperty('--fh-b', Math.round(innerHeight - r.bottom + (isTouch ? 6 : 0)) + 'px'); } } }
    }
    { // anel de recarga em volta da mira
      const rf = Math.max(0, ...(p.akRefill || [0])), spinOn = rf > 0 && p.akRefillD > 0; // 13/11: o giro da Sentenca no akimbo tambem enche o anel
      const on = p.alive && ((p.reloadT > 0 && p.reloadDur > 0) || spinOn), rr = $('reloadRing');
      if (on !== rr.classList.contains('on')) rr.classList.toggle('on', on);
      if (on) $('rrBar').style.strokeDashoffset = (100 * (p.reloadT > 0 ? p.reloadT / p.reloadDur : rf / p.akRefillD)).toFixed(1);
    }
    if (settings.xhair === 'dyn') { // mira dinamica: troca o formato quando muda a arma ou o jeito de atirar
      const mode = p.stats(p.wpn).st.mode || (WEAPONS[p.wpn]?.auto ? 'auto' : 'semi'), xk = p.wpn + mode;
      if (xk !== G.xhKey) { G.xhKey = xk; applyCrosshair($('cross'), settings, { wpn: p.wpn, mode }); }
    } else G.xhKey = null;
    { const run = !!(p.alive && (p.sprint || p.tac) && !(p.adsK > 0.05)); if (run !== G.xhRun || G.xhKey !== G.xhRunKey) { G.xhRun = run; G.xhRunKey = G.xhKey; $('cross').classList.toggle('run', run); } } // 25/11: correndo = setinha pra cima (so escreve quando muda)
    hud.countIn(G.snap);
    hud.threat(G, settings.threatRing !== false && G.mode !== 'bomb' && G.mode !== 'borroes'); // plantar a bomba: sem anel de passos e tiros (regra dele). 27/11 b (pedido dele): indicador de inimigo so no PvP (Noite dos Borroes, Arte-Final e Galinheiro sem)
    hud.bomb(G);
    // bomba no chao ou plantada: aparece; plantada pisca e apita cada vez mais rapido
    const BS = G.snap?.bomb;
    bombMesh.visible = G.mode === 'bomb' && !!BS && (BS.state === 'dropped' || BS.state === 'planted');
    if (bombMesh.visible) {
      bombMesh.position.set(BS.pos[0], BS.pos[1] + 0.02, BS.pos[2]);
      const planted = BS.state === 'planted', period = planted ? Math.max(0.12, Math.min(1, (G.snap.time || 0) / 30)) : 1.2;
      bombBeep -= realDt;
      if (bombBeep <= 0) { bombBeep = period; if (planted) audio.play('ui_click', { pos: [BS.pos[0], BS.pos[1] + 0.3, BS.pos[2]], vol: 0.7, rate: 1.8, jitter: 0 }); }
      bombMesh.userData.light.visible = bombBeep > period * 0.5 || !planted;
    }
    matchVote.tick();
    if (G.snap) { hud.objectives(G.snap, camera, G.me); hud.radar(G, camera); hud.nadeWarn(G, camera); hud.streaks(G, G.snap); }
    hud.compass(G, camera);
    G.hurtFlash = Math.max(0, (G.hurtFlash || 0) - realDt * 1.2);
    const low = p.alive ? Math.max(0, (40 - p.hp) / 40) * 0.5 : 0.4;
    film.uniforms.hurt.value = podium.on || (replay.on && G.endInfo) ? 0 : Math.min(1, G.hurtFlash + low); // 14/11 (pedido dele): morto no fim, o veu da morte ficava por cima do podio
    const rpScope = replay.on && replay.bigScope && replay.fpVm && G.specVm === 'replay'; // tela de morte com luneta (07/11)
    if ((big && p.adsK > 0.3 && p.alive && !replay.on) || rpScope) {
      scopeOn = true;
      camera.updateMatrixWorld();
      scopeCam.position.copy(camera.position);
      scopeCam.quaternion.copy(camera.quaternion);
      scopeCam.fov = scopeFov(rpScope ? vm.sight()?.zoom || 3 : zoom);
      scopeCam.updateProjectionMatrix();
    }
  } else {
    menuT += realDt;
    modeTipsHide();
    { const m = G.lobbyCfg?.mode, hr = new Date().getHours(), ln = (G.state === 'lobby' && G.lobbyCfg?.tod === 'night' && m !== 'borroes' && m !== 'arte') || (G.state === 'menu' && (hr >= 18 || hr < 6)); // 14/11 (pedido dele): SO o menu inicial segue o relogio de quem joga (18h-6h = noite) // lobby ja mostra o mapa no horario escolhido, em todo modo (08/11); chamado todo quadro: trocar de mapa no lobby monta um cenario novo, ainda de dia
      G.nightOn = ln; world?.setNight?.(ln); for (const r of G.remotes.values()) nightChar(r.char, ln); }
    film.uniforms.smoke.value = 0; // veu da fumaca nao fica preso fora da partida
    // lobby (07/11, pedido dele): tomadas de cinema pelo mapa com fade entre elas; menu e mapa sem tomada boa: a orbita de sempre
    const fade = G.state === 'lobby' ? lobbyCam.frame(realDt, G.M, camera) : null;
    if (fade === null) {
      const a = menuT * 0.06;
      camera.position.set(Math.sin(a) * 46, 14 + Math.sin(menuT * 0.2) * 3, Math.cos(a) * 46);
      camera.lookAt(0, 4, 0);
      camera.fov = 55; camera.updateProjectionMatrix();
    }
    film.uniforms.fade.value = fade || 0;
    vmPass.enabled = false;
    film.uniforms.hurt.value = 0;
  }
  if (G.state !== 'lobby' && film.uniforms.fade.value) film.uniforms.fade.value = 0;
  // luneta (05/11, pedido dele: o FPS caia ao abrir, 66 pra 49 medido): a imagem do vidro desenha o mapa inteiro de novo. Se o quadro passa de 17 ms, o
  // vidro desenha sem os contornos (metade das chamadas); passou de 18,5 ms, tambem atualiza um quadro sim, outro nao. A folga evita ficar trocando. Termica: mascara a cada 3
  G.frameAvg = (G.frameAvg ?? realDt) + (realDt - (G.frameAvg ?? realDt)) * 0.05;
  if (scopeOn) {
    G.scopeTick = (G.scopeTick || 0) + 1;
    if (settings.scopeQ === 'full') { G.scopeLite = false; G.scopeHalf = false; } else { // Ajustes > Luneta: qualidade cheia desliga a economia
    if (G.frameAvg > 0.017) G.scopeLite = true; else if (G.frameAvg < 0.0115) G.scopeLite = false;
    if (G.frameAvg > 0.0185) G.scopeHalf = true; else if (G.frameAvg < 0.0125) G.scopeHalf = false; }
    if (!G.scopeHalf || G.scopeTick % 2 === 0 || !G.scopeDrawn) {
      if (G.scopeLite) outlinesOn(false);
      renderer.setRenderTarget(scopeRT);
      renderer.render(scene, scopeCam);
      if (vm.sight()?.kind === 'thermal' && (G.scopeTick % 3 === 0 || !G.scopeDrawn)) thermalMask();
      renderer.setRenderTarget(null);
      if (G.scopeLite) outlinesOn(true);
      G.scopeDrawn = true;
    }
  } else G.scopeDrawn = false;
  const lensU = vm.gun?.userData?.scope?.lens?.material?.uniforms;
  if (lensU?.uStep) lensU.uStep.value = G.player?.zoomStep ? 1 : 0;
  const fwd = camera.getWorldDirection(tmpV.clone());
  audio.setListener(camera.position, fwd, new THREE.Vector3(0, 1, 0));
  if (podium.on) { // palco no proprio mapa: so os 3 aparecem, a arma e os outros bonecos saem de cena
    podium.frame(realDt, camera); podPad(); vmPass.enabled = false;
    for (const r of G.remotes.values()) r.char.root.visible = false;
    for (const m of G.blimpMeshes) m.visible = false; if (G.strikes) G.strikes.root.visible = false;
    for (const g of G.gunDrops.values()) g.visible = false; for (const k of objectives?.pickups || []) k.g.visible = false; // arma no chao nao atravessa o tambor
    podProps(false);
  }
  // com a luneta aberta a cena ja atualizou as matrizes neste quadro: nao percorre tudo de novo
  if (scopeOn && G.scopeDrawn) scene.matrixWorldAutoUpdate = false;
  const farBack = keepStreaksInView(); // sequencias sempre a vista (07/11): o que passou da nevoa e desenhado mais perto, encolhido na mesma proporcao
  { const rT0 = performance.now(); composer.render(realDt); PERF.rnd.push(performance.now() - rT0); } // so o desenho (relatorio de desempenho)
  for (const [o, p, sc] of farBack) { o.position.copy(p); o.scale.copy(sc); }
  scene.matrixWorldAutoUpdate = true;
  G.clipRec?.draw(); // clipe gravando: copia o quadro na hora (o canvas do jogo nao guarda o desenho)
  if (lineup.chars.some(c => c.root.visible)) { renderer.autoClear = false; renderer.clearDepth(); renderer.render(lineupScene, camera); renderer.autoClear = true; }
}

// Distancia de desenho curta (07/11, pedido dele): nuvens somem, sequencias NUNCA. Dirigivel, balao, biplano, trem e mao que estao
// alem do comeco da nevoa vao pra um ponto na mesma direcao, no comeco dela, com a escala reduzida igual: mesmo tamanho na tela, sem nevoa e sem corte
const _kv = new THREE.Vector3(), _kw = new THREE.Vector3();
function keepStreaksInView() {
  const back = []; if (!scene.fog || G.state !== 'game') return back;
  const lim = scene.fog.near * 0.95, list = [...G.blimpMeshes.filter(m => m.visible && (m.userData.kind === 'blimp' || m.userData.kind === 'bomber' || m.userData.kind === 'heli' || !m.userData.kind)), ...(G.strikes?.root.visible ? G.strikes.root.children.filter(o => o.visible) : [])];
  for (const o of list) {
    o.getWorldPosition(_kw); const d = _kw.distanceTo(camera.position); if (d <= lim) continue;
    back.push([o, o.position.clone(), o.scale.clone()]);
    const k = lim / d; _kv.copy(_kw).sub(camera.position).multiplyScalar(k).add(camera.position);
    if (o.parent) o.parent.worldToLocal(_kv); o.position.copy(_kv); o.scale.multiplyScalar(k);
  }
  if (back.length) scene.updateMatrixWorld();
  return back;
}
$('deadGo').onclick = () => G.net?.send({ t: 'respawn' });
hud.onStreakTap = (id) => { G.streakKind = id; input.edges.add('STREAK'); }; // celular: tocou num selo pronto
const matchVote = new MatchVote({ G, send: (m) => G.net?.send(m), onApplied: () => { if (G.paused) setPaused(false); }, onCloseEditor: () => { $('pause').hidden = !G.paused; } });
G.nameOf = nameOf; G.matchVote = matchVote;
$('pauseMatch').onclick = () => { audio.play('ui_click', { ui: true }); $('pause').hidden = true; matchVote.openEditor(); };
$('pauseTeam').onclick = () => { audio.play('ui_click', { ui: true }); G.net?.send({ t: 'team' }); setPaused(false); };
$('endLobby').onclick = () => { audio.play('ui_click', { ui: true }); $('theend').hidden = true; }; // o placar abre em cima do lobby
$('specNext').onclick = (e) => { e.stopPropagation(); if (G.spec) G.spec.i++; G.spec && (G.spec.map = false); };
$('specMap').onclick = (e) => { e.stopPropagation(); if (G.spec) G.spec.map = !G.spec.map; };
// toque em qualquer lugar da tela de morte tambem renasce
$('dead').addEventListener('pointerdown', (e) => {
  if (G.mode === 'bomb' && G.spec) { G.spec.i++; G.spec.map = false; return; } // espectador: toque troca de colega
  if (!$('deadGo').hidden) { e.preventDefault(); G.net?.send({ t: 'respawn' }); }
});

// ---------- editor do HUD de toque ----------
let heLayout = null;
let heSel = null;
function heSelect(elx) { // botao tocado: o controle Tamanho passa a valer so pra ele
  heSel?.classList.remove('he-sel'); heSel = elx; elx?.classList.add('he-sel');
  const S = $('heScale'); S.disabled = !elx;
  S.value = elx ? heLayout.size[heId(elx)] ?? (elx.dataset.hp ? 1 : heLayout.scale ?? 1) : 1;
}
const heId = (elx) => elx.dataset.hid || elx.dataset.hp;
const heApply = () => applyHudLayout($('touch'), { hudLayout: heLayout }); // botoes + pecas do HUD (vida, minimapa...)
function openHudEditor() {
  heLayout = JSON.parse(JSON.stringify(settings.hudLayout || {}));
  heLayout.pos = heLayout.pos || {}; heLayout.size = heLayout.size || {}; heSelect(null);
  $('pause').hidden = true; $('hudEdit').hidden = false;
  document.body.classList.add('hudedit');
  $('heAlpha').value = heLayout.alpha ?? 1;
  heApply();
}
function closeHudEditor(save) {
  heSelect(null);
  if (save) { settings.hudLayout = heLayout; saveSettings(); }
  applyHudLayout($('touch'), settings);
  if (!save) buildTouch(input, $('touch')); // descarta posicoes arrastadas
  $('hudEdit').hidden = true; document.body.classList.remove('hudedit');
  $('pause').hidden = false;
}
$('pauseHud').onclick = openHudEditor;
$('heSave').onclick = () => { audio.play('pickup', { ui: true, vol: 0.5 }); closeHudEditor(true); };
$('heReset').onclick = () => { heLayout = { pos: {}, size: {} }; settings.hudLayout = null; buildTouch(input, $('touch')); heSelect(null); $('heAlpha').value = 1; hud.tlT = 0; };
$('heScale').oninput = (e) => { if (!heSel) return; heLayout.size[heId(heSel)] = +e.target.value; heApply(); };
$('heAlpha').oninput = (e) => { heLayout.alpha = +e.target.value; applyHudLayout($('touch'), { hudLayout: heLayout }); };
// arrastar: so no modo de edicao (captura antes do botao reagir)
$('touch').addEventListener('pointerdown', (e) => {
  if (!document.body.classList.contains('hudedit')) return;
  // botao da camada de toque; senao, peca do HUD por baixo do dedo (vida, municao, minimapa, sequencias, chat, equipamento: a menor ganha)
  let elx = e.target.closest('[data-hid]');
  if (!elx) {
    const hit = Object.values(HUD_PIECES).map(P => P.q()).filter(Boolean).map(x => [x, x.getBoundingClientRect()])
      .filter(([, r]) => r.width && e.clientX >= r.left - 6 && e.clientX <= r.right + 6 && e.clientY >= r.top - 6 && e.clientY <= r.bottom + 6)
      .sort((a, b) => a[1].width * a[1].height - b[1].width * b[1].height)[0];
    elx = hit?.[0];
  }
  if (!elx) return;
  e.preventDefault(); e.stopPropagation();
  heSelect(elx);
  const x0 = e.clientX, y0 = e.clientY; let dragging = false; // toque parado so seleciona; arrastar move
  const piece = !elx.dataset.hid, cs = getComputedStyle(elx);
  const l0 = parseFloat(cs.left) || 0, t0 = parseFloat(cs.top) || 0, r0 = elx.getBoundingClientRect(); // peca: arrasto relativo, sem sair da tela
  const move = (ev) => {
    if (!dragging && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
    dragging = true;
    if (piece) {
      const dx = Math.max(-r0.left, Math.min(innerWidth - r0.right, ev.clientX - x0)), dy = Math.max(-r0.top, Math.min(innerHeight - r0.bottom, ev.clientY - y0));
      heLayout.pos[heId(elx)] = [+((l0 + dx) / innerWidth * 100).toFixed(2), +((t0 + dy) / innerHeight * 100).toFixed(2)];
    } else {
      const x = Math.max(4, Math.min(96, ev.clientX / innerWidth * 100)), y = Math.max(6, Math.min(94, ev.clientY / innerHeight * 100));
      heLayout.pos[heId(elx)] = [+x.toFixed(1), +y.toFixed(1)];
    }
    heApply();
  };
  const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
  addEventListener('pointermove', move); addEventListener('pointerup', up);
}, true);

// ---------- instalar como app (Android: abre em tela cheia, sem barra do navegador) ----------
// fora da Rovex (site solto), a faixa discreta chamando pra plataforma
$('rovexStrip').hidden = inRovex;
// faixa do Elite Rovex: quem ja e Elite ve o beneficio ativo (o texto troca de chave e segue o idioma)
if (rovexMe?.elite) {
  $('elitePromo').classList.add('on');
  for (const [id, k] of [['epSub', 'epOn'], ['epChip', 'epChipOn']]) { $(id).dataset.i18n = k; $(id).textContent = t(k); }
}
// guest (site proprio sem conta): banner fixo no lugar do Elite, leva pro login/cadastro da Rovex
if (rovexGuest()) {
  $('guestPromo').hidden = false; $('guestPromo').href = AUTH_URL; $('gpName').textContent = rovexGuestName();
  $('elitePromo').hidden = true;
}
// dentro da Rovex (iframe) nao tem "instalar app": o service worker so existe no jogo solto
if ('serviceWorker' in navigator && !inRovex) navigator.serviceWorker.register('./sw.js').catch(() => {});
// instalar: o botao fica sempre no menu (some so com o app ja instalado). Com o atalho do Chrome
// instala direto; sem ele (iPhone, Chrome que ainda nao ofereceu, dentro da Rovex) abre o guia.
let installEvt = null;
// 16/11 (pedido dele): no app de PC o jogo ja esta instalado, sem 'Instalar app'
const IN_APP = !!window.rrDesktop || /RubberRiotDesktop|Electron/.test(navigator.userAgent);
const installed = () => IN_APP || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
const syncInstall = () => { $('installApp').hidden = installed(); };
syncInstall();
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); if (IN_APP) return; installEvt = e; $('gateInstall').hidden = false; syncInstall(); });
addEventListener('appinstalled', () => { installEvt = null; $('installApp').hidden = true; $('gateInstall').hidden = true; });
$('gateInstall').onclick = () => $('installApp').click();
$('installApp').onclick = async () => {
  audio.play('ui_click', { ui: true });
  if (installEvt && !inRovex) {
    installEvt.prompt();
    const r = await installEvt.userChoice.catch(() => null);
    installEvt = null;
    if (r?.outcome === 'accepted') $('installApp').hidden = true;
    return;
  }
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const steps = inRovex ? 'igRovex' : ios ? 'igIos' : /Android/.test(ua) ? 'igAndroid' : 'igPc';
  $('igSteps').innerHTML = t(steps).map(s => `<li>${s}</li>`).join('');
  $('igOpen').hidden = !inRovex;
  $('installGuide').hidden = false;
};
$('igOk').onclick = () => { audio.play('ui_back', { ui: true }); $('installGuide').hidden = true; };
$('installGuide').onclick = (e) => { if (e.target === $('installGuide')) $('installGuide').hidden = true; };

// tela cheia: no menu inicial e na pausa. iPad usa o webkit; iPhone nao deixa pagina ir pra tela cheia (03/11): o
// botao abre o guia "Adicionar a Tela de Inicio" (aberto por la o jogo roda sem a barra do Safari)
// 16/11 (pedido dele): no app de PC a tela cheia e a da JANELA do app (a mesma dos Ajustes > Modo da janela), nao a da pagina
const appFull = () => !!window.rrDesktop?.setWindow && settings.winMode === 'full';
const fsEl = () => appFull() || document.fullscreenElement || document.webkitFullscreenElement;
const fsOk = !!window.rrDesktop?.setWindow || !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
const iosNoFs = !fsOk && /iP(hone|od|ad)/.test(navigator.userAgent) && !navigator.standalone;
const syncFs = () => {
  const on = !!fsEl();
  $('fsMenu').hidden = !fsOk && !iosNoFs; $('pauseFs').hidden = !fsOk && !iosNoFs;
  $('fsMenu').classList.toggle('on', on);
  $('fsMenu').setAttribute('aria-label', t(on ? 'fsOff' : 'fsOn'));
  $('pauseFs').textContent = t(on ? 'fsOff' : 'fsOn');
};
const toggleFs = async () => {
  audio.play('ui_click', { ui: true });
  if (iosNoFs) { $('installGuide').hidden = false; return; }
  if (window.rrDesktop?.setWindow) { // app: alterna a janela entre tela cheia e maximizada (e os Ajustes acompanham)
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    settings.winMode = settings.winMode === 'full' ? 'max' : 'full'; saveSettings(); syncFs(); return;
  }
  try {
    const de = document.documentElement;
    if (fsEl()) { G.fsWanted = false; await (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
    else { G.fsWanted = true; await (de.requestFullscreen ? de.requestFullscreen({ navigationUI: 'hide' }) : de.webkitRequestFullscreen?.()); if (G.state === 'game' && isTouch) await screen.orientation?.lock?.('landscape').catch(() => {}); }
  } catch { /* navegador recusou */ }
};
// 08/11 (pedido dele): celular que saiu da tela cheia sozinho (fim da partida, voltar do Android, troca de app) volta pra ela
// no proximo toque no menu. So se ele nao desligou pelo botao (fsWanted)
addEventListener('pointerup', (e) => {
  if (!isTouch || !G.fsWanted || fsEl() || iosNoFs || e.target.closest?.('#fsMenu, #pauseFs, a[target]')) return;
  const de = document.documentElement;
  try { (de.requestFullscreen ? de.requestFullscreen({ navigationUI: 'hide' }) : de.webkitRequestFullscreen?.())?.catch?.(() => {}); } catch { /* recusou */ }
}, true);
$('fsMenu').onclick = toggleFs;
$('pauseFs').onclick = toggleFs;
document.addEventListener('fullscreenchange', syncFs);
document.addEventListener('webkitfullscreenchange', syncFs); // iPad
syncFs();

// ---------- partida ----------
const BOOT_T = performance.now();
(async () => {
  setLang(getLang());
  ui.markNewChallenges?.(); // a traducao reescreve o texto do botao e levava o selo de "novo" junto
  applySettings();
  const B = window.__rrBoot;
  B?.set(0.6);
  await Promise.race([loadArsenal(), new Promise(r => setTimeout(r, 6000))]);
  // 08/11: rede lenta passou dos 6 s: a sua arma pode ter saido provisoria; quando tudo chegar ela e remontada
  loadArsenal().then(() => idleWarmGuns()).catch(() => {});
  loadArsenal().then(() => { const p = G.player; if (p?.alive && vm.gun?.userData.provisional && !G.specVm) vm.setWeapon(p.wpn, p.lo(p.wpn), true); ui.refreshSmith?.(); }).catch(() => {});
  await document.fonts.ready.catch(() => {});
  // celular: o pavio chega na bomba e a tela de entrada espera o toque em Jogar (o toque ja pediu tela cheia
  // e deitado); so ai sai e a abertura de sempre continua
  if (B && $('boot')) {
    B.set(1); B.ready = true;
    $('boot').classList.add('ready'); $('bootState').textContent = B.T.ready;
    if (!B.tapped) await new Promise(r => { B.wait = r; });
    $('boot').classList.add('out'); setTimeout(() => $('boot')?.remove(), 400);
    audio.init();
  }
  window.__rrBootGoneAt = performance.now() + 400; // 10/11: popups de abertura (Elite, Novidades) so depois do loader sair e o mapa aparecer
  fx = new FX(scene);
  G.fx = fx;
  G.strikes = new StrikeView(scene, fx); // Biplano, Trem, Balao Bombardeiro, Mao do Animador
  if (SS) {
    // tela dividida: sem abertura nem cartaz; entra direto na partida da pagina de cima
    $('splash')?.remove(); $('menu').classList.remove('intro'); $('menu').hidden = true;
    window.__ssWake = () => audio.init(); // a pagina de cima chama no primeiro clique/tecla (som precisa de gesto)
    // o quadro so comeca depois de conectar: o 'welcome' (na fila) monta o mapa antes do primeiro desenho
    startGame(new SplitNet(SS.slot), rovexMe?.name || settings.name || 'Jogador ' + (SS.slot + 1)).catch(e => console.warn('tela dividida', e)).finally(frame);
    return;
  }
  startAttract();
  irisEl.style.setProperty('--ir', '0vmax'); irisEl.dataset.r = 0;
  frame();
  // abertura: a logo da Rovex fica um instante sozinha, some, a iris abre o jogo e so ai o cartaz entra
  const minLogo = 1700 - (performance.now() - BOOT_T);
  if (minLogo > 0) await new Promise(r => setTimeout(r, minLogo));
  $('splash').classList.add('out');
  await new Promise(r => setTimeout(r, 380));
  $('splash').remove();
  await iris(150, 1200);
  $('menu').classList.remove('intro');
  funil('carregou');
  // primeira vez no jogo: tour do cartaz mostrando o que cada botao faz (convite direto pra sala pula)
  if (!homeTourSeen() && !inviteRoom) setTimeout(() => { if (G.state === 'menu' && ui.screen === 'home' && !$('menu').hidden) startHomeTour({ touch: isTouch }); }, 900);
  const wake = () => { audio.init(); audio.music(true, menuTrack()); removeEventListener('pointerdown', wake); removeEventListener('keydown', wake); };
  addEventListener('pointerdown', wake); addEventListener('keydown', wake);
})();

// fumaca e fogo das granadas novas (04/11): nuvem = sprites grandes cinza (tapam de verdade a visao); fogo = baforadas
let SMOKE_TEX = null;
function smokeTex() { if (SMOKE_TEX) return SMOKE_TEX; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, 'rgba(225,222,214,1)'); gr.addColorStop(0.6, 'rgba(205,202,194,.95)'); gr.addColorStop(1, 'rgba(200,197,190,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return (SMOKE_TEX = new THREE.CanvasTexture(c)); }
// Fumaca (04/11, otimizada): era 26 sprites = 26 desenhos por nuvem. Agora 14 bolas numa malha instanciada (1 desenho), a
// geometria e uma so pra todas as nuvens e cada nuvem so tem o proprio material (uniform de opacidade). Teto de 4 nuvens.
const SMOKE_MAX = 3; // 07/11 (pedido dele: fumaca pesada quando usada muito): era 4
let SMOKE_GEO = null, SMOKE_MAT = null;
function smokeGeo() {
  if (SMOKE_GEO) return SMOKE_GEO;
  const g = new THREE.InstancedBufferGeometry(), N = 10 /* 07/11: era 14 (bolas um pouco maiores cobrem igual) */, off = new Float32Array(N * 3), size = new Float32Array(N);
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  for (let i = 0; i < N; i++) { const a = i * 2.4, r = 1 + (i % 5) * 0.85; off.set([Math.cos(a) * r, 0.9 + (i * 0.37 % 1) * 3, Math.sin(a) * r], i * 3); size[i] = 2.6 + (i * 0.61 % 1) * 1.4; }
  g.setAttribute('aOff', new THREE.InstancedBufferAttribute(off, 3)); g.setAttribute('aSize', new THREE.InstancedBufferAttribute(size, 1));
  g.instanceCount = N; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2, 0), 9);
  return (SMOKE_GEO = g);
}
function smokeCloud(pos, dur) {
  const list = G.smokeFx || []; if (list.length >= SMOKE_MAX) list[0].t = Math.max(list[0].t, list[0].dur - 1.5); // a mais velha comeca a sumir
  SMOKE_MAT ||= new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { tMap: { value: smokeTex() }, uOp: { value: 0 } },
    vertexShader: 'attribute vec3 aOff; attribute float aSize; varying vec2 vUv; varying float vNear; void main() { vUv = position.xy * 0.5 + 0.5; vec4 mv = modelViewMatrix * vec4(aOff, 1.0); vNear = smoothstep(0.8, 3.2, -mv.z); mv.xy += position.xy * aSize; gl_Position = projectionMatrix * mv; }', // 07/11: bola colada na camera some (cobria a tela inteira, camada sobre camada); o veu de dentro vem do filtro
    fragmentShader: 'uniform sampler2D tMap; uniform float uOp; varying vec2 vUv; varying float vNear; void main() { vec4 c = texture2D(tMap, vUv); float a = c.a * uOp * vNear; if (a < 0.01) discard; gl_FragColor = vec4(c.rgb, a); \n#include <colorspace_fragment>\n }',
  });
  const mat = SMOKE_MAT.clone(); mat.uniforms.tMap.value = smokeTex();
  const grp = new THREE.Mesh(smokeGeo(), mat); grp.position.set(pos[0], pos[1], pos[2]); grp.rotation.y = Math.random() * 6.28; scene.add(grp);
  return { grp, mat, t: 0, dur, pos: [pos[0], (pos[1] || 0) + 2, pos[2]] };
}
const tmpSmoke = new THREE.Vector3();
// boneco de noite (07/11): material proprio com brilho (emissive) na cor dele, pra ser visto no escuro sem luz de verdade.
// Os materiais toon sao compartilhados com o cenario (cache por cor): por isso clona so os do boneco, e devolve de dia
// 13/11 (pedido dele: "ainda ficam esbranquiçados, precisa ficar a mesma cor do dia"): o brilho somado (emissive) lavava a
// cor pro branco. Agora o boneco multiplica a luz que recebe pelo ganho dia/noite (world.nightGain): mesma cor do dia, sem
// somar branco nenhum. O gancho do shader encadeia o da skin/camo/estampa (clone() do three nao leva o onBeforeCompile)
const NIGHT_GAIN = { value: new THREE.Vector3(1, 1, 1) };
function nightChar(c, on) {
  if (!c?.root || !!c._night === on) return;
  c._night = on;
  if (on && world?.nightGain) NIGHT_GAIN.value.copy(world.nightGain());
  c.root.traverse(o => {
    if (!o.isMesh || !o.material || Array.isArray(o.material)) return;
    if (on) {
      if (!o.material.isMeshToonMaterial || o.userData.dayMat) return;
      const d = o.material, m = d.clone(), prev = d.onBeforeCompile, key = d.customProgramCacheKey?.bind(d);
      m.userData = d.userData;
      m.onBeforeCompile = (sh, r) => {
        if (prev && prev !== THREE.Material.prototype.onBeforeCompile) prev.call(d, sh, r);
        sh.uniforms.uNightGain = NIGHT_GAIN;
        sh.fragmentShader = 'uniform vec3 uNightGain;' + String.fromCharCode(10) + sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight *= uNightGain;' + String.fromCharCode(10) + '#include <opaque_fragment>');
      };
      m.customProgramCacheKey = () => (key ? key() : '') + '|night';
      o.userData.dayMat = d; o.material = m;
    }
    else if (o.userData.dayMat) { o.material.dispose(); o.material = o.userData.dayMat; delete o.userData.dayMat; }
  });
}
// dirigivel/biplano derrubado (10/11, pedido dele: "deve ter a animacao de explosao"): a malha sai da lista do snapshot
// (senao some no proximo quadro) e cai: desinfla, embica de nariz, gira, solta explosoes pelo casco e estoura no chao
function wreckBlimp(pos, heli) {
  let best = null, bd = 18 * 18;
  for (const m of G.blimpMeshes) { if (heli && !m.userData.heli) continue; const d = m.position.distanceToSquared(tmpV.fromArray(pos)); if (d < bd) { bd = d; best = m; } }
  if (!best) return;
  G.blimpMeshes = G.blimpMeshes.filter(m => m !== best);
  (G.wrecks ||= []).push({ m: best, t: 0, vy: 0, spin: (Math.random() < 0.5 ? -1 : 1) * (best.userData.heli ? 4.2 : 0.6 + Math.random() * 0.5), boomT: 0.15, s0: best.scale.clone(), heli: !!best.userData.heli });
}
function tickWrecks(dt) {
  if (!G.wrecks?.length) return;
  for (const w of G.wrecks) {
    if (w.leave) { // helicoptero que acabou o tempo: sobe, acelera pra fora do mapa e some (25/11)
      const m = w.m, hl = m.userData.heli; w.t += dt; const out = tmpV.set(m.position.x, 0, m.position.z).normalize();
      m.position.addScaledVector(out, dt * (6 + w.t * 14)); m.position.y += dt * (3 + w.t * 4); m.rotation.x += (-0.3 - m.rotation.x) * Math.min(1, dt * 2);
      if (hl?.rotor) hl.rotor.rotation.y += dt * 30; if (hl?.tail) hl.tail.rotation.x += dt * 36;
      if (w.t > 4) { w.done = true; scene.remove(m); }
      continue;
    }
    if (w.heli) { // derrubado (25/11): rotor ainda gira, o corpo roda em volta de si caindo e fumacando, explode no chao
      const hl = w.m.userData.heli; if (hl?.rotor) hl.rotor.rotation.y += dt * 14; if (hl?.tail) hl.tail.rotation.x += dt * 6;
      if (Math.random() < dt * 30) fx.puff(w.m.position.toArray(), 1, 1, PAL.dark, 0.9);
    }
    const m = w.m; w.t += dt; w.vy -= 9 * dt;
    m.position.y += w.vy * dt;
    m.rotation.x += dt * 0.55 * Math.min(1, w.t); m.rotation.y += w.spin * dt; m.rotation.z += w.spin * 0.4 * dt;
    const k = Math.min(1, w.t / 1.6);
    if (w.heli) m.rotation.x = Math.min(0.5, m.rotation.x); /* 25/11: helicoptero roda sem embicar */ else if (m.userData.morphs?.length) { // 14/11: bombardeiro do Blender murcha DE VERDADE (forma 'murcho'); o contorno nao tem a forma e some
      const km = k * k * (3 - 2 * k); for (const b of m.userData.morphs) b.morphTargetInfluences[0] = km;
      if (!w.noLines) { w.noLines = true; for (const l of m.userData.lines || []) l.visible = false; }
    } else m.scale.set(w.s0.x * (1 - 0.25 * k), w.s0.y * (1 - 0.55 * k), w.s0.z * (1 - 0.15 * k)); // desinflando
    if ((w.boomT -= dt) <= 0) { w.boomT = (w.heli ? 0.45 : 0.22) + Math.random() * 0.12; const p = m.position, r = (w.heli ? 1.2 : 3) * m.scale.x; fx.explosion([p.x + (Math.random() - 0.5) * r, p.y + (Math.random() - 0.5) * 1.5, p.z + (Math.random() - 0.5) * r]); fx.puff([p.x, p.y, p.z], 3, 1.4, PAL.dark, 0.9); }
    const down = raycast(G.M, [m.position.x, m.position.y, m.position.z], [0, -1, 0], 300).dist, floor = Number.isFinite(down) ? m.position.y - down : 0;
    if (m.position.y <= floor + 0.8 || w.t > 6) {
      w.done = true; const p = [m.position.x, floor + 0.5, m.position.z];
      fx.explosion(p); fx.explosion([p[0] + 2.5, p[1] + 1, p[2]]); fx.explosion([p[0] - 2, p[1] + 1.5, p[2] + 2]); fx.explosion([p[0], p[1] + 3, p[2] - 2.5]);
      fx.word('KABRUM!', [p[0], p[1] + 3, p[2]], 4, 1); fx.splat([p[0], 0, p[2]], 6, 0x2a2724);
      audio.play('explosion', { pos: p, vol: 1, key: 'wreck', max: 2 }); { const d = camera.position.distanceTo(m.position); if (d < 60) G.shake(0.5 * (1 - d / 60)); }
      scene.remove(m);
    }
  }
  G.wrecks = G.wrecks.filter(w => !w.done);
}
function tickNadeFx(dt) {
  tickWrecks(dt);
  if (G.burnT > 0 && (G.burnT -= dt) <= 0) audio.loop('burn', 0); // parou de queimar: o fogo some suave
  for (const s of G.smokeFx || []) { s.t += dt; s.mat.uniforms.uOp.value = Math.min(0.95, s.t * 1.5) * Math.min(1, (s.dur - s.t) / 2); s.grp.rotation.y += dt * 0.05; if (s.t >= s.dur) { scene.remove(s.grp); s.mat.dispose(); } }
  if (G.smokeFx) G.smokeFx = G.smokeFx.filter(s => s.t < s.dur);
  // dentro da nuvem: veu cinza no filtro de filme (1 passada que ja roda) em vez de dezenas de camadas transparentes na tela toda
  let veil = 0; for (const s of G.smokeFx || []) { const d = camera.position.distanceTo(tmpSmoke.set(s.pos[0], s.pos[1], s.pos[2])); veil = Math.max(veil, Math.min(1, Math.max(0, (5.6 - d) / 2.4)) * s.mat.uniforms.uOp.value); }
  film.uniforms.smoke.value = veil;
  for (const f of G.fires || []) { f.t -= dt; f.acc += dt; if (f.acc > 0.12) { f.acc = 0; const a = Math.random() * 6.28, r = Math.random() * 3.6; fx.puff([f.pos[0] + Math.cos(a) * r, (f.pos[1] || 0) + 0.3, f.pos[2] + Math.sin(a) * r], 2, 0.7, Math.random() < 0.5 ? 0xf08a2a : 0xffc24a, 0.5); } }
  if (G.fires) G.fires = G.fires.filter(f => f.t > 0);
  // Grudenta: a poca encolhe no ultimo segundo e sai; eu dentro de uma do outro time = grudado (o grude dura um tico depois de sair)
  if (G.goos?.length || G.gooT > 0) {
    const me = G.player?.pos; let inside = false;
    for (const z of G.goos || []) {
      z.t -= dt; const k = Math.min(1, z.t / 0.8, (z.dur - z.t) / 0.15 + 0.2); z.m.scale.set(z.r * k, 1, z.r * k);
      if (me && !z.mine && G.player.alive && (me[0] - z.pos[0]) ** 2 + (me[2] - z.pos[2]) ** 2 < z.r * z.r && Math.abs(me[1] - z.pos[1]) < 1) inside = true;
      if (z.t <= 0) scene.remove(z.m);
    }
    if (G.goos) G.goos = G.goos.filter(z => z.t > 0);
    if (inside && !(G.gooT > 0)) { hud.message(t('gooStuck'), 1.6); fx.word(t('gooWord'), [me[0], me[1] + 1.8, me[2]], 1.2, 0.6); }
    G.gooT = inside ? NADES.goo.linger : Math.max(0, (G.gooT || 0) - dt);
  }
}
