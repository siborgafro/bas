# Blender ile hareket videoları

1. MPFB eklentisi (extensions.blender.org, GPL; üretilen karakter CC0) Blender 5.2'ye kurulu olmalı.
2. `blender -b --python insan_olustur.py` → kaslı erkek beden + mixamo iskelet (`bas_insan.blend`).
3. `node dev/poz_aktar.js > poz_kareler.json` → pozlar kare kare (24 fps).
4. `kaslar.json`: `js/veri.js` içindeki her hareketin ana/yardımcı kasları.
5. `blender -b bas_insan.blend --python render.py -- hepsi <klasor> video` → `<id>.mp4` (800x620, Eevee).
   `still` modu ilk ve orta kareyi PNG verir; `kontak.py` hepsini tek sayfada toplar.

Yollar betiklerde `D:\AI\blender-bas` olarak sabit. Toplu render `sira.py` kuyruğundan geçer.
