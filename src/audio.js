import { GAME_VERSION } from '../shared/version.js';
import { SS } from './ssboot.js';
// Audio fluido: todo sample e' aparado (silencio da ponta), normalizado e ganha
// micro-fade nas pontas; vozes da mesma chave saem com fade em vez de corte seco.
const NAMES = ['pistol', 'smg', 'rifle', 'shotgun', 'sniper', 'minigun', 'reload',
  'hit', 'hitmarker', 'death', 'jump', 'step', 'step2', 'land', 'pickup', 'slide', 'flag', 'capture', 'ui', 'ui_hover',
  'ui_click', 'ui_back', 'iris', 'levelup', 'unlock', 'empty', 'swap', 'ads', 'whoosh', 'headshot', 'killstamp', 'music',
  'reward_card', 'reward_fanfare', 'reward_section', 'chat_pop', // recompensa do Elite (10/11): sino de cada premio + fanfarra
  'safetick', 'siren', 'cashreg', // Roube o Cofre
  'planefly', 'trainwhistle', 'bomberdrone', 'helirotor', 'tr_loot', 'tr_breach', 'pump_rack', 'eraser', 'firedrop', // sequencias grandes (03/11)
  'explosion', 'pan', // existiam mas nao carregavam: granada e bigorna tocavam ruido sintetico
  'tick', 'go', 'win', 'lose', 'ding', 'poof', 'bolt', // momentos que eram mudos (contagem, rodada, fim, assist, renascer) e o ferrolho
  'umbrella', 'spring', 'hole', 'anvilfall', 'fieldready', 'comic', 'prestige', // equipamento de campo, kill cam e prestigio
  'ringbell', 'crowd', 'pump', 'balloon', // ringue de boxe, dupla (bomba de bicicleta) e volta de balao
  'chute', 'wind', 'splat', 'revolver', 'revolver2', 'aa12', 'laser',
  'nukealarm', 'chargeup', 'megashot',
  'saber_on', 'saber_swing', 'saber_hit', // Sabre de Neon (04/11)
  'rocket', 'flamer', 'burn', 'head_pop', 'adv_open']; // 14/11: burn = fogo continuo de quem esta queimando (laco) // 03/11: Bazuca e lanca-chamas // 01/11: alarme da Torta Atomica, carga e tiro do kit da Luneta // ringue de boxe, dupla (bomba de bicicleta) e volta de balao

// sons de tiro (27/11 b): passam pelo nivelamento de volume do polish
const GUN_SFX = /^(g_|sil_)|^(pistol|smg|rifle|shotgun|sniper|minigun|revolver2?|aa12|laser|megashot)$/, GUN_DB = -8;
const STEREO_SFX =new Set(['win', 'lose', 'levelup', 'prestige', 'crowd', 'comic']); // vinhetas de tela, sem posicao: seguem em estereo
// primeiro e ultimo instante com som (limiar baixo: nao corta cauda de nota)
function soundEdges(b) {
  const d = b.getChannelData(0), th = 0.003;
  let i = 0, j = d.length - 1;
  while (i < j && Math.abs(d[i]) < th) i++;
  while (j > i && Math.abs(d[j]) < th) j--;
  return [i / b.sampleRate, (j + 1) / b.sampleRate];
}
// narrador: quantas falas cada situacao tem (vo_<chave>, vo_<chave>_v2, _v3...); scripts/vo-lines/variacoes.json (13/11)
const VO_ALT = {"start": 3, "win": 3, "lose": 3, "tie": 2, "lastmin": 3, "min2": 2, "overtime": 2, "flagtake_red": 3, "flagtake_blue": 3, "flagcap_red": 3, "flagcap_blue": 3, "flagback": 2, "flagwin_red": 2, "flagwin_blue": 2, "zone_red": 3, "zone_blue": 3, "zones3_red": 2, "zones3_blue": 2, "round_red": 2, "round_blue": 2, "round_next": 2, "vault": 2, "cash_red": 2, "cash_blue": 2, "crate_red": 3, "crate_blue": 3, "bombplant": 2, "bombdefuse": 2, "bomb10": 2, "checkpoint": 2, "tramlast": 2, "outbreak": 2, "lastone": 2, "wave": 2, "supply": 2};

class Audio {
  constructor() {
    this.ctx = null;
    this.buf = {};
    this.voices = new Map();
    this.vol = { master: 0.8, music: 0.45, sfx: 1, vo: 0.7 };
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const ctx = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 3.5;
    comp.attack.value = 0.004; comp.release.value = 0.18;
    this.master = ctx.createGain();
    this.master.gain.value = this.vol.master;
    // tela dividida: 2-4 telas tocando o mesmo tiroteio ao mesmo tempo; cada uma mais baixa pra soma nao estourar
    const ssG = ctx.createGain(); ssG.gain.value = SS ? 1 / Math.sqrt(SS.n) : 1;
    this.master.connect(comp).connect(ssG).connect(ctx.destination);
    this.sfxBus = ctx.createGain(); this.sfxBus.connect(this.master);
    // eco do tiro (03/11): um so pra tudo (barato). Atraso com retorno e passa-baixa: cada repeticao mais longe e abafada
    this.echoIn = ctx.createGain(); this.echoIn.gain.value = 0.32;
    const ed = ctx.createDelay(1.5); ed.delayTime.value = 0.21;
    const efb = ctx.createGain(); efb.gain.value = 0.36;
    const elp = ctx.createBiquadFilter(); elp.type = 'lowpass'; elp.frequency.value = 1700;
    this.echoIn.connect(ed); ed.connect(elp); elp.connect(efb); efb.connect(ed); elp.connect(this.master);
    this.uiBus = ctx.createGain(); this.uiBus.gain.value = 0.7; this.uiBus.connect(this.master);
    // narrador (06/11, Callum): canal proprio com volume nos Ajustes; fala por cima da musica sem gritar
    this.voBus = ctx.createGain(); this.voBus.gain.value = this.vol.vo; this.voBus.connect(this.master);
    // musica passa por um "gramofone": passa-faixa + chiado de vinil
    this.musicBus = ctx.createGain(); this.musicBus.gain.value = this.vol.music;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 140;
    this.musicBus.connect(hp).connect(lp).connect(this.master);
    this.crackle();
    for (const n of NAMES) this.load(n);
    if (this.pendGuns) { this.preloadGuns([...this.pendGuns]); this.pendGuns = null; }
    this.preloadVo(['start_a', 'start_b', 'round_next']); // 25/11 (bug dele: 'lights, camera' nao tocava): a contagem ja chega abaixo de 3,4 s depois da tela de loading e a fala de contagem nao espera carregar; agora fica pronta desde que o audio liga
  }

  // som proprio do modelo (01/11): g_<corpo>.mp3 carrega na primeira vez que a arma aparece; ate la (ou sem arquivo) usa o da categoria
  gunSound(body, fallback) {
    if (fallback === 'lmg') fallback = 'rifle'; if (fallback === 'special') fallback = 'shotgun'; // 25/11: Especiais (cada modelo tem o seu g_special_N) // Metralhadora (04/11): sem som de categoria proprio; cada modelo tem o seu (g_lmg_N)
    if (!body) return fallback;
    const n = 'g_' + body;
    if (this.buf[n]) return n;
    if (this.ctx && !this.failed?.has(n)) this.load(n);
    return fallback;
  }

  // tiro com silenciador (05/11, escolha dele na pagina escolha-silenciador): som proprio por categoria. Carrega no 1o uso; ate la o normal abafado
  silSound(wpn) {
    if (!['pistol', 'smg', 'rifle', 'sniper', 'lmg'].includes(wpn)) return null;
    const n = 'sil_' + wpn;
    if (this.buf[n]) return n;
    if (this.ctx && !this.failed?.has(n)) this.load(n);
    return null;
  }
  // carrega o som do modelo antes do 1o tiro (03/11: o 1o disparo saia com o som generico da categoria)
  preloadGuns(bodies) { for (const b of bodies) if (b) { if (this.ctx) this.load('g_' + b); else (this.pendGuns ||= new Set()).add(b); } } // audio ainda desligado: guarda e carrega no init

  // devolve sempre a mesma promessa enquanto carrega: quem chama depois espera junto (05/11: a dança desistia se o arquivo ja estava vindo)
  load(name) {
    if (this.buf[name] || this.failed?.has(name)) return Promise.resolve();
    const now = (this.loading ||= new Map()).get(name); if (now) return now;
    const p = this.fetchSound(name); this.loading.set(name, p);
    return p;
  }
  async fetchSound(name) {
    try {
      const r = await fetch(`./sfx/${name}.mp3?v=${GAME_VERSION}`); // 14/11: versao no endereco = cache de 1 ano (_headers)
      if (!r.ok) { (this.failed ||= new Set()).add(name); this.loading.delete(name); return; }
      const raw = await this.ctx.decodeAudioData(await r.arrayBuffer());
      const pol = name.startsWith('music') || name.startsWith('dn_') || name.startsWith('vo_') ? raw : this.polish(raw, name); // trilha nao passa pelo tratamento de efeito curto
      // arquivo mudo (veio vazio do gerador) = usa o sintetizado
      if (pol) this.buf[name] = pol;
      else (this.failed ||= new Set()).add(name); // 14/11: arquivo mudo virava download + decodificacao A CADA TIRO (gunSound pedia de novo); agora fica no som da categoria
      if (name === (this.track || 'music') && this.wantMusic) this.music(true);
    } catch { /* sem o arquivo, cai no sintetizador */ }
    this.loading.delete(name);
  }

  polish(b, name) {
    const ch = b.numberOfChannels, sr = b.sampleRate;
    const outCh = STEREO_SFX.has(name) ? ch : 1; // 08/11 (memoria): efeito em mono ocupa metade (no 3D o panner ja somava os dois lados)
    let start = b.length, end = 0, peak = 0;
    for (let c = 0; c < ch; c++) {
      const d = b.getChannelData(c);
      for (let i = 0; i < d.length; i++) {
        const a = Math.abs(d[i]);
        if (a > peak) peak = a;
        if (a > 0.025) { if (i < start) start = i; if (i > end) end = i; }
      }
    }
    if (end <= start || peak < 0.05) return null;
    start = Math.max(0, start - Math.floor(sr * 0.002));
    end = Math.min(b.length, end + Math.floor(sr * 0.04));
    const len = end - start;
    const out = this.ctx.createBuffer(outCh, len, sr);
    let g = peak > 0 ? 0.9 / peak : 1;
    // 27/11 b (pedido dele: 'algumas armas com som baixo, deixa equilibrado com som alto de tiro'): o pico igual nao basta (tiro seco
    // de pico alto e pouco corpo soava baixo). Tiro = mede o corpo do estampido (RMS dos 1os 120 ms) e leva todos pro mesmo alvo
    // (-8 dB, o nivel dos tiros mais fortes); o que passa de 0,8 entra num limitador suave (nunca estoura). Medido: iam de -22 a -3 dB
    let lim = false;
    if (GUN_SFX.test(name)) {
      const n = Math.min(b.length - start, Math.floor(sr * 0.12)); let e = 0;
      for (let c = 0; c < ch; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) { const v = d[start + i] * g; e += v * v; } }
      const db = 10 * Math.log10(Math.max(1e-9, e / (n * ch)));
      if (db < -34) return null; // praticamente mudo (g_shotgun_10): fica no som da categoria
      g *= Math.pow(10, Math.max(-4, Math.min(12, GUN_DB - db)) / 20); lim = true;
    }
    const fin = Math.floor(sr * 0.003), fout = Math.min(Math.floor(sr * 0.035), len >> 1);
    let mix = null;
    if (outCh === 1 && ch > 1) { mix = new Float32Array(b.length); for (let c = 0; c < ch; c++) { const d = b.getChannelData(c); for (let i = 0; i < d.length; i++) mix[i] += d[i] / ch; } }
    for (let c = 0; c < outCh; c++) {
      const src = mix || b.getChannelData(c), dst = out.getChannelData(c);
      for (let i = 0; i < len; i++) {
        let v = src[start + i] * g;
        if (lim) { const av = Math.abs(v); if (av > 0.8) v = Math.sign(v) * (0.8 + 0.2 * Math.tanh((av - 0.8) / 0.2)); } // limitador suave do tiro
        if (i < fin) v *= i / fin;
        if (i > len - fout) v *= (len - i) / fout;
        dst[i] = v;
      }
    }
    return out;
  }

  crackle() {
    const ctx = this.ctx, sr = ctx.sampleRate;
    const b = ctx.createBuffer(1, sr * 4, sr);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      d[i] = (Math.random() * 2 - 1) * 0.012;
      if (Math.random() < 0.0004) d[i] += (Math.random() * 2 - 1) * 0.5;
    }
    const s = ctx.createBufferSource(); s.buffer = b; s.loop = true;
    const g = ctx.createGain(); g.gain.value = 0.35;
    s.connect(g).connect(this.musicBus); s.start();
  }

  setVolumes(v) {
    Object.assign(this.vol, v);
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.vol.master, t, 0.05);
    this.musicBus.gain.setTargetAtTime(this.vol.music, t, 0.05);
    this.voBus?.gain.setTargetAtTime(this.vol.vo ?? 0.7, t, 0.05);
  }

  // narrador (06/11): uma fala por vez, nivel constante; a musica so abaixa um pouco enquanto ele fala (cruza com ela).
  // Fala nova durante outra: a de agora termina e a nova entra em seguida (fila de 1; a mais velha da fila cai).
  // 19/11: deixa prontas as falas que tem hora marcada (contagem): carregar na hora atrasava a fala
  preloadVo(keys) { if (!this.ctx) return; for (const k of keys) { this.load('vo_' + k); for (let i = 2; i <= (VO_ALT[k] || 1); i++) this.load('vo_' + k + '_v' + i); } }
  voice(key, o = {}) {
    if (!this.ctx || !(this.vol.vo > 0) || this.voBlock?.()) return; // voBlock: main.js cala ele no Campo de treino (regra dele 06/11)
    // variacoes (13/11, pedido dele): a mesma situacao tem 2-3 falas; sorteia sem repetir a ultima. noBase: so as variacoes
    if (VO_ALT[key] && !o.picked) {
      const opts = [o.noBase ? null : key, ...Array.from({ length: VO_ALT[key] - 1 }, (_, i) => key + '_v' + (i + 2))].filter(Boolean), last = (this.voPick ||= {})[key];
      const pool = opts.length > 1 ? opts.filter(k => k !== last) : opts, pick = pool[Math.floor(Math.random() * pool.length)];
      if (this.voLast?.[key] > this.ctx.currentTime - 6) return; // a situacao (nao a variacao) nao repete em seguida
      this.voPick[key] = pick; (this.voLast ||= {})[key] = this.ctx.currentTime;
      return this.voice(pick, { ...o, picked: true });
    }
    const n = 'vo_' + key, now = this.ctx.currentTime;
    if (this.voLast?.[key] > now - 6) return;           // mesma fala repetida em seguida nao
    // 19/11 (pedido dele: locutor fora de sincronia com a apresentacao do modo nas rodadas novas): fala de CONTAGEM (o.sync) nunca
    // espera. Sem o audio pronto, nao toca atrasada (pula); com outra fala tocando, corta a outra e entra na hora
    if (!this.buf[n]) { if (o.sync) { this.load(n); return; } this.load(n).then(() => this.buf[n] && this.voice(key, o)); return; }
    if (this.voUntil > now + 0.05) { if (!o.sync) { this.voNext = key; return; } try { this.voSrc?.stop(); } catch { /* ja parou */ } this.voNext = null; this.voUntil = now; }
    (this.voLast ||= {})[key] = now;
    const src = this.ctx.createBufferSource(), g = this.ctx.createGain();
    src.buffer = this.buf[n]; g.gain.value = o.vol ?? 0.85;
    src.connect(g).connect(this.voBus); src.start(now + 0.03); this.voSrc = src;
    const dur = this.buf[n].duration; this.voUntil = now + 0.03 + dur;
    this.onVoice?.(key, dur); // legenda (06/11)
    this.duck(0.62, dur + 0.1);
    src.onended = () => { if (this.voSrc === src) this.voSrc = null; else return; const k = this.voNext; this.voNext = null; if (k) this.voice(k); }; // cortada por fala de contagem: nao puxa a fila
  }

  setListener(pos, fwd, up) {
    if (!this.ctx) return;
    if (![pos.x, pos.y, pos.z, fwd.x, fwd.y, fwd.z].every(Number.isFinite)) return;
    const l = this.ctx.listener, t = this.ctx.currentTime;
    if (l.positionX) {
      l.positionX.setTargetAtTime(pos.x, t, 0.02); l.positionY.setTargetAtTime(pos.y, t, 0.02); l.positionZ.setTargetAtTime(pos.z, t, 0.02);
      l.forwardX.setTargetAtTime(fwd.x, t, 0.02); l.forwardY.setTargetAtTime(fwd.y, t, 0.02); l.forwardZ.setTargetAtTime(fwd.z, t, 0.02);
      l.upX.value = up.x; l.upY.value = up.y; l.upZ.value = up.z;
    } else {
      l.setPosition(pos.x, pos.y, pos.z);
      l.setOrientation(fwd.x, fwd.y, fwd.z, up.x, up.y, up.z);
    }
  }

  // fanfarra "lendaria comica" do elite: apito de escorregador subindo, ta-da-DAAA de metais com vibrato
  // e um prato de orquestra no fim (tudo sintetizado, sem sample)
  fanfare(vol = 0.8) {
    if (!this.ctx) return;
    const ctx = this.ctx, t0 = ctx.currentTime + 0.02, out = ctx.createGain();
    out.gain.value = vol * this.vol.sfx; out.connect(this.uiBus);
    // apito subindo
    const w = ctx.createOscillator(), wg = ctx.createGain();
    w.type = 'sine'; w.frequency.setValueAtTime(380, t0); w.frequency.exponentialRampToValueAtTime(1700, t0 + 0.42);
    wg.gain.setValueAtTime(0, t0); wg.gain.linearRampToValueAtTime(0.35, t0 + 0.05); wg.gain.linearRampToValueAtTime(0, t0 + 0.45);
    w.connect(wg).connect(out); w.start(t0); w.stop(t0 + 0.5);
    // metais: ta (G4), da (C5), DAAA (acorde de do maior, segurado com vibrato)
    const brass = (freqs, at, dur, peak) => {
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, at); lp.frequency.linearRampToValueAtTime(3200, at + 0.06); lp.Q.value = 2;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(peak, at + 0.03); g.gain.setTargetAtTime(peak * 0.7, at + 0.05, 0.1); g.gain.setTargetAtTime(0, at + dur, 0.08);
      lp.connect(g).connect(out);
      for (const f of freqs) {
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
        if (dur > 0.5) { const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 6; lg.gain.value = f * 0.012; lfo.connect(lg).connect(o.frequency); lfo.start(at + 0.15); lfo.stop(at + dur + 0.4); }
        o.connect(lp); o.start(at); o.stop(at + dur + 0.4);
      }
    };
    brass([392], t0 + 0.48, 0.12, 0.22);
    brass([523.25], t0 + 0.64, 0.12, 0.22);
    brass([523.25, 659.25, 783.99, 1046.5], t0 + 0.82, 1.15, 0.16);
    // prato: ruido em agudo com cauda longa
    const len = Math.floor(ctx.sampleRate * 1.6), nb = ctx.createBuffer(1, len, ctx.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
    const n = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), ng = ctx.createGain();
    n.buffer = nb; hp.type = 'highpass'; hp.frequency.value = 5200; ng.gain.value = 0.32;
    n.connect(hp).connect(ng).connect(out); n.start(t0 + 0.82);
  }

  // opts: vol, rate, jitter, pos [x,y,z], ui, key, max
  // trilha de dança (05/11): um canal so. A que entra corta a anterior com um fade curto, e a musica de fundo abaixa enquanto toca
  async dance(id) {
    this.danceStop();
    if (!this.ctx || !id) return;
    const name = 'dn_' + id, token = (this.danceTok = (this.danceTok || 0) + 1);
    if (!this.buf[name]) await this.load(name);
    const b = this.buf[name]; if (!b || token !== this.danceTok) return;
    const ctx = this.ctx, g = ctx.createGain(), s = ctx.createBufferSource(), t = ctx.currentTime;
    s.buffer = b; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.45 * this.vol.sfx, t + 0.06); // 05/11 (pedido dele): danca mais baixa (era 0,85)
    s.connect(g); g.connect(this.master || ctx.destination); s.start();
    this.danceOn = { s, g }; s.onended = () => { if (this.danceOn?.s === s) this.danceOn = null; };
    this.duck?.(0.25, Math.max(0.5, b.duration));
  }
  danceStop() {
    this.danceTok = (this.danceTok || 0) + 1;
    const D = this.danceOn; if (!D) return; this.danceOn = null;
    const t = this.ctx.currentTime; D.g.gain.cancelScheduledValues(t); D.g.gain.setValueAtTime(D.g.gain.value, t); D.g.gain.linearRampToValueAtTime(0, t + 0.15); try { D.s.stop(t + 0.16); } catch { /* ja parou */ }
  }
  play(name, o = {}) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const b = this.buf[name];
    const g = ctx.createGain();
    const vol = (o.vol ?? 1) * this.vol.sfx;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.004);
    let node = g;
    if (o.pos && o.pos.every(Number.isFinite)) {
      const p = ctx.createPanner();
      p.panningModel = 'equalpower'; p.distanceModel = 'inverse';
      p.refDistance = 4; p.rolloffFactor = 1.1; p.maxDistance = 120;
      if (p.positionX) { p.positionX.value = o.pos[0]; p.positionY.value = o.pos[1]; p.positionZ.value = o.pos[2]; }
      else p.setPosition(o.pos[0], o.pos[1], o.pos[2]);
      g.connect(p); node = p;
    }
    node.connect(o.ui ? this.uiBus : this.sfxBus);
    if (!o.ui && !o.muffle && !o.dry && this.echoIn && (o.echo ?? /^r?gun/.test(o.key || ''))) node.connect(this.echoIn); // tiro ecoa (silenciador nao)
    let src;
    if (b) {
      src = ctx.createBufferSource();
      src.buffer = b;
      const j = o.jitter ?? 0.06;
      src.playbackRate.value = (o.rate ?? 1) * (1 + (Math.random() * 2 - 1) * j);
    } else {
      src = this.synth(name);
    }
    if (o.muffle) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1300; f.Q.value = 0.6; src.connect(f); f.connect(g); g.gain.linearRampToValueAtTime(vol * 0.42, t + 0.004); } // silenciador: tiro abafado
    else src.connect(g);
    src.start(t);
    if (o.dur) { g.gain.setTargetAtTime(0, t + o.dur, 0.03); src.stop(t + o.dur + 0.2); }
    // vozes da mesma chave: a mais velha sai com fade, nunca corta seco
    const key = o.key || name, max = o.max ?? 4;
    let list = this.voices.get(key);
    if (!list) this.voices.set(key, list = []);
    list.push({ src, g });
    src.onended = () => { const i = list.findIndex(v => v.src === src); if (i >= 0) list.splice(i, 1); };
    while (list.length > max) {
      const v = list.shift();
      v.g.gain.cancelScheduledValues(t);
      v.g.gain.setTargetAtTime(0, t, 0.012);
      try { v.src.stop(t + 0.08); } catch { /* ja parou */ }
    }
    return { src, g };
  }

  stopKey(key, fade = 0.03) {
    const list = this.voices.get(key);
    if (!list || !this.ctx) return;
    const t = this.ctx.currentTime;
    for (const v of list) { v.g.gain.setTargetAtTime(0, t, fade); try { v.src.stop(t + fade * 6); } catch { /* */ } }
    list.length = 0;
  }

  synth(name) {
    const ctx = this.ctx, sr = ctx.sampleRate;
    const len = Math.floor(sr * 0.15);
    const b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0);
    const tone = name.startsWith('ui');
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const tt = i / sr, env = Math.exp(-tt / 0.035);
      if (tone) { d[i] = env * Math.sin(tt * 2 * Math.PI * 880) * 0.3; continue; }
      lp += ((Math.random() * 2 - 1) - lp) * 0.35;
      d[i] = env * (lp * 0.8 + Math.sin(tt * 2 * Math.PI * (90 + 60 * Math.exp(-tt / 0.02))) * 0.6 * Math.exp(-tt / 0.06));
    }
    const s = ctx.createBufferSource(); s.buffer = b;
    return s;
  }

  // track: 'music' (menu/lobby), 'music_m1..4' (partida), 'music_br' (battle royale/dupla).
  // As da partida baixam so quando vao tocar; trocar de faixa faz uma ponte curta entre as duas.
  music(on, track) {
    if (SS && SS.slot > 0) on = false; // tela dividida: musica so na primeira tela
    if (track) this.track = track;
    this.wantMusic = on;
    if (!this.ctx) return;
    const t = this.ctx.currentTime, want = this.track || 'music';
    if (on) {
      if (this.musicSrc?.name === want) return;
      const b = this.buf[want];
      if (!b) { this.load(want); return; } // o load chama de novo quando terminar
      if (this.musicSrc) { const { s, g, name: old } = this.musicSrc; g.gain.setTargetAtTime(0, t, 0.25); s.stop(t + 1.5); if (old !== want) setTimeout(() => { if (this.musicSrc?.name !== old) delete this.buf[old]; }, 2000); } // 08/11 (memoria): a trilha de antes sai (7 MB cada); se voltar, carrega de novo
      const s = this.ctx.createBufferSource();
      s.buffer = b; s.loop = true;
      // loop pelo som de verdade: o mp3 traz uns milissegundos mudos nas pontas
      const [a, z] = soundEdges(b);
      s.loopStart = a; s.loopEnd = z;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (this.musicSrc ? 0.8 : 1.5));
      s.connect(g).connect(this.musicBus); s.start(t, a);
      this.musicSrc = { s, g, name: want };
    } else if (this.musicSrc) {
      const { s, g } = this.musicSrc;
      g.gain.setTargetAtTime(0, t, 0.4); s.stop(t + 2.5);
      this.musicSrc = null;
    }
  }

  // som continuo (vento da queda livre): vol 0 apaga com fade
  loop(name, vol) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime; this.loops ||= {};
    let L = this.loops[name];
    if (!L && vol > 0 && this.buf[name]) {
      const s = this.ctx.createBufferSource(); s.buffer = this.buf[name]; s.loop = true;
      const g = this.ctx.createGain(); g.gain.value = 0; s.connect(g).connect(this.sfxBus); s.start();
      L = this.loops[name] = { s, g };
    }
    if (!L) return;
    L.g.gain.setTargetAtTime(Math.max(0, vol) * this.vol.sfx, t, 0.15);
    if (vol <= 0) { L.s.stop(t + 1); delete this.loops[name]; }
  }

  duck(amount, time = 0.6) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, gain = this.musicBus.gain;
    gain.cancelScheduledValues(t);
    gain.setTargetAtTime(this.vol.music * amount, t, 0.03);
    gain.setTargetAtTime(this.vol.music, t + time, 0.4);
  }
}

export const audio = new Audio();
