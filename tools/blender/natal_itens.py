# Itens de Natal do visual (27/11 b, pedido dele; Tripo sem credito -> Blender, skills blender-director + prop-artist + cartoon-style).
# Roda em fundo (sem abrir o Blender dele):
#   E:\Blender\blender.exe -b --factory-startup --python tools/blender/natal_itens.py
# Gera public/models/src/look_hat_noel.glb e look_face_cachecol.glb (+ previa .png do lado).
# Coordenadas = as da CABECA do boneco (origem no centro da cabeca; Blender Z pra cima, frente = +Y, que no jogo vira -Z).
# Sem textura: uma cor por peca (o jogo junta numa malha so com a cor no vertice, src/lookglb.js). Estilo cartoon: silhueta grande,
# 2 cores (vermelho e creme), nada de micro detalhe. Nunca SystemExit aqui (regra: fecha o Blender).
import bpy, bmesh, math, os
from mathutils import Vector

OUTD = r'D:\Desktop\fokusstudios\tinta-louca\public\models\src'
RED, CREAM = 'c8202a', 'f2ead8'

def srgb(h): return tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4))
def mat(name, hexcol):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True; c = (*srgb(hexcol), 1); m.diffuse_color = c
    b = m.node_tree.nodes.get('Principled BSDF'); b.inputs['Base Color'].default_value = c; b.inputs['Roughness'].default_value = 0.8
    return m
def clear():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for me in list(bpy.data.meshes): bpy.data.meshes.remove(me)
def obj(name, m, bm):
    me = bpy.data.meshes.new(name); bm.normal_update(); bm.to_mesh(me); bm.free(); me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o

def frame(t):
    # dois vetores perpendiculares ao caminho (t = direcao)
    up = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
    n = t.cross(up).normalized(); b = t.cross(n).normalized(); return n, b
def tube(bm, pts, radii, M=10, closed=False, sq=(1.0, 1.0), cap=True):
    # tubo varrendo um circulo pelo caminho; sq achata a secao (largura, espessura)
    rows, N, n = [], len(pts), None
    for i, p in enumerate(pts):
        a = pts[(i + 1) % N] if (closed or i < N - 1) else p
        z = pts[i - 1] if (closed or i > 0) else p
        t = (a - z).normalized(); r = radii[i]
        # transporte paralelo: a secao segue a anterior sem girar (o frame fixo torcia a ponta da touca)
        if n is None: n, b = frame(t)
        else: n = (n - t * n.dot(t)).normalized(); b = t.cross(n).normalized()
        rows.append([bm.verts.new(p + n * math.cos(j / M * 2 * math.pi) * r * sq[0] + b * math.sin(j / M * 2 * math.pi) * r * sq[1]) for j in range(M)])
    for i in range(N if closed else N - 1):
        A, B = rows[i], rows[(i + 1) % N]
        for j in range(M): bm.faces.new((A[j], B[j], B[(j + 1) % M], A[(j + 1) % M]))
    if cap and not closed:
        bm.faces.new(list(reversed(rows[0]))); bm.faces.new(rows[-1])
    return rows

def export(name, cam_loc, cam_tgt):
    out = os.path.join(OUTD, name + '.glb')
    for o in bpy.context.scene.objects: o.select_set(o.type == 'MESH')
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_materials='EXPORT')
    tri = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.context.scene.objects if o.type == 'MESH')
    sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'; sh = sc.display.shading; sh.light = 'STUDIO'; sh.color_type = 'MATERIAL'; sh.show_object_outline = True
    cd = bpy.data.cameras.new('c'); cd.lens = 60; cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam
    cam.location = Vector(cam_loc); cam.rotation_euler = (Vector(cam_tgt) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.resolution_x, sc.render.resolution_y = 512, 512; sc.render.film_transparent = True
    sc.render.filepath = os.path.join(OUTD, name + '.png'); bpy.ops.render.render(write_still=True)
    print('[natal]', name, 'tris', tri, out)

# ---------- Touca de Noel ----------
clear()
mR, mC = mat('vermelho', RED), mat('creme', CREAM)
# copa: meia esfera um pouco maior que a cabeca (o gorro de sempre tinha raio 0,33 com base em 0,16)
bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=14, radius=0.335)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -0.02], context='VERTS')
for v in bm.verts: v.co.z = v.co.z * 1.05 + 0.15
# ponta caindo pra tras e de lado (silhueta de Noel), afinando ate o pompom
P = [Vector(p) for p in [(0, -0.02, 0.40), (0.01, -0.06, 0.53), (0.03, -0.15, 0.62), (0.05, -0.27, 0.64), (0.07, -0.37, 0.58), (0.08, -0.43, 0.49)]]
tube(bm, P, [0.19, 0.15, 0.115, 0.08, 0.05, 0.03], M=14)
obj('SM_Touca_Copa', mR, bm)
# barra de pelucia: tubo grosso fechado em volta da testa, levemente ondulado (fofo)
bm = bmesh.new(); N = 40
ring = [Vector((math.cos(a) * 0.345, math.sin(a) * 0.345, 0.15 + 0.008 * math.sin(a * 7))) for a in (i / N * 2 * math.pi for i in range(N))]
tube(bm, ring, [0.065 + 0.006 * math.sin(i * 2.3) for i in range(N)], M=10, closed=True)
obj('SM_Touca_Barra', mC, bm)
# pompom fofo (icosfera com calombos)
bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=0.08)
for i, v in enumerate(bm.verts): v.co = v.co * (1 + 0.1 * math.sin(i * 12.9898) ** 2) + Vector((0.085, -0.45, 0.46))
obj('SM_Touca_Pompom', mC, bm)
export('look_hat_noel', (1.3, 1.5, 0.9), (0, -0.1, 0.35))

# ---------- Cachecol listrado ----------
clear()
mR, mC = mat('vermelho', RED), mat('creme', CREAM)
bmR, bmC = bmesh.new(), bmesh.new()
def striped_ring(R0, z, ysc, r, N=40, every=4):
    pts = [Vector((math.cos(a) * R0, math.sin(a) * R0 * ysc, z + 0.012 * math.sin(a * 3))) for a in (i / N * 2 * math.pi for i in range(N + 1))]
    # cada listra e um pedaco de tubo; vermelho e creme alternam a cada `every` segmentos
    for s in range(0, N, every):
        seg = pts[s:s + every + 1]
        tube(bmR if (s // every) % 2 == 0 else bmC, seg, [r] * len(seg), M=10, cap=False)
# duas voltas no pescoco (o tronco tem ~0,31 m de raio na altura de cima e ~0,35 m na de baixo)
striped_ring(0.33, -0.25, 0.92, 0.058)
striped_ring(0.37, -0.31, 0.90, 0.06)
# no da frente, um pouco pro lado
bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=0.075)
for v in bm.verts: v.co = Vector((v.co.x * 1.1, v.co.y * 0.8, v.co.z)) + Vector((0.12, 0.33, -0.29))
obj('SM_Cachecol_No', mR, bm)
# duas pontas caindo na frente do peito (achatadas, listradas por trecho)
def tail(x0, dx, L, sway):
    pts = [Vector((x0 + dx * k + sway * math.sin(k * 3), 0.39 + 0.05 * k, -0.33 - L * k)) for k in (i / 6 for i in range(7))]
    for s in range(6):
        tube(bmR if s % 2 == 0 else bmC, pts[s:s + 2], [0.075, 0.075], M=8, sq=(1.0, 0.35), cap=(s == 5))
tail(0.10, -0.02, 0.32, 0.01)
tail(0.17, 0.05, 0.24, -0.01)
obj('SM_Cachecol_Vermelho', mR, bmR); obj('SM_Cachecol_Creme', mC, bmC)
export('look_face_cachecol', (1.1, 1.6, -0.1), (0.05, 0.1, -0.35))

# ---------- Arvore de Natal da Vila (N11): em cima da caixa d'agua do centro, vista do menu e do lobby ----------
# 5,2 m de altura, base no z=0 (o jogo poe em cima do tanque, y 12,5). Cartoon: 4 andares de copa com a borda ondulada caindo,
# tronco, estrela grande, bolas e um festao creme em espiral. Enfeite: sem colisao (nao muda o mapa do servidor)
clear()
mG, mT, mY, mR, mC, mB = mat('verde', '2f7a3a'), mat('tronco', '6b4326'), mat('ouro', 'f2c94c'), mat('vermelho', RED), mat('creme', CREAM), mat('azul', '2f5b8a')
bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=10, radius1=0.35, radius2=0.3, depth=0.8)
for v in bm.verts: v.co.z += 0.4
obj('SM_Arvore_Tronco', mT, bm)
bm = bmesh.new()
TIERS = [(0.7, 2.2, 1.7), (1.55, 1.75, 1.6), (2.4, 1.3, 1.45), (3.2, 0.85, 1.25)]  # (z da base, raio, altura)
for z0, R, h in TIERS:
    S = 28; ring = []
    for i in range(S):
        a = i / S * 2 * math.pi; w = 1 + 0.09 * math.cos(a * 7)  # borda ondulada (galhos)
        ring.append(bm.verts.new(Vector((math.cos(a) * R * w, math.sin(a) * R * w, z0 - 0.12 * (0.5 + 0.5 * math.cos(a * 7))))))
    mid = [bm.verts.new(Vector((math.cos(i / S * 2 * math.pi) * R * 0.55, math.sin(i / S * 2 * math.pi) * R * 0.55, z0 + h * 0.45))) for i in range(S)]
    top = bm.verts.new(Vector((0, 0, z0 + h)))
    for i in range(S):
        j = (i + 1) % S
        bm.faces.new((ring[i], ring[j], mid[j], mid[i])); bm.faces.new((mid[i], mid[j], top))
    bm.faces.new(list(reversed(ring)))
obj('SM_Arvore_Copa', mG, bm)
# estrela de 5 pontas no topo (extrudada)
bm = bmesh.new(); pts = []
for i in range(10):
    a = i / 10 * 2 * math.pi + math.pi / 2; r = 0.42 if i % 2 == 0 else 0.18
    pts.append((math.cos(a) * r, math.sin(a) * r))
f = [bm.verts.new(Vector((x, -0.07, y + 4.75))) for x, y in pts]; b = [bm.verts.new(Vector((x, 0.07, y + 4.75))) for x, y in pts]
bm.faces.new(f); bm.faces.new(list(reversed(b)))
for i in range(10): j = (i + 1) % 10; bm.faces.new((f[i], b[i], b[j], f[j]))
obj('SM_Arvore_Estrela', mY, bm)
# bolas: espalhadas na borda de cada andar, 3 cores alternando
bms = {'r': bmesh.new(), 'y': bmesh.new(), 'b': bmesh.new()}; k = 0
for z0, R, h in TIERS:
    n = max(4, int(R * 4))
    for i in range(n):
        a = i / n * 2 * math.pi + z0; bm = bms['ryb'[k % 3]]; k += 1
        g = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.13 + 0.03 * (R > 1.5))
        for v in g['verts']: v.co += Vector((math.cos(a) * R * 0.98, math.sin(a) * R * 0.98, z0 - 0.08))
obj('SM_Arvore_BolaV', mR, bms['r']); obj('SM_Arvore_BolaO', mY, bms['y']); obj('SM_Arvore_BolaA', mB, bms['b'])
# festao creme em espiral (2 voltas e meia), colado na copa
bm = bmesh.new(); P, rr = [], []
for i in range(60):
    u = i / 59; z = 0.75 + u * 3.3
    R = 0.15 + max(0.0, 2.2 - (z - 0.7) * 0.62) * 0.92
    a = u * 2.5 * 2 * math.pi; P.append(Vector((math.cos(a) * R, math.sin(a) * R, z))); rr.append(0.06)
tube(bm, P, rr, M=6)
obj('SM_Arvore_Festao', mC, bm)
export('natal_arvore', (7.5, 7.5, 4.2), (0, 0, 2.4))

# ---------- Bengala de doce da Vila Pao de Mel (cobertura baixa na beira do lago): 1,5 m, listrada, gancho no topo ----------
clear()
mR, mC = mat('vermelho', RED), mat('creme', 'f7f4ec')
P = [Vector((0, 0, z)) for z in [0.0, 0.25, 0.5, 0.75, 1.0, 1.2]]
for k in range(1, 9):  # gancho: meia volta de raio 0,22 no topo
    a = k / 8 * math.pi; P.append(Vector((0.22 - math.cos(a) * 0.22, 0, 1.2 + math.sin(a) * 0.22)))
P.append(Vector((0.44, 0, 1.08)))
# um tubo so (sem emenda no gancho); a listra e o material de cada trecho de faces (12 por trecho, na ordem do caminho)
bm = bmesh.new(); tube(bm, P, [0.1] * len(P), M=12)
for i, f in enumerate(bm.faces): f.material_index = 0 if i >= (len(P) - 1) * 12 else (i // 12) % 2
o = obj('SM_Bengala', mR, bm); o.data.materials.append(mC)
export('natal_bengala', (2.2, 2.6, 1.2), (0.15, 0, 0.75))
result = {'ok': True}
