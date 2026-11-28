# Enxuga o helicoptero (25/11, pedido dele "otimiza ele"): decimate no corpo (rotor e cauda ja sao leves), mantendo
# nomes, pivos e materiais. Le e grava public/models/src/helicoptero.glb (o original fica em helicoptero_full.glb).
# E:\Blender\blender.exe -b --factory-startup --python tools/blender/heli_enxuga.py -- [razao]
import bpy, sys, os, shutil
RAZAO = float(sys.argv[sys.argv.index('--') + 1]) if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 1 else 0.6
P = r'D:\Desktop\fokusstudios\tinta-louca\public\models\src'
src, full = os.path.join(P, 'helicoptero.glb'), os.path.join(P, 'helicoptero_full.glb')
if not os.path.exists(full): shutil.copy(src, full)
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.import_scene.gltf(filepath=full)
antes = depois = 0
for o in bpy.context.scene.objects:
    if o.type != 'MESH': continue
    antes += sum(len(p.vertices) - 2 for p in o.data.polygons)
    if o.name == 'heli_corpo':
        bpy.context.view_layer.objects.active = o
        d = o.modifiers.new('enxuga', 'DECIMATE'); d.ratio = RAZAO; d.use_collapse_triangulate = True
        bpy.ops.object.modifier_apply(modifier='enxuga')
    depois += sum(len(p.vertices) - 2 for p in o.data.polygons)
bpy.ops.export_scene.gltf(filepath=src, export_format='GLB', export_draco_mesh_compression_enable=True, export_draco_position_quantization=16, export_draco_normal_quantization=12, export_materials='EXPORT', export_apply=True)
print('ENXUGA', antes, '->', depois, os.path.getsize(src))
