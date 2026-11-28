# Chaveiros feitos no Blender (19/11: o Tripo ficou sem credito). Sem textura: uma cor por peca (o jogo junta tudo numa malha
# so com a cor no vertice, src/charms.js). Roda em fundo:
#   E:\Blender\blender.exe -b --factory-startup --python tools/blender/charms.py
# Gera public/models/src/charm_<id>.glb e a previa .png do lado. Escala livre (o jogo normaliza pro tamanho do chaveiro;
# pendura pelo ponto mais alto, entao a argola fica no topo).
import bpy, bmesh, math, os
from mathutils import Vector, Matrix

OUTD = r'D:\Desktop\fokusstudios\tinta-louca\public\models\src'
def srgb(h): return tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4))
def mat(name, hexcol):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True; c = (*srgb(hexcol), 1); m.diffuse_color = c
    b = m.node_tree.nodes.get('Principled BSDF'); b.inputs['Base Color'].default_value = c; b.inputs['Roughness'].default_value = 0.6
    return m
def clear():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for me in list(bpy.data.meshes): bpy.data.meshes.remove(me)
def part(name, m, build):
    bm = bmesh.new(); build(bm)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(m)
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o
def cyl(bm, r, d, seg, at, axis='Z', r2=None):
    g = bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=d)
    R = {'Z': Matrix.Identity(3), 'X': Matrix.Rotation(math.pi / 2, 3, 'Y'), 'Y': Matrix.Rotation(math.pi / 2, 3, 'X')}[axis]
    for v in g['verts']: v.co = R @ v.co + Vector(at)
def cube(bm, size, at):
    g = bmesh.ops.create_cube(bm, size=1)
    for v in g['verts']: v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2])) + Vector(at)
def torus(bm, R0, r0, at, N=14, M=6, axis='Y'):
    ring = []
    for i in range(N):
        a = i / N * 2 * math.pi
        row = []
        for j in range(M):
            b = j / M * 2 * math.pi; x, z = math.cos(a) * (R0 + math.cos(b) * r0), math.sin(a) * (R0 + math.cos(b) * r0); y = math.sin(b) * r0
            p = Vector((x, y, z)) if axis == 'Y' else Vector((y, x, z))
            row.append(bm.verts.new(p + Vector(at)))
        ring.append(row)
    for i in range(N):
        for j in range(M): bm.faces.new((ring[i][j], ring[(i + 1) % N][j], ring[(i + 1) % N][(j + 1) % M], ring[i][(j + 1) % M]))
def export(id_, cam_loc, cam_tgt):
    out = os.path.join(OUTD, 'charm_' + id_ + '.glb')
    for o in bpy.context.scene.objects: o.select_set(o.type == 'MESH')
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_materials='EXPORT')
    tri = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.context.scene.objects if o.type == 'MESH')
    sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'; sh = sc.display.shading; sh.light = 'STUDIO'; sh.color_type = 'MATERIAL'; sh.show_object_outline = True
    cd = bpy.data.cameras.new('c'); cd.lens = 60; cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam
    cam.location = Vector(cam_loc); cam.rotation_euler = (Vector(cam_tgt) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.resolution_x, sc.render.resolution_y = 512, 512; sc.render.film_transparent = True
    sc.render.filepath = out.replace('.glb', '.png'); bpy.ops.render.render(write_still=True)
    print('CHARM', id_, {'tri': tri, 'kb': round(os.path.getsize(out) / 1024, 1)})

# ===== 27/11 (pedido dele): 2 chaveiros por pacote da Loja (Estelar, Natalino, Marmore, Madeira). Desenho proprio, cartoon gordinho,
# uma cor por peca, argola no topo. Roda: E:\Blender\blender.exe -b --factory-startup --python tools/blender/charms_pacotes.py
def arc_tube(bm, R0, r0, at, a0, a1, N=16, M=6):  # pedaco de torus no plano XZ (arco de a0 a a1), tampado nas pontas
    rows = []
    for i in range(N + 1):
        a = a0 + (a1 - a0) * i / N; row = []
        for j in range(M):
            b = j / M * 2 * math.pi; rr = R0 + math.cos(b) * r0
            row.append(bm.verts.new(Vector((math.cos(a) * rr, math.sin(b) * r0, math.sin(a) * rr)) + Vector(at)))
        rows.append(row)
    for i in range(N):
        for j in range(M): bm.faces.new((rows[i][j], rows[i + 1][j], rows[i + 1][(j + 1) % M], rows[i][(j + 1) % M]))
    bm.faces.new(list(reversed(rows[0]))); bm.faces.new(rows[-1])
def sphere(bm, r, at, sx=1, sy=1, sz=1, seg=16, ring=10):
    g = bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=ring, radius=r)
    for v in g['verts']: v.co = Vector((v.co.x * sx, v.co.y * sy, v.co.z * sz)) + Vector(at)
def rot_cyl(bm, r, d, at, rx=0.0, ry=0.0, seg=8):  # cilindro girado (pernas, hastes)
    g = bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=d)
    R = Matrix.Rotation(ry, 3, 'Y') @ Matrix.Rotation(rx, 3, 'X')
    for v in g['verts']: v.co = R @ v.co + Vector(at)

# ---------- ESTELAR: Satelite (corpo de folha dourada, dois paineis solares azuis, antena parabolica) ----------
clear()
GOLD, BLUE, GRY, WHT, RED = mat('ch_gold', 'e0b040'), mat('ch_blue', '2f5b8a'), mat('ch_gray', '6e6a64'), mat('ch_cream', 'f2ead8'), mat('ch_red', 'c8382c')
part('corpo', GOLD, lambda bm: cube(bm, (0.8, 0.8, 0.9), (0, 0, 0)))
part('haste', GRY, lambda bm: cyl(bm, 0.05, 2.9, 8, (0, 0, 0), 'X'))
part('paineis', BLUE, lambda bm: [cube(bm, (0.95, 0.06, 0.62), (s * 1.0, 0, 0)) for s in (-1, 1)])
part('grade', GRY, lambda bm: [cube(bm, (0.04, 0.08, 0.64), (s * 1.0 + d, 0, 0)) for s in (-1, 1) for d in (-0.24, 0.24)])
part('prato', WHT, lambda bm: cyl(bm, 0.38, 0.08, 16, (0, -0.48, 0), 'Y', 0.08))
part('antena', RED, lambda bm: (cyl(bm, 0.03, 0.3, 6, (0, -0.62, 0), 'Y'), cyl(bm, 0.07, 0.07, 8, (0, -0.78, 0), 'Y')))
part('argola', GOLD, lambda bm: torus(bm, 0.2, 0.05, (0, 0, 0.66), 14, 6, 'Y'))
export('satelite', (2.6, -3.4, 1.6), (0, 0, 0.1))

# ---------- ESTELAR: Modulo de Pouso (corpo octogonal dourado, cabine cinza, 4 pernas com sapatas) ----------
clear()
GOLD, GRY, WHT, BLK = mat('ch_gold', 'e0b040'), mat('ch_gray', '8a8780'), mat('ch_cream', 'f2ead8'), mat('ch_black', '2a2724')
part('corpo', GOLD, lambda bm: cyl(bm, 0.62, 0.55, 8, (0, 0, 0)))
part('cabine', GRY, lambda bm: cyl(bm, 0.42, 0.5, 10, (0, 0, 0.52), 'Z', 0.32))
part('janela', BLK, lambda bm: cube(bm, (0.24, 0.06, 0.16), (0, -0.37, 0.56)))
def seg(bm, p0, p1, r, n=8):  # cilindro ligando dois pontos (perna que sai do corpo e pousa na sapata)
    p0, p1 = Vector(p0), Vector(p1); d = p1 - p0
    g = bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r, depth=d.length)
    q = d.to_track_quat('Z', 'Y')
    for v in g['verts']: v.co = q @ v.co + (p0 + p1) / 2
part('pernas', GRY, lambda bm: [seg(bm, (math.cos(a) * 0.5, math.sin(a) * 0.5, -0.1), (math.cos(a) * 0.9, math.sin(a) * 0.9, -0.8), 0.045) for a in (0.785, 2.356, 3.927, 5.498)])
part('sapatas', WHT, lambda bm: [cyl(bm, 0.14, 0.05, 10, (math.cos(a) * 0.9, math.sin(a) * 0.9, -0.84)) for a in (0.785, 2.356, 3.927, 5.498)])
part('bocal', BLK, lambda bm: cyl(bm, 0.18, 0.2, 10, (0, 0, -0.36), 'Z', 0.1))
part('argola', GOLD, lambda bm: torus(bm, 0.2, 0.05, (0, 0, 1.02), 14, 6, 'Y'))
export('modulo', (2.6, -3.4, 1.4), (0, 0, 0))

# ---------- NATALINO: Globo de Neve (base de madeira, arvorezinha, monte de neve e o vidro em dois aros) ----------
clear()
WOOD, RED, GRN, WHT, GLS, GOLD = mat('ch_wood', '8a5a2b'), mat('ch_red', 'c8382c'), mat('ch_green', '2f7a3a'), mat('ch_snow', 'f6f6f2'), mat('ch_glass', 'a8d8f0'), mat('ch_gold', 'e0b040')
part('base', WOOD, lambda bm: cyl(bm, 0.62, 0.36, 18, (0, 0, -0.62), 'Z', 0.5))
part('faixa', RED, lambda bm: cyl(bm, 0.6, 0.1, 18, (0, 0, -0.56)))
part('neve', WHT, lambda bm: sphere(bm, 0.5, (0, 0, -0.42), 1, 1, 0.3))
part('arvore', GRN, lambda bm: (cyl(bm, 0.3, 0.42, 10, (0, 0, -0.08), 'Z', 0.0), cyl(bm, 0.22, 0.34, 10, (0, 0, 0.14), 'Z', 0.0)))
part('estrela', GOLD, lambda bm: sphere(bm, 0.07, (0, 0, 0.34), seg=8, ring=6))
part('vidro', GLS, lambda bm: (torus(bm, 0.58, 0.035, (0, 0, 0.0), 28, 6, 'Y'), torus(bm, 0.58, 0.035, (0, 0, 0.0), 28, 6, 'X')))
part('flocos', WHT, lambda bm: [sphere(bm, 0.035, (math.cos(a) * 0.32, math.sin(a) * 0.2 - 0.1, 0.1 + math.sin(a * 3) * 0.2), seg=6, ring=4) for a in (0.4, 1.5, 2.6, 3.7, 4.8, 5.8)])
part('argola', GOLD, lambda bm: torus(bm, 0.18, 0.05, (0, 0, 0.74), 14, 6, 'Y'))
export('globoneve', (2.2, -3.2, 1.0), (0, 0, -0.05))

# ---------- NATALINO: Enfeite de Vidro (bola vermelha com faixas douradas e zigue-zague creme, tampinha e argola) ----------
clear()
RED, GOLD, GOLDD, CRM = mat('ch_red', 'c8382c'), mat('ch_gold', 'e0b040'), mat('ch_gold_d', 'a87a22'), mat('ch_cream', 'f2ead8')
part('bola', RED, lambda bm: sphere(bm, 0.7, (0, 0, 0), seg=20, ring=12))
part('faixas', GOLD, lambda bm: [torus(bm, math.sqrt(0.7 ** 2 - z * z) + 0.01, 0.035, (0, 0, z), 28, 6, 'X') if False else cyl(bm, math.sqrt(0.7 ** 2 - z * z) + 0.012, 0.07, 24, (0, 0, z)) for z in (-0.3, 0.3)])
part('ziguezague', CRM, lambda bm: [sphere(bm, 0.07, (math.cos(a) * 0.715, math.sin(a) * 0.715, 0.12 * (1 if i % 2 else -1)), seg=6, ring=4) for i, a in enumerate([k * math.pi / 8 for k in range(16)])])
part('tampa', GOLDD, lambda bm: cyl(bm, 0.2, 0.2, 12, (0, 0, 0.74)))
part('argola', GOLD, lambda bm: torus(bm, 0.15, 0.04, (0, 0, 0.98), 14, 6, 'Y'))
export('enfeite', (2.0, -3.0, 0.9), (0, 0, 0.1))

# ---------- MARMORE: Capitel Jonico (abaco em cima, duas volutas enroladas, fuste canelado curto) ----------
clear()
MRB, MRG, GOLD = mat('ch_marble', 'efece4'), mat('ch_marble_g', 'b9b4aa'), mat('ch_gold', 'e0b040')
part('abaco', MRB, lambda bm: cube(bm, (1.5, 0.7, 0.16), (0, 0, 0.42)))
part('volutas', MRB, lambda bm: [cyl(bm, 0.24, 0.66, 16, (s * 0.62, 0, 0.18), 'Y') for s in (-1, 1)])
part('espiral', MRG, lambda bm: [torus(bm, r, 0.03, (s * 0.62, -0.34, 0.18), 16, 5, 'X') for s in (-1, 1) for r in (0.08, 0.17)])
part('equino', MRG, lambda bm: cyl(bm, 0.44, 0.2, 18, (0, 0, 0.12), 'Z', 0.5))
part('fuste', MRB, lambda bm: cyl(bm, 0.38, 0.8, 16, (0, 0, -0.38)))
part('caneluras', MRG, lambda bm: [cube(bm, (0.04, 0.04, 0.74), (math.cos(k * 0.785) * 0.385, math.sin(k * 0.785) * 0.385, -0.38)) for k in range(8)])
part('argola', GOLD, lambda bm: torus(bm, 0.18, 0.05, (0, 0, 0.72), 14, 6, 'Y'))
export('capitel', (2.4, -3.4, 1.2), (0, 0, 0))

# ---------- MARMORE: Bola de Gude (bola de vidro verde-agua com a fita laranja torcida por dentro, presilha e argola) ----------
clear()
GLS, ORG, SIL, GOLD = mat('ch_glass_t', '4fb3a8'), mat('ch_orange', 'f08a2a'), mat('ch_silver', 'a8adb4'), mat('ch_gold', 'e0b040')
part('bola', GLS, lambda bm: sphere(bm, 0.66, (0, 0, 0), seg=20, ring=12))
def swirl(bm):  # fita laranja passando por fora da bola num S (aparece como o veio colorido da bolinha)
    pts = [(math.cos(a) * 0.672, math.sin(a) * 0.672 * math.cos(a * 0.5), math.sin(a * 2) * 0.22) for a in [k * math.pi / 14 for k in range(29)]]
    for p in pts: sphere(bm, 0.06, p, seg=6, ring=4)
part('veio', ORG, swirl)
part('presilha', SIL, lambda bm: cyl(bm, 0.16, 0.18, 12, (0, 0, 0.7)))
part('argola', GOLD, lambda bm: torus(bm, 0.15, 0.04, (0, 0, 0.92), 14, 6, 'Y'))
export('gude', (2.0, -3.0, 1.0), (0, 0, 0.05))

# ---------- MADEIRA: Cavalinho de Balanco (corpo de madeira clara, crina escura, sela vermelha, arcos de balanco) ----------
clear()
WOOD, WOODD, RED, BLK, GOLD = mat('ch_wood_l', 'c9955a'), mat('ch_wood', '7a4a24'), mat('ch_red', 'c8382c'), mat('ch_black', '2a2724'), mat('ch_gold', 'e0b040')
part('corpo', WOOD, lambda bm: cube(bm, (1.1, 0.42, 0.44), (0, 0, 0.1)))
part('cabeca', WOOD, lambda bm: (cube(bm, (0.32, 0.36, 0.62), (0.62, 0, 0.5)), cube(bm, (0.5, 0.34, 0.26), (0.82, 0, 0.72))))
part('crina', BLK, lambda bm: cube(bm, (0.12, 0.2, 0.6), (0.46, 0, 0.62)))
part('olhos', BLK, lambda bm: [sphere(bm, 0.04, (0.86, s * 0.175, 0.78), seg=6, ring=4) for s in (-1, 1)])
part('sela', RED, lambda bm: cube(bm, (0.42, 0.46, 0.08), (-0.05, 0, 0.35)))
part('pernas', WOOD, lambda bm: [cyl(bm, 0.07, 0.42, 8, (x, y, -0.3)) for x in (-0.42, 0.42) for y in (-0.15, 0.15)])
part('balanco', WOODD, lambda bm: [arc_tube(bm, 1.3, 0.06, (0, y, 0.8), math.radians(-120), math.radians(-60), 16, 6) for y in (-0.15, 0.15)])
part('rabo', BLK, lambda bm: cyl(bm, 0.06, 0.4, 6, (-0.62, 0, 0.12), 'X', 0.02))
part('argola', GOLD, lambda bm: torus(bm, 0.16, 0.045, (0.8, 0, 0.98), 14, 6, 'Y'))
export('cavalinho', (1.4, -3.6, 1.2), (0.1, 0, 0.1))

# ---------- MADEIRA: Ioio de Madeira (dois discos de madeira com aro vermelho, eixo e o cordao subindo ate a argola) ----------
clear()
WOOD, WOODD, RED, CRM, GOLD = mat('ch_wood_l', 'c9955a'), mat('ch_wood', '7a4a24'), mat('ch_red', 'c8382c'), mat('ch_cream', 'f2ead8'), mat('ch_gold', 'e0b040')
part('discos', WOOD, lambda bm: [cyl(bm, 0.62, 0.22, 24, (0, y, 0), 'Y', 0.5) for y in (-0.2, 0.2)])
part('aros', RED, lambda bm: [torus(bm, 0.6, 0.05, (0, y, 0), 28, 6, 'X') if False else cyl(bm, 0.64, 0.06, 24, (0, y * 1.4, 0), 'Y') for y in (-0.2, 0.2)])
part('miolo', WOODD, lambda bm: [cyl(bm, 0.18, 0.04, 12, (0, y * 1.62, 0), 'Y') for y in (-0.2, 0.2)])
part('eixo', WOODD, lambda bm: cyl(bm, 0.1, 0.18, 10, (0, 0, 0), 'Y'))
part('cordao', CRM, lambda bm: cyl(bm, 0.025, 0.7, 6, (0, 0, 0.42)))
part('argola', GOLD, lambda bm: torus(bm, 0.15, 0.04, (0, 0, 0.88), 14, 6, 'Y'))
export('ioio', (2.4, -2.6, 0.9), (0, 0, 0.1))
