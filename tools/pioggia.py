"""Griglia di pioggia prevista sullo Stretto (gira su GitHub ogni 2 ore).
Fonte: Open-Meteo, modello ICON-2I (ItaliaMeteo-ARPAE, 2 km) e, dove manca, ECMWF IFS.
Scrive pioggia.json: precipitazione oraria (decimi di mm) su una griglia di punti, ultimi 3 giorni + prossimi 4,
le ore con temporale e la quota di ogni punto (serve a capire quali sono colline/fiumare per l'avviso acqua torbida)."""
import json, sys, os, time, urllib.request, datetime as dt

OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
LA0, LA1, LO0, LO1, ST = 37.80, 38.60, 15.04, 16.24, 0.08
LAS = [round(LA0 + i * ST, 3) for i in range(int(round((LA1 - LA0) / ST)) + 1)]
LOS = [round(LO0 + i * ST, 3) for i in range(int(round((LO1 - LO0) / ST)) + 1)]
PTS = [(la, lo) for la in LAS for lo in LOS]

def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'APescanelloStretto/1.0 (app pesca Stretto di Messina)'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())

prev = os.path.join(OUT, 'prev_pioggia.json')
now = dt.datetime.now(dt.timezone.utc)
# ogni 2 ore basta (il modello si aggiorna ogni 3): altrimenti si ripubblica la griglia precedente
if now.hour % 2 == 1 and os.path.exists(prev) and 'force' not in sys.argv:
    os.replace(prev, os.path.join(OUT, 'pioggia.json')); sys.exit(0)

def fetch(model):
    u = ('https://api.open-meteo.com/v1/forecast?latitude=' + ','.join(str(p[0]) for p in PTS) +
         '&longitude=' + ','.join(str(p[1]) for p in PTS) +
         f'&hourly=precipitation,weather_code&models={model}&timezone=UTC&past_days=3&forecast_days=4&cell_selection=nearest')
    return get(u)

try:
    A = fetch('italia_meteo_arpae_icon_2i'); time.sleep(3)
    B = fetch('ecmwf_ifs')
except Exception as e:
    print('errore', e, file=sys.stderr)
    if os.path.exists(prev):
        os.replace(prev, os.path.join(OUT, 'pioggia.json'))
    sys.exit(0)

times = A[0]['hourly']['time']
t0 = int(dt.datetime.strptime(times[0], '%Y-%m-%dT%H:%M').replace(tzinfo=dt.timezone.utc).timestamp() * 1000)
NH, NP = len(times), len(PTS)
pr = [[0] * NP for _ in range(NH)]
tz = []
src = [[0] * NP for _ in range(NH)]
for k in range(NP):
    ha, hb = A[k]['hourly'], B[k]['hourly']
    for h in range(NH):
        v, c, s = ha['precipitation'][h], ha['weather_code'][h], 0
        if v is None and h < len(hb['precipitation']):
            v, c, s = hb['precipitation'][h], hb['weather_code'][h], 1
        pr[h][k] = int(round((v or 0) * 10))
        if c is not None and c >= 95:
            tz.append([h, k])
        src[h][k] = s
# ultima ora coperta da ICON-2I (oltre: ECMWF)
last_i2 = 0
for h in range(NH - 1, -1, -1):
    if all(A[k]['hourly']['precipitation'][h] is not None for k in range(0, NP, 7)):
        last_i2 = h; break
out = {'t0': t0, 'la': LAS, 'lo': LOS, 'el': [round(A[k].get('elevation') or 0) for k in range(NP)],
       'pr': pr, 'tz': tz, 'i2': last_i2, 'agg': now.strftime('%Y-%m-%dT%H:%MZ'),
       'fonte': 'Open-Meteo: ICON-2I (ItaliaMeteo-ARPAE), ECMWF IFS'}
json.dump(out, open(os.path.join(OUT, 'pioggia.json'), 'w'), separators=(',', ':'))
if os.path.exists(prev):
    os.remove(prev)
print('pioggia', NH, 'ore', NP, 'punti', round(os.path.getsize(os.path.join(OUT, 'pioggia.json')) / 1e3), 'kB', file=sys.stderr)
