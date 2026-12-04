"""Prova grafica automatica (solo per lo sviluppo): apre il sito pubblicato e fotografa alcune viste."""
import asyncio, os, sys
from playwright.async_api import async_playwright
U = 'https://tiziano13-ops.github.io/apescanellostretto/?debug'
VISTE = (os.environ.get('VISTE') or 'a|view=38.24,15.62,12.75&sel=0,-5').split()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 900, 'height': 820}, timezone_id='Europe/Rome', locale='it-IT')
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        for v in VISTE:
            n, q = v.split('|')
            await pg.goto(U + '&' + q, wait_until='load')
            await pg.wait_for_timeout(16000)
            await pg.screenshot(path=f'out/{n}.png')
        open('out/errori.txt', 'w').write('\n'.join(errs))
        await b.close()
asyncio.run(main())
