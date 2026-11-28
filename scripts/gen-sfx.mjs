// Gera os SFX pelo ElevenLabs (sound-generation). Pula o que ja existe.
import fs from 'node:fs';
import path from 'node:path';
const envTxt = fs.readFileSync(path.resolve('../.env.api-keys'), 'utf8');
const KEY = (envTxt.match(/ELEVENLABS_API_KEY\s*=\s*"?([^"\r\n]+)/) || [])[1];
if (!KEY) { console.error('sem ELEVENLABS_API_KEY'); process.exit(1); }
const SFX = {
  pistol: ['single loud pistol gunshot, sharp punchy bang, close mic, dry, short tail, no music', 0.7],
  smg: ['single submachine gun shot, one round only, snappy punchy crack, close, dry, no echo', 0.5],
  rifle: ['single assault rifle gunshot, one round, heavy punchy boom with short crack, close mic, no music', 0.7],
  shotgun: ['big cartoon blunderbuss blast with comedic boom and echo', 1.0],
  sniper: ['classic cartoon sniper rifle shot sound effect, one huge deep booming PUMMM blast, fat low thump with a comedic rubbery bounce and a short rolling echo, exaggerated old cartoon, no ricochet, no music', 1.3], // 30/10: refeito mais PUM (o velho em opcoes/sniper_original.mp3)
  rocket: ['cartoon firework rocket launch whoosh with slide whistle', 1.0],
  minigun: ['cartoon gatling gun rattle, short burst, toy machine', 0.5],
  pan: ['cartoon frying pan bonk hit on head', 0.6],
  explosion: ['1930s cartoon dynamite explosion kaboom with debris', 1.6],
  reload: ['cartoon gun reload, springy clicks and ratchet', 1.0],
  hit: ['cartoon punch impact, loud comedic pow thud, single hit', 0.5],
  hitmarker: ['tiny wood block tick', 0.3],
  death: ['cartoon character defeated, descending slide whistle with bonk', 1.5],
  jump: ['cartoon boing spring jump', 0.5],
  step: ['cartoon soft tiptoe footstep, single', 0.3],
  pickup: ['cartoon pickup ding with xylophone run up', 0.7],
  slide: ['cartoon skid slide whistle down short', 0.6],
  flag: ['old vaudeville trumpet fanfare short', 1.5],
  capture: ['cartoon bicycle horn honk twice', 0.8],
  ui: ['soft piano key plink', 0.3],
  iris: ['old film projector start clatter', 1.5],
  ui_hover: ['very soft muted wooden xylophone tap, gentle', 0.3],
  ui_click: ['cartoon soft button press pop, round and warm', 0.3],
  ui_back: ['soft descending two note xylophone', 0.5],
  step2: ['cartoon soft shoe footstep on wood, single light tap', 0.3],
  land: ['cartoon soft landing thud with tiny spring', 0.4],
  empty: ['dry click of empty toy gun trigger', 0.3],
  swap: ['cartoon weapon swap whoosh with click', 0.5],
  ads: ['soft cloth rustle and metal tick, aim', 0.3],
  whoosh: ['fast cartoon zip whoosh dash', 0.5],
  headshot: ['cartoon bonk on head with bell ding', 0.6],
  killstamp: ['cartoon cymbal crash short with honk', 0.8],
  music: ['1930s ragtime jazz piano and brass loop, upbeat, old gramophone sound, instrumental', 20],
  // Roubo ao Trem (19/11 b): chegada e partida do trem (suaves, sem estourar)
  train_chug: ['old steam locomotive chugging steadily on rails, rhythmic choo choo puffs and wheel clacks, smooth, medium distance, no whistle, no music', 4],
  train_brake: ['steam train braking to a stop at a station, long soft metal brake squeal fading with a big gentle steam hiss at the end, no whistle', 3.5],
  train_door_open: ['old wooden train carriage doors sliding open with a soft clunk, several doors, gentle', 1.5],
  train_door_close: ['old train carriage doors sliding shut one after another, soft wooden thuds and latch clicks', 1.8],
  train_depart: ['steam locomotive starting to leave the station, slow heavy puffs speeding up, wheels starting to roll, smooth, no whistle', 4],
  train_bell: ['old railway station bell ringing a few gentle times, brass, warm, short', 2],
  // 29/10: momentos que estavam mudos (contagem, inicio de rodada, fim, assistencia, renascer)
  tick: ['single cartoon wooden clock tick, short and dry, toy clock', 0.5],
  go: ['short cartoon referee whistle toot, playful, single blow', 0.6],
  win: ['short 1930s vaudeville brass ta-da victory sting, cartoon', 1.8],
  lose: ['cartoon sad trombone wah wah wah, short and funny', 1.8],
  ding: ['tiny soft cartoon bell ding, light and bright', 0.5],
  poof: ['soft cartoon pop poof appear, light puff', 0.5],
  bolt: ['cartoon bolt action rifle cycling, exaggerated springy clack-clunk with a tiny boing, comedic, close, dry, no gunshot', 0.6],
  umbrella: ['cartoon umbrella popping open, quick whoosh and springy fwump, comedic, close, dry', 0.6],
  spring: ['big cartoon spring boing, wobbly bouncy doing-g-g sound, comedic, dry', 0.8],
  hole: ['cartoon portable hole slurp, quick suction pop and slide whistle down then up, comedic', 1.0],
  anvilfall: ['cartoon falling whistle descending pitch then heavy metal clank thud, comedic', 1.6],
  fieldready: ['tiny cartoon toy bell ding with a soft wooden click, light and bright', 0.5],
  comic: ['quick comic book page flip with paper swish and a cartoon stamp thump', 0.8],
  prestige: ['short 1930s vaudeville brass fanfare with drum roll and cymbal, triumphant, cartoon', 2.5],
  ringbell: ['boxing ring bell, two quick loud dings, old 1930s arena, slight echo', 1.2],
  crowd: ['1930s cartoon boxing crowd cheering and whistling, short burst, comedic', 2.0],
  pump: ['cartoon bicycle pump pumping three times, squeaky tchu tchu tchu with air hiss, comedic', 1.4],
  balloon: ['cartoon balloon inflating then floating away with a whistle, comedic, light', 1.2],
  // 30/10: bate-volta (paraquedas)
  chute: ['cartoon parachute popping open, big cloth fwump with a springy boing and a short slide whistle up, comedic', 1.2],
  wind: ['steady falling through the sky wind rush, whooshing air, seamless loop, no music', 3.0],
  splat: ['cartoon character slamming flat into the ground from high up, big comedic splat thud with a squeaky rubber honk', 1.0],
  aa12: ['cartoon automatic shotgun single blast, punchy chunky BLAM with a springy metallic clack, comedic and exaggerated, short tail, no echo, no music', 0.6], // 30/10: AA-12 (Liquidificador)
  revolver: ['classic 1940s theatrical cartoon gunshot sound effect, one big booming rumbling PRRRUMMM blast with a deep rolling low echo, old cartoon pistol shot, comedic and exaggerated, no ricochet, no music', 1.3],
  // 01/11: alarme da Torta Atomica, kit da Luneta e um som proprio pra cada modelo (g_<corpo>)
  nukealarm: ['soft gentle cartoon warning chime, a smooth rising slide whistle into three mellow xylophone notes and a soft wobbly vibraphone shimmer, playful and comedic but calm and pleasant, no siren, no horn, no voice, no music', 2.2], // 01/11: a sirene ficou horrorosa; comico mas suave
  chargeup: ['cartoon charging energy hum rising in pitch, wobbly theremin and springy coil whine building up for three seconds, comedic', 3.0],
  megashot: ['gigantic exaggerated cartoon cannon gunshot, earth shaking KA-BLAMMO with a long rumbling echo, a bell ding and a slide whistle down, comedic and thunderous, no music', 2.0],
  g_pistol_1: ['single real 9mm pistol gunshot, sharp loud snappy crack-bang with a crisp metallic slide clack, tight and punchy, slightly exaggerated cartoon style, mid-high pitch, one shot only, short tail, no music, no voice', 0.5], // 03/11: tiro de verdade (pedido dele; antigo em opcoes/)
  g_pistol_2: ['cartoon automatic pistol shot that sounds like a popcorn kernel popping, poppy pang, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.5],
  g_pistol_3: ['single Desert Eagle .50 magnum pistol gunshot, extremely loud powerful thunderous BOOM with a hard supersonic crack, heavy punch and a short rolling echo, the biggest handgun, slightly exaggerated cartoon style, one shot only, no music, no voice', 0.9], // 03/11: e a Deagle, bem mais forte (antigo em opcoes/)
  g_pistol_4: ['cartoon pistol firing a quick three round burst, tat-tat-tat light and bouncy, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.6],
  g_pistol_5: ['long barrel cartoon target pistol shot, thin whistling crack ping, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.6],
  g_pistol_6: ['single real compact pistol gunshot, loud sharp aggressive bang with a snappy crack and a quick metallic slide clack, punchy, slightly exaggerated cartoon style, mid-high pitch, one shot only, short tail, no music, no voice', 0.5], // 03/11: tiro de verdade (antigo em opcoes/)
  g_pistol_7: ['1940s heavy service pistol cartoon shot, round chunky bang with a short echo, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.6],
  g_pistol_8: ['old broomhandle pistol cartoon shot, woody hollow clack bang, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.6],
  g_pistol_9: ['old soviet style pistol cartoon shot, sharp sparkly crack with a tiny twinkle, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.5],
  g_subfusil_1: ['cartoon submachine gun single shot like a wooden rattle crack, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_2: ['cartoon smg single shot with a buzzing bee like zip, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_3: ['cartoon smg shot with a bouncy waltz like oom-pah thump, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_4: ['cartoon smg single shot with a whooshing windy crack, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_5: ['cartoon smg single shot that sounds like a fast spit ptoo with a bang, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_6: ['cartoon compact smg hip fire shot, short punchy thwack, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_7: ['cartoon smg single shot like a tap dance heel click with a pop, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_8: ['cartoon carbine shot, two quick crisp knocks tok-tok, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_9: ['cartoon smg single shot with an angry hornet sting zzap, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_10: ['cartoon smg single shot like a small tack hammer tink bang, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_12: ['1940s drum magazine submachine gun single shot, fast rattling brrt chunk, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.4],
  g_subfusil_13: ['single real submachine gun gunshot, one 9mm SMG round, fast tight snappy crack with a punchy metallic clack, like an MP5 or Uzi, slightly exaggerated cartoon style, mid-high pitch, one shot only, very short tail, no music, no voice', 0.4], // 03/11: o sanfona ficou horrivel; tiro de SMG de verdade (antigo em opcoes/)
  g_fusil_1: ['cartoon assault rifle single shot, rolling thunder crack, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.6],
  g_fusil_2: ['cartoon rifle shot in a short two round burst with stormy thunderclap, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.6],
  g_fusil_3: ['cartoon precise rifle shot, thin needle like ping crack, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.6],
  g_fusil_4: ['cartoon heavy rifle shot, big fat thudding boom, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.7],
  g_fusil_5: ['cartoon rifle shot, light pattering drizzle crack, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.6],
  g_fusil_6: ['cartoon rifle shot like four barbershop quartet voices going bom in harmony with a bang, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.7],
  g_fusil_7: ['cartoon rifle shot with an electric lightning zap crack, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.6],
  g_fusil_9: ['1940s assault rifle cartoon shot, tinny tin can rattling bang, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.6],
  // 03/11 (pedido dele): o grave dele era horrivel; agora estalado e comico (antigo no scratchpad da sessao)
  flamer: ['short cartoon flamethrower burst, whooshy FWOOOSH of fire with a crackle and a comedic little puff at the end, mid pitch, 1930s rubber hose cartoon, no music, no voice', 0.6], // lanca-chamas (03/11)
  g_pistol_11: ['single cartoon sawed-off double barrel shotgun blast, big chunky KA-BLAM with a scattered buckshot rattle and a comedic springy boing at the end, punchy, mid pitch, not bassy, 1930s rubber hose cartoon, one shot only, short tail, no music, no voice', 0.8], // serrada (03/11)
  g_fusil_13: ['single AK-47 gunshot, the classic sharp loud AK crack-pop with a metallic punch and a short snappy echo, slightly exaggerated cartoon style with a tiny springy rubber twang at the very end, mid-high pitch, not bassy, one shot only, no music, no voice', 0.6], // pipocadeira: som de AK (03/11)
  g_lmg_1: ['single M249 light machine gun shot, one round, heavy fast punchy rattling boom with a metallic clack, close mic, slightly exaggerated cartoon style, short tail, no music', 0.5],
  g_lmg_2: ['single M60 heavy machine gun shot, one round, deep thumping powerful bang with a chunky metallic clack, close mic, slightly exaggerated cartoon style with a tiny rubbery bounce, short tail, no music', 0.55],
  g_fusil_11: ['cartoon rifle shot like a pile driver slam, metallic clang boom, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.7],
  g_fusil_12: ['single designated marksman rifle gunshot, 7.62 DMR, very loud thunderous booming crack with a deep heavy punch and a big rolling outdoor echo, powerful, slightly exaggerated cartoon style, one shot only, no music, no voice', 0.9], // 03/11: DMR estrondoso (antigo em opcoes/)
  g_shotgun_1: ['cartoon blunderbuss shotgun blast, big brassy BLAM with rattling bits, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.9],
  g_shotgun_2: ['cartoon shotgun blast that sounds like a giant sneeze ah-CHOO bang, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 0.9],
  g_sniper_0: ['cartoon sniper rifle shot, long booming crack echoing across a canyon, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 1.2],
  g_sniper_1: ['single real bolt-action sniper rifle gunshot, loud supersonic crack and deep boom with a short outdoor echo, one shot only, no music, no voice', 1.2], // 01/11: ele quer tiro de sniper de verdade (o pica-pau ficou comico demais)
  g_sniper_2: ['cartoon heavy sniper shot like a sledgehammer slam BONG boom, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 1.2],
  g_sniper_3: ['old 1940s bolt action rifle cartoon shot with a ringing ping, single shot, comedic 1930s rubber hose cartoon, short tail, no music, no voice', 1.0],
  g_sniper_4: ['single huge booming cartoon sniper rifle shot, thunderous deep KA-BOOOM blast with a big rolling echo, ending in a loud ringing cast-iron frying pan CLANG tail, exaggerated old cartoon, one shot only, no music, no voice', 1.3], // 03/11: estrondoso como a Luneta, com cauda de panela (antigo no scratchpad)
  // 13/11 (pedido dele): leva do TastyTony, tiro mais realista (mesmo padrao do g_lmg_1 / g_fusil_13)
  g_lmg_3: ['single 5.56 belt-fed light machine gun shot, one round, fast heavy punchy crack-boom with a metallic feed tray clack, close mic, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.55],
  g_lmg_4: ['single Lewis gun WW1 machine gun shot, .303 round, heavy chugging thump with a hollow metallic ring from the cooling shroud, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.6],
  g_lmg_5: ['single Chauchat WW1 automatic rifle shot, slow heavy clunky bang with a rattling long-recoil metallic clank, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.6],
  g_fusil_14: ['single bullpup .280 rifle gunshot, sharp crisp loud crack with a firm punch and a quick short echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.7],
  g_fusil_15: ['single modern 6.8mm battle rifle gunshot, very loud powerful sharp crack with a deep heavy punch and outdoor echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.8],
  g_fusil_16: ['single integrally suppressed rifle shot, quiet subsonic muffled thump pfft with a crisp mechanical bolt clack, no echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.5],
  g_sniper_5: ['single black powder rolling block rifle shot, deep booming old .45-70 blast with a big puff and a rolling outdoor echo, then a heavy metallic breech clack, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 1.3],
  g_sniper_6: ['single .338 bolt action sniper rifle gunshot, extremely loud supersonic crack with a heavy muzzle brake blast and a long outdoor echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 1.3],
  g_subfusil_14: ['single 9mm submachine gun shot, quick dry snappy crack with a light metallic rattle, like a PP-19 Bizon, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.45],
  g_subfusil_15: ['single WW2 9mm submachine gun shot, chunky open-bolt clack-bang, slightly hollow wooden stock knock, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.45],
  g_subfusil_16: ['single MAC-10 machine pistol shot, very fast tight sharp pop-crack with a tinny metallic clack, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.4],
  g_shotgun_4: ['single side-by-side double barrel 12 gauge shotgun blast, huge deep booming BLAM with a punchy thump and outdoor echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 1.0],
  g_shotgun_5: ['single semi-automatic combat shotgun blast, loud punchy 12 gauge boom with a crisp metallic action clack, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.9],
  g_shotgun_6: ['single automatic combat shotgun blast, heavy thudding 12 gauge boom with a rotating cylinder clunk, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.9],
  g_shotgun_7: ['single 10 gauge magnum shotgun blast, enormous thunderous BOOM, very heavy and deep with a long rolling echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 1.1],
  g_pistol_12: ['single integrally suppressed 9mm pistol shot, muffled thwip pop with a light slide clack, quiet, no echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.45],
  g_pistol_13: ['single .357 magnum revolver gunshot, loud sharp booming crack with a heavy punch and a short ringing echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.6],
  g_pistol_14: ['single 9mm machine pistol gunshot, sharp snappy pop with a tinny metallic bolt clack, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.45],
  g_pistol_15: ['single antique flintlock pistol shot, flint snap and pan fizz followed by a deep black powder boom with a smoky puff, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 1.0],
  // 25/11 (pedido dele): as 12 do TastyTony, mesma receita das recentes (arma real + exagero de desenho, um tiro so, cauda curta)
  g_sniper_8: ['single CheyTac M200 .408 long range sniper rifle gunshot, enormous sharp supersonic crack with a massive muzzle brake blast and a very long rolling outdoor echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 1.3],
  g_sniper_9: ['single XR-86 .338 bullpup sniper rifle gunshot, loud tight supersonic crack with a punchy mid boom and a quick metallic snap, outdoor echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 1.2],
  g_sniper_10: ['single Snipex Alligator 14.5mm anti-materiel rifle gunshot, colossal earth shaking cannon like BOOM with a huge muzzle brake blast and a deep long rolling echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 1.4],
  g_sniper_11: ['single L115A3 .338 Lapua bolt action sniper rifle gunshot, very loud clean supersonic crack with a heavy deep thump and a long outdoor echo, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 1.2],
  g_shotgun_8: ['single KelTec KSG 12 gauge shotgun blast, huge deep punchy BOOM with a heavy low thump and a short outdoor echo, only the gunshot itself, no pump, no reload, no clicks, slightly exaggerated cartoon style, short tail, no music, no voice', 0.9], // 26/11: o antigo (com o clack da bomba) virou public/sfx/pump_rack.mp3
  g_shotgun_9: ['single SPAS-12 combat shotgun blast, heavy aggressive 12 gauge BOOM with a deep thud and a chunky metallic action rack, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.9],
  g_shotgun_10: ['single SIX12 revolver cylinder shotgun blast, compact sharp 12 gauge bang with a heavy rotating cylinder clunk click, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.9],
  g_lmg_6: ['single RPD light machine gun shot, one round, 7.62 short rifle round, punchy dry rattling crack with a belt link jingle and a wooden stock knock, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.5],
  g_lmg_7: ['single DP-28 WW2 light machine gun shot, one round, deep heavy chugging thump with a hollow pan magazine clank, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.5],
  g_special_1: ['single cartoon caulking gun shot, a fast wet squelchy SPLORT of thick silicone goo squirting out with a ratcheting trigger clack, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.5], // 25/11: Especiais
  g_special_2: ['single XM25 grenade launcher shot, hollow punchy 25mm THOONK bloop with a metallic mechanical clack, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.8],
  g_special_3: ['single compound crossbow shot, sharp taut string TWANG with a fast whoosh of the bolt and a cam pulley clack, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.8],
  g_lmg_8: ['single Ultimax 100 light machine gun shot, one round, 5.56, smooth fast snappy crack with a light constant recoil spring boing, slightly exaggerated cartoon style, one shot only, short tail, no music, no voice', 0.5],
  // 04/11: Sabre de Neon
  saber_on: ['energy sword igniting, a rising electric neon tube buzz that snaps on with a bright hum, slightly comedic 1930s cartoon flavor, close, short, no music, no voice', 1.0],
  saber_swing: ['fast swing of a humming neon energy blade, doppler whoosh with electric buzz, short and clean, no music, no voice', 0.6],
  saber_hit: ['energy blade striking, sharp electric crackle zap with a sizzling burn, punchy comedic cartoon hit, short, no music, no voice', 0.6],
  // 03/11: Roube o Cofre
  safetick: ['cartoon safe cracking, combination dial clicking tick tick tick then a heavy satisfying CLACK of the lock, close, dry, no music, no voice', 2.0],
  siren: ['1930s cartoon police siren wailing up and down with a comedic bell, short alarm, no music, no voice', 3.0],
  cashreg: ['old cash register KA-CHING with coins jingling, cartoon, short and bright, no music, no voice', 1.0],
  // 03/11: sequencias grandes
  // 10/11 (pedido dele): som de recompensa do Elite (cada premio que entra + fanfarra no fim)
  reward_card: ['soft warm music box chime with a gentle airy shimmer, smooth and round, calm reward card reveal, quiet, no harsh attack, no noise, no music bed', 0.9],
  reward_fanfare: ['gentle warm celebratory jingle, soft muted trumpet and celesta playing a short rising melody, smooth and flowing, 1930s cartoon charm, not loud, no drums, no crash', 2.8],
  reward_section: ['soft rising harp glissando with a warm low tone, smooth and calm, chapter transition, quiet', 1.2],
  chat_pop: ['very soft round bubble pop with a tiny warm wooden tick, gentle and quiet, speech balloon appearing', 0.5],
  planefly: ['1930s cartoon biplane flying low overhead, buzzing propeller engine passing by with a rattling machine gun strafing burst, comedic, no music, no voice', 5.0],
  trainwhistle: ['loud cartoon steam train whistle toot toot followed by fast chugging locomotive charging closer, comedic 1930s rubber hose cartoon, no music, no voice', 3.5],
  bomberdrone: ['enormous slow airship passing overhead, deep heavy rumbling engine drone that shakes the ground, ominous low frequency, huge and menacing with a faint comedic creak, no music, no voice', 8.0],
  tr_loot: ['1930s cartoon train alarm, a frantic brass bell ringing fast with a short rising whistle, loot stolen warning, comedic, punchy, no music, no voice', 1.6], // 26/11: Roubo ao Trem, pegaram a mercadoria
  tr_breach: ['1930s cartoon emergency siren wail after a door blown open, short descending klaxon AWOOGA twice with metal debris rattle, comedic, no music, no voice', 2.0], // 26/11: arrombaram a porta do vagao
  helirotor: ['1930s cartoon helicopter arriving overhead, fast thumping rotor blades whop whop whop with a rattling little engine and a comedic squeak, circling, no gunshots, no music, no voice', 5.0], // 25/11: sequencia Helicoptero
  eraser: ['cartoon pencil eraser rubbing fast on paper, squeaky scribble rub then a soft comedic pop, close, dry, no music, no voice', 1.2],
  // 14/11 (pedido dele: levar dano da termobarica parecia tiroteio): fogo LINEAR, continuo, toca em laco enquanto queima
  burn: ['steady continuous fire burning close around you, even roaring flames with soft constant crackle, linear and seamless, same intensity the whole time, no explosions, no impacts, no gunshots, no whoosh, no music, no voice', 4.0],
  // 27/11 b (pedido dele: SFX novo sempre pela ElevenLabs): headshot estoura a cabeca e porta do Advento
  head_pop: ['cartoon rubber balloon head popping, a big wet comedic POP followed by a squelchy splash of gooey liquid rubber spraying out and splattering, silly, punchy, no voice, no music', 1.0],
  adv_open: ['cartoon gift box opening, quick paper unwrap rustle then a bright sleigh bell jingle and a tiny magical sparkle chime, festive and cheerful, no voice, no music', 1.4],
  firedrop: ['cartoon fireball falling with a whistle and landing in a soft fiery FWOOMP burst with crackle, comedic, no music, no voice', 1.0],
};
for (const [name, [text, dur]] of Object.entries(SFX)) {
  const out = `public/sfx/${name}.mp3`;
  if (fs.existsSync(out)) { console.log('ok', name); continue; }
  const r = await fetch('https://api.elevenlabs.io/v1/sound-generation', {
    method: 'POST',
    headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, duration_seconds: Math.max(0.5, dur), prompt_influence: 0.5 }),
  });
  if (!r.ok) { console.log('FALHOU', name, r.status, (await r.text()).slice(0, 200)); continue; }
  fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  console.log('gerado', name);
}
