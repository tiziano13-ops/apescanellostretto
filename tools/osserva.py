"""Raccolta automatica delle osservazioni (gira su GitHub ogni 30 minuti).
Fonti pubbliche: METAR dell'aeroporto di Reggio Calabria (NOAA) e previsioni Open-Meteo (ICON-2I, ECMWF, ICON-EU).
Confronta modelli e misura e tiene un registro di 90 giorni (statistiche) e un archivio completo mese per mese (cartella archivio/): ne ricava l'affidabilità di ciascun modello nello Stretto."""
import json, math, re, sys, urllib.request, urllib.error, datetime as dt
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
LICR = (38.0712, 15.6516)
AXIS = 5  # asse dello Stretto all'altezza dell'aeroporto (gradi, verso nord)
MODELS = {'i2': 'italia_meteo_arpae_icon_2i', 'ec': 'ecmwf_ifs', 'eu': 'icon_eu'}

def get(url, tries=3):
    # i server pubblici ogni tanto non rispondono: riprovo un paio di volte prima di arrendermi
    import time
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'APescanelloStretto/1.0 (app pesca Stretto di Messina)'})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read().decode('utf-8', 'replace')
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(10 * (i + 1))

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

# --- stazioni MeteoNetwork (dati CC-BY 4.0, serve il token personale nel segreto MNW_TOKEN).
#     Col token STANDARD si legge una stazione per richiesta, e MeteoNetwork accetta circa una richiesta al minuto
#     (prove del 12/12/2026: alla quarta risponde "troppe richieste"). Quindi una richiesta ogni 65 secondi e al massimo 3 per giro.
#     Le prime due (Torre Faro, San Saba) le usa anche l'app; le altre sono pluviometri aggiunti per l'archivio della pioggia
#     (scelti sulla mappa MeteoNetwork: quelli con pioggia validata più vicini allo Stretto).
import os, time
MNW = {'scl036': 'Torre Faro', 'scl135': 'San Saba'}
#     (scl205 Messina SIAS non è utilizzabile: la sua licenza non permette la distribuzione dei dati)
PLUV = {'scl463': 'Messina San Michele', 'clb139': 'Catona', 'clb130': 'Reggio Calabria', 'clb145': 'Scilla Monte Scrisi'}
mnw, pluvio = {}, {}
tok = os.environ.get('MNW_TOKEN', '').strip()
def mnw_read(code, name):
    try:
        req = urllib.request.Request(f'https://api.meteonetwork.it/v3/data-realtime/{code}',
                                     headers={'Authorization': f'Bearer {tok}', 'Accept': 'application/json',
                                              'User-Agent': 'APescanelloStretto/1.0 (app pesca Stretto di Messina)'})
        with urllib.request.urlopen(req, timeout=30) as r:
            d = json.loads(r.read().decode('utf-8', 'replace'))
        d = d[0] if isinstance(d, list) and d else d
        d = d.get('data', d) if isinstance(d, dict) else d
        d = d[0] if isinstance(d, list) and d else d
        if isinstance(d, dict) and d.get('error'):
            return {'name': name, 'err': str(d.get('message') or d.get('error'))[:200]}
        pick = lambda *ks: next((d[k] for k in ks if isinstance(d, dict) and d.get(k) not in (None, '')), None)
        fl = lambda v, f=1: round(float(v) / f, 1) if v is not None else None
        wd, ws = pick('wind_direction_degree', 'wind_direction', 'wind_dir'), pick('wind_speed', 'wind_speed_kmh')
        gs = pick('wind_gust', 'wind_gust_kmh', 'gust')
        return {'name': name, 't': pick('observation_time_utc', 'observation_time_local', 'observation_time', 'date'),
                'wd': fl(wd), 'ws': fl(ws, 1.852), 'gust': fl(gs, 1.852),  # km/h -> nodi
                'ta': fl(pick('temperature', 'temp')), 'rain': fl(pick('daily_rain', 'rain_daily', 'rain')),
                'rr': fl(pick('rain_rate', 'rainrate')), 'p': fl(pick('smlp', 'pressure', 'pressure_msl')),
                'lat': pick('latitude'), 'lon': pick('longitude')}
    except urllib.error.HTTPError as e:
        hd = {k: v for k, v in e.headers.items() if 'rate' in k.lower() or 'retry' in k.lower()}
        return {'name': name, 'err': f'HTTP {e.code} {hd}'[:200], 'code': e.code}
    except Exception as e:
        return {'name': name, 'err': str(e)[:200]}
if tok:
    # prima le due stazioni dell'app, poi i pluviometri a turno (si riparte ogni volta da quello successivo):
    # al primo "troppe richieste" ci si ferma fino al giro dopo, senza insistere.
    try:
        rot = int(json.load(open(f'{OUT}/prev_obs.json')).get('pluvio_rot', 0))
    except Exception:
        rot = 0
    pk = list(PLUV)
    # MeteoNetwork col token standard accetta circa 3 richieste per giro (prove del 12/12: la quarta risponde sempre 429).
    # Quindi: le 2 stazioni dell'app + 1 pluviometro a turno. Se mancano i totali ufficiali di ieri lascio libera la terza
    # richiesta per archivio_pioggia.py (che ne usa una per giro).
    try:
        G = json.load(open(f'{OUT}/archivio/pioggia_giornaliera.json'))
        ieri = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=1)).date() - dt.timedelta(days=1)
        manca_ieri = any((G.get(ieri.isoformat(), {}).get(c) or {}).get('f') not in ('mnw', 'errore', 'nd') for c in list(MNW) + pk)
    except Exception:
        manca_ieri = False
    # nelle ore pari la terza richiesta va al totale giornaliero (se manca), nelle dispari sempre a un pluviometro
    manca_ieri = manca_ieri and (dt.datetime.now(dt.timezone.utc).hour + 1) % 2 == 0
    order = list(MNW) + ([] if manca_ieri else [pk[rot % len(pk)]])
    mnw_calls = 0
    for i, code in enumerate(order):
        if i:
            time.sleep(65)
        r = mnw_read(code, MNW.get(code) or PLUV[code])
        mnw_calls += 1
        (mnw if code in MNW else pluvio)[code] = r
        if r.get('code') == 429:
            print('MeteoNetwork: troppe richieste, mi fermo a', code, r['err'], file=sys.stderr)
            break
    provati = [c for c in pk if c in pluvio and pluvio[c].get('code') != 429]  # chi ha avuto "troppe richieste" ripassa per primo
    rot = (rot + len(provati)) % len(pk)
    # se una stazione non risponde (es. limite richieste) teniamo l'ultima lettura buona: l'app scarta comunque i dati vecchi
    try:
        prev = json.load(open(f'{OUT}/prev_obs.json')).get('mnw', {})
    except Exception:
        prev = {}
    for code, v in list(mnw.items()):
        if v.get('err') and prev.get(code, {}).get('ws') is not None:
            mnw[code] = dict(prev[code], err_last=v['err'])

# --- stazioni ISPRA della Rete Mareografica Nazionale (Messina e Reggio Calabria): ultimo rilevamento dal sito mareografico.it.
#     Dati CC-BY 4.0, DOI 10.83182/ispra-rmn. ISPRA ha acconsentito alla lettura automatica leggera (riservandosi di
#     interromperla se gravosa): 2 richieste per stazione ogni 30 minuti, come un normale visitatore della pagina.
import http.cookiejar, html as _html
ISPRA = {'ME': (13, 'Messina'), 'RC': (12, 'Reggio Calabria')}
ispra = {}
def _num(v):
    m = re.search(r'-?\d+(?:\.\d+)?', v or '')
    return float(m.group()) if m else None
# Autorizzato da ISPRA l'11/12/2026 alle condizioni: nessuna eccezione su WAF/firewall, solo le stazioni e la frequenza
# dichiarate (Messina e Reggio, ogni 30 minuti) con lo User-Agent identificativo, interruzione possibile senza preavviso.
# Per restare nella frequenza dichiarata si legge SOLO nei giri programmati (non in quelli lanciati a mano).
ISPRA_ON = os.environ.get('ISPRA_RUN') == '1'
try:
    _pi = json.load(open(f'{OUT}/prev_obs.json')).get('ispra', {})
except Exception:
    _pi = {}
if not ISPRA_ON:
    ispra = {k: v for k, v in _pi.items() if 'err' not in v}
for key, (sid, name) in (ISPRA.items() if ISPRA_ON else []):
    try:
        cj = http.cookiejar.CookieJar()
        op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
        op.addheaders = [('User-Agent', 'APescanelloStretto/1.0 (+https://tiziano13-ops.github.io/apescanellostretto/; dati ISPRA RMN CC-BY)')]
        op.open('https://www.mareografico.it/it/stazioni.html', timeout=30).read()
        sess = next(c for c in cj if c.name == 'PHPSESSID')
        cj.set_cookie(http.cookiejar.Cookie(0, 'MG' + sess.value, '][1][%d][0][][][][][][1][1' % sid, None, False, sess.domain,
                                            sess.domain_specified, sess.domain_initial_dot, '/', True, False, None, False, None, None, {}))
        page = op.open('https://www.mareografico.it/it/stazioni.html', timeout=30).read().decode('utf-8', 'replace')
        cap = re.search(r'<caption>([^<]+)</caption>', page)
        rows = {_html.unescape(a).strip(): _html.unescape(b).strip() for a, b in
                re.findall(r'last-data-label[^>]*>\s*([^<]+?)\s*</td>\s*<td[^>]*last-data-value[^>]*>\s*([^<]*?)\s*</td>', page)}
        selm = re.search(r'id=["\']St-(\d+)["\'][^>]*dMsel', page)
        if not cap or not rows or not selm or int(selm.group(1)) != sid:
            i0 = page.find('last-data')
            raise ValueError('pagina senza dati (cap=%s righe=%d sel=%s) %s' % (bool(cap), len(rows), selm.group(1) if selm else None, page[i0:i0 + 300] if i0 >= 0 else ''))
        t = dt.datetime.strptime(_html.unescape(cap.group(1)).replace('\xa0', ' ').strip(), '%d/%m/%Y %H:%M').replace(tzinfo=dt.timezone.utc)
        g = lambda k: _num(rows.get(k))
        ws = g('VELOCITÀ VENTO')
        ispra[key] = {'name': name, 't': t.isoformat(), 'lev': g('LIVELLO IDROMETRICO'), 'tw': g('TEMPERATURA ACQUA'),
                      'ta': g('TEMPERATURA ARIA'), 'p': g('PRESSIONE ATMOSFERICA'), 'wd': g('DIREZIONE VENTO'),
                      'ws': round(ws * 1.9438, 1) if ws is not None else None}  # m/s -> nodi
    except Exception as e:
        ispra[key] = {'name': name, 'err': str(e)[:600]}
    time.sleep(3)

json.dump(log, open(f'{OUT}/obs_log.json', 'w'), separators=(',', ':'))
# storico nostro delle misure ISPRA (una riga per stazione e orario, senza doppioni)
try:
    il = json.load(open(f'{OUT}/ispra_log.json'))
except Exception:
    il = []
seen = {(e['s'], e['t']) for e in il}
for k, v in ispra.items():
    if 'err' in v or (k, v['t']) in seen:
        continue
    il.append({'s': k, 't': v['t'], **{q: v[q] for q in ('lev', 'tw', 'ta', 'p', 'wd', 'ws') if v.get(q) is not None}})
json.dump(il, open(f'{OUT}/ispra_log.json', 'w'), separators=(',', ':'))
# --- ARCHIVIO di tutto (un file al mese, una riga ogni giro): misure di ogni stazione + cosa dicevano i modelli
#     nello stesso posto alla stessa ora. Serve a capire, con il tempo, dove e quando i modelli sbagliano nello Stretto
#     (per direzione del vento, ora del giorno, stagione) e a correggerli.
try:
    now = dt.datetime.now(dt.timezone.utc)
    slot = now.replace(minute=0 if now.minute < 30 else 30, second=0, microsecond=0)
    PTS = {'LICR': LICR, 'ME': (38.1958, 15.5638), 'RC': (38.1214, 15.6514)}
    for c, v in list(mnw.items()) + list(pluvio.items()):
        if v.get('lat') and v.get('lon') and 'err' not in v:
            PTS[c] = (float(v['lat']), float(v['lon']))
    names = list(PTS)
    qa = ('https://api.open-meteo.com/v1/forecast?latitude=' + ','.join(str(PTS[n][0]) for n in names) + '&longitude=' + ','.join(str(PTS[n][1]) for n in names) +
          '&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m,temperature_2m,pressure_msl,precipitation&models=italia_meteo_arpae_icon_2i,ecmwf_ifs'
          '&wind_speed_unit=kn&timezone=UTC&past_days=1&forecast_days=1')
    js = json.loads(get(qa))
    js = js if isinstance(js, list) else [js]
    hk = (slot + dt.timedelta(minutes=30 if slot.minute == 30 else 0)).strftime('%Y-%m-%dT%H:00')
    modp = {}
    for n, d in zip(names, js):
        h = d['hourly']
        if hk not in h['time']:
            continue
        i = h['time'].index(hk)
        modp[n] = {mk: [h.get(f'{var}_{mn}', [None] * (i + 1))[i] for var in ('wind_direction_10m', 'wind_speed_10m', 'wind_gusts_10m', 'temperature_2m', 'pressure_msl', 'precipitation')]
                   for mk, mn in (('i2', 'italia_meteo_arpae_icon_2i'), ('ec', 'ecmwf_ifs'))}
    rec = {'t': slot.isoformat(), 'metar': {k: metar.get(k) for k in ('t', 'wd', 'ws', 'gust', 'raw')},
           'mnw': {k: v for k, v in mnw.items() if 'err' not in v and 'err_last' not in v},
           'pluvio': {k: v for k, v in pluvio.items() if 'err' not in v}, 'ispra': {k: v for k, v in ispra.items() if 'err' not in v},
           'mod': modp, 'campi_mod': ['dir', 'vel_kn', 'raffica_kn', 'temp_aria', 'pressione', 'pioggia_mm']}
    os.makedirs(f'{OUT}/archivio', exist_ok=True)
    af = f'{OUT}/archivio/{slot:%Y-%m}.jsonl'
    old = open(af).read().splitlines() if os.path.exists(af) else []
    if not any(l.startswith('{"t": "%s"' % rec['t']) for l in old[-5:]):
        with open(af, 'a') as fh:
            fh.write(json.dumps(rec, ensure_ascii=False) + '\n')
except Exception as e:
    print('archivio non aggiornato:', e, file=sys.stderr)

json.dump({'upd': dt.datetime.now(dt.timezone.utc).isoformat(timespec='minutes'), 'metar': metar, 'mnw': mnw, 'pluvio': pluvio, 'pluvio_rot': rot if tok else 0, 'mnw_calls': mnw_calls if tok else 0, 'ispra': ispra, 'stats': stats},
          open(f'{OUT}/obs.json', 'w'), ensure_ascii=False, indent=1)
print(json.dumps({'metar': metar, 'mod': mod, 'stats': stats}, ensure_ascii=False))
