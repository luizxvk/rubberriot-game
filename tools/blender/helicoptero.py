# Killstreak HELICOPTERO (25/11, pedido dele; skill blender-director: vehicle-artist + cartoon-style + asset-optimization + export-pipeline).
# v2 (25/11, "melhora isso ai"): helicoptero de desenho de 1930 bem mais rico: bolha com armacao de latao, faixa creme, porta,
# capo do motor com chamines, prato do rotor, pas afinando com ponta pintada, cauda com faixas e guarda do rotor, metralhadoras
# gemeas com caixa de municao, farol no nariz, insignia (roda creme com estrela) e degrau no esqui.
# Rodar sem encostar no Blender aberto:  E:\Blender\blender.exe -b --factory-startup --python tools/blender/helicoptero.py
# Sai em public/models/src/helicoptero.glb (Draco). Nariz em +Y no Blender (vira -Z no jogo), medida do jogo em metros.
# Tres objetos: 'heli_corpo' (parado), 'heli_rotor' (origem no cubo, gira no Y do jogo) e 'heli_cauda' (origem no cubo, gira no X).
# Cores: hc_team / hc_team2 viram a cor do time no jogo; o resto fixo. Sem flick: checagem antipisca antes de exportar.
import bpy, bmesh, math, os, sys
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from antipisca import coplanar_report
OUT = os.path.normpath(os.path.join(HERE, '..', '..', 'public', 'models', 'src', 'helicoptero.glb'))
PAL = {'team': 'c8402e', 'team2': '9c2c20', 'dark': '2a2622', 'brass': 'c9a34a', 'cream': 'ece3cf', 'wood': '8a5a2b', 'glass': '9fd3e0', 'lamp': 'ffe9a8', 'steel': '6b6f75'}
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
MAT = {}
for k, h in PAL.items():
    m = bpy.data.materials.new('hc_' + k); m.use_nodes = True
    srgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb]
    m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*lin, 1); m.diffuse_color = (*lin, 1); MAT[k] = m

def sphere(c, r, scale=(1, 1, 1), seg=24, rings=14):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=r)
    bmesh.ops.transform(bm, matrix=Matrix.Translation(c) @ Matrix.Diagonal((*scale, 1)), verts=bm.verts); return bm
def cyl(a, b, r1, r2, seg=14):
    a, b = Vector(a), Vector(b); d = b - a; L = d.length
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r1, radius2=r2, depth=L)
    q = Vector((0, 0, 1)).rotation_difference(d.normalized())
    bmesh.ops.transform(bm, matrix=Matrix.Translation((a + b) / 2) @ q.to_matrix().to_4x4(), verts=bm.verts); return bm
def box(c, s, rot=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    M = Matrix.Translation(c) @ (rot.to_4x4() if rot else Matrix()) @ Matrix.Diagonal((*s, 1))
    bmesh.ops.transform(bm, matrix=M, verts=bm.verts); return bm
def torus(c, R, r, axis='Y', seg=28, sseg=8, scale=(1, 1, 1)):
    bm = bmesh.new(); vs = []
    for i in range(seg):
        a = i / seg * 2 * math.pi
        for j in range(sseg):
            b = j / sseg * 2 * math.pi; p = Vector(((R + r * math.cos(b)) * math.cos(a), (R + r * math.cos(b)) * math.sin(a), r * math.sin(b)))
            vs.append(bm.verts.new(p))
    for i in range(seg):
        for j in range(sseg):
            a, b = i * sseg + j, i * sseg + (j + 1) % sseg; c2, d = ((i + 1) % seg) * sseg + (j + 1) % sseg, ((i + 1) % seg) * sseg + j
            bm.faces.new((vs[a], vs[b], vs[c2], vs[d]))
    rot = {'Y': Matrix.Rotation(math.pi / 2, 4, 'X'), 'X': Matrix.Rotation(math.pi / 2, 4, 'Y'), 'Z': Matrix()}[axis]
    bmesh.ops.transform(bm, matrix=Matrix.Translation(c) @ Matrix.Diagonal((*scale, 1)) @ rot, verts=bm.verts); return bm
def star(c, r, thick, axis_x=True):  # estrela de 5 pontas solida, deitada no plano YZ (de lado, insignia)
    bm = bmesh.new(); top, bot = [], []
    for i in range(10):
        a = i / 10 * 2 * math.pi + math.pi / 2; rr = r if i % 2 == 0 else r * 0.45
        y, z = math.cos(a) * rr, math.sin(a) * rr
        top.append(bm.verts.new((c[0] + thick / 2, c[1] + y, c[2] + z))); bot.append(bm.verts.new((c[0] - thick / 2, c[1] + y, c[2] + z)))
    bm.faces.new(top); bm.faces.new(list(reversed(bot)))
    for i in range(10): j = (i + 1) % 10; bm.faces.new((top[i], top[j], bot[j], bot[i]))
    return bm

BODY, ROTOR, TAIL = [], [], []
BC = Vector((0, 0.5, 1.45))
BODY += [('c', 'team', sphere(BC, 1.0, (1.25, 1.95, 1.18))),                                   # casco redondo
         ('c', 'glass', sphere((0, 1.3, 2.12), 0.86, (1.08, 1.15, 0.82))),                         # bolha da cabine
         ('c', 'brass', torus((0, 1.3, 2.12), 0.86, 0.045, 'Z', scale=(1.09, 1.16, 1.0))),         # aro da bolha
         ('c', 'brass', torus((0, 1.3, 2.12), 0.86, 0.04, 'Y', scale=(1.09, 1.0, 0.83))),          # armacao de travessa
         ('c', 'cream', sphere((0, 2.3, 1.28), 0.5, (1.0, 0.75, 0.9))),                            # focinho creme
         ('c', 'lamp', sphere((0, 2.42, 0.82), 0.2, (1, 1, 1), 16, 10)),                           # farol embaixo do nariz
         ('c', 'brass', cyl((0, 2.36, 0.94), (0, 2.36, 1.1), 0.12, 0.1)),                          # suporte do farol
         ('c', 'team2', cyl((0, -1.25, 1.55), (0, -6.0, 2.0), 0.5, 0.17, 16)),                     # cauda afinando
         ('c', 'cream', cyl((0, -2.35, 1.62), (0, -2.75, 1.65), 0.47, 0.455, 16)),                 # faixa 1 da cauda
         ('c', 'cream', cyl((0, -3.85, 1.74), (0, -4.25, 1.77), 0.36, 0.345, 16)),                 # faixa 2 da cauda
         ('c', 'team', box((0, -6.1, 2.6), (0.12, 0.9, 1.25))),                                    # aleta vertical
         ('c', 'team', box((0, -5.95, 1.45), (0.11, 0.6, 0.55))),                                  # aleta de baixo
         ('c', 'team2', box((0, -5.45, 2.04), (1.8, 0.5, 0.09))),                                  # estabilizador
         ('c', 'brass', torus((0.27, -6.22, 2.2), 0.66, 0.05, 'X')),                               # guarda do rotor de cauda
         ('c', 'team2', sphere((0, -0.45, 2.55), 0.62, (1.0, 1.35, 0.55))),                        # capo do motor
         ('c', 'brass', cyl((0, 0.25, 2.55), (0, 0.25, 3.32), 0.2, 0.16)),                         # mastro do rotor
         ('c', 'steel', cyl((0, 0.25, 3.0), (0, 0.25, 3.12), 0.36, 0.36, 18))]                     # prato do rotor
for s in (-1, 1):
    BODY.append(('c', 'brass', cyl((s * 0.42, -0.95, 2.6), (s * 0.5, -1.15, 3.05), 0.09, 0.07)))  # chamines do motor
    BODY.append(('c', 'cream', cyl((s * 1.235, 0.1, 1.55), (s * 1.31, 0.1, 1.55), 0.42, 0.42, 22)))  # roda da insignia (sai do casco)
    BODY.append(('c', 'team2', star((s * 1.33, 0.1, 1.55), 0.32, 0.04)))                         # estrela da insignia
    BODY.append(('c', 'dark', box((s * 1.2, 0.95, 1.2), (0.1, 0.62, 0.95))))                     # porta (moldura escura)
for x in (-0.95, 0.95):
    BODY.append(('c', 'dark', cyl((x, -1.45, 0.16), (x, 1.85, 0.16), 0.085, 0.085)))              # esqui
    BODY.append(('c', 'dark', cyl((x, 1.85, 0.16), (x, 2.2, 0.38), 0.085, 0.07)))                 # ponta virada
    BODY.append(('c', 'wood', box((x, 0.95, 0.33), (0.42, 0.34, 0.06))))                          # degrau
    for y in (-0.6, 1.2):
        BODY.append(('c', 'dark', cyl((x, y, 0.16), (x * 0.55, y, 0.85), 0.05, 0.05)))            # pernas
BODY.append(('c', 'dark', cyl((-0.95, 0.3, 0.16), (0.95, 0.3, 0.16), 0.04, 0.04)))               # travessa entre os esquis (nao encosta no tubo: passa por dentro)
# metralhadoras gemeas com caixa de municao, UMA DE CADA LADO (25/11, pedido dele: o tiro sai alternando esquerda/direita)
for sx in (1, -1):
    for dz in (-0.09, 0.09):
        BODY.append(('c', 'dark', cyl((1.42 * sx, 0.45, 1.05 + dz), (1.42 * sx, 2.25, 1.05 + dz), 0.06, 0.06, 10)))
        BODY.append(('c', 'steel', cyl((1.42 * sx, 1.65, 1.05 + dz), (1.42 * sx, 2.05, 1.05 + dz), 0.085, 0.085, 10)))  # luva de resfriamento
    BODY.append(('c', 'dark', box((1.3 * sx, 0.55, 1.05), (0.3, 0.5, 0.38))))                     # suporte
    BODY.append(('c', 'wood', box((1.47 * sx, 0.25, 0.86), (0.24, 0.36, 0.28))))                  # caixa de municao
# rotor principal: cubo, 4 pas afinando com ponta pintada
ROTOR.append(('r', 'brass', cyl((0, 0, -0.14), (0, 0, 0.16), 0.27, 0.22, 16)))
ROTOR.append(('r', 'brass', sphere((0, 0, 0.2), 0.16, (1, 1, 0.7), 14, 8)))
for k in range(4):
    a = k * math.pi / 2; R = Matrix.Rotation(a, 3, 'Z') @ Matrix.Rotation(0.06, 3, 'X')
    ROTOR.append(('r', 'wood', box(R @ Vector((1.6, 0, 0.02)), (2.8, 0.4, 0.07), R)))         # raiz da pa (larga)
    ROTOR.append(('r', 'wood', box(R @ Vector((3.55, 0, 0.0)), (1.2, 0.32, 0.055), R)))       # meio afinando
    ROTOR.append(('r', 'team', box(R @ Vector((4.43, 0, -0.01)), (0.6, 0.3, 0.06), R)))       # ponta pintada na cor do time
# rotor de cauda (origem no cubo, gira em X)
TAIL.append(('t', 'brass', cyl((-0.12, 0, 0), (0.12, 0, 0), 0.14, 0.14)))
for k in range(3):
    a = k * 2 * math.pi / 3; R = Matrix.Rotation(a, 3, 'X')
    TAIL.append(('t', 'wood', box(R @ Vector((0, 0, 0.36)), (0.05, 0.19, 0.5), R)))
    TAIL.append(('t', 'cream', box(R @ Vector((0, 0, 0.62)), (0.06, 0.17, 0.12), R)))

bad = coplanar_report([(g, m, bm) for g, m, bm in BODY + ROTOR + TAIL])
if bad: raise RuntimeError('[helicoptero] PISCA: %d faces coplanares %s' % (len(bad), bad[:5]))

def build(name, pieces, at):
    me = bpy.data.meshes.new(name); bmA = bmesh.new(); mats = []
    for _, mk, bm in pieces:
        if MAT[mk] not in mats: mats.append(MAT[mk])
        mi = mats.index(MAT[mk]); bm.faces.ensure_lookup_table()
        for f in bm.faces: f.material_index = mi; f.smooth = mk in ('team', 'team2', 'cream', 'glass', 'lamp') and len(f.verts) <= 4 and mk != 'team2' or (mk == 'team2' and len(bm.faces) > 40)
        tmp = bpy.data.meshes.new('tmp'); bm.to_mesh(tmp); bmA.from_mesh(tmp); bpy.data.meshes.remove(tmp)
    bmA.to_mesh(me); bmA.free()
    for m in mats: me.materials.append(m)
    ob = bpy.data.objects.new(name, me); ob.location = at; bpy.context.scene.collection.objects.link(ob); return ob

ROTOR_AT, TAIL_AT = Vector((0, 0.25, 3.44)), Vector((0.27, -6.22, 2.2))
obs = [build('heli_corpo', BODY, (0, 0, 0)), build('heli_rotor', ROTOR, ROTOR_AT), build('heli_cauda', TAIL, TAIL_AT)]
tris = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in obs)
print('[helicoptero] pecas', len(BODY) + len(ROTOR) + len(TAIL), 'triangulos', tris)
for o in obs: o.select_set(True)
bpy.context.view_layer.objects.active = obs[0]
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_yup=True, use_selection=True, export_apply=False, export_animations=False,
                          export_cameras=False, export_lights=False, export_materials='EXPORT',
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7)
print('[helicoptero] arquivo', OUT, os.path.getsize(OUT))
