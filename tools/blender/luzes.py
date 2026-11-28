# Luminarias de mapa (27/11, pedido dele: "cada mapa com sua caracteristica de props de iluminacao; temas parecidos usam a mesma").
# O Tripo ficou sem credito: feitas aqui (mesmo jeito dos chaveiros). Sem textura: uma cor por peca; o jogo junta numa malha so
# com a cor no vertice (world.js lampModel) e desenha todas as copias do mapa numa chamada (InstancedMesh).
#   E:\Blender\blender.exe -b --factory-startup --python tools/blender/luzes.py [-- <id>]
# Gera public/models/src/luz_<id>.glb (+ previa .png pra conferencia). Escala REAL em metros, pivo no chao (gaiola: na parede).
# Frente = -Y no Blender (vira +Z no jogo). m_luz* = vazio onde a luz nasce (halo, facho e poca saem dali).
import bpy, bmesh, math, os, sys
from mathutils import Vector, Matrix

OUTD = r'D:\Desktop\fokusstudios\tinta-louca\public\models\src'
ONLY = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 1 else None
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
def cyl(bm, r, d, seg, at, axis='Z', r2=None, rot=None):
    g = bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=d)
    R = rot or {'Z': Matrix.Identity(3), 'X': Matrix.Rotation(math.pi / 2, 3, 'Y'), 'Y': Matrix.Rotation(math.pi / 2, 3, 'X')}[axis]
    for v in g['verts']: v.co = R @ v.co + Vector(at)
def cube(bm, size, at, rot=None):
    g = bmesh.ops.create_cube(bm, size=1)
    for v in g['verts']: v.co = (rot or Matrix.Identity(3)) @ Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2])) + Vector(at)
def ball(bm, r, at, seg=10, ring=6):
    g = bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=ring, radius=r)
    for v in g['verts']: v.co += Vector(at)
def torus(bm, R0, r0, at, N=12, M=5, axis='Z'):
    rows = []
    for i in range(N):
        a = i / N * 2 * math.pi; row = []
        for j in range(M):
            b = j / M * 2 * math.pi; p = Vector((math.cos(a) * (R0 + math.cos(b) * r0), math.sin(a) * (R0 + math.cos(b) * r0), math.sin(b) * r0))
            if axis == 'X': p = Vector((p.z, p.x, p.y))
            elif axis == 'Y': p = Vector((p.x, p.z, p.y))
            row.append(bm.verts.new(p + Vector(at)))
        rows.append(row)
    for i in range(N):
        for j in range(M): bm.faces.new((rows[i][j], rows[(i + 1) % N][j], rows[(i + 1) % N][(j + 1) % M], rows[i][(j + 1) % M]))
def rod(bm, a, b, r, seg=6):
    """cilindro de a ate b (bracos, travessas, trelica)"""
    a, b = Vector(a), Vector(b); d = b - a
    R = d.normalized().to_track_quat('Z', 'Y').to_matrix()
    cyl(bm, r, d.length, seg, (a + b) / 2, rot=R)
def arc(bm, c, R, a0, a1, r, n=6, plane='YZ'):
    """braco curvo (pescoco de cisne): n gomos num arco de raio R em volta de c, de a0 a a1 (graus), no plano YZ"""
    pts = [Vector(c) + Vector((0, -math.cos(math.radians(a)) * R, math.sin(math.radians(a)) * R)) for a in [a0 + (a1 - a0) * k / n for k in range(n + 1)]]
    for p, q in zip(pts, pts[1:]): rod(bm, p, q, r)
    return pts[-1]
def mark(name, at):
    e = bpy.data.objects.new(name, None); e.location = Vector(at); bpy.context.scene.collection.objects.link(e); return e
def export(id_, cam_loc, cam_tgt):
    out = os.path.join(OUTD, 'luz_' + id_ + '.glb')
    for o in bpy.context.scene.objects: o.select_set(o.type in ('MESH', 'EMPTY'))
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_materials='EXPORT')
    tri = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.context.scene.objects if o.type == 'MESH')
    sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'; sh = sc.display.shading; sh.light = 'STUDIO'; sh.color_type = 'MATERIAL'; sh.show_object_outline = True
    cd = bpy.data.cameras.new('c'); cd.lens = 50; cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam
    # enquadra a peca inteira (a camera de cada uma so da a direcao de olhar)
    P = [o.matrix_world @ v.co for o in bpy.context.scene.objects if o.type == 'MESH' for v in o.data.vertices]
    lo = Vector([min(p[i] for p in P) for i in range(3)]); hi = Vector([max(p[i] for p in P) for i in range(3)]); c = (lo + hi) / 2
    dirv = (Vector(cam_loc) - Vector(cam_tgt)).normalized(); dist = max((hi - lo).length, 0.5) * 1.55
    cam.location = c + dirv * dist; cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.resolution_x, sc.render.resolution_y = 400, 600; sc.render.film_transparent = True
    sc.render.filepath = out.replace('.glb', '.png'); bpy.ops.render.render(write_still=True)
    print('LUZ', id_, {'tri': tri, 'kb': round(os.path.getsize(out) / 1024, 1)})

IRON, IRONL, GOLD = mat('lz_iron', '2a2724'), mat('lz_iron_l', '4a4540'), mat('lz_brass', 'c9a24a')
WARM, WHITE, SODIUM = mat('lz_glow_warm', 'ffe7a8'), mat('lz_glow_white', 'f4f8ff'), mat('lz_glow_sodium', 'ffb35c')
WOOD, WOODD, BAMBOO, BAMBOOD = mat('lz_wood', '7a5534'), mat('lz_wood_d', '4e3622'), mat('lz_bamboo', 'c9a35e'), mat('lz_bamboo_d', '8a6a34')
ENAMEL, CONC, RED, STEEL = mat('lz_enamel', '3f6b4a'), mat('lz_conc', '9a948a'), mat('lz_red', 'b8352a'), mat('lz_steel', '6e6a64')
def want(i): return ONLY is None or ONLY == i

# ---------- 1. lampiao a gas (cidade antiga: Vila, Becos, Largo, Cortejo) ----------
if want('lampiao'):
    clear()
    part('pe', IRON, lambda bm: (cyl(bm, 0.24, 0.18, 8, (0, 0, 0.09)), cyl(bm, 0.17, 0.4, 8, (0, 0, 0.38), r2=0.11)))
    part('poste', IRON, lambda bm: cyl(bm, 0.085, 3.0, 8, (0, 0, 2.08), r2=0.06))
    part('aneis', GOLD, lambda bm: [torus(bm, 0.09, 0.022, (0, 0, z), 10, 4) for z in (0.62, 1.9, 3.5)])
    part('travessa', IRON, lambda bm: (rod(bm, (-0.38, 0, 3.42), (0.38, 0, 3.42), 0.03), [ball(bm, 0.045, (s * 0.38, 0, 3.42), 6, 4) for s in (-1, 1)]))
    part('base_lanterna', IRON, lambda bm: cyl(bm, 0.13, 0.12, 4, (0, 0, 3.64), r2=0.17, rot=Matrix.Rotation(math.pi / 4, 3, 'Z')))
    part('vidro', WARM, lambda bm: cyl(bm, 0.15, 0.42, 4, (0, 0, 3.91), r2=0.22, rot=Matrix.Rotation(math.pi / 4, 3, 'Z')))
    part('quinas', IRON, lambda bm: [rod(bm, (math.cos(a) * 0.155, math.sin(a) * 0.155, 3.7), (math.cos(a) * 0.225, math.sin(a) * 0.225, 4.12), 0.018, 4) for a in [math.pi / 2 * k for k in range(4)]])
    part('teto', IRON, lambda bm: (cyl(bm, 0.3, 0.24, 4, (0, 0, 4.24), r2=0.04, rot=Matrix.Rotation(math.pi / 4, 3, 'Z')), ball(bm, 0.06, (0, 0, 4.4), 8, 5)))
    mark('m_luz', (0, 0, 3.92)); export('lampiao', (2.6, -4.2, 2.8), (0, 0, 2.2))

# ---------- 2. poste de globo art deco (Banco Ferradura, Casa da Moeda) ----------
if want('globo'):
    clear()
    part('plinto', CONC, lambda bm: (cube(bm, (0.5, 0.5, 0.3), (0, 0, 0.15)), cube(bm, (0.4, 0.4, 0.12), (0, 0, 0.36))))
    part('poste', IRON, lambda bm: (cyl(bm, 0.1, 3.2, 12, (0, 0, 2.02), r2=0.07), cyl(bm, 0.13, 0.5, 12, (0, 0, 0.67), r2=0.1)))
    part('frisos', GOLD, lambda bm: [cyl(bm, 0.115, 0.05, 12, (0, 0, z)) for z in (0.95, 2.3, 3.6)])
    def arms(bm):
        for s in (-1, 1):
            a, b, c = Vector((0, 0, 3.55)), Vector((s * 0.35, 0, 3.75)), Vector((s * 0.6, 0, 3.72))
            rod(bm, a, b, 0.035); rod(bm, b, c, 0.035); cyl(bm, 0.07, 0.08, 10, (s * 0.6, 0, 3.78))
        cyl(bm, 0.07, 0.52, 10, (0, 0, 3.86))  # haste do meio: do topo do poste ate o globo de cima
    part('bracos', IRON, arms)
    part('globos', WHITE, lambda bm: [ball(bm, 0.2, (x, 0, z), 12, 8) for x, z in ((-0.6, 4.0), (0.6, 4.0), (0, 4.3))])
    part('topo', GOLD, lambda bm: [cyl(bm, 0.05, 0.06, 8, (x, 0, z)) for x, z in ((-0.6, 4.22), (0.6, 4.22), (0, 4.52))])
    mark('m_luz', (-0.6, 0, 4.0)); mark('m_luz1', (0.6, 0, 4.0)); mark('m_luz2', (0, 0, 4.3)); export('globo', (2.6, -4.6, 3.0), (0, 0, 2.4))

# ---------- 3. poste de bonde: braco de pescoco de cisne (Ladeira do Bonde, Apito) ----------
if want('bonde'):
    clear()
    part('pe', IRONL, lambda bm: (cyl(bm, 0.2, 0.6, 10, (0, 0, 0.3), r2=0.13), torus(bm, 0.14, 0.03, (0, 0, 0.62), 10, 4)))
    part('poste', IRON, lambda bm: cyl(bm, 0.09, 4.1, 10, (0, 0, 2.6), r2=0.065))
    def neck(bm):
        arc(bm, (0, -0.55, 4.65), 0.55, 180, 0, 0.04, 8)  # sai do topo do poste, sobe e desce pra frente (-Y)
        rod(bm, (0, 0, 4.25), (0, -0.45, 4.62), 0.025, 5)   # tirante embaixo do braco
        rod(bm, (0, -1.1, 4.65), (0, -1.1, 4.45), 0.035, 6) # haste que segura a cupula
    part('braco', IRON, neck)
    part('cupula', IRONL, lambda bm: cyl(bm, 0.06, 0.24, 12, (0, -1.1, 4.33), r2=0.3))
    part('lampada', WARM, lambda bm: ball(bm, 0.12, (0, -1.1, 4.17), 10, 6))
    mark('m_luz', (0, -1.1, 4.17)); export('bonde', (3.6, -4.2, 3.0), (0, -0.5, 2.4))

# ---------- 4. luminaria de gaiola na parede (Fabrica) ----------
if want('gaiola'):
    clear()
    part('chapa', IRON, lambda bm: cube(bm, (0.24, 0.04, 0.3), (0, -0.02, 0)))
    part('braco', IRON, lambda bm: (rod(bm, (0, -0.04, 0.05), (0, -0.36, 0.05), 0.03), rod(bm, (0, -0.04, -0.09), (0, -0.3, 0.03), 0.02, 5)))
    part('cupula', ENAMEL, lambda bm: cyl(bm, 0.07, 0.12, 14, (0, -0.42, 0.0), r2=0.22))
    part('lampada', WARM, lambda bm: ball(bm, 0.075, (0, -0.42, -0.12), 10, 6))
    def cage(bm):
        for k in range(6):
            a = k / 6 * 2 * math.pi; x, y = math.cos(a) * 0.15, -0.42 + math.sin(a) * 0.15
            rod(bm, (x, y, -0.06), (math.cos(a) * 0.06, -0.42 + math.sin(a) * 0.06, -0.26), 0.008, 4)
        torus(bm, 0.15, 0.012, (0, -0.42, -0.06), 12, 4); torus(bm, 0.06, 0.012, (0, -0.42, -0.26), 10, 4)
    part('gaiola', IRONL, cage)
    mark('m_luz', (0, -0.42, -0.12)); export('gaiola', (0.9, -1.4, 0.3), (0, -0.3, -0.05))

# ---------- 5. poste de sodio alto, cabeca de cobra (Refinaria) ----------
if want('sodio'):
    clear()
    part('base', CONC, lambda bm: cyl(bm, 0.32, 0.5, 8, (0, 0, 0.25), r2=0.26))
    part('poste', STEEL, lambda bm: cyl(bm, 0.12, 5.6, 8, (0, 0, 3.3), r2=0.07))
    part('faixa', mat('lz_yel', 'd9b23a'), lambda bm: [cyl(bm, 0.115, 0.18, 8, (0, 0, z)) for z in (0.7, 1.05)])
    part('braco', STEEL, lambda bm: arc(bm, (0, -0.7, 6.1), 0.7, 180, 95, 0.05, 6))
    part('cabeca', IRONL, lambda bm: cube(bm, (0.3, 0.7, 0.16), (0, -0.98, 6.78), Matrix.Rotation(math.radians(-8), 3, 'X')))
    part('lente', SODIUM, lambda bm: cube(bm, (0.24, 0.5, 0.04), (0, -1.0, 6.68), Matrix.Rotation(math.radians(-8), 3, 'X')))
    mark('m_luz', (0, -1.0, 6.62)); export('sodio', (4.6, -6.4, 4.2), (0, -0.4, 3.4))

# ---------- 6. holofote de vigia em torre de trelica (Xilindro) ----------
if want('vigia'):
    clear()
    def tower(bm):
        h, b0, b1 = 6.2, 0.55, 0.28
        P = lambda sx, sy, z: Vector((sx * (b0 + (b1 - b0) * z / h), sy * (b0 + (b1 - b0) * z / h), z))
        for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1)): rod(bm, P(sx, sy, 0), P(sx, sy, h), 0.045, 5)
        for z0, z1 in ((0, 1.55), (1.55, 3.1), (3.1, 4.65), (4.65, 6.2)):
            for (ax, ay), (bx, by) in (((-1, -1), (1, -1)), ((1, -1), (1, 1)), ((1, 1), (-1, 1)), ((-1, 1), (-1, -1))):
                rod(bm, P(ax, ay, z0), P(bx, by, z1), 0.022, 4); rod(bm, P(ax, ay, z1), P(bx, by, z1), 0.025, 4)
    part('torre', STEEL, tower)
    part('plataforma', IRON, lambda bm: (cube(bm, (0.9, 0.9, 0.08), (0, 0, 6.24)), [rod(bm, (sx * 0.45, sy * 0.45, 6.28), (sx * 0.45, sy * 0.45, 6.75), 0.02, 4) for sx in (-1, 1) for sy in (-1, 1)], [torus(bm, 0.62, 0.018, (0, 0, 6.72), 4, 3)]))
    part('garfo', IRONL, lambda bm: (cyl(bm, 0.08, 0.3, 8, (0, 0, 6.43)), rod(bm, (-0.36, 0, 6.55), (-0.36, 0, 6.95), 0.04), rod(bm, (0.36, 0, 6.55), (0.36, 0, 6.95), 0.04), rod(bm, (-0.36, 0, 6.55), (0.36, 0, 6.55), 0.04)))
    tilt = Matrix.Rotation(math.radians(70), 3, 'X')  # tambor apontando pra frente e um pouco pra baixo
    part('tambor', IRON, lambda bm: (cyl(bm, 0.3, 0.55, 14, (0, -0.05, 6.92), rot=tilt), torus(bm, 0.31, 0.03, (0, -0.3, 6.83), 14, 4, 'Y')))
    part('lente', WHITE, lambda bm: cyl(bm, 0.27, 0.03, 14, (0, -0.33, 6.82), rot=tilt))
    mark('m_luz', (0, -0.36, 6.8)); export('vigia', (5.8, -7.4, 5.0), (0, 0, 3.5))

# ---------- 7. lampiao de querosene pendurado no poste de madeira (Fronteira, Deserto) ----------
if want('querosene'):
    clear()
    part('poste', WOOD, lambda bm: cube(bm, (0.17, 0.17, 3.0), (0, 0, 1.5), Matrix.Rotation(math.radians(2), 3, 'Y')))
    part('braco', WOODD, lambda bm: (cube(bm, (0.12, 0.85, 0.12), (0, -0.36, 2.75)), rod(bm, (0, -0.02, 2.3), (0, -0.4, 2.7), 0.04, 5)))
    part('pregos', IRON, lambda bm: (rod(bm, (0, -0.68, 2.69), (0, -0.68, 2.52), 0.012, 4), torus(bm, 0.04, 0.008, (0, -0.68, 2.5), 8, 3, 'X')))
    part('lanterna', RED, lambda bm: (cyl(bm, 0.11, 0.08, 10, (0, -0.68, 2.08)), cyl(bm, 0.13, 0.06, 10, (0, -0.68, 2.0)), cyl(bm, 0.08, 0.12, 10, (0, -0.68, 2.36), r2=0.04)))
    part('vidro', WARM, lambda bm: cyl(bm, 0.07, 0.2, 10, (0, -0.68, 2.22), r2=0.075))
    part('alca', IRON, lambda bm: (torus(bm, 0.12, 0.01, (0, -0.68, 2.26), 12, 3, 'X'), [rod(bm, (s * 0.1, -0.68, 2.05), (s * 0.06, -0.68, 2.3), 0.008, 4) for s in (-1, 1)]))
    mark('m_luz', (0, -0.68, 2.22)); export('querosene', (2.2, -3.2, 2.2), (0, -0.3, 1.7))

# ---------- 8. lampiao de plataforma de estacao (Expresso, Patio, Serra) ----------
if want('ferrovia'):
    clear()
    part('pe', IRON, lambda bm: (cube(bm, (0.36, 0.36, 0.2), (0, 0, 0.1)), cyl(bm, 0.12, 0.5, 4, (0, 0, 0.45), r2=0.08, rot=Matrix.Rotation(math.pi / 4, 3, 'Z'))))
    part('poste', IRON, lambda bm: cyl(bm, 0.07, 2.9, 8, (0, 0, 2.15)))
    part('placa', mat('lz_sign', 'e8dcc4'), lambda bm: cube(bm, (0.04, 0.7, 0.24), (0.06, 0, 2.6)))
    part('moldura', IRONL, lambda bm: (cube(bm, (0.05, 0.74, 0.03), (0.06, 0, 2.735)), cube(bm, (0.05, 0.74, 0.03), (0.06, 0, 2.465)), rod(bm, (0, 0, 2.9), (0.06, -0.3, 2.75), 0.015, 4), rod(bm, (0, 0, 2.9), (0.06, 0.3, 2.75), 0.015, 4)))
    part('caixa', IRON, lambda bm: (cube(bm, (0.32, 0.32, 0.06), (0, 0, 3.62)), [rod(bm, (sx * 0.15, sy * 0.15, 3.65), (sx * 0.15, sy * 0.15, 4.05), 0.02, 4) for sx in (-1, 1) for sy in (-1, 1)]))
    part('vidro', WARM, lambda bm: cube(bm, (0.27, 0.27, 0.38), (0, 0, 3.85)))
    part('teto', IRON, lambda bm: (cyl(bm, 0.28, 0.2, 4, (0, 0, 4.15), r2=0.03, rot=Matrix.Rotation(math.pi / 4, 3, 'Z')), cyl(bm, 0.04, 0.16, 6, (0, 0, 4.32))))
    mark('m_luz', (0, 0, 3.85)); export('ferrovia', (2.6, -4.0, 2.6), (0, 0, 2.2))

# ---------- 9. tocha de bambu (Ilha) ----------
if want('tocha'):
    clear()
    part('bambu', BAMBOO, lambda bm: cyl(bm, 0.05, 2.0, 8, (0, 0, 1.0), r2=0.045))
    part('nos', BAMBOOD, lambda bm: [cyl(bm, 0.058, 0.05, 8, (0, 0, z)) for z in (0.4, 0.85, 1.3, 1.72)])
    part('cesto', mat('lz_palha', 'b0874a'), lambda bm: (cyl(bm, 0.06, 0.28, 10, (0, 0, 2.12), r2=0.15), torus(bm, 0.15, 0.025, (0, 0, 2.26), 12, 4)))
    part('amarras', BAMBOOD, lambda bm: [torus(bm, 0.1, 0.012, (0, 0, z), 10, 3) for z in (2.03, 2.12)])
    part('pavio', mat('lz_pavio', '3a2a1e'), lambda bm: cyl(bm, 0.11, 0.05, 10, (0, 0, 2.27)))
    mark('m_luz', (0, 0, 2.42)); export('tocha', (1.6, -2.6, 1.6), (0, 0, 1.3))
