# Lista as malhas de um .glb do TastyTony (25/11): nome, triangulos e caixa ao longo do comprimento (0 = boca, 1 = coronha),
# altura relativa. Sem janela:  E:\Blender\blender.exe -b --factory-startup --python tools/blender/tt_lista.py -- <arquivo.glb>
import bpy, sys
from mathutils import Vector
F = sys.argv[sys.argv.index('--') + 1]
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.import_scene.gltf(filepath=F)
ms = [o for o in bpy.context.scene.objects if o.type == 'MESH']
pts = lambda o: [o.matrix_world @ Vector(c) for c in o.bound_box]
allp = [p for o in ms for p in pts(o)]
ax = max(range(3), key=lambda i: max(p[i] for p in allp) - min(p[i] for p in allp))
up = 2 if ax != 2 else 1
lo, hi = min(p[ax] for p in allp), max(p[ax] for p in allp); L = hi - lo
ulo, uhi = min(p[up] for p in allp), max(p[up] for p in allp); H = uhi - ulo
print('LISTA eixo', 'xyz'[ax], 'cima', 'xyz'[up], 'comprimento', round(L, 3))
for o in sorted(ms, key=lambda o: min(p[ax] for p in pts(o))):
    P = pts(o); a0, a1 = (min(p[ax] for p in P) - lo) / L, (max(p[ax] for p in P) - lo) / L
    u0, u1 = (min(p[up] for p in P) - ulo) / H, (max(p[up] for p in P) - ulo) / H
    mat = o.active_material.name if o.active_material else '-'
    print('LISTA %-28s tri %5d  ao longo %.2f-%.2f  altura %.2f-%.2f  %s' % (o.name[:28], len(o.data.polygons), a0, a1, u0, u1, mat))
