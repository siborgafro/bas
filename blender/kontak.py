import sys, glob, os, re
from PIL import Image, ImageDraw, ImageFont
kl = sys.argv[1]; cikti = sys.argv[2]; hangi = sys.argv[3] if len(sys.argv) > 3 else 'orta'
dosya = {}
for p in sorted(glob.glob(os.path.join(kl, '*.png'))):
    m = re.match(r'(.+)_(\d{3})\.png$', os.path.basename(p))
    if m: dosya.setdefault(m.group(1), []).append(p)
ids = sorted(dosya)
W, H, S = 400, 310, 6
sat = (len(ids) + S - 1) // S
im = Image.new('RGB', (W * S, (H + 24) * sat), (30, 34, 34))
d = ImageDraw.Draw(im)
try: f = ImageFont.truetype('arial.ttf', 18)
except Exception: f = ImageFont.load_default()
for i, id in enumerate(ids):
    p = dosya[id][-1] if hangi == 'orta' else dosya[id][0]
    t = Image.open(p).convert('RGB').resize((W, H))
    x, y = (i % S) * W, (i // S) * (H + 24)
    im.paste(t, (x, y + 24)); d.text((x + 6, y + 3), id, fill=(242, 242, 234), font=f)
im.save(cikti, quality=85)
print(len(ids))
