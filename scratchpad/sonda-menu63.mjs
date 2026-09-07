// Perche' il blocco `.drilldown-section-obj > .btn-container.flex` del drilldown
// non rende sotto md: risale la catena degli antenati e stampa chi lo spegne.
import { chromium } from 'playwright-core';
import { trovaChromium } from '../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs';
import { spawn, execSync } from 'child_process';
const RADICE='kit_posteit_current', DEST='__m63.html';
execSync(`python3 tools/ssi_inline.py /pages/posteit/menu.shtml ${DEST}`);
const srv = spawn('python3',['-m','http.server','8098'],{cwd:RADICE,stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const br = await chromium.launch({ executablePath: trovaChromium() });
try {
  for (const w of [414,768,1024,1334]) {
    const pg = await br.newPage({ viewport:{width:w,height:1000} });
    await preparaPagina(pg); await pg.goto(`http://localhost:8098/${DEST}`,{waitUntil:'networkidle'});
    await attendiImmagini(pg);
    const v = await pg.evaluate(() => {
      const el = document.querySelector('.drilldown-section-obj .btn-container.flex');
      if (!el) return { errore: 'selettore non trovato' };
      const cat = [];
      let p = el;
      while (p && p.tagName !== 'BODY') {
        const cs = getComputedStyle(p), r = p.getBoundingClientRect();
        cat.push({ tag: p.tagName.toLowerCase(), cls: (p.className||'').toString().slice(0,52),
          display: cs.display, vis: cs.visibility, w: Math.round(r.width*100)/100, h: Math.round(r.height*100)/100 });
        p = p.parentElement;
      }
      return { catena: cat };
    });
    console.log('---', w);
    if (v.errore) { console.log(' ', v.errore); }
    else for (const n of v.catena) console.log(`  ${n.display.padEnd(12)} ${String(n.w).padStart(8)}x${String(n.h).padEnd(8)} ${n.tag}.${n.cls}`);
    await pg.close();
  }
} finally { await br.close(); srv.kill(); try{execSync(`rm -f ${RADICE}/${DEST}`);}catch{} }
