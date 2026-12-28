"""Turn the generated paintings and figures into game assets.

For every canvas this writes:
  <id>.webp        the picture as first painted, sitter in place
  <id>-empty.webp  the same picture after the sitter has climbed out
  <id>-film.webp   what somebody painted over it later
  <id>-guide.png   512-wide map: brush direction, crackle, zones and face
For every figure: a cut-out, its talking face, and an entry in art.json.
Usage: python tools/art.py art/raw docs/play/art
"""
import os, json, sys, os
import numpy as np, cv2
from scipy import ndimage as ndi

RAW, OUT = sys.argv[1], sys.argv[2]
ONLY = set(sys.argv[3:])
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(1820)

SIZES = [(408,512),(512,384),(512,344),(448,448),(512,288),(408,512),(512,344),(408,512),(448,448),(512,288),
         (408,512),(408,512),(512,344),(512,384),(512,344),(512,288),(512,288),(408,512),(512,288)]
# Sitter rectangles are (centre x, bottom y, width) as fractions of the canvas.
# `aug` hides Augusta, `films` are other overpaint, `under` is a second picture.
C = [
 dict(id='duchess', bg='bg-duchess', fig='duchess', at=(.42,1.0,.82), aug=(.76,.44,.90,.64)),
 dict(id='lobster', bg='bg-lobster', fig='lobster', at=(.50,.90,.56), aug=(.115,.22,.19,.41)),
 dict(id='estuary', bg='estuary', aug=(.10,.42,.22,.86)),
 dict(id='cherub', bg='bg-cherub', fig='putto', at=(.42,.66,.80), aug=(.79,.54,.98,.88)),
 dict(id='battle', bg='battle', aug=(.83,.22,.97,.69), face=(.0,.42,.42,.88)),
 dict(id='maid', bg='bg-maid', fig='maid', at=(.42,1.0,.85), aug=(.80,.40,.91,.62)),
 dict(id='frost', bg='frost', aug=(.72,.49,.86,.92), films=[(.02,.33,.36,.92)]),
 dict(id='astronomer', bg='bg-astro', fig='astronomer', at=(.60,1.0,.80), aug=(.36,.25,.47,.41), films=[(.02,.05,.24,.52)]),
 dict(id='cat', bg='bg-cat', fig='cat', at=(.42,.98,.70), aug=(.855,.25,.935,.50), films=[(.36,.04,.58,.24),(.0,.45,.12,.95)]),
 dict(id='regents', bg='regents', aug5=(.345,.03,.585,.78), films=[(.0,.03,.17,.36),(.60,.03,.80,.2)]),
 dict(id='flowers', bg='alchemist', under='flowers', augu=1),
 dict(id='bishop', bg='bg-sisters', fig='sisters', at=(.5,1.0,.99), under='bishop'),
 dict(id='lighthouse', bg='lighthouse', aug=(.69,.19,.88,.53), films=[(.02,.44,.42,.93)]),
 dict(id='hunt', bg='bg-poet', fig='poet', at=(.36,1.0,.62), under='hunt'),
 dict(id='room', bg='room', sign=1, aug=(.76,.90,.985,.985), loss=1),
 dict(id='garden', bg='garden', aug=(.38,.32,.52,.73), films=[(.0,.55,.17,1.0)], loss=1),
 dict(id='opening', bg='opening', aug5=(.36,.12,.64,.91), films=[(.80,.0,1.0,.30),(.02,.0,.22,.40)], loss=1),
 dict(id='founder', bg='bg-augusta', fig='augusta', at=(.5,1.0,.84), under='founder', strips=1),
 dict(id='sky', bg='sky'),
]

def read(name): return cv2.imread(f'{RAW}/{name}.png', cv2.IMREAD_COLOR).astype(np.float32) / 255

def key(name):
    """Cut a figure off its green card, with the green taken out of the edges."""
    im = read(name); b, g, r = im[...,0], im[...,1], im[...,2]
    over = g - np.maximum(r, b)
    a = np.clip(1 - (over - .10) / .32, 0, 1)
    a = np.where(a > .97, 1, a)
    lab, n = ndi.label(a > .5)
    if n > 1:
        size = ndi.sum(a > .5, lab, range(1, n + 1)); keep = np.isin(lab, 1 + np.where(size > size.max() * .004)[0])
        a = a * ndi.binary_dilation(keep, iterations=3)
    im[...,1] = np.where(over > 0, np.minimum(g, np.maximum(r, b) + .02), g)
    # Bleed colour outwards so filtering never picks up the card.
    solid = a > .9; idx = ndi.distance_transform_edt(~solid, return_distances=False, return_indices=True)
    fill = im[idx[0], idx[1]]; im = np.where((a > .55)[...,None], im, fill)
    return im, cv2.GaussianBlur(a, (0,0), .7)

def paste(bg, fig, a, at):
    H, W = bg.shape[:2]; w = at[2] * W; h = w * fig.shape[0] / fig.shape[1]
    x, y = at[0] * W - w / 2, at[1] * H - h
    M = np.float32([[w / fig.shape[1], 0, x], [0, h / fig.shape[0], y]])
    f = cv2.warpAffine(fig, M, (W, H), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
    m = cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_AREA)
    # A soft contact shadow seats the figure in the scene.
    sh = cv2.GaussianBlur(np.roll(m, (int(H*.012), int(W*.014)), (0,1)), (0,0), W * .012) * (1 - m)
    out = bg * (1 - .38 * sh[...,None]); out = out * (1 - m[...,None]) + f * m[...,None]
    return out, m, [x / W, y / H, w / W, h / H]

def cover(im, w, h):
    s = max(w / im.shape[1], h / im.shape[0]); r = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC)
    y, x = (r.shape[0] - h) // 2, (r.shape[1] - w) // 2; return r[y:y+h, x:x+w]

def crackle(n=1024, cells=52):
    """A tileable craquelure: warped cell borders at two sizes."""
    def cellnoise(k, seed):
        g = np.random.default_rng(seed); p = g.random((k, k, 2)) * .82 + .09
        yy, xx = np.mgrid[0:n, 0:n] / n
        wx = sum(np.sin(2*np.pi*(xx*a + yy*b) + c) * .10 / k * s for a,b,c,s in [(5,3,1,.6),(11,-7,2,.5),(-17,13,4,.4),(23,29,0,.3)])
        wy = sum(np.cos(2*np.pi*(xx*a + yy*b) + c) * .10 / k * s for a,b,c,s in [(4,-5,2,.6),(9,12,1,.5),(19,-11,3,.4),(-31,17,5,.3)])
        x, y = (xx + wx) * k, (yy + wy) * k; cx, cy = np.floor(x).astype(int), np.floor(y).astype(int)
        d1 = np.full((n, n), 9.); d2 = d1.copy(); idn = np.zeros((n, n))
        for oy in (-1,0,1):
            for ox in (-1,0,1):
                qx, qy = (cx + ox) % k, (cy + oy) % k; pt = p[qy, qx]
                d = np.hypot(cx + ox + pt[...,0] - x, cy + oy + pt[...,1] - y)
                near = d < d1; d2 = np.where(near, d1, np.minimum(d2, d)); idn = np.where(near, (qx * 7 + qy * 13) % 31 / 31, idn); d1 = np.where(near, d, d1)
        return d2 - d1, d1, idn
    a, da, ia = cellnoise(cells, 5); b, _, _ = cellnoise(cells * 2 + 3, 9)
    big = np.clip(1 - a / .085, 0, 1); small = np.clip(1 - b / .09, 0, 1) * (ia > .45)
    line = np.maximum(big, small * .55); cup = np.clip(da * 1.1, 0, 1)
    return (np.stack([ia, cup, line], -1) * 255).astype(np.uint8)   # B id, G cupping, R crack

def film(im, mask):
    """Clumsy later overpaint: smear the surroundings across the hole."""
    s = 384 / max(im.shape[:2]); small = cv2.resize((im * 255).astype(np.uint8), None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    m = (cv2.resize(mask.astype(np.float32), (small.shape[1], small.shape[0])) > .02).astype(np.uint8)
    m = cv2.dilate(m, np.ones((7,7)))
    f = cv2.inpaint(small, m, 9, cv2.INPAINT_TELEA); f = cv2.medianBlur(f, 9)
    f = cv2.resize(f, (im.shape[1], im.shape[0]), interpolation=cv2.INTER_CUBIC).astype(np.float32) / 255
    n = rng.random((im.shape[0] // 3, im.shape[1] // 24, 1)).astype(np.float32)
    n = cv2.resize(n, (im.shape[1], im.shape[0]), interpolation=cv2.INTER_CUBIC)[...,None]
    n = ndi.rotate(np.pad(n, ((200,200),(200,200),(0,0)), 'reflect'), 24, reshape=False, order=1)[200:-200,200:-200]
    f = f * (.80 + .34 * n) * .92 + np.float32([.03,.045,.055])
    return np.clip(f, 0, 1)

def blob(w, h, box, seed, rag=.18):
    x0, y0, x1, y1 = box; yy, xx = np.mgrid[0:h, 0:w]
    u = (xx / w - (x0 + x1) / 2) / ((x1 - x0) / 2); v = (yy / h - (y0 + y1) / 2) / ((y1 - y0) / 2)
    n = cv2.resize(np.random.default_rng(seed).random((9, 9)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
    return (np.abs(u) ** 3.2 + np.abs(v) ** 3.2) ** (1 / 3.2) < 1.03 + rag * (n - .6)

def flow(im, w, h):
    """Brush direction from the structure tensor, smoothed where unsure."""
    g = cv2.GaussianBlur(cv2.cvtColor(cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY), (0,0), 1.1)
    gx, gy = cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)
    f = lambda z: cv2.GaussianBlur(z, (0,0), 9)
    jxx, jyy, jxy = f(gx*gx), f(gy*gy), f(gx*gy)
    return (.5 * np.arctan2(2 * jxy, jxx - jyy) + np.pi / 2) % np.pi

def webp(path, im, q=82, alpha=None):
    im = (np.clip(im, 0, 1) * 255).astype(np.uint8)
    if alpha is not None: im = np.dstack([im, (np.clip(alpha, 0, 1) * 255).astype(np.uint8)])
    cv2.imwrite(path, im, [cv2.IMWRITE_WEBP_QUALITY, q])

crk = crackle(); meta = json.load(open(f'{OUT}/art.json')) if ONLY else {'canvases': {}, 'figures': {}}
if os.path.exists(f'{OUT}/art.json'): meta = json.load(open(f'{OUT}/art.json'))
webp(f'{OUT}/crackle.webp', crk.astype(np.float32) / 255, 90)
for n, c in enumerate(C):
    if ONLY and c['id'] not in ONLY: continue
    w, h = SIZES[n]; W, H = w * 3, h * 3
    bg = cover(read(c['bg']), W, H); full = bg; sit = np.zeros((H, W), np.float32); info = {}
    if c.get('sign'):
        layer = np.zeros((H, W), np.uint8); cv2.putText(layer, 'A. Vane', (int(W*.775), int(H*.962)), cv2.FONT_HERSHEY_SCRIPT_COMPLEX, 2.0, 255, 4, cv2.LINE_AA)
        l = cv2.GaussianBlur(layer.astype(np.float32) / 255, (0,0), 1)[...,None]; bg = bg * (1 - l) + np.float32([.45,.75,.98]) * l; full = bg
    if c.get('fig'):
        f, a = key('fig-' + c['fig']); full, sit, info['sitter'] = paste(bg, f, a, c['at'])
        webp(f"{OUT}/{c['id']}-empty.webp", cv2.resize(bg, (w*2, h*2), interpolation=cv2.INTER_AREA), 80); info['empty'] = 1
    webp(f"{OUT}/{c['id']}.webp", full, 84)
    zone = np.zeros((h, w), np.uint8)
    for k, b in enumerate(c.get('films', [])): zone[blob(w, h, b, n * 10 + k)] = k + 1
    if c.get('aug'): zone[blob(w, h, c['aug'], n * 10 + 7, .1)] = 6
    if c.get('aug5'): zone[blob(w, h, c['aug5'], n * 10 + 7, .1)] = 5
    if c.get('strips'): zone[:] = 1 + (np.arange(w) * 3 // w)[None, :]
    if c.get('under'):
        up = cover(read(c['under']), W, H) if c['under'] != 'founder' else paste(cover(read('bg-founder'), W, H), *key('fig-founder'), (.5, 1.0, .92))[0]
        webp(f"{OUT}/{c['id']}-film.webp", up, 82)
    elif zone.any():
        z = cv2.resize((zone > 0).astype(np.float32), (W, H)); webp(f"{OUT}/{c['id']}-film.webp", cv2.resize(film(full, z), (w*2, h*2)), 72)
    if c.get('loss'):
        g = np.random.default_rng(n); noise = cv2.resize(g.random((15, 24)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC) + .25 * cv2.resize(g.random((60, 96)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
        cut = np.quantile(noise, .90); zone[(noise > cut) & (zone == 0)] = 8
    face = np.zeros((h, w), bool)
    if c.get('fig') and not c.get('under'): face = cv2.resize(sit, (w, h), interpolation=cv2.INTER_AREA) > .5; yy = np.where(face.any(1))[0]; face[int(yy[0] + (yy[-1] - yy[0]) * .62):] = False
    if c.get('face'): face = blob(w, h, c['face'], n)
    ang = np.round(flow(full if not c.get('under') else up, w, h) / np.pi * 48) / 48 * 255
    ck = cv2.resize(crk[...,2], (512, 512), interpolation=cv2.INTER_AREA)[:h, :w]; ck = np.round(ck / 255 * 12) / 12 * 255
    guide = np.dstack([zone + 128 * face, ck, ang]).astype(np.uint8)   # stored R angle, G crackle, B zone + face bit
    cv2.imwrite(f"{OUT}/{c['id']}-guide.png", guide, [cv2.IMWRITE_PNG_COMPRESSION, 9])
    info['film'] = 1 if (c.get('under') or (zone > 0).any() and not (zone[zone > 0] == 8).all()) else 0
    meta['canvases'][c['id']] = info; print(c['id'], flush=True)

FACES = {  # eyes and mouths as (x, y) fractions, plus the face radius
 'duchess': dict(eyes=[(.475,.297),(.545,.285)], mouth=[(.525,.352)], r=.05),
 'maid': dict(eyes=[(.455,.173),(.52,.158)], mouth=[(.505,.235)], r=.045),
 'astronomer': dict(eyes=[(.468,.19),(.54,.183)], mouth=[(.515,.262)], r=.045),
 'poet': dict(eyes=[(.43,.203),(.52,.183)], mouth=[(.49,.27)], r=.052),
 'augusta': dict(eyes=[(.44,.222),(.53,.213)], mouth=[(.50,.31)], r=.052),
 'founder': dict(eyes=[(.46,.12),(.535,.112)], mouth=[(.505,.18)], r=.048),
 'sisters': dict(eyes=[(.30,.195),(.352,.178),(.632,.182),(.685,.165)], mouth=[(.32,.25),(.685,.24)], r=.036),
}
FIG = ['duchess','lobster','putto','maid','astronomer','cat','sisters','poet','augusta','founder','soldier','fox','forearm']
for name in FIG:
    if ONLY and name not in ONLY: continue
    im, a = key('fig-' + name); H, W = a.shape; s = min(1, (1100 if name not in ('soldier','fox') else 420) / max(H, W))
    info = {'w': W, 'h': H}
    webp(f'{OUT}/fig-{name}.webp', cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA), 84, cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA))
    if name in FACES:
        F = FACES[name]; t = cv2.resize(read('talk-' + name), (W, H)); pts = np.array(F['eyes'] + F['mouth']); m = F['r'] * 1.9
        x0, y0 = max(0, pts[:,0].min() - m), max(0, pts[:,1].min() - m * W / H); x1, y1 = pts[:,0].max() + m, pts[:,1].max() + m * W / H
        X0, X1, Y0, Y1 = int(x0*W), int(x1*W), int(y0*H), int(y1*H)
        g = lambda z: cv2.GaussianBlur(cv2.cvtColor(z[Y0:Y1, X0:X1], cv2.COLOR_BGR2GRAY), (0,0), 2)
        win = cv2.createHanningWindow((X1-X0, Y1-Y0), cv2.CV_32F); (dx, dy), resp = cv2.phaseCorrelate(g(im), g(t), win)
        if abs(dx) > 25 or abs(dy) > 25: dx = dy = 0
        t = cv2.warpAffine(t, np.float32([[1,0,-dx],[0,1,-dy]]), (W, H), borderMode=cv2.BORDER_REPLICATE)[Y0:Y1, X0:X1]
        t[...,1] = np.minimum(t[...,1], np.maximum(t[...,0], t[...,2]) + .03)
        k = min(1, 420 / max(t.shape[:2])); webp(f'{OUT}/talk-{name}.webp', cv2.resize(t, None, fx=k, fy=k, interpolation=cv2.INTER_AREA), 84)
        info.update(box=[X0/W, Y0/H, X1/W, Y1/H], eyes=F['eyes'], mouth=F['mouth'], r=F['r']); print(name, 'shift', round(dx,1), round(dy,1), 'fit', round(resp,2))
    meta['figures'][name] = info
# Seated and standing lower halves, joined to the half figures at the waist.
def widest(row):
    x = np.where(row > .5)[0]
    if not len(x): return 0, 0
    runs = np.split(x, np.where(np.diff(x) > 12)[0] + 1); r = max(runs, key=len); return int(r[0]), int(r[-1])
# height, stretch across, and how far up the waist sits, in heights of the half figure
LAPS = dict(duchess=(1.05,1.2,.14), maid=(1.02,1.1,.30), astronomer=(1.0,1.0,.16), sisters=(1.0,1.16,.26), poet=(.98,.95,.08), augusta=(1.0,1.0,.17), founder=(1.02,1.0,.07))
for name, (tall, wide, up) in LAPS.items():
    if ONLY and 'laps' not in ONLY or not os.path.exists(f'{RAW}/lap-{name}.png'): continue
    im, a = key('lap-' + name); fa = key('fig-' + name)[1]; H, W = a.shape; FH, FW = fa.shape
    ys, xs = np.where(a > .5); top = int(ys.min() + H * .012); y1 = min(H, int(ys.max() + H * .012)); x0, x1 = max(0, int(xs.min() - W * .012)), min(W, int(xs.max() + W * .012))
    l0, l1 = widest(a[top]); t0, t1 = widest(fa[int(FH * .985)]); k = tall / H
    im, a = im[top:y1, x0:x1], a[top:y1, x0:x1]; h, w = a.shape; s = min(1, 760 / max(h, w))
    webp(f'{OUT}/lap-{name}.webp', cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA), 84, cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA))
    meta['figures'][name]['lap'] = [round(h * k, 4), round(((t0 + t1) / 2 - FW / 2) / FH - ((l0 + l1) / 2 - (x0 + x1) / 2) * k * wide, 4), wide, up]; print('lap', name, meta['figures'][name]['lap'])
if not ONLY or 'misc' in ONLY:
    webp(f'{OUT}/gilt.webp', cv2.resize(read('tex-gilt'), (1024, 682)), 80); webp(f'{OUT}/damask.webp', cv2.resize(read('tex-damask'), (768, 768)), 78)
    for n in ('real-ines','smile-real-ines'): webp(f'{OUT}/{n}.webp', read(n), 84)
json.dump(meta, open(f'{OUT}/art.json', 'w'), separators=(',', ':'))
