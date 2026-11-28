# Bazuca vira Especial (26/11, pedido dele I18): tira o tubo 'RPG' do pacote antigo e grava em public/models/src/tt/rpg.glb
# pro tt_prep.py preparar como special_4. Sem ponte: E:\Blender\blender.exe -b --factory-startup --python tools/blender/rpg_extrai.py
import bpy
SRC = r'D:\Desktop\fokusstudios\tinta-louca\public\models\src\lowpoly_guns_package.glb'
OUT = r'D:\Desktop\fokusstudios\tinta-louca\public\models\src\tt\rpg.glb'
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.import_scene.gltf(filepath=SRC)
keep = {o for o in bpy.data.objects if o.name == 'RPG' or (o.parent and o.parent.name == 'RPG')}
mesh = next(o for o in keep if o.type == 'MESH')
mw = mesh.matrix_world.copy()
for o in list(bpy.data.objects):
    if o is not mesh: bpy.data.objects.remove(o, do_unlink=True)
mesh.data.transform(mw); mesh.matrix_world.identity()
bpy.ops.object.select_all(action='DESELECT'); mesh.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT, use_selection=True, export_format='GLB')
print('RPGOUT', len(mesh.data.polygons), [round(v, 3) for v in mesh.dimensions])
