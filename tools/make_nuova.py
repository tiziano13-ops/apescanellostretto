"""Genera nuova.html (versione in prova) da index.html.
La versione attuale (index.html) non viene toccata: si rilancia questo script dopo ogni modifica a index.html."""
import pathlib,sys
R=pathlib.Path(__file__).resolve().parent.parent
s=(R/'index.html').read_text(encoding='utf-8')
css=(R/'tools/nuova/nuova.css').read_text(encoding='utf-8')
js=(R/'tools/nuova/nuova.js').read_text(encoding='utf-8')
def rep(a,b,cnt=1):
    global s
    if s.count(a)!=cnt: sys.exit(f'non trovato ({s.count(a)}): {a[:80]}')
    s=s.replace(a,b)
rep('<title>APescanelloStretto – meteo marino</title>','<title>APescanelloStretto – nuova versione (prova)</title>')
rep('</style>\n</head>',css+'</style>\n</head>')
rep('<h1>APescanelloStretto<small id="upd">Caricamento previsioni…</small></h1>',
 '<h1>APescanelloStretto<small id="upd">Caricamento previsioni…</small></h1>\n <div class="seg" role="group" aria-label="Sezione"><button type="button" data-m="mare" aria-pressed="true">Mare</button><button type="button" data-m="citta" aria-pressed="false">Città</button></div>\n <a id="oldv" href="./">Versione attuale</a>')
rep('<span id="tlab">Adesso</span></div>','<span id="tlab">Adesso</span><div id="tdays"></div></div>\n<div id="lay" aria-label="Cosa vedere sulla mappa"></div>\n<template id="nvT">Stai provando la <b>nuova versione</b>. <a href="./">Torna a quella attuale</a></template>')
rep("let h=`<div class=\"sub\" style=\"font-size:13px\">Adesso · ${adesso}</div>${nowSummary()}`;",
    "let h=`<div id=\"nv\">${$('nvT').innerHTML}</div><div class=\"sub\" style=\"font-size:13px;margin-top:8px\">Adesso · ${adesso}</div>${nowSummary()}`;")
rep('  sel?showSpot(sel):showList();\n }catch','  sel?showSpot(sel):(MODE===\'citta\'?cityShow():showList());\n }catch')
rep("\nrefresh();\n/* funzionamento senza rete","\n"+js+"\nrefresh();\n/* funzionamento senza rete")
rep("${RADF.length>1?' (ultima ora in movimento)':''}`:'Radar non disponibile ora');",
 "${RADF.length>1?` <button type=\"button\" class=\"rp\" onclick=\"radToggle()\">${window.radPlaying&&radPlaying()?'❚❚ ferma':'▶ guarda l\\'ultima ora'}</button>`:''}${SELT-Date.now()>15*60e3?'<br><i>Il radar mostra solo la pioggia già caduta: per l\\'ora scelta usa «Pioggia prevista»</i>':''}`:'Radar non disponibile ora');")
rep("autoPanPadding:[24,24],closeButton:false,","autoPanPadding:[24,24],autoPanPaddingTopLeft:innerWidth>=900?[240,80]:[16,200],autoPanPaddingBottomRight:innerWidth>=900?[24,110]:[60,140],closeButton:true,")
(R/'nuova.html').write_text(s,encoding='utf-8')
print('nuova.html scritto',len(s))
