"""Raccolta automatica delle osservazioni (gira su GitHub ogni 30 minuti).
Fonti pubbliche: METAR dell'aeroporto di Reggio Calabria (NOAA) e previsioni Open-Meteo (ICON-2I, ECMWF, ICON-EU).
Confronta modelli e misura e tiene un registro di 90 giorni: ne ricava l'affidabilità di ciascun modello nello Stretto."""
import json, math, re, sys, urllib.request, datetime as dt
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
LICR = (38.0712, 15.6516)
AXIS = 5  # asse dello Stretto all'altezza dell'aeroporto (gradi, verso nord)
MODELS = {'i2': 'italia_meteo_arpae_icon_2i', 'ec': 'ecmwf_ifs', 'eu': 'icon_eu'}

def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'MareStretto/1.0 (app pesca Stretto di Messina)'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8', 'replace')

def ang(a, b):
    return abs(((a - b + 540) % 360) - 180)

def canale(wd, ws, ax):
    a1, a2 = ang(wd, ax), ang(wd, (ax + 180) % 360)
    to = ax if a1 <= a2 else (ax + 180) % 360
    return to, ws * max(.25, math.cos(math.radians(min(a1, a2))))

# --- METAR
txt = get('https://tgftp.nws.noaa.gov/data/observations/metar/stations/LICR.TXT').strip().splitlines()
t_obs = dt.datetime.strptime(txt[0].strip(), '%Y/%m/%d %H:%M').replace(tzinfo=dt.timezone.utc)
raw = txt[1].strip()
m = re.search(r'\b(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?KT\b', raw)
metar = {'t': t_obs.isoformat(), 'raw': raw}
if m:
    metar['wd'] = None if m.group(1) == 'VRB' else int(m.group(1))
    metar['ws'] = int(m.group(2))
    metar['gust'] = int(m.group(3)) if m.group(3) else None

# --- modelli all'ora dell'osservazione
q = f"https://api.open-meteo.com/v1/forecast?latitude={LICR[0]}&longitude={LICR[1]}&hourly=wind_speed_10m,wind_direction_10m&models={','.join(MODELS.values())}&wind_speed_unit=kn&timezone=UTC&past_days=1&forecast_days=1"
om = json.loads(get(q))['hourly']
hh = t_obs.replace(minute=0)
if t_obs.minute >= 30:
    hh += dt.timedelta(hours=1)
key = hh.strftime('%Y-%m-%dT%H:00')
mod = {}
if key in om['time']:
    i = om['time'].index(key)
    for k, n in MODELS.items():
        d, s = om.get(f'wind_direction_10m_{n}', [None])[i], om.get(f'wind_speed_10m_{n}', [None])[i]
        if d is not None and s is not None:
            mod[k] = [d, s]
    if 'i2' in mod:
        mod['i2c'] = [round(v, 1) for v in canale(mod['i2'][0], mod['i2'][1], AXIS)]
    if 'ec' in mod:
        mod['ecc'] = [round(v, 1) for v in canale(mod['ec'][0], mod['ec'][1], AXIS)]

# --- registro
try:
    log = json.load(open(f'{OUT}/obs_log.json'))
except Exception:
    log = []
if metar.get('ws') is not None and mod and not any(e['t'] == metar['t'] for e in log):
    log.append({'t': metar['t'], 'o': [metar.get('wd'), metar['ws']], 'm': mod})
lim = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=90)).isoformat()
log = [e for e in log if e['t'] >= lim]

# --- statistiche: direzione solo con vento misurato di almeno 4 nodi e direzione definita
use = [e for e in log if e['o'][0] is not None and e['o'][1] >= 4]
stats = {'n': len(use), 'tot': len(log)}
for k in ['i2', 'i2c', 'ec', 'ecc', 'eu']:
    pts = [e for e in use if k in e['m']]
    allp = [e for e in log if k in e['m']]
    if not pts:
        continue
    errs = sorted(ang(e['m'][k][0], e['o'][0]) for e in pts)
    bias = sum(e['m'][k][1] - e['o'][1] for e in allp) / len(allp)
    rmse = math.sqrt(sum((e['m'][k][1] - e['o'][1]) ** 2 for e in allp) / len(allp))
    stats[k] = {'n': len(pts), 'dirMed': errs[len(errs) // 2], 'dir45': round(100 * sum(x <= 45 for x in errs) / len(errs)),
                'velBias': round(bias, 1), 'velRmse': round(rmse, 1)}

# --- stazioni MeteoNetwork (dati CC-BY 4.0, serve il token personale nel segreto MNW_TOKEN; max 1 richiesta al secondo)
import os, time
MNW = {'scl036': 'Torre Faro', 'scl135': 'San Saba', 'scl138': 'Messina'}
mnw = {}
tok = os.environ.get('MNW_TOKEN', '').strip()
if tok:
    for code, name in MNW.items():
        try:
            req = urllib.request.Request(f'https://api.meteonetwork.it/v3/data-realtime/{code}',
                                         headers={'Authorization': f'Bearer {tok}', 'Accept': 'application/json',
                                                  'User-Agent': 'MareStretto/1.0 (app pesca Stretto di Messina)'})
            with urllib.request.urlopen(req, timeout=30) as r:
                d = json.loads(r.read().decode('utf-8', 'replace'))
            d = d[0] if isinstance(d, list) and d else d
            d = d.get('data', d) if isinstance(d, dict) else d
            d = d[0] if isinstance(d, list) and d else d
            pick = lambda *ks: next((d[k] for k in ks if isinstance(d, dict) and d.get(k) not in (None, '')), None)
            wd, ws = pick('wind_direction_degree', 'wind_direction', 'wind_dir'), pick('wind_speed', 'wind_speed_kmh')
            gs = pick('wind_gust', 'wind_gust_kmh', 'gust')
            mnw[code] = {'name': name, 't': pick('observation_time_utc', 'observation_time_local', 'observation_time', 'date'),
                         'wd': float(wd) if wd is not None else None,
                         'ws': round(float(ws) / 1.852, 1) if ws is not None else None,  # km/h -> nodi
                         'gust': round(float(gs) / 1.852, 1) if gs is not None else None,
                         'lat': pick('latitude'), 'lon': pick('longitude')}
            if isinstance(d, dict) and d.get('error'):
                mnw[code] = {'name': name, 'err': str(d.get('message') or d.get('error'))[:200]}
        except Exception as e:
            mnw[code] = {'name': name, 'err': str(e)[:200]}
        time.sleep(2.5)
    # se una stazione non risponde (es. limite richieste) teniamo l'ultima lettura buona: l'app scarta comunque i dati vecchi
    try:
        prev = json.load(open(f'{OUT}/prev_obs.json')).get('mnw', {})
    except Exception:
        prev = {}
    for code, v in list(mnw.items()):
        if v.get('err') and prev.get(code, {}).get('ws') is not None:
            mnw[code] = dict(prev[code], err_last=v['err'])

json.dump(log, open(f'{OUT}/obs_log.json', 'w'), separators=(',', ':'))
json.dump({'upd': dt.datetime.now(dt.timezone.utc).isoformat(timespec='minutes'), 'metar': metar, 'mnw': mnw, 'stats': stats},
          open(f'{OUT}/obs.json', 'w'), ensure_ascii=False, indent=1)
print(json.dumps({'metar': metar, 'mod': mod, 'stats': stats}, ensure_ascii=False))
