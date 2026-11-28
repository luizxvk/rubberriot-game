# Killstreak TREM DESGOVERNADO remodelado no Blender (25/11, pedido dele; skill blender-director: vehicle-artist + cartoon-style).
# Locomotiva de desenho de 1930 com cara (olhos, sobrancelha brava, sorrisao), caldeira com cintas de latao, chamine, domo, sino,
# farol, limpa-trilhos e cilindros de vapor; atras um tender de carvao e um vagao de dinamite. RODAS sao do jogo (giram).
# Rodar:  E:\Blender\blender.exe -b --factory-startup --python tools/blender/trem_streak.py
# Sai em public/models/src/trem_streak.glb (Draco). Frente em +Y no Blender (vira -Z no jogo). Medida do jogo: cada vagao 6 m,
# locomotiva centrada na origem, vagoes em y -6 e -12 (no jogo z +6 e +12), trilho no z 0. Cores tr_team/tr_team2 = cor do time.
import bpy, bmesh, math, os, sys
from mathutils import Vector, Matrix
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from antipisca import coplanar_report
OUT = os.path.normpath(os.path.join(HERE, '..', '..', 'public', 'models', 'src', 'trem_streak.glb'))
PAL = {'team': 'c8402e', 'team2': '9c2c20', 'dark': '2a2622', 'brass': 'c9a34a', 'cream': 'ece3cf', 'wood': '8a5a2b', 'lamp': 'ffe9a8', 'white': 'f6f3ea', 'coal': '1b1917', 'tnt': 'b8281e', 'glass': '9fd3e0'}
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
MAT = {}
for k, h in PAL.items():
    m = bpy.data.materials.new('tr_' + k); m.use_nodes = True
    srgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb]
    m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*lin, 1); m.diffuse_color = (*lin, 1); MAT[k] = m
def sphere(c, r, scale=(1, 1, 1), seg=20, rings=12):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=r)
    bmesh.ops.transform(bm, matrix=Matrix.Translation(c) @ Matrix.Diagonal((*scale, 1)), verts=bm.verts); return bm
def cyl(a, b, r1, r2, seg=18):
    a, b = Vector(a), Vector(b); d = b - a
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r1, radius2=r2, depth=d.length)
    q = Vector((0, 0, 1)).rotation_difference(d.normalized())
    bmesh.ops.transform(bm, matrix=Matrix.Translation((a + b) / 2) @ q.to_matrix().to_4x4(), verts=bm.verts); return bm
def box(c, s, rot=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.transform(bm, matrix=Matrix.Translation(c) @ (rot.to_4x4() if rot else Matrix()) @ Matrix.Diagonal((*s, 1)), verts=bm.verts); return bm
def prism(pts2d, x0, x1):  # perfil no plano YZ extrudado em X (limpa-trilhos)
    bm = bmesh.new(); A = [bm.verts.new((x0, y, z)) for y, z in pts2d]; B = [bm.verts.new((x1, y, z)) for y, z in pts2d]
    bm.faces.new(list(reversed(A))); bm.faces.new(B)
    for i in range(len(A)): j = (i + 1) % len(A); bm.faces.new((A[i], A[j], B[j], B[i]))
    return bm
P = []
# ---- locomotiva ----
P += [('l', 'dark', box((0, 0.3, 0.95), (2.5, 6.1, 0.42))),                              # chassi
      ('l', 'dark', cyl((0, -1.2, 2.1), (0, 2.55, 2.1), 1.22, 1.22, 22)),                 # caldeira
      ('l', 'cream', cyl((0, 2.55, 2.1), (0, 2.8, 2.1), 1.3, 1.3, 26)),                   # caixa de fumaca = rosto
      ('l', 'brass', sphere((0, 0.7, 3.3), 0.5, (1, 1.2, 0.85))),                         # domo
      ('l', 'dark', cyl((0, 1.85, 3.1), (0, 1.85, 4.3), 0.36, 0.62, 16)),                 # chamine (abre em funil)
      ('l', 'brass', cyl((0, 1.85, 4.3), (0, 1.85, 4.42), 0.66, 0.66, 18)),               # boca da chamine
      ('l', 'brass', cyl((0, -0.35, 3.25), (0, -0.35, 3.62), 0.2, 0.28, 12)),             # sino
      ('l', 'brass', cyl((0.35, -0.75, 3.2), (0.35, -0.75, 3.75), 0.07, 0.11, 8)),        # apito
      ('l', 'brass', cyl((0, 2.6, 3.42), (0, 2.95, 3.42), 0.34, 0.38, 16)),               # farol (corpo)
      ('l', 'lamp', cyl((0, 2.95, 3.42), (0, 3.02, 3.42), 0.3, 0.3, 16)),                 # farol (vidro)
      ('l', 'team', box((0, -2.15, 2.55), (2.75, 2.1, 2.55))),                            # cabine
      ('l', 'dark', box((0, -2.15, 3.92), (3.1, 2.5, 0.22))),                             # teto da cabine
      ('l', 'team2', box((0, 3.05, 1.0), (2.7, 0.3, 0.45))),                              # para-choque
      ('l', 'tnt', prism([(3.2, 1.05), (3.2, 0.55), (4.05, 0.12)], -1.15, 1.15))]         # limpa-trilhos
for s in (-1, 1):
    P.append(('l', 'glass', box((s * 1.39, -2.0, 2.95), (0.04, 1.1, 0.8))))             # janelas da cabine (de fora)
    P.append(('l', 'dark', cyl((s * 1.3, 1.4, 1.15), (s * 1.3, 2.6, 1.15), 0.42, 0.42, 14)))  # cilindros de vapor
    P.append(('l', 'brass', cyl((s * 1.3, 2.6, 1.15), (s * 1.3, 2.7, 1.15), 0.36, 0.36, 14)))
    P.append(('l', 'white', sphere((s * 0.52, 2.92, 2.45), 0.38, (1, 0.45, 1.15))))     # olho
    P.append(('l', 'dark', sphere((s * 0.48, 3.06, 2.38), 0.17, (1, 0.5, 1))))          # pupila
    P.append(('l', 'dark', box((s * 0.55, 2.95, 3.0), (0.78, 0.12, 0.14), Matrix.Rotation(-s * 0.32, 3, 'Y'))))  # sobrancelha brava
for y in (-0.6, 0.6, 1.8):
    P.append(('l', 'brass', cyl((0, y - 0.07, 2.1), (0, y + 0.07, 2.1), 1.27, 1.27, 24)))   # cintas da caldeira
for k in range(9):  # sorrisao: arco de gominhos
    a = math.pi * (0.15 + 0.7 * k / 8); P.append(('l', 'dark', sphere((math.cos(a) * 0.62, 2.85, 1.62 - math.sin(a) * 0.28), 0.085, (1, 0.8, 1), 10, 6)))
# ---- tender de carvao (y -6) ----
P += [('t', 'dark', box((0, -6, 0.95), (2.5, 5.4, 0.42))), ('t', 'wood', box((0, -6, 2.05), (2.75, 5.1, 1.8))),
      ('t', 'coal', sphere((0, -6, 2.95), 1.0, (1.25, 2.3, 0.45))), ('t', 'team2', box((0, -6, 1.2), (2.85, 5.2, 0.16)))]
for y in (-7.9, -6, -4.1): P.append(('t', 'dark', box((0, y, 2.05), (2.83, 0.14, 1.88))))   # cintas do tender
# ---- vagao de dinamite (y -12) ----
P += [('d', 'dark', box((0, -12, 0.95), (2.5, 5.4, 0.42))), ('d', 'team', box((0, -12, 2.2), (2.75, 5.1, 2.1))),
      ('d', 'dark', box((0, -12, 3.33), (3.0, 5.4, 0.18))), ('d', 'cream', box((1.39, -12, 2.3), (0.04, 2.2, 1.2))), ('d', 'cream', box((-1.39, -12, 2.3), (0.04, 2.2, 1.2)))]
for i, (x, y) in enumerate([(-0.6, -13.4), (0.55, -12.2), (-0.3, -10.9)]):  # feixes de dinamite no teto
    for j in range(3): P.append(('d', 'tnt', cyl((x + (j - 1) * 0.2, y - 0.5, 3.6 + (0.13 if j == 1 else 0)), (x + (j - 1) * 0.2, y + 0.5, 3.6 + (0.13 if j == 1 else 0)), 0.1, 0.1, 10)))
    P.append(('d', 'brass', cyl((x, y - 0.06, 3.64), (x, y + 0.06, 3.64), 0.27, 0.27, 12)))
# engates
for y in (-3.0, -9.0): P.append(('e', 'dark', box((0, y, 1.0), (0.3, 0.9, 0.2))))
bad = coplanar_report(P)
if bad: raise RuntimeError('[trem] PISCA: %d %s' % (len(bad), bad[:5]))
me = bpy.data.meshes.new('trem'); bmA = bmesh.new(); mats = []
for _, mk, bm in P:
    if MAT[mk] not in mats: mats.append(MAT[mk])
    bm.faces.ensure_lookup_table()
    for f in bm.faces: f.material_index = mats.index(MAT[mk]); f.smooth = mk in ('white', 'brass', 'coal', 'lamp') or (mk == 'dark' and len(bm.faces) > 30)
    tmp = bpy.data.meshes.new('tmp'); bm.to_mesh(tmp); bmA.from_mesh(tmp); bpy.data.meshes.remove(tmp)
bmA.to_mesh(me); bmA.free()
for m in mats: me.materials.append(m)
ob = bpy.data.objects.new('trem_streak', me); bpy.context.scene.collection.objects.link(ob); ob.select_set(True); bpy.context.view_layer.objects.active = ob
print('[trem] pecas', len(P), 'triangulos', sum(len(p.vertices) - 2 for p in me.polygons))
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_yup=True, use_selection=True, export_apply=False, export_animations=False, export_materials='EXPORT',
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7)
print('[trem] arquivo', OUT, os.path.getsize(OUT))
