"""Allerte meteo ufficiali: Bollettino di criticità idrogeologica e idraulica della Protezione Civile (Dipartimento),
repository pubblico pcm-dpc/DPC-Bollettini-Criticita-Idrogeologica-Idraulica, licenza CC-BY 4.0.
Estrae le zone di allerta che comprendono Messina e la costa calabrese dello Stretto, per oggi e domani."""
import json, os, re, subprocess, sys, tempfile
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
REPO = 'https://github.com/pcm-dpc/DPC-Bollettini-Criticita-Idrogeologica-Idraulica'
COMUNI = {'Messina': 'Messina', 'Villa San Giovanni': 'Villa S. Giovanni', 'Scilla': 'Scilla', 'Reggio di Calabria': 'Reggio Calabria'}
def liv(t):
    t = (t or '').upper()
    return 3 if 'ROSSA' in t else 2 if 'ARANCIONE' in t else 1 if 'GIALLA' in t else 0
prev = {}
try:
    prev = json.load(open(os.path.join(OUT, 'prev_allerte.json')))
except Exception:
    pass
try:
    d = tempfile.mkdtemp()
    subprocess.run(['git', 'clone', '-q', '--depth', '1', '--filter=blob:none', '--no-checkout', REPO, d], check=True, timeout=240)
    names = subprocess.run(['git', '-C', d, 'ls-tree', '--name-only', 'HEAD', 'files/'], capture_output=True, text=True, check=True).stdout.split()
    idx = sorted(n for n in names if re.match(r'files/\d{8}_\d{4}\.json$', n))[-1]
    sid = idx[6:19]
    if prev.get('id') == sid:
        out = prev
    else:
        meta = json.loads(subprocess.run(['git', '-C', d, 'show', f'HEAD:{idx}'], capture_output=True, text=True, check=True).stdout)
        out = {'id': sid, 'nome': meta.get('name'), 'emesso': meta.get('date'), 'fonte': 'Dipartimento della Protezione Civile – Bollettino di criticità (CC-BY 4.0)'}
        for g in ('today', 'tomorrow'):
            gj = json.loads(subprocess.run(['git', '-C', d, 'show', f'HEAD:files/geojson/{sid}_{g}.json'], capture_output=True, text=True, check=True).stdout)
            zone = []
            for f in gj['features']:
                p = f['properties']
                cs = [COMUNI[c] for c in COMUNI if c in p.get('Comuni', [])]
                if not cs:
                    continue
                zone.append({'zona': p.get('Nome zona'), 'comuni': cs, 'liv': liv(p.get('Rappresentata nella mappa')),
                             'temporali': liv(p.get('Per rischio temporali')), 'idrogeologico': liv(p.get('Per rischio idrogeologico')),
                             'idraulico': liv(p.get('Per rischio idraulico')), 'testo': p.get('Rappresentata nella mappa')})
            desc = re.sub('<[^>]+>', ' ', (meta.get(g) or {}).get('html_descrition', '')).strip()
            out['oggi' if g == 'today' else 'domani'] = {'zone': zone, 'testo': re.sub(r'\s+', ' ', desc)}
    json.dump(out, open(os.path.join(OUT, 'allerte.json'), 'w'), ensure_ascii=False)
    print('allerte', sid, [(z['zona'], z['liv']) for z in out['oggi']['zone']], file=sys.stderr)
except Exception as e:
    print('errore allerte', e, file=sys.stderr)
    if prev:
        json.dump(prev, open(os.path.join(OUT, 'allerte.json'), 'w'), ensure_ascii=False)
finally:
    p = os.path.join(OUT, 'prev_allerte.json')
    if os.path.exists(p):
        os.remove(p)
