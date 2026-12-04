"""Costruisce i dati di fondale per l'app dai rilievi MaGIC (Protezione Civile / CNR-IGAG, CC BY 4.0).
Uscite in OUT:
  isobate.json   linee di profondità (GeoJSON compatto)
  fondali.png    carta colorata con ombreggiatura (image overlay)
  prof.png       profondità codificata per la consultazione al tocco (R*256+G = decimetri, A=255 se c'è dato)
  fondali.json   metadati (bbox, dimensioni)
"""
import glob, json, math, sys, os
sys.setrecursionlimit(1000000)
import numpy as np
from scipy.spatial import cKDTree
from scipy.interpolate import griddata
from PIL import Image
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

SRC = sys.argv[1]
OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)
# area dell'app
LAT0, LAT1, LON0, LON1 = 37.75, 38.45, 14.25, 15.85
STEP = 0.0005  # ~55 m in lat, ~44 m in lon

def utm2ll(x, y, zone=33):
    a = 6378137.0; f = 1/298.257223563; k0 = 0.9996; e2 = f*(2-f); ep2 = e2/(1-e2)
    x = x - 500000.0; M = y/k0
    mu = M/(a*(1-e2/4-3*e2**2/64-5*e2**3/256))
    e1 = (1-math.sqrt(1-e2))/(1+math.sqrt(1-e2))
    p = mu+(3*e1/2-27*e1**3/32)*np.sin(2*mu)+(21*e1**2/16-55*e1**4/32)*np.sin(4*mu)+(151*e1**3/96)*np.sin(6*mu)
    N = a/np.sqrt(1-e2*np.sin(p)**2); T = np.tan(p)**2; C = ep2*np.cos(p)**2
    R = a*(1-e2)/(1-e2*np.sin(p)**2)**1.5; D = x/(N*k0)
    lat = p-(N*np.tan(p)/R)*(D**2/2-(5+3*T+10*C-4*C**2-9*ep2)*D**4/24+(61+90*T+298*C+45*T**2-252*ep2-3*C**2)*D**6/720)
    lon = (D-(1+2*T+C)*D**3/6+(5-2*C+28*T-3*C**2+8*ep2+24*T**2)*D**5/120)/np.cos(p)
    return np.degrees(lat), (zone-1)*6-180+3+np.degrees(lon)

# 1) punti, con priorità alla griglia più fine
pts = {50: [], 100: [], 200: []}
for f in glob.glob(f'{SRC}/*/grid/*.xyz'):
    res = int(os.path.basename(f).split('-')[1].replace('m.xyz', ''))
    a = np.loadtxt(f, delimiter=',')
    la, lo = utm2ll(a[:, 0], a[:, 1])
    pts[res].append(np.c_[lo, la, -a[:, 2]])
P = {r: np.vstack(v) for r, v in pts.items()}
for r in P:
    m = (P[r][:, 1] > LAT0-0.05) & (P[r][:, 1] < LAT1+0.05) & (P[r][:, 0] > LON0-0.05) & (P[r][:, 0] < LON1+0.05)
    P[r] = P[r][m]
    print('griglia', r, 'm:', len(P[r]), 'punti', file=sys.stderr)
# scarta i punti grossolani dove c'è già il dato fine
kx = 1/math.cos(math.radians(38.1))  # metri: 1° lon ~ 87.6 km, 1° lat ~ 111 km
def xy(p): return np.c_[p[:, 0]*87.6, p[:, 1]*111.0]  # km
fine = P[50]
keep100 = cKDTree(xy(fine)).query(xy(P[100]))[0] > 0.12
mid = np.vstack([fine, P[100][keep100]])
keep200 = cKDTree(xy(mid)).query(xy(P[200]))[0] > 0.25
allp = np.vstack([mid, P[200][keep200]])
print('punti totali', len(allp), file=sys.stderr)

# 2) griglia regolare lat/lon
lons = np.arange(LON0, LON1+STEP/2, STEP); lats = np.arange(LAT1, LAT0-STEP/2, -STEP)  # dall'alto in basso
GX, GY = np.meshgrid(lons, lats)
Z = griddata(allp[:, :2], allp[:, 2], (GX, GY), method='linear')
# maschera: niente dato dove la sorgente più vicina è lontana (terraferma, zone non rilevate)
d, idx = cKDTree(xy(allp)).query(np.c_[GX.ravel()*87.6, GY.ravel()*111.0])
src_res = np.where(idx < len(fine), 0.08, np.where(idx < len(mid), 0.16, 0.32))  # km tollerati
from scipy.ndimage import binary_closing
ok = (d <= src_res).reshape(Z.shape)
ok = binary_closing(ok, structure=np.ones((3, 3)), iterations=2) & np.isfinite(Z)  # chiude i piccoli buchi tra i punti del rilievo
Z = np.where(ok, Z, np.nan)
H, W = Z.shape
print('griglia', W, 'x', H, 'celle con dato', int(np.isfinite(Z).sum()), file=sys.stderr)

# 3) profondità codificata (decimetri)
dm = np.nan_to_num(np.clip(Z*10, 0, 65535)).astype(np.uint32)
rgba = np.zeros((H, W, 4), np.uint8)
rgba[..., 0] = dm >> 8; rgba[..., 1] = dm & 255; rgba[..., 3] = np.where(np.isfinite(Z), 255, 0)
Image.fromarray(rgba, 'RGBA').save(f'{OUT}/prof.png', optimize=True)

# 4) carta colorata con ombreggiatura
def ramp(z):
    stops = [(0, (190, 238, 245)), (10, (120, 210, 230)), (30, (60, 170, 210)), (60, (35, 130, 190)),
             (120, (25, 95, 165)), (300, (20, 65, 130)), (800, (14, 40, 95)), (2000, (8, 22, 60))]
    zs = np.array([s[0] for s in stops], float); cs = np.array([s[1] for s in stops], float)
    zz = np.clip(np.nan_to_num(z), 0, 2000)
    return np.stack([np.interp(zz, zs, cs[:, k]) for k in range(3)], -1)
zf = np.where(np.isfinite(Z), Z, np.nanmax(Z))
gy, gx = np.gradient(-zf, 55.0, 44.0)
slope = np.pi/2 - np.arctan(np.hypot(gx, gy)*2.0); asp = np.arctan2(-gx, gy)
az, alt = np.radians(315), np.radians(45)
hs = np.sin(alt)*np.sin(slope)+np.cos(alt)*np.cos(slope)*np.cos(az-asp)
col = ramp(Z)*(0.62+0.48*np.clip(hs, 0, 1))[..., None]
img = np.zeros((H, W, 4), np.uint8)
img[..., :3] = np.clip(col, 0, 255); img[..., 3] = np.where(np.isfinite(Z), 215, 0)
Image.fromarray(img, 'RGBA').save(f'{OUT}/fondali.png', optimize=True)

# 5) isobate
LEV = [5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200, 300, 400, 500, 750, 1000, 1500]
cs = plt.contour(GX, GY, np.where(np.isfinite(Z), Z, np.nan), levels=LEV)
feats = []
def simplify(pts, tol):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; ab = b-a; n = np.hypot(*ab) or 1e-12
    d = np.abs(ab[0]*(pts[:,1]-a[1])-ab[1]*(pts[:,0]-a[0]))/n; i = int(np.argmax(d))
    if d[i] > tol: return np.vstack([simplify(pts[:i+1], tol)[:-1], simplify(pts[i:], tol)])
    return np.vstack([a, b])
for lev, segs in zip(cs.levels, cs.allsegs):
    for s in segs:
        if len(s) < 4: continue
        s = simplify(s, 0.00012)  # ~10 m
        if len(s) < 2: continue
        feats.append([int(lev), [[round(float(x), 5), round(float(y), 5)] for x, y in s]])
json.dump(feats, open(f'{OUT}/isobate.json', 'w'), separators=(',', ':'))
json.dump({'lat0': LAT0, 'lat1': LAT1, 'lon0': LON0, 'lon1': LON1, 'step': STEP, 'w': W, 'h': H,
           'fonte': 'MaGIC – Dipartimento della Protezione Civile / CNR-IGAG, CC BY 4.0'},
          open(f'{OUT}/fondali.json', 'w'))
for f in ['prof.png', 'fondali.png', 'isobate.json']:
    print(f, round(os.path.getsize(f'{OUT}/{f}')/1e6, 2), 'MB', file=sys.stderr)

# --- fondali_fill.png: oltre il dato, verso riva, il fondale sale piano fino a ~2 m (circa 300 m) e si colora
#     con la stessa scala senza ombreggiatura; nell'app il colore viene poi ritagliato sulla linea di costa della mappa.
def build_fill(dst='fondali/fondali_fill.png', maxcells=24):
    import numpy as np
    from PIL import Image
    from scipy import ndimage as nd
    P = np.array(Image.open('fondali/prof.png').convert('RGBA')).astype(float)
    C = np.array(Image.open('fondali/fondali.png').convert('RGBA'))
    nod = P[..., 3] == 0
    Z = (P[..., 0]*256+P[..., 1])/10
    d, (iy, ix) = nd.distance_transform_edt(nod, return_indices=True)
    zn = Z[iy, ix]; t = np.clip(d/6, 0, 1)
    zf = zn*(1-t)+np.minimum(zn, 2)*t
    out = C.copy(); m = nod & (d <= maxcells)
    out[m, :3] = np.clip(ramp(zf)[m]*0.95, 0, 255).astype(np.uint8); out[m, 3] = 215
    bl = np.stack([nd.gaussian_filter(out[..., k].astype(float), 1.2) for k in range(3)], -1)
    edge = nd.binary_dilation(m, iterations=2) & nd.binary_dilation(~nod, iterations=2)
    out[edge, :3] = bl[edge].astype(np.uint8)
    Image.fromarray(out).save(dst, optimize=True)

if __name__ == '__main__' and 'fill' in __import__('sys').argv:
    build_fill()
