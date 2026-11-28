# Boca do cano de frente, de perto e sem perspectiva (26/11, I17: cano cilindrico ou oval?).
# E:\Blender\blender.exe -b --factory-startup --python tools/blender/previa_boca.py -- <arquivo.glb> <saida.png> [largura_m]
# A camera fica na frente do vazio m_muzzle olhando pra arma; a imagem mostra um quadrado de <largura_m> (padrao 8 cm).
import bpy, sys
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]
src, out = a[0], a[1]; W = float(a[2]) if len(a) > 2 else 0.08
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.import_scene.gltf(filepath=src)
mz = next(o for o in bpy.context.scene.objects if o.name == 'm_muzzle').matrix_world.translation.copy()
cd = bpy.data.cameras.new('cam'); cd.type = 'ORTHO'; cd.ortho_scale = W; cd.clip_start = 0.001
cam = bpy.data.objects.new('cam', cd); bpy.context.scene.collection.objects.link(cam)
cam.location = mz + Vector((0, 0.3, 0)); cam.rotation_euler = (mz - cam.location).to_track_quat('-Z', 'Z').to_euler()  # jogo -Z = Blender +Y
sc = bpy.context.scene; sc.camera = cam; sc.render.engine = 'BLENDER_WORKBENCH'; sc.display.shading.light = 'STUDIO'; sc.display.shading.color_type = 'MATERIAL'
sc.display.shading.show_object_outline = True; sc.render.resolution_x = 300; sc.render.resolution_y = 300; sc.render.filepath = out
bpy.ops.render.render(write_still=True)
print('BOCA', out)
