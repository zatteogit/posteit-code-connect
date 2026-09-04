// Sonda kit-side per il ciclo «tre bande» delle sezioni Cerca / Assistenza / Login.
// Misura header, ogni `main > .content`, footer e totale alle quattro larghezze.
// ⚠ Il footer sta sotto la piega e porta <img loading="lazy">: la sonda lo porta in
// viewport, attende il load e FALLISCE se una `#footer img` non e' `complete`
// (CLAUDE.md, direttiva 08/08 — 25px persi per giorni su una misura del genere).
import { chromium } from 'playwright-core';
import fs from 'fs';

const EXE = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const BANDE = [['xs', 414], ['sm', 768], ['md', 1024], ['lg', 1200]];
const PAGINE = process.argv.slice(2);
if (!PAGINE.length) throw new Error('uso: sonda-bande-cal.mjs <nome> [<nome> ...]');

const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
const out = {};
const errori = [];

for (const nome of PAGINE) {
  out[nome] = {};
  for (const [banda, w] of BANDE) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    const pg = await ctx.newPage();
    const r = await pg.goto(`http://localhost:8077/__${nome}.html`, { waitUntil: 'networkidle' });
    if (!r || !r.ok()) throw new Error(`HTTP ${r && r.status()} su ${nome} @${w}`);
    await pg.waitForTimeout(500);

    // porta il footer in viewport e attendi le lazy
    await pg.evaluate(() => {
      const f = document.querySelector('footer');
      if (f) f.scrollIntoView({ block: 'end' });
    });
    await pg.waitForTimeout(1200);
    await pg.evaluate(async () => {
      const imgs = [...document.querySelectorAll('footer img')];
      await Promise.all(imgs.map(i => i.complete ? null : new Promise(res => {
        i.addEventListener('load', res, { once: true });
        i.addEventListener('error', res, { once: true });
        setTimeout(res, 3000);
      })));
    });
    // riazzera OGNI scroll (scrollIntoView scorre ogni antenato scrollabile)
    await pg.evaluate(() => {
      window.scrollTo(0, 0);
      document.querySelectorAll('*').forEach(e => { e.scrollLeft = 0; e.scrollTop = 0; });
    });
    await pg.waitForTimeout(250);

    const m = await pg.evaluate(() => {
      const rect = e => e ? +e.getBoundingClientRect().height.toFixed(2) : null;
      const wid = e => e ? +e.getBoundingClientRect().width.toFixed(2) : null;
      const imgs = [...document.querySelectorAll('footer img')];
      const nonCaricate = imgs.filter(i => !i.complete || i.naturalHeight === 0)
        .map(i => (i.getAttribute('src') || '').split('/').pop());
      const blocchi = [...document.querySelectorAll('main > .content')].map(c => ({
        id: c.id || '(senza id)',
        cls: (typeof c.className === 'string' ? c.className : ''),
        pop: (typeof c.className === 'string' ? c.className : '').split(/\s+/).includes('display-pop'),
        h: +c.getBoundingClientRect().height.toFixed(2)
      }));
      const header = document.querySelector('header');
      const footer = document.querySelector('footer');
      const main = document.querySelector('main');
      const cont = document.querySelector('main .container');
      // ⚠ `header` rende 0 su quasi tutte le pagine (il contenuto sta in uno
      // sticky-wrap fuori flusso): lo spazio VERO occupato in testa e' la
      // distanza fra il top del documento e il top di <main>.
      const spazioTesta = main ? +(main.getBoundingClientRect().top + window.scrollY).toFixed(2) : null;
      return {
        header: rect(header), spazioTesta, main: rect(main), footer: rect(footer),
        container: wid(cont),
        totale: +document.documentElement.scrollHeight.toFixed(2),
        blocchi, imgFooter: imgs.length, imgNonCaricate: nonCaricate
      };
    });
    if (m.imgFooter === 0) errori.push(`${nome}@${banda}: nessuna img nel footer — sonda sospetta`);
    if (m.imgNonCaricate.length) errori.push(`${nome}@${banda}: img footer non caricate: ${m.imgNonCaricate.join(',')}`);
    out[nome][banda] = m;
    await ctx.close();
  }
}
await b.close();
fs.writeFileSync('scratchpad/bande-cal-kit.json', JSON.stringify(out, null, 1));
if (errori.length) { errori.forEach(e => console.error('SONDA FALLITA: ' + e)); process.exit(2); }
console.log('ok — ' + PAGINE.length + ' pagine × 4 bande');
