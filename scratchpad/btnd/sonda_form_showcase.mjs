// ui-elements-form.shtml: il fondo dei controlli, e l'inventario della pagina
// che l'utente ha chiesto di portare in Figma (RESIDUI §14-ter).
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';

const ROOT = new URL('../../', import.meta.url).pathname;
const KIT = join(ROOT, 'kit_posteit_current');
const temporanei = [];
const mime = { '.html':'text/html','.shtml':'text/html','.css':'text/css','.js':'text/javascript',
  '.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf' };
const srv = createServer((q,r)=>{ const f=join(KIT,decodeURIComponent(q.url.split('?')[0]));
  if(!existsSync(f)){r.writeHead(404);return r.end();}
  r.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream'}); r.end(readFileSync(f)); });
await new Promise(r=>srv.listen(0,r));
const PORTA = srv.address().port;
const br = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
let out = {};
try {
  const dest = join(KIT, '__uiform.html');
  execFileSync('python3', [join(ROOT,'tools/ssi_inline.py'), '/pages/ui-elements-form.shtml', dest], { cwd: ROOT });
  temporanei.push(dest);
  const ctx = await br.newContext({ viewport:{width:1334,height:1000}, deviceScaleFactor:1 });
  const pg = await ctx.newPage();
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/__uiform.html`, { waitUntil:'load' });
  await attendiImmagini(pg);
  out = await pg.evaluate(() => {
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const firma = els => { const m = new Map();
      for (const e of els) { const s = getComputedStyle(e);
        const k = `${s.backgroundColor} | b-bottom ${s.borderBottomWidth} ${s.borderBottomColor} | h ${Math.round(e.getBoundingClientRect().height)}`;
        m.set(k,(m.get(k)||0)+1); } return [...m].map(([k,v])=>`${v}x ${k}`); };
    const res = { fondo: {}, inventario: {}, altezzaDoc: 0, blocchiMain: 0, iconset: null };
    for (const [nome, sel] of [
      ['input', 'input.form-control'], ['select','select.form-control'],
      ['textarea','textarea.form-control'], ['otp','.input-group-otp .form-control'],
      ['disabled','.form-control:disabled'], ['searchbar','.form-searchbar .form-control']]) {
      const els = [...document.querySelectorAll(sel)].filter(vis);
      if (els.length) res.fondo[nome] = { n: els.length, firme: firma(els) };
    }
    // inventario: quante pillole e che include portano
    const pillole = [...document.querySelectorAll('.main-pills')].filter(vis);
    res.inventario.mainPills = pillole.length;
    res.inventario.titoli = pillole.map(p => (p.querySelector('h2,.h2')||{}).textContent?.trim().slice(0,60)).filter(Boolean);
    res.blocchiMain = document.querySelectorAll('main > .content').length;
    res.altezzaDoc = Math.max(...[...document.body.children].map(e => e.getBoundingClientRect().bottom));
    // l'Iconset in fondo: quale elemento e' e quanto e' alto
    const ico = [...document.querySelectorAll('h2,.h2,h3')].find(h => /iconset/i.test(h.textContent||''));
    if (ico) { const blocco = ico.closest('.content') || ico.closest('.main-pills');
      const r = blocco ? blocco.getBoundingClientRect() : ico.getBoundingClientRect();
      res.iconset = { testo: ico.textContent.trim().slice(0,40), tag: blocco ? blocco.className.slice(0,60) : '(nessun blocco)',
        top: Math.round(r.top + scrollY), h: Math.round(r.height) }; }
    return res;
  });
  await ctx.close();
} finally { await br.close(); srv.close(); for (const t of temporanei) try{unlinkSync(t);}catch{} }
console.log(JSON.stringify(out, null, 1));
