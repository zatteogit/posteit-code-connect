// Sonda delle 9 pagine alle bande xs/sm/md (414 · 768 · 1024).
// Regole pagate a caro prezzo, applicate qui:
//  - il footer sta sotto la piega e porta <img loading="lazy">: si porta in viewport,
//    si aspetta il caricamento e SI FALLISCE se una #footer img non e' complete;
//  - scrollIntoView scorre OGNI antenato scrollabile: prima di misurare si azzera
//    scrollTop/scrollLeft di ogni nodo, non solo del window;
//  - niente catch silenziosi: un errore deve uscire.
import { chromium } from 'playwright-core';

const NICKS = ['pag', 'spe', 'hubi', 'hubs', 'app', 'land', 'prem', 'pid', 'mico'];
const W = Number(process.argv[2] || 414);
const SHOT = process.argv[3] === 'shot';

const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const out = {};
const errori = [];

for (const nick of NICKS) {
  const ctx = await b.newContext({ viewport: { width: W, height: 1000 } });
  const p = await ctx.newPage();
  const resp = await p.goto(`http://localhost:8077/__r_${nick}.html`, { waitUntil: 'networkidle' });
  if (!resp || resp.status() !== 200) throw new Error(`${nick}: HTTP ${resp && resp.status()}`);
  await p.waitForTimeout(500);

  // porta il footer in viewport e attendi il lazy-load
  await p.evaluate(() => {
    const f = document.querySelector('#footer') || document.querySelector('footer');
    if (f) f.scrollIntoView({ block: 'end' });
  });
  await p.waitForTimeout(1200);
  await p.evaluate(async () => {
    const imgs = [...document.querySelectorAll('#footer img, footer img')];
    await Promise.all(imgs.map(i => i.complete ? null : new Promise(r => { i.onload = r; i.onerror = r; })));
  });
  await p.waitForTimeout(400);

  // azzera OGNI scroll, non solo il window
  await p.evaluate(() => {
    window.scrollTo(0, 0);
    document.querySelectorAll('*').forEach(n => { n.scrollTop = 0; n.scrollLeft = 0; });
  });
  await p.waitForTimeout(300);

  const misura = await p.evaluate(() => {
    const R = el => {
      const b = el.getBoundingClientRect(), cs = getComputedStyle(el);
      return {
        y: Math.round((b.y + window.scrollY) * 100) / 100,
        h: Math.round(b.height * 100) / 100,
        w: Math.round(b.width * 100) / 100,
        bg: cs.backgroundColor,
      };
    };
    const incompleti = [...document.querySelectorAll('#footer img, footer img')]
      .filter(i => !i.complete || i.naturalHeight === 0)
      .map(i => i.getAttribute('src'));
    const footer = document.querySelector('#footer') || document.querySelector('footer');
    const main = document.querySelector('main');
    // La testata NON si misura su <header>: la sua sticky-wrap e' `position: fixed`,
    // quindi il box di <header> vale 0 su quasi tutte le pagine. Lo spazio davvero
    // occupato e' la y di <main> a scroll azzerato — ed e' il numero che da' 108
    // dove la fedbar e' resa e 64/52 sulle landing.
    const header = { h: Math.round((main.getBoundingClientRect().y + window.scrollY) * 100) / 100 };
    const blocchi = [];
    let i = 0;
    for (const c of main.children) {
      blocchi.push({
        i, cls: c.className, id: c.id, pop: c.classList.contains('display-pop'), ...R(c),
      });
      i++;
    }
    return {
      incompleti,
      header,
      main: R(main),
      footer: footer ? R(footer) : null,
      blocchi,
      doc: Math.round(document.documentElement.scrollHeight * 100) / 100,
      body: Math.round(document.body.getBoundingClientRect().height * 100) / 100,
    };
  });

  if (misura.incompleti.length) errori.push(`${nick}@${W}: immagini footer non caricate: ${misura.incompleti.join(', ')}`);
  out[nick] = misura;
  if (SHOT) await p.screenshot({ path: `scratchpad/k9-${nick}-${W}.png`, fullPage: true });
  await ctx.close();
}
await b.close();

if (errori.length) {
  console.error(errori.join('\n'));
  process.exit(2);
}
console.log(JSON.stringify(out, null, 1));
