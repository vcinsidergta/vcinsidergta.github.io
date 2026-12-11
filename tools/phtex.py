# Poly Haven nuotraukinės tekstūros -> žaidimo failai src/tex/
# Parsiunčia 1k JPG (spalva + normalės) iš dl.polyhaven.org ir paruošia:
#   d_*  – „detalės“ žemėlapis: aukštų dažnių santykis apie 128 (shaderyje dauginama iš 2), dedamas ant piešto kelio
#   c_*  – tikra spalva (sRGB)
#   n_*  – OpenGL normalės
# python3 phtex.py [katalogas_atsisiuntimams]
import sys, os, subprocess, cv2, numpy as np
DL = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/dl/ph'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'tex')
os.makedirs(DL, exist_ok=True); os.makedirs(OUT, exist_ok=True)

def get(slug, m):
    p = f'{DL}/{slug}_{m}.jpg'
    if not os.path.exists(p):
        subprocess.run(['curl', '-sf', '-o', p, f'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{slug}/{slug}_{m}_1k.jpg'], check=True)
    return cv2.imread(p, cv2.IMREAD_COLOR)

def save(name, im, q=84, size=None):
    if size: im = cv2.resize(im, (size, size), interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'{OUT}/{name}.jpg', im, [cv2.IMWRITE_JPEG_QUALITY, q, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
    print(name, im.shape[:2], os.path.getsize(f'{OUT}/{name}.jpg') // 1024, 'KB')

def wrapblur(im, s):  # besiūlis suliejimas (tekstūra kartojasi)
    p = int(s * 3); e = cv2.copyMakeBorder(im, p, p, p, p, cv2.BORDER_WRAP)
    return cv2.GaussianBlur(e, (0, 0), s)[p:-p, p:-p]

def crackmask(c, k=31, th=14):  # tamsūs ilgi įtrūkimai – kelyje juos piešiam patys atsitiktinėse vietose
    g = cv2.cvtColor(c, cv2.COLOR_BGR2GRAY); p = k
    e = cv2.copyMakeBorder(g, p, p, p, p, cv2.BORDER_WRAP)
    d = cv2.medianBlur(e, k)[p:-p, p:-p].astype(int) - g
    m = (d > th).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)   # tik ilgi dariniai, ne grūdeliai
    keep = np.zeros(n, np.uint8); keep[1:] = np.maximum(st[1:, 2], st[1:, 3]) > 50
    return cv2.dilate(keep[lab] * 255, np.ones((7, 7), np.uint8))

def inpaint_wrap(im, m):  # užpildom kaukę ta pačia tekstūra iš kitos vietos (grūdėtumas išlieka)
    f = im.astype(np.float32); w = (m > 0).astype(np.float32); out = f.copy(); left = w.copy()
    h = im.shape[0]
    for dx, dy in [(h // 3, h // 7), (-h // 4, h // 2), (h // 2, -h // 5), (h // 6, h // 3), (-h // 3, -h // 4)]:
        src = np.roll(np.roll(f, dy, 0), dx, 1); ok = 1 - np.roll(np.roll(w, dy, 0), dx, 1)
        take = left * ok; out = out * (1 - take[..., None]) + src * take[..., None]; left = left * (1 - ok)
    a = cv2.GaussianBlur(w, (0, 0), 2.5)[..., None]; a = np.clip(a * 1.6, 0, 1)
    return np.clip(f * (1 - a) + out * a, 0, 255).astype(np.uint8)

def detail(c, contrast=1.0, sat=1.0, sigma=None):
    f = c.astype(np.float32) + 1
    lo = wrapblur(f, sigma or c.shape[0] / 10)
    r = f / lo                                         # santykis apie 1
    g = r.mean(2, keepdims=True); r = g + (r - g) * sat
    r = 1 + (r - 1) * contrast
    return np.clip(r * 128, 0, 255).astype(np.uint8)

def color(c, sat=1.0, gain=(1, 1, 1), flat=0.0):
    f = c.astype(np.float32)
    if flat:  # išlyginam didelius šviesumo netolygumus (mažiau matomas kartojimasis)
        lo = wrapblur(f, c.shape[0] / 6); f = f * (1 - flat) + f / (lo + 1) * lo.reshape(-1, 3).mean(0) * flat
    g = f.mean(2, keepdims=True); f = g + (f - g) * sat
    return np.clip(f * np.array(gain, np.float32), 0, 255).astype(np.uint8)

# asfaltas: be įtrūkimų, beveik pilkas
c, n = get('asphalt_02', 'diff'), get('asphalt_02', 'nor_gl')
m = crackmask(c); print('crack px', int((m > 0).mean() * 1000) / 10, '%'); c = inpaint_wrap(c, m); n = inpaint_wrap(n, m)
save('d_asphalt', detail(c, 1.15, .35)); save('n_asphalt', n, 86)
# žvyrkelis
c, n = get('rocky_trail', 'diff'), get('rocky_trail', 'nor_gl')
save('d_gravel', detail(c, 1.0, .9)); save('n_gravel', n, 86)
save('c_gravel', color(c, .9, flat=.6), 84, 512)  # šalutiniams keliams ir rampoms
# smėlis
c, n = get('sand_01', 'diff'), get('sand_01', 'nor_gl')
save('d_sand', detail(c, 1.1, .8)); save('n_sand', n, 86, 512)
# žolė (sausesnės lopinės) + normalės visam reljefui
c, n = get('leafy_grass', 'diff'), get('leafy_grass', 'nor_gl')
save('c_leafy', color(c, 1.05, (0.96, 1.04, 0.98), flat=.5)); save('n_grass', n, 84, 512)
# miško paklotė: spygliai, lapai – kiek tamsiau ir mažiau oranžinė
c = get('forest_leaves_04', 'diff')
save('c_forest', color(c, .72, (1.0, .97, .86), flat=.5))
# žievė
c, n = get('pine_bark', 'diff'), get('pine_bark', 'nor_gl')
save('c_bark', color(c, .85), 84, 512); save('n_bark', n, 84, 512)
save('c_barkL', color(get('bark_brown_02', 'diff'), .8, (1.05, 1.05, 1.05)), 84, 512)
# beržas: šviesi žievė + tamsūs skersiniai lęšiukai
c = cv2.resize(get('tree_bark_03', 'diff'), (512, 512), interpolation=cv2.INTER_AREA).astype(np.float32)
g = c.mean(2, keepdims=True); c = np.clip((g + (c - g) * .25) * 1.18 + 28, 0, 255)
rng = np.random.default_rng(5); mk = np.zeros((512, 512), np.float32)
for _ in range(55):
    x, y, L, t = rng.uniform(0, 512), rng.uniform(0, 512), rng.uniform(16, 80), rng.uniform(4, 11)
    for dx in (-512, 0, 512):
        for dy in (-512, 0, 512):
            cv2.ellipse(mk, (int(x + dx), int(y + dy)), (int(L / 2), int(t / 2)), rng.uniform(-6, 6), 0, 360, rng.uniform(.6, 1), -1, cv2.LINE_AA)
mk = cv2.GaussianBlur(mk, (0, 0), 1.6)
mk = np.clip(mk * (0.55 + 0.45 * cv2.resize(rng.uniform(0, 1, (32, 32)).astype(np.float32), (512, 512))), 0, 1)[..., None]
c = c * (1 - mk * .86) + np.array([30, 32, 36], np.float32) * mk * .86
save('c_birch', c.astype(np.uint8), 84)
