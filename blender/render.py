# Bas! — Blender render: MPFB bedenini poz verisiyle hareket ettirir, çalışan kasları lime boyar.
# Kullanım: blender -b bas_insan.blend --python render.py -- <id1,id2|hepsi> <cikti_klasoru> <still|video> [kare_orani]
import bpy, json, sys, math, os
import numpy as np
from mathutils import Matrix, Vector, Quaternion

arg = sys.argv[sys.argv.index('--') + 1:]
IDS, CIKTI, MOD = arg[0], arg[1], arg[2]
os.makedirs(CIKTI, exist_ok=True)
POZ = json.load(open(r'D:\AI\blender-bas\poz_kareler.json', encoding='utf-8-sig'))
KAS = json.load(open(r'D:\AI\blender-bas\kaslar.json', encoding='utf-8-sig'))  # id -> {ana:[], yardimci:[]}
ids = list(POZ) if IDS == 'hepsi' else IDS.split(',')

govde = bpy.data.objects['Bas_Govde']; isk = bpy.data.objects['Bas_Iskelet']
sc = bpy.context.scene
B = isk.pose.bones
R = {b.name: b.bone.matrix_local.copy() for b in B}
P = lambda n: 'mixamorig:' + n

# ---------- kas sınıflandırması (dinlenme pozunda, bir kez) ----------
KAS_IDS = ['gogus', 'omuz', 'biceps', 'triceps', 'on-kol', 'karin', 'yan-karin', 'kalca-fleksor', 'quadriceps', 'baldir', 'hamstring', 'kalca', 'bel', 'sirt-genis', 'kurek', 'trapez', 'boyun']
def siniflandir():
    me = govde.data; n = len(me.vertices)
    co = np.empty(n * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    co = np.array([govde.matrix_world @ Vector(c) for c in co])
    grup = {g.index: g.name.replace('mixamorig:', '') for g in govde.vertex_groups if g.name.startswith('mixamorig:')}
    bas = {}
    for b in isk.data.bones:
        bas[b.name.replace('mixamorig:', '')] = (isk.matrix_world @ b.head_local, isk.matrix_world @ b.tail_local)
    etiket = np.full(n, -1, dtype=np.int32)
    sort = np.zeros(n, dtype=np.float32)
    for v in me.vertices:
        en, ad = 0, None
        for g in v.groups:
            if g.group in grup and g.weight > en: en, ad = g.weight, grup[g.group]
        if not ad: continue
        x, y, z = co[v.index]; ax = abs(x)
        k = ad.replace('Left', '').replace('Right', '')
        if (k in ('Hips', 'UpLeg') and z > 0.7) or (k == 'Spine' and z < 1.05): sort[v.index] = 1.0
        s = None
        if k == 'Neck': s = 'boyun'
        elif k in ('Spine2', 'Shoulder'):
            if y < -0.04: s = 'gogus' if z > 1.3 and ax < 0.2 else None
            elif y > 0.02: s = 'trapez' if (z > 1.46 and ax < 0.14) else ('kurek' if ax < 0.11 else 'sirt-genis')
            if k == 'Shoulder' and ax > 0.17: s = 'omuz'
        elif k in ('Spine1', 'Spine'):
            if y < -0.03: s = 'karin' if ax < 0.085 else 'yan-karin'
            elif y > 0.02: s = 'bel' if (ax < 0.085 or z < 1.15) else 'sirt-genis'
            else: s = 'yan-karin'
        elif k == 'Hips':
            if y < -0.04 and z > 0.93: s = 'karin' if ax < 0.08 else 'kalca-fleksor'
            elif y > 0.02: s = 'kalca'
        elif k == 'Arm':
            h, t = bas[ad]; d = (t - h); tt = (Vector((x, y, z)) - h).dot(d) / d.length_squared
            ekseny = h.y + d.y * tt
            s = 'omuz' if tt < 0.28 else ('biceps' if y < ekseny else 'triceps')
        elif k in ('ForeArm',): s = 'on-kol'
        elif k == 'UpLeg':
            h, t = bas[ad]; d = (t - h); tt = (Vector((x, y, z)) - h).dot(d) / d.length_squared
            ekseny = h.y + d.y * tt
            if tt < 0.18 and y > ekseny: s = 'kalca'
            elif tt < 0.12 and y < ekseny: s = 'kalca-fleksor'
            else: s = 'quadriceps' if y < ekseny else 'hamstring'
        elif k == 'Leg':
            h, t = bas[ad]; d = (t - h); tt = (Vector((x, y, z)) - h).dot(d) / d.length_squared
            if y > h.y + d.y * tt + 0.005 and tt < 0.75: s = 'baldir'
        if s: etiket[v.index] = KAS_IDS.index(s)
    return etiket, sort
ETIKET, SORT = siniflandir()
if 'sort' not in govde.data.attributes: govde.data.attributes.new('sort', 'FLOAT', 'POINT')
govde.data.attributes['sort'].data.foreach_set('value', SORT)
if 'vurgu' not in govde.data.attributes:
    govde.data.attributes.new('vurgu', 'FLOAT', 'POINT')
def vurgula(kaslar):
    ana = [KAS_IDS.index(k) for k in kaslar.get('ana', []) if k in KAS_IDS]
    yar = [KAS_IDS.index(k) for k in kaslar.get('yardimci', []) if k in KAS_IDS]
    deger = np.zeros(len(ETIKET), dtype=np.float32)
    deger[np.isin(ETIKET, yar)] = 0.42
    deger[np.isin(ETIKET, ana)] = 1.0
    govde.data.attributes['vurgu'].data.foreach_set('value', deger)
    govde.data.update()

# ---------- malzeme ----------
def ten_malzeme():
    m = bpy.data.materials.get('Bas_Ten') or bpy.data.materials.new('Bas_Ten')
    m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    o = nt.nodes.new('ShaderNodeOutputMaterial'); bs = nt.nodes.new('ShaderNodeBsdfPrincipled')
    at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'vurgu'
    mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    mix.inputs['A'].default_value = (0.03, 0.034, 0.034, 1); mix.inputs['B'].default_value = (0.45, 0.85, 0.02, 1)
    st = nt.nodes.new('ShaderNodeAttribute'); st.attribute_name = 'sort'
    smix = nt.nodes.new('ShaderNodeMix'); smix.data_type = 'RGBA'
    smix.inputs['A'].default_value = (0.03, 0.034, 0.034, 1); smix.inputs['B'].default_value = (0.11, 0.12, 0.13, 1)
    nt.links.new(st.outputs['Fac'], smix.inputs['Factor']); nt.links.new(smix.outputs['Result'], mix.inputs['A'])
    nt.links.new(at.outputs['Fac'], mix.inputs['Factor']); nt.links.new(mix.outputs['Result'], bs.inputs['Base Color'])
    em = nt.nodes.new('ShaderNodeMath'); em.operation = 'MULTIPLY'; em.inputs[1].default_value = 0.25
    nt.links.new(at.outputs['Fac'], em.inputs[0])
    nt.links.new(mix.outputs['Result'], bs.inputs['Emission Color']); nt.links.new(em.outputs[0], bs.inputs['Emission Strength'])
    rmix = nt.nodes.new('ShaderNodeMapRange'); rmix.inputs['To Min'].default_value = 0.32; rmix.inputs['To Max'].default_value = 0.9
    nt.links.new(st.outputs['Fac'], rmix.inputs['Value']); nt.links.new(rmix.outputs['Result'], bs.inputs['Roughness'])
    bs.inputs['Specular IOR Level'].default_value = 0.55
    bs.inputs['Coat Weight'].default_value = 0.3
    nt.links.new(bs.outputs['BSDF'], o.inputs['Surface'])
    return m
TEN = ten_malzeme()
if not any(m.type == 'SUBSURF' for m in govde.modifiers):
    sm = govde.modifiers.new('Puruz', 'SUBSURF'); sm.levels = 1; sm.render_levels = 1
govde.data.materials.clear(); govde.data.materials.append(TEN)
for p in govde.data.polygons: p.material_index = 0
for o in bpy.data.objects:  # göz vb. ek parçalar varsa gizle
    if o.type == 'MESH' and o not in (govde,) and o.parent == isk: o.hide_render = True

# ---------- sahne ----------
def malz(ad, renk, rough=0.8, alfa=1.0):
    m = bpy.data.materials.get(ad) or bpy.data.materials.new(ad); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = renk; b.inputs['Roughness'].default_value = rough
    b.inputs['Alpha'].default_value = alfa
    return m
ZEMIN_M = malz('Bas_Zemin', (0.62, 0.64, 0.62, 1), 0.9)
SAHNE_M = malz('Bas_Sahne', (0.75, 0.77, 0.76, 1), 0.15, 0.28)
if hasattr(SAHNE_M, 'surface_render_method'): SAHNE_M.surface_render_method = 'BLENDED'
else: SAHNE_M.blend_method = 'BLEND'
KOLTUK_M = malz('Bas_Koltuk', (0.42, 0.44, 0.43, 1), 0.7)
import bmesh
def fon():
    # kavisli stüdyo fonu: zemin arkada yumuşakça duvara döner, ufuk çizgisi olmaz
    me = bpy.data.meshes.new('Bas_Fon'); bm = bmesh.new()
    prof = [(-12.0, 0.0)] + [(3.0 + 3.0 * math.sin(a / 12 * math.pi / 2), 3.0 - 3.0 * math.cos(a / 12 * math.pi / 2)) for a in range(13)] + [(6.0, 12.0)]
    sira = []
    for x in (-14.0, 14.0):
        sira.append([bm.verts.new((x, y, z)) for y, z in prof])
    for i in range(len(prof) - 1):
        bm.faces.new((sira[0][i], sira[0][i + 1], sira[1][i + 1], sira[1][i]))
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('Bas_ZeminObj', me); sc.collection.objects.link(o); o.data.materials.append(ZEMIN_M)
    for p in me.polygons: p.use_smooth = True
    return o
zemin = fon()
w = sc.world or bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.62, 0.64, 0.62, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 1.0
def isik(ad, tip, konum, guc, boy, renk=(1, 1, 1), hedef=(0, 0, 1)):
    d = bpy.data.lights.new(ad, tip); d.energy = guc; d.color = renk
    if tip == 'AREA': d.size = boy
    o = bpy.data.objects.new(ad, d); sc.collection.objects.link(o); o.location = konum
    yon = Vector(hedef) - Vector(konum); o.rotation_euler = yon.to_track_quat('-Z', 'Y').to_euler()
    return o
isik('Ana', 'AREA', (-2.0, -3.5, 4.5), 420, 3.0)
isik('Dolgu', 'AREA', (4.0, -3.5, 2.0), 90, 4)
isik('Arka', 'AREA', (1.0, 3.5, 3.0), 900, 1.4)
isik('Ust', 'AREA', (0, 0, 5), 250, 3.0)
cam_d = bpy.data.cameras.new('Kam'); cam_d.lens = 50; kam = bpy.data.objects.new('Kam', cam_d); sc.collection.objects.link(kam); sc.camera = kam

sc.render.engine = 'BLENDER_EEVEE'
ee = sc.eevee
for a, v in (('use_raytracing', True), ('use_shadows', True), ('taa_render_samples', 48), ('use_gtao', True)):
    if hasattr(ee, a): setattr(ee, a, v)
sc.render.resolution_x, sc.render.resolution_y = 800, 620
sc.render.fps = 24
sc.view_settings.view_transform = 'AgX' if 'AgX' in [i.identifier for i in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Filmic'
sc.view_settings.look = 'None'

# ---------- poz ----------
K_INSAN = (isk.data.bones[P('Neck')].head_local - isk.data.bones[P('Hips')].head_local).length
for pb in B: pb.rotation_mode = 'QUATERNION'
cocuklar = {}
for b in isk.data.bones: cocuklar.setdefault(b.parent.name if b.parent else None, []).append(b.name)
SIRA = []
def gez(n):
    for c in cocuklar.get(n, []): SIRA.append(c); gez(c)
gez(None)
REST_FWD = Vector((0, -1, 0)); REST_UP = Vector((0, 0, 1)); REST_LEFT = REST_UP.cross(REST_FWD)
REST_BASIS = Matrix((REST_LEFT, REST_UP, REST_FWD)).transposed()
AMW = isk.matrix_world; AMWi = AMW.inverted(); AMW3i = AMWi.to_3x3()

def v3(p, zemin):  # 2D (x,y) -> dünya
    return Vector(((p[0] - 100), 0, (zemin - p[1])))
def yon(a, b):
    v = Vector((b[0] - a[0], 0, -(b[1] - a[1])))
    return v.normalized() if v.length > 1e-6 else Vector((0, 0, -1))

def poz_kur(j, on, zemin, olcek):
    up = yon(j['P'], j['ust'])
    fwd = Vector((0, -1, 0)) if on else Vector((up.z, 0, -up.x))
    left = up.cross(fwd).normalized(); fwd = left.cross(up).normalized()
    Rw = Matrix((left, up, fwd)).transposed() @ REST_BASIS.transposed()
    # taraf eşlemesi
    if on: taraf = {1: 'Left', 2: 'Right'}
    else: taraf = {1: 'Right', 2: 'Left'}
    hedef = {}
    for i in (1, 2):
        t = taraf[i]
        hedef[t + 'Arm'] = yon(j['S%d' % i], j['E%d' % i]); hedef[t + 'ForeArm'] = yon(j['E%d' % i], j['W%d' % i]); hedef[t + 'Hand'] = yon(j['W%d' % i], j['F%d' % i])
        hedef[t + 'UpLeg'] = yon(j['P%d' % i], j['K%d' % i]); hedef[t + 'Leg'] = yon(j['K%d' % i], j['A%d' % i])
        hedef[t + 'Foot*'] = yon(j['A%d' % i], j['T%d' % i])
    hedef['Neck'] = yon(j['ust'], j['H']); hedef['Head'] = hedef['Neck']
    M = {}
    for n in SIRA:
        bone = isk.data.bones[n]; k = n.replace('mixamorig:', ''); Rb = R[n]
        if bone.parent is None:
            loc = v3(j['P'], zemin) * olcek
            rot = (AMW3i @ Rw @ AMW.to_3x3()).to_4x4() if False else (AMW3i @ Rw @ AMW.to_3x3()).to_4x4()
            Mb = Matrix.Translation(AMWi @ loc) @ rot @ Matrix.Translation(-Rb.translation) @ Rb
            Mb = Matrix.Translation(AMWi @ loc - (rot @ Rb).translation + (rot @ Matrix.Translation(-Rb.translation) @ Rb).translation) @ rot @ Matrix.Translation(-Rb.translation) @ Rb if False else Matrix.Translation(AMWi @ loc) @ (rot @ Matrix(Rb.to_3x3()).to_4x4())
        else:
            Mp = M[bone.parent.name]; Rp = R[bone.parent.name]
            Mb = Mp @ Rp.inverted() @ Rb
            hd = None
            if k in hedef or (k == 'LeftFoot' and 'LeftFoot*' in hedef) or (k == 'RightFoot' and 'RightFoot*' in hedef):
                head = Mb.translation.copy()
                rest_dir = (Rb.to_3x3() @ Vector((0, 1, 0))).normalized()
                cur = (Mb.to_3x3() @ Vector((0, 1, 0))).normalized()
                if k.endswith('Foot'):
                    # dinlenmedeki "ileri" (yerde yatay) -> hedef ayak yönü; ayağın kendi eğimi korunur
                    ileri_rest = (Mp.to_3x3() @ Rp.to_3x3().inverted() @ (AMW3i @ REST_FWD)).normalized()
                    q = ileri_rest.rotation_difference((AMW3i @ hedef[k + '*']).normalized())
                    d = (q @ cur).normalized()
                else:
                    d = (AMW3i @ hedef[k]).normalized()
                q = cur.rotation_difference(d)
                rot3 = q.to_matrix() @ Mb.to_3x3()
                Mb = Matrix.Translation(head) @ rot3.to_4x4()
        M[n] = Mb
    for n in SIRA:
        bone = isk.data.bones[n]; Rb = R[n]
        if bone.parent is None: basis = Rb.inverted() @ M[n]
        else: basis = Rb.inverted() @ R[bone.parent.name] @ M[bone.parent.name].inverted() @ M[n]
        pb = B[n]; loc, rot, _ = basis.decompose()
        pb.rotation_quaternion = rot
        pb.location = loc if bone.parent is None else Vector((0, 0, 0))
    return M

def mesh_koord():
    dg = bpy.context.evaluated_depsgraph_get(); ev = govde.evaluated_get(dg); me = ev.to_mesh()
    c = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', c); ev.to_mesh_clear()
    c = c.reshape(-1, 3); mw = np.array(govde.matrix_world)
    return c @ mw[:3, :3].T + mw[:3, 3]

SABIT = {'A1': 'Foot', 'A2': 'Foot', 'T1': 'ToeBase', 'T2': 'ToeBase', 'K1': 'Leg', 'K2': 'Leg', 'P': 'Hips', 'S1': 'Arm', 'S2': 'Arm', 'F1': 'Hand', 'F2': 'Hand', 'W1': 'Hand', 'E1': 'ForeArm', 'K': 'Leg'}
def sabit_nokta(M, sab, on):
    k = SABIT.get(sab, 'Hips'); i = sab[-1] if sab[-1] in '12' else '1'
    t = ('Left' if i == '1' else 'Right') if on else ('Right' if i == '1' else 'Left')
    n = P(k if k == 'Hips' else t + k)
    m = M[n]
    if sab.startswith(('T', 'F')): return AMW @ (m @ Vector((0, isk.data.bones[n].length, 0)))
    return AMW @ m.translation

BLENDER_SABIT = {'duvar-sinav': 'F1', 'baldir-kaldirma': 'T1'}
KAMERA_AZ = {'duvar-sinav': 38, 'baldir-kaldirma': 30, 'quadriceps-esneme': 30}
def hareketi_kur(id):
    d = POZ[id]; on, zemin, kareler = d['on'], d['zemin'], d['kareler']
    olcek = K_INSAN / 40.0
    isk.animation_data_clear()
    hips = B[P('Hips')]
    x0 = None; ilk_min = None
    kutu = [np.inf, -np.inf, np.inf, -np.inf, np.inf, -np.inf]
    en_alcak_kalca = (1e9, 0.0)
    for f, j in enumerate(kareler):
        sc.frame_set(f + 1)
        M = poz_kur(j, on, zemin, olcek)
        for pb in B:
            pb.keyframe_insert('rotation_quaternion', frame=f + 1)
        hips.keyframe_insert('location', frame=f + 1)
        bpy.context.view_layer.update()
        c = mesh_koord()
        dz = -c[:, 2].min()
        sx = sabit_nokta(M, BLENDER_SABIT.get(id, d['sabit']), on).x
        if x0 is None: x0 = sx
        dx = -(sx - x0)
        hips.location = hips.location + (R[P('Hips')].to_3x3().inverted() @ (AMWi.to_3x3() @ Vector((dx, 0, dz))))
        hips.keyframe_insert('location', frame=f + 1)
        hz = (AMW @ M[P('Hips')].translation).z + dz
        if hz < en_alcak_kalca[0]: en_alcak_kalca = (hz, (AMW @ M[P('Hips')].translation).x + dx)
        if f % max(1, len(kareler) // 6) == 0:
            c2 = c + np.array([dx, 0, dz])
            kutu = [min(kutu[0], c2[:, 0].min()), max(kutu[1], c2[:, 0].max()), min(kutu[2], c2[:, 1].min()), max(kutu[3], c2[:, 1].max()), 0, max(kutu[5], c2[:, 2].max())]
    sc.frame_start, sc.frame_end = 1, len(kareler)
    global KALCA_MIN
    KALCA_MIN = en_alcak_kalca
    return kutu, x0

def sahne_ogeleri(id, kutu):
    for o in [o for o in bpy.data.objects if o.name.startswith('Bas_Prop')]: bpy.data.objects.remove(o, do_unlink=True)
    d = POZ[id]
    sc.frame_set(1); bpy.context.view_layer.update()
    for p in d['sahne']:
        if p['tip'] in ('duvar', 'kapi'):
            # öğeyi ilgili uzvun hizasına koy
            n = {'F1': 'Hand', 'F2': 'Hand', 'W1': 'Hand', 'E1': 'ForeArm', 'P': 'Hips'}.get(p['at'], 'Hand')
            i = p['at'][-1] if p['at'][-1] in '12' else '1'
            t = ('Left' if i == '1' else 'Right') if d['on'] else ('Right' if i == '1' else 'Left')
            bn = P(n if n == 'Hips' else t + n); pb = B[bn]
            x = (isk.matrix_world @ pb.tail).x if n == 'Hand' else (isk.matrix_world @ pb.head).x
            if p['tip'] == 'duvar':
                x += 0.05 if p.get('dx', 0) >= 0 else -0.22
                bpy.ops.mesh.primitive_cube_add(size=1, location=(x + 0.04, 0.45, 1.25)); o = bpy.context.object; o.scale = (0.06, 1.8, 2.5)
            else:
                bpy.ops.mesh.primitive_cube_add(size=1, location=(x - 0.05, 0.25, 1.1)); o = bpy.context.object; o.scale = (0.08, 0.08, 2.2)
            o.name = 'Bas_Prop'; o.data.materials.append(SAHNE_M)
        if p['tip'] == 'sandalye':
            hp = Vector((KALCA_MIN[1] - 0.06, 0, 0))
            zmin = max(0.3, KALCA_MIN[0] - 0.13)
            bpy.ops.mesh.primitive_cube_add(size=1, location=(hp.x - 0.05, 0.0, zmin)); o = bpy.context.object; o.scale = (0.48, 0.48, 0.05); o.name = 'Bas_Prop'; o.data.materials.append(KOLTUK_M)
            bpy.ops.mesh.primitive_cube_add(size=1, location=(hp.x - 0.3, 0.0, zmin + 0.4)); o = bpy.context.object; o.scale = (0.05, 0.48, 0.8); o.name = 'Bas_Prop'; o.data.materials.append(KOLTUK_M)
            for lx, ly in ((-0.26, -0.22), (0.16, -0.22), (-0.26, 0.22), (0.16, 0.22)):
                bpy.ops.mesh.primitive_cube_add(size=1, location=(hp.x - 0.05 + lx + 0.05, ly, zmin / 2)); o = bpy.context.object; o.scale = (0.04, 0.04, zmin); o.name = 'Bas_Prop'; o.data.materials.append(KOLTUK_M)

def kamera(kutu, on, id=''):
    x0, x1, y0, y1, z0, z1 = kutu
    mx, mz = (x0 + x1) / 2, (z0 + z1) / 2
    gen = max(x1 - x0, 0.8) + 0.22; boy = max(z1 - z0, 0.7) + 0.16
    asp = sc.render.resolution_x / sc.render.resolution_y
    fov = 2 * math.atan(36 / 2 / kam.data.lens)  # yatay
    fov_v = 2 * math.atan(math.tan(fov / 2) / asp)
    d = max(gen / 2 / math.tan(fov / 2), boy / 2 / math.tan(fov_v / 2)) * 1.05
    az = math.radians(KAMERA_AZ.get(id, -18 if on else 20)); el = math.radians(6)
    hedef = Vector((mx, (y0 + y1) / 2, mz))
    kam.location = hedef + Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el))) * d
    kam.rotation_euler = (hedef - kam.location).to_track_quat('-Z', 'Y').to_euler()

for id in ids:
    if id not in POZ: print('YOK', id); continue
    vurgula(KAS.get(id, {}))
    kutu, _ = hareketi_kur(id)
    sahne_ogeleri(id, kutu)
    kamera(kutu, POZ[id]['on'], id)
    if MOD == 'still':
        n = sc.frame_end
        for f in sorted({1, max(1, n // 2)}):
            sc.frame_set(f); sc.render.filepath = os.path.join(CIKTI, f'{id}_{f:03d}.png')
            if hasattr(sc.render.image_settings, 'media_type'): sc.render.image_settings.media_type = 'IMAGE'
            sc.render.image_settings.file_format = 'PNG'
            bpy.ops.render.render(write_still=True)
    else:
        if hasattr(sc.render.image_settings, 'media_type'): sc.render.image_settings.media_type = 'VIDEO'
        sc.render.image_settings.file_format = 'FFMPEG'
        sc.render.ffmpeg.format = 'MPEG4'; sc.render.ffmpeg.codec = 'H264'; sc.render.ffmpeg.constant_rate_factor = 'MEDIUM'
        sc.render.ffmpeg.ffmpeg_preset = 'GOOD'
        sc.render.filepath = os.path.join(CIKTI, f'{id}.mp4')
        bpy.ops.render.render(animation=True)
    print('BITTI', id)
