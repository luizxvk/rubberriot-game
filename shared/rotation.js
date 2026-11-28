// Rotacao semanal de mapas (25/11, pedido dele: "a cada semana uma rodada de mapas sai e entra a outra").
// Os 12 mapas de arena ficam em 3 grupos de 4. Toda segunda-feira 00:00 (Brasilia) um grupo descansa e os outros 2 ficam no
// sorteio (Jogo Rapido, "auto" do lobby e proxima partida). Os grupos foram montados pra que toda semana sobrem pelo menos
// 2 mapas grandes (Bandeira/Dominacao) e um de cada tamanho. Mapa de objetivo proprio (Cofre, Trem, Escolta, Contrabando,
// Ilha, Tinteiro, Pulo do Gato, Estande) nunca sai. Mesma conta no navegador e no servidor (so depende da data).
export const ROT_GROUPS = [
  ['vila', 'deserto', 'refinaria', 'montagem'],
  ['fabrica', 'becos', 'estaleiro', 'nanquim'],
  ['fronteira', 'feira', 'largo', 'xilindro'],
];
const ROT_MAPS = new Set(ROT_GROUPS.flat());
const WEEK = 7 * 24 * 3600 * 1000;
const EPOCH = Date.UTC(2026, 10, 23, 3, 0, 0); // segunda 23/11/2026 00:00 em Brasilia (UTC-3)
export const rotWeek = (now = Date.now()) => Math.floor((now - EPOCH) / WEEK);
// grupo que descansa nesta semana
export const rotResting = (now = Date.now()) => ROT_GROUPS[((rotWeek(now) % 3) + 3) % 3];
// o mapa esta no sorteio desta semana? (mapa fora dos grupos: sempre)
export const mapInRotation = (id, now = Date.now()) => !ROT_MAPS.has(id) || !rotResting(now).includes(id);
// filtra uma lista; se a semana tirasse todos os mapas daquele modo, devolve a lista inteira (nunca fica sem mapa)
export const rotFilter = (list, now = Date.now()) => { const out = list.filter(id => mapInRotation(id, now)); return out.length ? out : list; };
// quanto falta pra proxima troca (ms)
export const rotLeft = (now = Date.now()) => EPOCH + (rotWeek(now) + 1) * WEEK - now;

// ---------- Rodizio de MODOS (27/11 b, pedido dele: "manter o basico e ir colocando os especiais") ----------
// Fixos ficam sempre no Jogo Rapido. Os especiais entram em dupla, uma dupla por semana (troca segunda 00:00 de Brasilia, junto
// com os mapas, ciclo de 3). Sexta a domingo entra a playlist do fim de semana: Preto no Branco numa semana, Blitz na outra, mais
// Pulo do Gato e Bate-Volta. Modo fora do rodizio continua na sala de amigos (o host escolhe qualquer um no lobby).
export const MODE_FIXED = ['tdm', 'ffa', 'dom', 'ctf', 'bomb', 'br', 'duo', 'galinheiro'];
export const MODE_WEEKLY = [['heist', 'gungame'], ['trem', 'infect'], ['escort', 'smuggle']];
export const MODE_WEEKEND = [['pnb', 'pnb_ffa', 'pnb_ctf', 'pnb_dom'], ['blitz', 'blitz_ctf', 'blitz_dom']];
export const MODE_WEEKEND_ALWAYS = ['bhop', 'bounce'];
const DAY = 24 * 3600 * 1000;
const brDow = (now) => new Date(now - 3 * 3600 * 1000).getUTCDay(); // dia da semana em Brasilia (0 = domingo)
export const isWeekend = (now = Date.now()) => [5, 6, 0].includes(brDow(now));
const mod3 = (w) => ((w % 3) + 3) % 3;
export const weeklyModes = (now = Date.now()) => MODE_WEEKLY[mod3(rotWeek(now))];
export const weekendModes = (now = Date.now()) => [...MODE_WEEKEND[((rotWeek(now) % 2) + 2) % 2], ...MODE_WEEKEND_ALWAYS];
// modos no ar agora (Jogo Rapido e "proxima partida")
export const modesNow = (now = Date.now()) => [...MODE_FIXED, ...weeklyModes(now), ...(isWeekend(now) ? weekendModes(now) : [])];
export const modeInRotation = (id, now = Date.now()) => modesNow(now).includes(id);
// filtra uma lista de modos; se nada sobrar, devolve a lista inteira (nunca fica sem modo)
export const modeFilter = (list, now = Date.now()) => { const s = new Set(modesNow(now)), out = list.filter(m => s.has(m)); return out.length ? out : list; };
// proximas trocas, pro cartao da tela inicial: [{ at, kind: 'week' | 'weekend', modes, mapsOut }] (a de agora primeiro)
export function rotationPlan(now = Date.now(), n = 3) {
  const w = rotWeek(now), out = [];
  for (let i = 0; i < n; i++) {
    const start = EPOCH + (w + i) * WEEK, fri = start + 4 * DAY;
    out.push({ at: start, kind: 'week', modes: MODE_WEEKLY[mod3(w + i)], mapsOut: ROT_GROUPS[mod3(w + i)] });
    out.push({ at: fri, kind: 'weekend', modes: [...MODE_WEEKEND[(((w + i) % 2) + 2) % 2], ...MODE_WEEKEND_ALWAYS] });
  }
  return out.filter(e => e.kind === 'week' ? e.at + WEEK > now : e.at + 3 * DAY > now).slice(0, n + 1);
}
