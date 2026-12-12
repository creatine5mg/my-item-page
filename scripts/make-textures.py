"""Turn a flat bottle photo (transparent PNG) into a 3D-ready texture + radius profile.
For each row we find the bottle's left/right edges, stretch that span to full width
(an "unwrapped" label), and record the half-width as the lathe radius.
Usage: python3 scripts/make-textures.py public/images/bottle-original-v2.png original
"""
import json, sys
import numpy as np
from PIL import Image

src, name = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGBA")
a = np.array(im)
alpha = a[:, :, 3]
rows = np.where((alpha > 40).any(axis=1))[0]
top, bottom = rows[0], rows[-1]
a = a[top:bottom + 1]
alpha = alpha[top:bottom + 1]
H = a.shape[0]
OUT_W, OUT_H = 1024, 2048
out = np.zeros((H, OUT_W, 4), np.uint8)
radii = []
maxw = 0
for y in range(H):
    xs = np.where(alpha[y] > 40)[0]
    if len(xs) < 2:
        radii.append(0); continue
    l, r = xs[0], xs[-1]
    maxw = max(maxw, r - l)
    radii.append((r - l) / 2)
    row = Image.fromarray(a[y:y + 1, l:r + 1]).resize((OUT_W, 1), Image.LANCZOS)
    out[y] = np.array(row)[0]
tex = Image.fromarray(out).resize((OUT_W, OUT_H), Image.LANCZOS)
tex.save(f"public/textures/label-{name}.webp", quality=88)

# Profile: ~80 samples, normalised so the bottle is 1 unit tall; radius relative to height
N = 80
prof = []
for i in range(N + 1):
    y = int(i / N * (H - 1))
    win = radii[max(0, y - 3): y + 4]
    prof.append([round(float(np.median(win)) / H, 5), round(1 - i / N, 5)])
json.dump({"aspect": maxw / H, "profile": prof}, open(f"public/textures/profile-{name}.json", "w"))
print(name, "height px", H, "max width", maxw, "aspect", round(maxw / H, 3))
