# Poly Haven HDR panorama -> dangaus juosta žaidimui (viršutiniai 55 % ekvirektangulinės projekcijos)
# python3 phsky.py in.hdr out.jpg [plotis=4096] [ekspozicija=1] [sotis=1.2]
# Išveda saulės padėtį: sunU (0..1 per plotį) ir sunEl (radianais) – įrašyti į b_road.js trasą.
import sys, cv2, numpy as np
src, out = sys.argv[1], sys.argv[2]
W = int(sys.argv[3]) if len(sys.argv) > 3 else 4096
ex = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
sat = float(sys.argv[5]) if len(sys.argv) > 5 else 1.2
im = cv2.imread(src, cv2.IMREAD_UNCHANGED)[..., :3].astype(np.float32)
h, w = im.shape[:2]
lum = im @ np.array([.0722, .7152, .2126], np.float32)  # BGR
# saulė: šviesiausia vieta virš horizonto
g = cv2.GaussianBlur(lum[:h // 2], (0, 0), w / 400)
y, x = np.unravel_index(g.argmax(), g.shape)
sunU, sunEl = x / w, (0.5 - y / h) * np.pi
top = im[:int(h * .55)]
tl = lum[:int(h * .55)]
m = np.median(tl[int(tl.shape[0] * .25):int(tl.shape[0] * .8)])
xx = top / m * .55 * ex
xx = xx * (1 + xx / 7) / (1 + xx)          # švelnus filminis suspaudimas, šviesūs debesys lieka balti
xx = np.clip(xx, 0, 1) ** (1 / 2.1)
gr = xx.mean(2, keepdims=True); xx = np.clip(gr + (xx - gr) * sat, 0, 1)
o = cv2.resize(xx, (W, int(W * .55 / 2)), interpolation=cv2.INTER_AREA)
# lengvas grūdėtumas prieš 8 bitus, kad nesimatytų laiptų danguje
o = o + np.random.default_rng(1).normal(0, .5 / 255, o.shape).astype(np.float32)
o = (np.clip(o, 0, 1) * 255 + .5).astype(np.uint8)
cv2.imwrite(out, o, [cv2.IMWRITE_JPEG_QUALITY, 86, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
hh = o.shape[0]
print(f"{out}: sunU={sunU:.3f} sunEl={sunEl:.3f} bands={[round(float(o[int(hh*a):int(hh*b)].mean())) for a,b in [(0,.3),(.3,.6),(.6,.85),(.85,1)]]} kb={len(open(out,'rb').read())//1024}")
