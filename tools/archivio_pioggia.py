"""Archivio della pioggia (gira su GitHub insieme alle osservazioni).
Serve a raccogliere, evento dopo evento, i dati per correggere la pioggia prevista dai modelli nello Stretto.
Scrive nella cartella archivio/ del ramo dati:
  1. radar_AAAA-MM.jsonl  – ogni immagine radar RainViewer (una ogni 10 minuti, ultime 2 ore a ogni giro, senza doppioni)
                            letta su una griglia di punti di 0,02° sopra lo Stretto, più i punti dei pluviometri.
                            Si salvano solo le celle con eco radar (dBZ): con il sereno la riga è quasi vuota.
                            Griglia e legenda in radar_griglia.json.
  2. previsioni_AAAA-MM.jsonl – cosa prevedevano i modelli in quel momento: probabilità di pioggia dai 91 scenari
                            ICON-EU + ECMWF (come nell'app, finestre di 3 ore, prossime 24 ore) per le 5 zone di Messina
                            e i pluviometri, la pioggia oraria di ICON-2I e le allerte della Protezione Civile.
                            Così si può verificare a posteriori se "40%" voleva davvero dire 4 volte su 10.
  3. pioggia_giornaliera.json – totale di pioggia di ogni giorno (ora italiana) per ogni pluviometro MeteoNetwork:
                            dal dato giornaliero ufficiale MeteoNetwork se il token lo permette, altrimenti stimato
                            dalle letture salvate (pioggia cumulata dalla mezzanotte: si prende la più alta del giorno).
Fonti: RainViewer (radar), Open-Meteo (modelli), Protezione Civile (allerte, CC-BY 4.0), MeteoNetwork (CC-BY 4.0)."""
import io, json, math, os, sys, time, urllib.request, datetime as dt
from zoneinfo import ZoneInfo

OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
ARC = os.path.join(OUT, 'archivio')
os.makedirs(ARC, exist_ok=True)
UA = 'APescanelloStretto/1.0 (+https://tiziano13-ops.github.io/apescanellostretto/)'
ROME = ZoneInfo('Europe/Rome')
NOW = dt.datetime.now(dt.timezone.utc)

# pluviometri MeteoNetwork (gli stessi letti da osserva.py)
GAUGES = {'scl036': ('Torre Faro', 38.2654, 15.6410), 'scl135': ('San Saba', 38.2819, 15.5081),
          'scl463': ('Messina San Michele', 38.2240, 15.5270),
          'clb139': ('Catona', 38.1891, 15.6413), 'clb130': ('Reggio Calabria', 38.1078, 15.6509),
          'clb145': ('Scilla Monte Scrisi', 38.2350, 15.7158)}
# zone della sezione "Messina città" dell'app
ZONES = {'centro': (38.193, 15.556), 'nord': (38.262, 15.628), 'sud': (38.110, 15.505),
         'colli': (38.245, 15.505), 'crin': (38.148, 15.478)}


def get(url, binary=False, headers=None, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, **(headers or {})})
            with urllib.request.urlopen(req, timeout=60) as r:
                b = r.read()
            return b if binary else json.loads(b.decode('utf-8', 'replace'))
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(5 * (i + 1))


def append_jsonl(path, recs):
    if recs:
        with open(path, 'a') as fh:
            for r in recs:
                fh.write(json.dumps(r, separators=(',', ':'), ensure_ascii=False) + '\n')


def last_lines(path, n=400):
    if not os.path.exists(path):
        return []
    with open(path) as fh:
        return fh.read().splitlines()[-n:]


# ---------------------------------------------------------------- 1. RADAR
# Colori dello schema "Universal Blue" di RainViewer (l'unico che il servizio fornisce oggi), dalla tabella ufficiale
# rainviewer_api_colors_table.csv: da -10 a 14 dBZ sabbia semitrasparente (pioviggine/eco debole), poi azzurri, gialli, rossi.
UB = {-10: '63615914', -9: '66635a19', -8: '69665c1e', -7: '6c685d24', -6: '6f6b5f29', -5: '726e612e', -4: '75706234',
      -3: '78736439', -2: '7c75653e', -1: '7f786744', 0: '827b6949', 1: '857d6a4e', 2: '88806c54', 3: '8b826d59',
      4: '8e856f5e', 5: '92887164', 6: '9e93756e', 7: 'aa9e7978', 8: 'b6a97e82', 9: 'c2b4828c', 10: 'cec08796',
      11: 'd2c48ba0', 12: 'd6c88faa', 13: 'dacc93b4', 14: 'ded097be', 15: '88ddeeff', 16: '6cd1ebff', 17: '51c5e8ff',
      18: '36bae5ff', 19: '1baee2ff', 20: '00a3e0ff', 21: '009ad5ff', 22: '0091caff', 23: '0088bfff', 24: '007fb4ff',
      25: '0077aaff', 26: '0070a3ff', 27: '00699cff', 28: '006295ff', 29: '005b8eff', 30: '005588ff', 31: '005180ff',
      32: '004e78ff', 33: '004a70ff', 34: '004768ff', 35: 'ffee00ff', 36: 'ffe000ff', 37: 'ffd200ff', 38: 'ffc500ff',
      39: 'ffb700ff', 40: 'ffaa00ff', 41: 'ff9f00ff', 42: 'ff9500ff', 43: 'ff8b00ff', 44: 'ff8100ff', 45: 'ff4400ff',
      46: 'f23600ff', 47: 'e62800ff', 48: 'd91b00ff', 49: 'cd0d00ff', 50: 'c10000ff', 51: 'a80000ff', 52: '8f0000ff',
      53: '760000ff', 54: '5d0000ff', 55: 'ffaaffff', 56: 'ff9fffff', 57: 'ff95ffff', 58: 'ff8bffff', 59: 'ff81ffff',
      60: 'ff77ffff', 61: 'ff6cffff', 62: 'ff62ffff', 63: 'ff58ffff', 64: 'ff4effff', 65: 'ffffffff'}
UBC = [(k, tuple(int(v[i:i + 2], 16) for i in (0, 2, 4, 6))) for k, v in UB.items()]
_cache = {}


def dbz_of(px):
    if px[3] == 0:
        return None
    if px in _cache:
        return _cache[px]
    best = min(UBC, key=lambda kc: sum((a - b) ** 2 for a, b in zip(px, kc[1])))
    _cache[px] = best[0]
    return best[0]


Z = 7  # RainViewer gratuito: risoluzione massima z7 (~1 km per pixel a questa latitudine)
GLA = [round(37.94 + 0.02 * i, 2) for i in range(25)]   # 37.94 … 38.42
GLO = [round(15.40 + 0.02 * j, 2) for j in range(23)]   # 15.40 … 15.84


def tile_xy(lat, lon):
    n = 2 ** Z
    x = (lon + 180) / 360 * n
    lr = math.radians(lat)
    y = (1 - math.log(math.tan(lr) + 1 / math.cos(lr)) / math.pi) / 2 * n
    return x, y


def radar():
    from PIL import Image
    json.dump({'z': Z, 'lat': GLA, 'lon': GLO, 'indice': 'cella = riga*len(lon)+colonna (riga = lat, colonna = lon)',
               'valori': 'dBZ dell\'eco radar; celle assenti = nessuna eco. Pioggia indicativa: R(mm/h) = (10^(dBZ/10)/200)^(1/1.6)',
               'p': 'dBZ sopra i pluviometri MeteoNetwork', 'fonte': 'RainViewer (schema colori Universal Blue)',
               'punti': {k: [v[1], v[2]] for k, v in GAUGES.items()}},
              open(os.path.join(ARC, 'radar_griglia.json'), 'w'), ensure_ascii=False, indent=1)
    wm = get('https://api.rainviewer.com/public/weather-maps.json')
    host, past = wm['host'], wm['radar']['past']
    done = set()
    for f in sorted(os.listdir(ARC)):
        if f.startswith('radar_') and f.endswith('.jsonl'):
            for l in last_lines(os.path.join(ARC, f), 300):
                try:
                    done.add(json.loads(l)['t'])
                except Exception:
                    pass
    # tutta l'area sta in una sola mattonella z7 (x 69, y 49)
    cells = [(i, j, *tile_xy(la, lo)) for i, la in enumerate(GLA) for j, lo in enumerate(GLO)]
    tx, ty = int(cells[0][2]), int(cells[0][3])
    assert all(int(c[2]) == tx and int(c[3]) == ty for c in cells)
    new = []
    for fr in past:
        t = dt.datetime.fromtimestamp(fr['time'], dt.timezone.utc).strftime('%Y-%m-%dT%H:%MZ')
        if t in done:
            continue
        try:
            png = get(f"{host}{fr['path']}/256/{Z}/{tx}/{ty}/2/0_0.png", binary=True)
            im = Image.open(io.BytesIO(png)).convert('RGBA')
            px = im.load()
            def at(x, y):
                return dbz_of(px[min(255, int((x - tx) * 256)), min(255, int((y - ty) * 256))])
            r = {}
            for i, j, x, y in cells:
                v = at(x, y)
                if v is not None:
                    r[str(i * len(GLO) + j)] = v
            p = {}
            for k, (_, la, lo) in GAUGES.items():
                v = at(*tile_xy(la, lo))
                if v is not None:
                    p[k] = v
            new.append({'t': t, 'r': r, 'p': p})
        except Exception as e:
            print('radar', t, e, file=sys.stderr)
        time.sleep(0.5)
    new.sort(key=lambda r: r['t'])
    for rec in new:
        append_jsonl(os.path.join(ARC, f"radar_{rec['t'][:7]}.jsonl"), [rec])
    print('radar: nuove immagini', len(new), 'con eco sopra lo Stretto', sum(1 for r in new if r['r']), file=sys.stderr)


# ---------------------------------------------------------------- 2. PREVISIONI EMESSE
def previsioni():
    pts = list(ZONES.items()) + [(k, (v[1], v[2])) for k, v in GAUGES.items()]
    la = ','.join(str(p[1][0]) for p in pts)
    lo = ','.join(str(p[1][1]) for p in pts)
    ens = get(f'https://ensemble-api.open-meteo.com/v1/ensemble?latitude={la}&longitude={lo}&hourly=precipitation,cape'
              f'&models=icon_eu,ecmwf_ifs025&forecast_days=3&timezone=UTC')
    ens = ens if isinstance(ens, list) else [ens]
    time.sleep(2)
    det = get(f'https://api.open-meteo.com/v1/forecast?latitude={la}&longitude={lo}&hourly=precipitation'
              f'&models=italia_meteo_arpae_icon_2i&forecast_days=2&timezone=UTC')
    det = det if isinstance(det, list) else [det]
    t0 = int(NOW.timestamp() // (3 * 3600) * 3 * 3600)
    out = {'t': NOW.strftime('%Y-%m-%dT%H:%MZ'), 'w0': dt.datetime.fromtimestamp(t0, dt.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'),
           'legenda': {'p': 'prob. >=0,5 mm in 3 ore (finestre dal w0, 8 finestre = 24 ore)', 'pf': 'prob. >=3 mm in 3 ore',
                       'pt': 'prob. temporale (CAPE>=500 e >=1 mm)', 'i2': 'ICON-2I pioggia oraria mm dalle w0 (24 ore)'},
           'p': {}, 'pf': {}, 'pt': {}, 'i2': {}}
    for (name, _), e, d in zip(pts, ens, det):
        h = e['hourly']
        T = [int(dt.datetime.strptime(s, '%Y-%m-%dT%H:%M').replace(tzinfo=dt.timezone.utc).timestamp()) for s in h['time']]
        ks = [k for k in h if k.startswith('precipitation')]
        P, PF, PT = [], [], []
        for w in range(8):
            a, b = t0 + w * 3 * 3600, t0 + (w + 1) * 3 * 3600
            idx = [i for i, t in enumerate(T) if a <= t < b]
            S = {'eu': [0, 0, 0, 0], 'ec': [0, 0, 0, 0]}
            for k in ks:
                vals = [h[k][i] for i in idx if h[k][i] is not None]
                if not vals:
                    continue
                s = sum(vals)
                ck = k.replace('precipitation', 'cape')
                cp = max([0] + [h[ck][i] for i in idx if ck in h and h[ck][i] is not None])
                o = S['eu' if 'icon' in k else 'ec']
                o[0] += 1
                o[1] += s >= .5
                o[2] += s >= 3
                o[3] += cp >= 500 and s >= 1
            we = .75 if a - NOW.timestamp() < 48 * 3600 else .5  # stessi pesi dell'app
            def mix(i):
                fe = S['eu'][i] / S['eu'][0] if S['eu'][0] else None
                fc = S['ec'][i] / S['ec'][0] if S['ec'][0] else None
                v = fc if fe is None else fe if fc is None else we * fe + (1 - we) * fc
                return None if v is None else round(v * 100)
            P.append(mix(1)); PF.append(mix(2)); PT.append(mix(3))
        out['p'][name], out['pf'][name], out['pt'][name] = P, PF, PT
        hd = d['hourly']
        st = dt.datetime.fromtimestamp(t0, dt.timezone.utc).strftime('%Y-%m-%dT%H:00')
        if st in hd['time']:
            i0 = hd['time'].index(st)
            out['i2'][name] = [None if v is None else round(v, 1) for v in hd['precipitation'][i0:i0 + 24]]
    try:
        al = json.load(open(os.path.join(OUT, 'allerte.json')))
        out['allerte'] = {'id': al.get('id'), **{g: [[z.get('zona'), z.get('liv'), z.get('temporali'), z.get('idrogeologico')]
                                                    for z in (al.get(g) or {}).get('zone', [])] for g in ('oggi', 'domani')}}
    except Exception:
        pass
    append_jsonl(os.path.join(ARC, f"previsioni_{out['t'][:7]}.jsonl"), [out])
    print('previsioni salvate, zona centro:', out['p'].get('centro'), file=sys.stderr)


# ---------------------------------------------------------------- 3. TOTALI GIORNALIERI
def giornaliera():
    path = os.path.join(ARC, 'pioggia_giornaliera.json')
    try:
        G = json.load(open(path))
    except Exception:
        G = {}
    oggi = NOW.astimezone(ROME).date()
    giorni = [(oggi - dt.timedelta(days=k)).isoformat() for k in (1, 2, 3)]
    # a) stima dalle letture salvate nell'archivio delle osservazioni (pioggia cumulata dalla mezzanotte)
    best = {}
    for mese in sorted({g[:7] for g in giorni}):
        for l in last_lines(os.path.join(ARC, f'{mese}.jsonl'), 3000):
            try:
                rec = json.loads(l)
            except Exception:
                continue
            for grp in ('mnw', 'pluvio'):
                for code, v in (rec.get(grp) or {}).items():
                    if v.get('rain') is None or not v.get('t'):
                        continue
                    try:
                        s = str(v['t']).replace('Z', '+00:00').replace(' ', 'T')
                        t = dt.datetime.fromisoformat(s)
                        t = t.replace(tzinfo=dt.timezone.utc) if t.tzinfo is None else t
                    except Exception:
                        continue
                    day = t.astimezone(ROME).date().isoformat()
                    if day in giorni:
                        b = best.setdefault((day, code), [0, 0, None])
                        b[0] = max(b[0], v['rain']); b[1] += 1
                        b[2] = max(b[2] or '', t.astimezone(ROME).strftime('%H:%M'))
    # "No results found" di solito vuol dire che il dato del giorno non è ancora pronto: non è un errore definitivo
    for day, row in G.items():
        if not day.startswith('_') and isinstance(row, dict):
            for code in [c for c, e in row.items() if isinstance(e, dict) and e.get('f') == 'errore' and 'No results' in str(e.get('msg'))]:
                del row[code]
    for (day, code), (mm, n, ultima) in best.items():
        e = G.setdefault(day, {}).get(code)
        if not e or e.get('f') not in ('mnw', 'errore', 'nd'):
            G[day][code] = {'mm': round(mm, 1), 'f': 'letture', 'n': n, 'ultima': ultima}
    # b) dato giornaliero ufficiale MeteoNetwork per ieri (funziona col token standard): 3 stazioni per giro finché non ci sono tutte
    tok = os.environ.get('MNW_TOKEN', '').strip()
    ieri = giorni[0]
    manca = [c for c in GAUGES if (G.get(ieri, {}).get(c) or {}).get('f') not in ('mnw', 'errore', 'nd')]
    # la terza richiesta del giro è libera solo se osserva.py non l'ha usata per un pluviometro
    try:
        chiamate = int(json.load(open(os.path.join(OUT, 'obs.json'))).get('mnw_calls', 0))
    except Exception:
        chiamate = 0
    if chiamate >= 3:
        manca = []
    # dato non ancora pronto: si riprova fino alle 14 del giorno dopo, poi si segna come non disponibile (nd)
    scade = dt.datetime.combine(dt.date.fromisoformat(ieri) + dt.timedelta(days=1), dt.time(14), ROME) < NOW
    tent = G.setdefault('_tentativi', {})
    if tok and manca and tent.get(ieri, 0) < 30 and NOW.astimezone(ROME).hour >= 1:
        tent[ieri] = tent.get(ieri, 0) + 1
        time.sleep(65)  # MeteoNetwork accetta circa una richiesta al minuto
        dopo = tent.get('_dopo', [])
        manca.sort(key=lambda c: (c in dopo, not c.startswith('scl')))
        if manca and manca[0] in dopo:
            tent['_dopo'] = []
        for i, code in enumerate(manca[:1]):  # una sola per giro (limite MeteoNetwork), le altre ai giri dopo
            if i:
                time.sleep(65)
            try:
                d = get(f'https://api.meteonetwork.it/v3/data-daily/{code}?observation_date={ieri}',
                        headers={'Authorization': f'Bearer {tok}', 'Accept': 'application/json'}, tries=1)
                d = d[0] if isinstance(d, list) and d else d
                d = d.get('data', d) if isinstance(d, dict) else d
                d = d[0] if isinstance(d, list) and d else d
                if isinstance(d, dict) and d.get('error'):
                    msg = str(d.get('message') or d.get('error'))[:150]
                    print('data-daily', code, 'risposta:', msg, file=sys.stderr)
                    if 'No results' in msg:
                        if scade:
                            G.setdefault(ieri, {})[code] = {'mm': None, 'f': 'nd', 'msg': 'dato giornaliero non disponibile'}
                        else:
                            # non pronto: la prossima volta si prova prima un'altra stazione
                            tent.setdefault('_dopo', []).append(code) if code not in tent.get('_dopo', []) else None
                    else:  # stazione non fornita col nostro token
                        G.setdefault(ieri, {})[code] = {'mm': None, 'f': 'errore', 'msg': msg}
                    continue
                v = next((d[k] for k in ('rain', 'daily_rain', 'rain_daily', 'rain_total', 'precipitation')
                          if isinstance(d, dict) and d.get(k) not in (None, '')), None)
                if v is not None:
                    G.setdefault(ieri, {})[code] = {'mm': round(float(v), 1), 'f': 'mnw'}
            except Exception as e:
                print('data-daily', code, str(e)[:150], file=sys.stderr)
                if '401' in str(e) or '403' in str(e):
                    tent[ieri] = 9  # il token standard non lo consente: inutile riprovare oggi
                    break
                if '429' in str(e):
                    break  # troppe richieste: si riprova al giro dopo
    for k in list(tent):
        if not k.startswith('_') and k < giorni[-1]:
            del tent[k]
    G['_info'] = {'unita': 'mm nel giorno (ora italiana)', 'f': "mnw = dato giornaliero MeteoNetwork; letture = massimo della "
                  "pioggia cumulata letta durante il giorno (può mancare la pioggia caduta dopo l'ultima lettura)",
                  'stazioni': {k: v[0] for k, v in GAUGES.items()}}
    json.dump(dict(sorted(G.items())), open(path, 'w'), ensure_ascii=False, indent=0)
    print('giornaliera', {d: G.get(d) for d in giorni[:1]}, file=sys.stderr)


for fn in (radar, previsioni, giornaliera):
    try:
        fn()
    except Exception as e:
        print(fn.__name__, 'non aggiornato:', e, file=sys.stderr)
