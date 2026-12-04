"""Correnti superficiali del modello Copernicus del Mediterraneo (MEDSEA_ANALYSISFORECAST_PHY_006_013, 4,2 km, orario,
con la marea) sullo Stretto e sugli imbocchi. Gira su GitHub ogni 3 ore.
Il servizio pubblico WMTS di Copernicus Marine dà immagini, non numeri: chiedo le immagini in scala di grigi con un
intervallo fisso (-3..+3 m/s) e ricavo il valore dal colore con la legenda ufficiale (precisione ~2-3 cm/s).
Fonte: E.U. Copernicus Marine Service Information (CMEMS)."""
import json, os, sys, time, io, urllib.request, urllib.parse, datetime as dt
from PIL import Image

OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
BASE = 'https://wmts.marine.copernicus.eu/teroWmts?SERVICE=WMTS&VERSION=1.0.0'
DS = 'MEDSEA_ANALYSISFORECAST_PHY_006_013/cmems_mod_med_phy-cur_anfc_4.2km-2D_PT1H-m_202611/'
STYLE = 'cmap:gray,range:-3/3'
VMIN, VMAX = -3.0, 3.0
Z, ROW, COL = 6, 18, 69          # tessera EPSG:4326 che contiene tutto lo Stretto
SZ = 180 / 2 ** Z
LA0, LA1, LO0, LO1 = 37.80, 38.50, 15.25, 15.95
UA = {'User-Agent': 'APescanelloStretto/1.0 (app pesca Stretto di Messina; dati CMEMS)'}

def get(url, tries=3):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                return r.read()
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(5 * (i + 1))

prev = os.path.join(OUT, 'prev_correnti.json')
now = dt.datetime.now(dt.timezone.utc)
if now.hour % 3 != 0 and os.path.exists(prev) and 'force' not in sys.argv:
    os.replace(prev, os.path.join(OUT, 'correnti.json')); sys.exit(0)

def legend(var):
    u = f"{BASE}&REQUEST=GetLegend&LAYER={urllib.parse.quote(DS + var, safe='')}&STYLE={urllib.parse.quote(STYLE, safe='')}&FORMAT=application%2Fjson"
    return json.loads(get(u))['continuous']['cmap']['colorMap']

def tile(var, iso):
    u = (f"{BASE}&REQUEST=GetTile&LAYER={urllib.parse.quote(DS + var, safe='')}&STYLE={urllib.parse.quote(STYLE, safe='')}"
         f"&TILEMATRIXSET=EPSG:4326&TILEMATRIX={Z}&TILEROW={ROW}&TILECOL={COL}&FORMAT=image/png&time={iso}")
    return Image.open(io.BytesIO(get(u))).convert('RGBA')

try:
    cmap = legend('uo')
    inv = {}
    for i, c in enumerate(cmap):
        inv.setdefault(c[0], []).append(i)
    def val(px):
        r, g, b, a = px
        if a < 128:
            return None
        if r in inv:
            idx = sum(inv[r]) / len(inv[r])
        else:  # colore non in tabella: indice più vicino
            idx = min(range(len(cmap)), key=lambda i: abs(cmap[i][0] - r))
        return VMIN + (VMAX - VMIN) * idx / (len(cmap) - 1)

    # punti: centri delle celle del modello (1/24 di grado)
    lats = [round(30.1875 + k / 24, 5) for k in range(int((LA0 - 30.1875) * 24), int((LA1 - 30.1875) * 24) + 2) if LA0 <= 30.1875 + k / 24 <= LA1]
    lons = [round(-5.541667 + k / 24, 5) for k in range(int((LO0 + 5.541667) * 24), int((LO1 + 5.541667) * 24) + 2) if LO0 <= -5.541667 + k / 24 <= LO1]
    pix = [(int(((lo + 180) / SZ - COL) * 256), int(((90 - la) / SZ - ROW) * 256)) for la in lats for lo in lons]

    h0 = now.replace(minute=0, second=0, microsecond=0) - dt.timedelta(hours=6)
    U, V, T = [], [], []
    for h in range(0, 6 + 72):
        t = h0 + dt.timedelta(hours=h)
        iso = t.strftime('%Y-%m-%dT%H:00:00Z')
        try:
            iu, iv = tile('uo', iso), tile('vo', iso)
        except Exception as e:
            print('ora mancante', iso, e, file=sys.stderr)
            if h > 6:
                break
            continue
        ru, rv = [], []
        for (x, y) in pix:
            a, b = val(iu.getpixel((x, y))), val(iv.getpixel((x, y)))
            ru.append(None if a is None else round(a * 100))
            rv.append(None if b is None else round(b * 100))
        U.append(ru); V.append(rv); T.append(int(t.timestamp() * 1000))
        time.sleep(0.3)
    if len(T) < 12:
        raise RuntimeError('troppe poche ore')
    out = {'t': T, 'la': lats, 'lo': lons, 'u': U, 'v': V, 'unita': 'cm/s', 'agg': now.strftime('%Y-%m-%dT%H:%MZ'),
           'fonte': 'E.U. Copernicus Marine Service Information - MEDSEA_ANALYSISFORECAST_PHY_006_013'}
    json.dump(out, open(os.path.join(OUT, 'correnti.json'), 'w'), separators=(',', ':'))
    if os.path.exists(prev):
        os.remove(prev)
    print('correnti', len(T), 'ore', len(pix), 'punti', file=sys.stderr)
except Exception as e:
    print('errore correnti', e, file=sys.stderr)
    if os.path.exists(prev):
        os.replace(prev, os.path.join(OUT, 'correnti.json'))
