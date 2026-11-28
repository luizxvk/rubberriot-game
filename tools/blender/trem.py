# Trem remodelado (26/11, item 38, pedido dele: "trem no Blender, funcional e com efeitos"). Roda DENTRO do mapa.py quando TRAIN=1
# (exec com os globais dele: box, obox, prism, cyl, tube, mat, cm, dims, L, FY, WH, DRAW...) e troca o desenho das pecas do trem.
# Regras: a colisao (shared/map.js trainKit) nao muda: o piso, as paredes e o topo do teto continuam na medida das caixas; o detalhe
# sai pra FORA da face (sem pisar em plano de outra peca: anti-pisca do mapa.py recusa exportar). Rodas, bielas, embolos e portas
# sao do jogo (src/trainview.js). Nenhum material com nome glass/lamp novo: tudo vira a malha unica com cor por vertice no jogo
# (world.js mapModel), entao o trem novo nao soma chamada de desenho nem shader.
import math

RIVET, SEAM, LUXM, GREEND = mat('t_rivet', '8e8a84'), mat('t_seam', '3c3f44'), mat('t_luxmold', '4a1820'), mat('t_greend', '2f4f3a')
REDD, CREAM, FIRE, VOID = mat('t_redd', '7a2f26'), mat('t_cream', 'f0ebe0'), mat('t_fire', 'ff8a2a'), mat('t_void', '0b0a09')
SMOKEB, NUMP = mat('t_smokebox', '1f1d1c'), mat('t_numplate', 'e8c25a')

CARS = [(b['min'][0], b['max'][0], b.get('skin')) for b in L['boxes'] if b['k'] == 'tchassis']
ENDS = {round(x, 2) for c in CARS for x in c[:2]} | {23.0, 28.0}
SEGS = {}  # parede de lado: z da parede -> pedacos (x0, x1, y0, y1)
for b in L['boxes']:
    if b['k'] != 'twall': continue
    (w, h, d), c = dims(b)
    if w > d: SEGS.setdefault(round(c[2], 3), []).append((b['min'][0], b['max'][0], b['min'][1], b['max'][1]))
TRIMC = {'breque': CREAM, 'passageiros': TRIM, 'luxo': GOLD, 'forte': STEELL, 'loco': BRASS2}

def opening_at(zk, a):
    """o vao que comeca (ou termina) em x = a nessa parede: ('door'|'win', y de baixo, y de cima) ou None"""
    for x0, x1, y0, y1 in SEGS.get(zk, []):
        if abs(x0 - a) < 1e-3 or abs(x1 - a) < 1e-3:
            if y0 > FY + 1e-3:  # verga em cima do vao
                return ('door', FY, y0) if y0 >= FY + 2.5 else ('win', FY + 1.1, y0)
    return None

# ---------- paredes do lado: base + faixas de antes, e agora moldura de janela/porta, peitoril, verga, ripas, almofadas ----------
def twall(b):
    mn, mx = b['min'], b['max']; (w, h, d), c = dims(b); sk = b.get('skin'); M = cm(b.get('col'))
    box(M, mn, mx)
    if w <= d: return  # parede da ponta: lisa (os cantos e a escada saem do chassi)
    zk = round(c[2], 3); so = 1 if c[2] > 0 else -1; fo = mx[2] if so > 0 else mn[2]; fi = mn[2] if so > 0 else mx[2]
    def band(m, y0, y1, out, x0=mn[0], x1=mx[0], face=fo, s=so):
        lo, hi = (face - 0.005, face + out) if s > 0 else (face - out, face + 0.005)
        box(m, [x0, y0, lo], [x1, y1, hi])
    def band_old(m, y0, y1, out, face=fo, s=so):  # faixa de antes: 1,2 cm alem da ponta
        if y0 < mn[1] - 1e-6 or y1 > mx[1] + 1e-6: return
        band(m, y0, y1, out, mn[0] - 0.012, mx[0] + 0.012, face, s)
    full = mn[1] <= FY + 1e-3 and mx[1] >= WH - 1e-3; below = mn[1] <= FY + 1e-3 and mx[1] < WH - 1e-3; above = mn[1] > FY + 1e-3
    TR = TRIMC.get(sk, STEELL)
    # ripas e almofadas (antes das faixas: ficam atras delas)
    if sk == 'breque':
        x = mn[0] + 0.2
        while x < mx[0] - 0.15:
            if x - mn[0] > 0.12 and mx[0] - x > 0.12: band(REDD, mn[1] + 0.02, mx[1] - 0.02, 0.012, x - 0.02, x + 0.02)
            x += 0.4
    elif sk == 'passageiros' and mn[1] <= FY + 1e-3:
        x = mn[0] + 0.15
        while x < mx[0] - 0.1:
            if x - mn[0] > 0.1 and mx[0] - x > 0.1: band(GREEND, FY + 0.05, FY + 0.86, 0.012, x - 0.018, x + 0.018)
            x += 0.3
    elif sk == 'luxo' and mn[1] <= FY + 1e-3 and w >= 1.0:  # almofada de madeira escura embaixo da faixa dourada
        xa, xb, ya, yb, t = mn[0] + 0.18, mx[0] - 0.18, FY + 0.12, FY + 0.82, 0.05
        band(LUXM, ya, ya + t, 0.018, xa, xb); band(LUXM, yb - t, yb, 0.018, xa, xb)
        band(LUXM, ya + t, yb - t, 0.018, xa, xa + t); band(LUXM, ya + t, yb - t, 0.018, xb - t, xb)
    elif sk == 'forte':  # emenda das chapas
        x = mn[0] + 0.8
        while x < mx[0] - 0.3:
            band(SEAM, mn[1] + 0.01, mx[1] - 0.01, 0.012, x - 0.02, x + 0.02); x += 1.6
    # faixas de antes
    if sk == 'luxo': band_old(GOLD, FY + 0.92, FY + 1.02, 0.025); band_old(GOLD, WH - 0.32, WH - 0.24, 0.025)
    elif sk == 'passageiros': band_old(TRIM, FY + 0.9, FY + 1.05, 0.025); band_old(TRIM, WH - 0.34, WH - 0.22, 0.025)
    elif sk == 'breque': band_old(CREAM, FY + 0.95, FY + 1.05, 0.025)
    elif sk == 'forte':
        for y in (FY + 0.25, FY + 1.6, WH - 0.25):
            if mn[1] <= y - 0.05 and y + 0.05 <= mx[1]:
                x = mn[0] + 0.25
                while x < mx[0] - 0.2: band(RIVET, y - 0.045, y + 0.045, 0.03, x - 0.045, x + 0.045); x += 0.5
    elif sk == 'loco': band_old(LOCOR, FY + 0.95, FY + 1.1, 0.025)
    if sk in ('luxo', 'passageiros', 'breque'):  # lambri por dentro ate 1 m
        band_old(PANEL if sk != 'luxo' else mat('panel_lux', '5a2a22'), FY + 0.002, FY + 1.0, 0.02, face=fi, s=-so)
    # moldura do vao: batente nas pontas da parede cheia que encostam num vao; peitoril embaixo da janela; verga em cima
    if full:
        for a, side in ((mn[0], -1), (mx[0], 1)):
            if round(a, 2) in ENDS: continue
            op = opening_at(zk, a)
            if not op: continue
            _, ob, ot = op
            xa, xb = (a - 0.07, a + 0.02) if side > 0 else (a - 0.02, a + 0.07)  # passa 2 cm (a faixa passa 1,2) da ponta da parede: nunca no plano dela
            band(TR, ob, ot, 0.035, xa, xb)
    if below:  # peitoril (sai 6 cm)
        band(TR, mx[1] - 0.07, mx[1] + 0.025, 0.06, mn[0] - 0.07, mx[0] + 0.07)
    if above:  # verga (sai 5 cm)
        band(TR, mn[1] - 0.025, mn[1] + 0.07, 0.05, mn[0] - 0.07, mx[0] + 0.07)
    if sk == 'loco' and full and mn[0] >= 25.7:  # janela da cabine (vidro rente por fora e por dentro, moldura)
        xa, xb, ya, yb = 26.2, 27.5, FY + 1.55, FY + 2.45
        for face, s in ((fo, so), (fi, -so)):
            band(GLASS, ya, yb, 0.012, xa, xb, face, s)
            band(BRASS2, ya - 0.06, ya, 0.03, xa - 0.06, xb + 0.06, face, s); band(BRASS2, yb, yb + 0.06, 0.03, xa - 0.06, xb + 0.06, face, s)
            band(BRASS2, ya, yb, 0.03, xa - 0.06, xa, face, s); band(BRASS2, ya, yb, 0.03, xb, xb + 0.06, face, s)

# ---------- teto: topo reto na altura da colisao, beiral arredondado caindo pra fora da parede ----------
def troof(b):
    mn, mx = b['min'], b['max']; sk = b.get('skin')
    x0, x1, y0, y1 = mn[0], mx[0], mn[1], mx[1]; zc = (mn[2] + mx[2]) / 2; hw = (mx[2] - mn[2]) / 2
    E, F = 0.07, hw - 0.6; U = hw + E; rx, ry, base = U - F, y1 - (y0 + 0.06), y0 + 0.06
    arc = [(F + rx * math.cos(t), base + ry * math.sin(t)) for t in (k / 6 * math.pi / 2 for k in range(7))]
    poly = [(zc - U, y0), (zc + U, y0)] + [(zc + u, y) for u, y in arc] + [(zc - u, y) for u, y in reversed(arc)]
    prism(ROOFT, poly, x0, x1, True)
    a, c2 = B(x0, y0, zc - U), B(x1, y0 + 0.06, zc + U)  # volume do teto (a laje de baixo do arco) pra checagem anti-pisca: topo de parede e forro ficam enterrados nele
    VOL.append((min(a.x, c2.x), max(a.x, c2.x), min(a.y, c2.y), max(a.y, c2.y), min(a.z, c2.z), max(a.z, c2.z)))
    if sk in ('luxo', 'passageiros', 'breque', 'forte'):  # forro por dentro (2 cm abaixo do teto, entre as paredes)
        box(mat('ceil_lux', 'e8d6b0') if sk == 'luxo' else STEEL if sk == 'forte' else mat('ceil', 'e8dcc4'), [x0 + 0.4, y0 - 0.02, mn[2] + 0.4], [x1 - 0.4, y0, mx[2] - 0.4])
    if sk == 'forte':  # costelas de aco no teto e a passarela de tabua por cima
        x = x0 + 1.0
        while x < x1 - 0.5: box(STEELD, [x - 0.1, y1, zc - 2.1], [x + 0.1, y1 + 0.04, zc + 2.1]); x += 2.0
        x = x0 + 0.35
        while x < x1 - 0.35: box(WOOD, [x, y1 + 0.04, zc - 0.32], [min(x + 0.9, x1 - 0.35), y1 + 0.08, zc + 0.32]); x += 0.94
    if sk == 'breque':  # passarela de tabua nas duas pontas (a guarita fica no meio)
        for a, e in ((x0 + 0.35, -37.2), (-34.8, x1 - 0.35)):
            if e > a: box(WOOD, [a, y1, zc - 0.32], [e, y1 + 0.045, zc + 0.32])
    if sk == 'loco':  # respiro no teto da cabine
        box(IRONT, [x0 + 1.6, y1, zc - 0.5], [x0 + 3.2, y1 + 0.12, zc + 0.5]); box(ROOFT, [x0 + 1.5, y1 + 0.12, zc - 0.6], [x0 + 3.3, y1 + 0.16, zc + 0.6])

# ---------- chassi: piso, longarinas, truques com quadro, mola e caixa de eixo, para-choques, tirantes, cantoneiras e escadas ----------
WHEEL_Y = 0.58  # centro da roda de 0,42 dos vagoes (src/trainview.js usa o mesmo: topo rente ao piso)
def bogie(xc):
    box(IRONT, [xc - 0.22, 0.48, -0.93], [xc + 0.22, 0.8, 0.93])  # travessa
    for s in (-1, 1):
        za, zb = (0.93, 1.05) if s > 0 else (-1.05, -0.93)
        box(IRONT, [xc - 1.2, 0.38, za], [xc + 1.2, 0.7, zb])  # quadro lateral
        box(IRONT, [xc - 0.7, 0.3, za + 0.01 * s], [xc + 0.7, 0.38, zb - 0.01 * s])  # barriga do quadro
        zo = (1.05, 1.13) if s > 0 else (-1.13, -1.05)
        for dx in (-0.75, 0.75): box(STEELD, [xc + dx - 0.16, 0.44, zo[0]], [xc + dx + 0.16, 0.74, zo[1]])  # caixa de eixo
        zs = (0.95, 1.03) if s > 0 else (-1.03, -0.95)
        for k, (hl, ya) in enumerate(((0.55, 0.7), (0.42, 0.74), (0.3, 0.78))): box(STEELL, [xc - hl, ya, zs[0]], [xc + hl, ya + 0.04, zs[1]])  # feixe de mola
def tchassis(b):
    mn, mx = b['min'], b['max']; (w, h, d), c = dims(b); sk = b.get('skin'); x0, x1, hz = mn[0], mx[0], mx[2]
    box(WOOD if sk != 'loco' else PLATE, [x0, mx[1] - 0.12, mn[2]], mx)  # piso
    for x in (x0, x1): box(IRONT, [x - 0.03 if x == x0 else x - 0.3, 0.55, c[2] - 0.35], [x + 0.3 if x == x0 else x + 0.03, 0.85, c[2] + 0.35])  # engate
    if sk == 'loco': return loco_frame(b)
    col = cm(next((bb.get('col') for bb in L['boxes'] if bb['k'] == 'twall' and bb.get('skin') == sk and bb.get('col')), 0x2a2724), 0.6)
    box(IRONT, [x0 + 0.3, 0.6, -0.3], [x1 - 0.3, mx[1] - 0.12, 0.3])  # longarina do meio
    for s in (-1, 1):  # longarina de fora (cor do vagao, escura)
        za, zb = (hz - 0.06, hz + 0.04) if s > 0 else (-hz - 0.04, -hz + 0.06)
        box(col if sk != 'tender' else IRONT, [x0 + 0.05, 0.7, za], [x1 - 0.05, 0.98, zb])
        for xe, sg in ((x0, -1), (x1, 1)):  # para-choque: haste + prato
            a0, a1 = (xe, xe + 0.32) if sg > 0 else (xe - 0.32, xe)
            tube(IRONT, 'x', (0.76, s * 1.5), 0.08, a0, a1, 10)
            p0, p1 = (xe + 0.32, xe + 0.37) if sg > 0 else (xe - 0.37, xe - 0.32)
            tube(STEELL, 'x', (0.76, s * 1.5), 0.2, p0, p1, 14)
    o = 2.0 if w >= 8 else 1.25  # 26/11: vagao curto (breque e tender, 6 m) tinha as rodas dos dois truques se cruzando
    bogie(x0 + o); bogie(x1 - o)
    if w >= 8:  # tirante (queen post) e equipamento entre os truques
        xa, xb = x0 + o + 1.4, x1 - o - 1.4
        for s in (-1, 1):
            zr = s * 1.55
            box(STEELD, [xa, 0.34, zr - 0.025], [xb, 0.38, zr + 0.025])
            for xp in (xa + (xb - xa) * 0.3, xa + (xb - xa) * 0.7): box(STEELD, [xp - 0.04, 0.38, zr - 0.04], [xp + 0.04, 0.6, zr + 0.04])
        box(IRONT, [c[0] - 0.7, 0.42, -1.6], [c[0] + 0.7, 0.72, -0.9])  # caixa de bateria
        tube(STEELD, 'x', (0.62, 1.15), 0.15, c[0] - 0.5, c[0] + 0.4, 12)  # cilindro do freio
    if sk in ('breque', 'passageiros', 'luxo', 'forte'):
        cc = cm(next((bb.get('col') for bb in L['boxes'] if bb['k'] == 'twall' and bb.get('skin') == sk and bb.get('col')), 0x2a2724), 0.7)
        for xe, sg in ((x0, -1), (x1, 1)):  # cantoneira em cada quina (vai do piso ao teto)
            for s in (-1, 1):
                xa, xb = (xe - 0.04, xe + 0.12) if sg < 0 else (xe - 0.12, xe + 0.04)
                za, zb = (hz - 0.12, hz + 0.04) if s > 0 else (-hz - 0.04, -hz + 0.12)
                box(cc, [xa, FY, za], [xb, WH, zb])
        if sk == 'breque':  # lanternas de cauda (o brilho vermelho e do jogo: src/trainview.js, mesmo x/y/z)
            for z in (-2.45, 2.45):
                box(IRONT, [x0 - 0.36, FY + 2.72, z - 0.13], [x0, FY + 3.08, z + 0.13]); box(mat('t_redlens', 'd8321e'), [x0 - 0.39, FY + 2.78, z - 0.09], [x0 - 0.36, FY + 3.02, z + 0.09])
        if sk in ('breque', 'forte'):  # escada de mao nas pontas (lado +z)
            for xe, sg in ((x0, -1), (x1, 1)):
                f = xe + sg * 0.1; r0, r1 = (f, f + 0.04) if sg > 0 else (f - 0.04, f)
                for za in (1.7, 2.15): box(STEELD, [r0, FY + 0.1, za], [r1, WH + 0.2, za + 0.05])
                y = FY + 0.35
                while y < WH:
                    box(STEELL, [r0 + 0.005, y, 1.75], [r1 - 0.005, y + 0.04, 2.15]); y += 0.35

def loco_frame(b):
    mn, mx = b['min'], b['max']; x0, x1 = mn[0], mx[0]
    for s in (-1, 1):
        za, zb = (0.55, 0.66) if s > 0 else (-0.66, -0.55)
        box(IRONT, [x0 + 0.3, 0.32, za], [x1 - 0.5, 0.88, zb])  # quadro de chapa por dentro das motrizes
        za, zb = (2.12, 2.24) if s > 0 else (-2.24, -2.12)
        box(LOCOR, [x0 + 0.05, 0.9, za], [x1 - 0.05, 0.98, zb])  # filete vermelho da plataforma
        zc = s * 1.3
        tube(IRONT, 'x', (0.85, zc), 0.32, 35.1, 36.3, 16)  # cilindro do vapor (o embolo do jogo entra nele)
        for xa in (35.02, 36.3): tube(STEELL, 'x', (0.85, zc), 0.36, xa, xa + 0.08, 16)  # tampas
        box(STEELL, [33.7, 0.64, zc - 0.11 * s - 0.03], [35.1, 0.68, zc - 0.11 * s + 0.03])  # guia da cruzeta
    bogie(24.8)
    box(LOCOR, [37.95, 0.5, -1.9], [38.15, 0.98, 1.9])  # viga do limpa-trilhos
    for s in (-1, 1):
        tube(IRONT, 'x', (0.76, s * 1.5), 0.08, 38.15, 38.45, 10); tube(STEELL, 'x', (0.76, s * 1.5), 0.2, 38.45, 38.5, 14)

# ---------- caldeira: barril com cintas, caixa de fumaca com porta e dobradicas, fornalha, farol com viseira, tubulacao e corrimao ----------
def tboiler(b):
    mn, mx = b['min'], b['max']; (w, h, d), c = dims(b); r = d / 2; yc = mn[1] + r; zc = c[2]
    tube(IRONT, 'x', (yc, zc), r - 0.06, 29.6, 35.8, 28)  # barril
    box(IRONT, [mn[0], mn[1], zc - 1.25], [29.6, yc + 1.1, zc + 1.25])  # fornalha (caixa atras do barril)
    box(ROOFT, [mn[0] - 0.0, yc + 1.1, zc - 1.32], [29.66, yc + 1.18, zc + 1.32])  # tampo da fornalha
    for x in (30.6, 32.6, 34.8): tube(BRASS2, 'x', (yc, zc), r - 0.03, x - 0.06, x + 0.06, 28)  # cintas
    tube(SMOKEB, 'x', (yc, zc), r, 35.8, 37.0, 28)  # caixa de fumaca
    tube(STEELD, 'x', (yc, zc), r + 0.04, 35.76, 35.84, 28)  # anel da emenda
    tube(STEELD, 'x', (yc, zc), 1.12, 37.0, 37.1, 24)  # porta da caixa de fumaca
    for dy in (-0.38, 0.38): box(STEELL, [37.1, yc + dy - 0.05, zc - 0.95], [37.13, yc + dy + 0.05, zc + 0.25])  # dobradicas
    tube(STEELL, 'x', (yc, zc), 0.07, 37.1, 37.32, 10); box(STEELL, [37.28, yc - 0.03, zc - 0.28], [37.32, yc + 0.03, zc + 0.28])  # trinco
    tube(NUMP, 'x', (yc - 0.62, zc), 0.26, 37.1, 37.14, 16)  # plaquinha do numero
    tube(STEELL, 'x', (yc + 0.9, zc), 0.22, 37.1, 37.22, 14); tube(mat('lamp_glass', 'f2d27a'), 'x', (yc + 0.9, zc), 0.15, 37.22, 37.25, 12)  # farol
    box(IRONT, [36.98, yc + 1.12, zc - 0.3], [37.34, yc + 1.18, zc + 0.3])  # viseira do farol
    for s in (-1, 1):  # corrimao (tubo fino com 3 colunas) e cano do vapor do domo ao cilindro
        z = s * (r + 0.08)
        tube(STEELL, 'x', (yc + 0.75, z), 0.03, 29.9, 36.2, 8)
        for x in (30.2, 33.0, 35.9): box(STEELL, [x - 0.025, yc + 0.5, z - 0.025 if s > 0 else z - 0.03], [x + 0.025, yc + 0.72, z + 0.03 if s > 0 else z + 0.025])
        ax, ay, bx, by = 33.2, yc + 0.85, 35.45, 1.2; L2 = math.hypot(bx - ax, by - ay)
        obox(IRONT, ((ax + bx) / 2, (ay + by) / 2, s * 1.18), (L2, 0.16, 0.16), rz=math.degrees(math.atan2(by - ay, bx - ax)))
    # arreio do topo: areeiro, sino e apito
    cyl(IRONT, (30.7, zc), 0.42, yc + 1.3, yc + 1.85, 16); cyl(BRASS2, (30.7, zc), 0.44, yc + 1.85, yc + 1.95, 16, r2=0.2)
    cyl(STEELD, (34.5, zc), 0.05, yc + 1.4, yc + 1.75, 8); box(STEELD, [34.42, yc + 1.75, zc - 0.22], [34.58, yc + 1.8, zc + 0.22])
    cyl(BRASS2, (34.5, zc), 0.26, yc + 1.82, yc + 2.08, 14, r2=0.15); cyl(BRASS2, (34.5, zc), 0.15, yc + 2.08, yc + 2.16, 14, r2=0.05)  # sino (boca larga embaixo)
    cyl(BRASS2, (29.2, zc), 0.05, yc + 1.05, yc + 1.75, 8); cyl(BRASS2, (29.2, zc), 0.1, yc + 1.75, yc + 2.0, 10, r2=0.05)  # apito
    # cabine por dentro: porta da fornalha (brasa) e manometros na parede da frente
    box(IRONT, [27.68, FY + 0.55, zc - 0.45], [27.75, FY + 1.35, zc + 0.45]); box(FIRE, [27.64, FY + 0.7, zc - 0.3], [27.68, FY + 1.2, zc + 0.3])
    for z in (-0.7, 0.7): tube(BRASS2, 'x', (FY + 2.3, z), 0.16, 27.68, 27.75, 14); tube(CREAM, 'x', (FY + 2.3, z), 0.12, 27.65, 27.68, 12)

def tstack(b):  # chamine de balao: pe, cone abrindo, coroa e a boca preta
    mn, mx = b['min'], b['max']; (w, h, d), c = dims(b); p = (c[0], c[2])
    cyl(IRONT, p, w * 0.32, mn[1] - 0.2, mn[1] + 0.55, 16)
    cyl(IRONT, p, w * 0.32, mn[1] + 0.55, mx[1] - 0.35, 16, r2=w * 0.52)
    cyl(STEELD, p, w * 0.55, mx[1] - 0.35, mx[1] - 0.12, 16)
    cyl(IRONT, p, w * 0.55, mx[1] - 0.12, mx[1], 16, r2=w * 0.44)
    cyl(VOID, p, w * 0.4, mx[1], mx[1] + 0.012, 14)

def tdome(b):  # domo de vapor: aba de ferro, corpo de latao e tampa redonda
    mn, mx = b['min'], b['max']; (w, h, d), c = dims(b); p, r = (c[0], c[2]), w * 0.42
    cyl(IRONT, p, r + 0.08, mn[1] - 0.2, mn[1] + 0.02, 16)
    cyl(BRASS2, p, r, mn[1] - 0.15, mx[1] - 0.3, 16)
    cyl(BRASS2, p, r, mx[1] - 0.3, mx[1] - 0.14, 16, r2=r * 0.82)
    cyl(BRASS2, p, r * 0.82, mx[1] - 0.14, mx[1] - 0.04, 16, r2=r * 0.5)
    cyl(BRASS2, p, r * 0.5, mx[1] - 0.04, mx[1], 16, r2=0.02)

def ttender(b):  # bunker do carvao com aba virada pra fora, tampa da agua, caixas de ferramenta e escada atras
    mn, mx = b['min'], b['max']; t = 0.12; top = mx[1]
    box(IRONT, [mn[0], mn[1], mn[2]], [mx[0], top, mn[2] + t]); box(IRONT, [mn[0], mn[1], mx[2] - t], [mx[0], top, mx[2]])
    box(IRONT, [mn[0], mn[1], mn[2] + t], [mn[0] + t, top, mx[2] - t]); box(IRONT, [mx[0] - t, mn[1], mn[2] + t], [mx[0], top, mx[2] - t])
    box(COAL, [mn[0] + t, mn[1], mn[2] + t], [mx[0] - t, top - 0.15, mx[2] - t])
    for k, (x, z) in enumerate(((mn[0] + 2.0, -0.6), (mn[0] + 3.0, 0.7), (mn[0] + 4.1, -0.2), (mn[0] + 4.9, 0.9))): lump(COAL, (x, top - 0.15, z), (0.9, 0.3, 0.9), 30 + k, 8)
    box(LOCOR, [mn[0] - 0.005, top - 0.5, mn[2] - 0.03], [mx[0] + 0.005, top - 0.36, mn[2] + 0.001]); box(LOCOR, [mn[0] - 0.005, top - 0.5, mx[2] - 0.001], [mx[0] + 0.005, top - 0.36, mx[2] + 0.03])
    for z0, z1 in ((mn[2] - 0.1, mn[2]), (mx[2], mx[2] + 0.1)): box(STEELD, [mn[0] - 0.02, top - 0.08, z0], [mx[0] + 0.02, top + 0.02, z1])  # aba
    cyl(STEELD, (mn[0] + 0.8, 0), 0.42, top - 0.2, top + 0.1, 16); cyl(IRONT, (mn[0] + 0.8, 0), 0.48, top + 0.1, top + 0.16, 16)  # tampa da agua
    for z in (-1.5, 1.5): box(WOODD, [mx[0] - 0.75, top - 0.15, z - 0.35], [mx[0] - 0.15, top + 0.2, z + 0.35])  # caixas de ferramenta (sobre o carvao, na frente)
    f = mn[0] - 0.1
    for za in (1.2, 1.65): box(STEELD, [f - 0.04, 0.9, za], [f, top + 0.15, za + 0.05])
    y = 1.2
    while y < top: box(STEELL, [f - 0.035, y, 1.25], [f - 0.005, y + 0.04, 1.65]); y += 0.35

DRAW.update({'twall': twall, 'troof': troof, 'tchassis': tchassis, 'tboiler': tboiler, 'tstack': tstack, 'tdome': tdome, 'ttender': ttender})
