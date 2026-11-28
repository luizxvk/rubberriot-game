# Trovoada (shotgun_9, SPAS-12) com a coronha RECOLHIDA (26/11, pedido dele G6): so aparece com o kit automatico.
# Le tt_ready/shotgun_9.glb, gira a coronha 180 graus em volta do eixo vertical e deixa ela deitada no lado ESQUERDO do corpo
# (a de verdade dobra por cima, mas ali fica o trilho das nossas miras). Grava tt_ready/shotgun_9f.glb com os mesmos nomes
# de peca e vazios m_*. Sem ponte: E:\Blender\blender.exe -b --factory-startup --python tools/blender/spas_dobra.py
import bpy, math
from mathutils import Matrix, Vector
SRC = r'D:\Desktop\fokusstudios\tinta-louca\public\models\src\tt_ready\shotgun_9.glb'
OUT = r'D:\Desktop\fokusstudios\tinta-louca\public\models\src\tt_ready\shotgun_9f.glb'
STOCK = {'p45', 'p51', 'p52', 'p53', 'p54', 'p55', 'p56'}  # braco + chapa da soleira (medido 26/11: tudo atras de y -0,18)
PIVOT = Vector((-0.06, -0.196, 0.0))  # dobradica (y -0,196); o X so afasta pro lado, depois ENCOSTA pelos vertices (26/11, pedido dele: colada na arma)
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.import_scene.gltf(filepath=SRC)
R = Matrix.Translation(PIVOT) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Translation(-PIVOT)
n = 0
for o in bpy.context.scene.objects:
    if o.type == 'MESH' and o.name.split('_')[0] in STOCK:
        o.data.transform(o.matrix_world); o.matrix_world = Matrix.Identity(4)
        o.data.transform(R); o.data.update(); n += 1
# encosta (26/11, pedido dele: colada na arma): o BRACO (p45) encosta no corpo com 1,5 mm (sem face no mesmo plano); depois a
# coronha abre um tico em volta da dobradica (eixo vertical) so ate a soleira passar da telha da bomba
st = [o for o in bpy.context.scene.objects if o.type == 'MESH' and o.name.split('_')[0] in STOCK]
body = [o.matrix_world @ v.co for o in bpy.context.scene.objects if o.type == 'MESH' and o not in st and len(o.data.polygons) >= 50 for v in o.data.vertices]  # pinos pequenos da dobradica nao contam
from mathutils.bvhtree import BVHTree
_V, _F = [], []
for o in bpy.context.scene.objects:
    if o.type != 'MESH' or o in st or len(o.data.polygons) < 50: continue
    k = len(_V); _V += [o.matrix_world @ v.co for v in o.data.vertices]; _F += [[k + i for i in p.vertices] for p in o.data.polygons]
TREE = BVHTree.FromPolygons(_V, _F)
def gap(objs, ymax=9):  # raio de cada vertice da coronha pro lado do corpo (+X): a parede reta conta, nao so os vertices dela
    d = [TREE.ray_cast(v.co, Vector((1, 0, 0)), 0.2)[3] for o in objs for v in o.data.vertices if v.co.y < ymax]
    d = [x for x in d if x is not None]
    return min(d) if d else 1
arm = [o for o in st if o.name.startswith('p45')]
g0 = gap(arm, 0.0)  # so a metade de tras do braco (a da frente passa pela telha da bomba, mais larga)
for o in st: o.data.transform(Matrix.Translation((g0 - 0.0015, 0, 0))); o.data.update()
hy = min(v.co.y for o in arm for v in o.data.vertices)  # ponta da dobradica
H = Vector((max(v.co.x for o in arm for v in o.data.vertices), hy, 0))
ang = 0.0
while gap(st) < 0.0015 and ang < math.radians(5):
    step = Matrix.Translation(H) @ Matrix.Rotation(math.radians(0.1), 4, 'Z') @ Matrix.Translation(-H)  # frente pra fora (-X)
    for o in st: o.data.transform(step); o.data.update()
    ang += math.radians(0.1)
print('ENCOSTA braco', round(g0, 4), 'abre', round(math.degrees(ang), 2), 'graus, folga final', round(gap(st), 4))
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB')
print('DOBRA', n, 'pecas ->', OUT)
