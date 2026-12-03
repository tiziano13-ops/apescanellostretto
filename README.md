# A pesca nello Stretto

Web app di meteo marino per pesca e pesca in apnea nello Stretto di Messina e sulle coste della provincia: vento (ICON-2I + ECMWF), onde, rema stimata punto per punto, stanche, maree, luna, fondali.

Sito: https://tiziano13-ops.github.io/apescanellostretto/

Previsioni indicative: non sostituiscono le fonti ufficiali per la navigazione.

## Fonti dei dati
- Fondali dettagliati: progetto MaGIC – Dipartimento della Protezione Civile / CNR-IGAG, licenza CC BY 4.0 (https://github.com/pcm-dpc/MaGIC). Elaborati con `tools/build_fondali.py`.
- Fondali fuori area: EMODnet Bathymetry.
- Meteo: ItaliaMeteo ICON-2I ed ECMWF tramite Open-Meteo. Mare: Open-Meteo Marine, Copernicus Marine.
