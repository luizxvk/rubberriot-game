# Previa de um .glb (25/11): renderiza 3/4 de frente em PNG, sem abrir janela.
# E:\Blender\blender.exe -b --factory-startup --python tools/blender/previa_glb.py -- <arquivo.glb> <saida.png> [distancia]
import bpy, sys, math
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]
src, out = a[0], a[1]; dist = float(a[2]) if len(a) > 2 else 0
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.import_scene.gltf(filepath=src)
pts = [o.matrix_world @ Vector(c) for o in bpy.context.scene.objects if o.type == 'MESH' for c in o.bound_box]
mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts))); mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
c = (mn + mx) / 2; r = (mx - mn).length / 2; d = dist or r * 2.6
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); bpy.context.scene.collection.objects.link(cam)
off = Vector((0, d * 0.9, 0.0001)) if (len(a) > 3 and a[3] == 'frente') else Vector((d * 0.75, d * 0.6, d * 0.45))  # 26/11: 'frente' = olhando a boca (jogo -Z = Blender +Y)
cam.location = c + off; cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Z').to_euler()
bpy.context.scene.camera = cam
sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'; sc.display.shading.light = 'STUDIO'; sc.display.shading.color_type = 'MATERIAL'
sc.display.shading.show_object_outline = True; sc.render.resolution_x = 900; sc.render.resolution_y = 600; sc.render.filepath = out
bpy.ops.render.render(write_still=True)
print('PREVIA', out)
