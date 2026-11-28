# Bas! — MPFB ile kaslı erkek beden + mixamo iskelet üretir, .blend olarak kaydeder.
import bpy, json, sys, addon_utils
addon_utils.enable("bl_ext.blender_org.mpfb", default_set=True, persistent=True)
from bl_ext.blender_org.mpfb.services.humanservice import HumanService
from bl_ext.blender_org.mpfb.services.targetservice import TargetService

for o in list(bpy.data.objects):
    bpy.data.objects.remove(o, do_unlink=True)

macro = TargetService.get_default_macro_info_dict()
macro.update({"gender": 1.0, "age": 0.5, "muscle": 1.0, "weight": 0.42, "height": 0.55, "proportions": 1.0})
print("MACRO", {k: v for k, v in macro.items() if k != "race"})
govde = HumanService.create_human(macro_detail_dict=macro)
govde.name = "Bas_Govde"
HumanService.add_builtin_rig(govde, "mixamo")
iskelet = govde.parent or next(o for o in bpy.data.objects if o.type == "ARMATURE")
iskelet.name = "Bas_Iskelet"

bilgi = {
    "vertex_groups": [g.name for g in govde.vertex_groups][:400],
    "bones": {b.name: [list(b.head_local), list(b.tail_local)] for b in iskelet.data.bones},
    "dims": list(govde.dimensions),
    "modifiers": [m.type + ":" + m.name for m in govde.modifiers],
}
json.dump(bilgi, open(r"D:\AI\blender-bas\insan_bilgi.json", "w"), indent=1)
bpy.ops.wm.save_as_mainfile(filepath=r"D:\AI\blender-bas\bas_insan.blend")
print("TAMAM", len(bilgi["vertex_groups"]), len(bilgi["bones"]))
