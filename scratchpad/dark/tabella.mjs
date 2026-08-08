// Tabella dei valori del kit su fondo scuro, per classe / stato / banda.
// Scarta gli esemplari NON RESI (h=0: hidden-xs & co.) e le letture di hover
// fallite (timeout = lo strumento non ha attivato nulla, non e' una prova).
import fs from 'fs';
import path from 'path';
const DIR = new URL('.', import.meta.url).pathname;
const ATTESE = [375, 414, 768, 900, 992, 1024, 1200, 1334];
const res = {}; let mapping = null; let controlli = [];
for (const w of ATTESE) {
  const f = path.join(DIR, `dark-buttons-${w}.json`);
  if (!fs.existsSync(f)) throw new Error('MANCA la parte ' + w);
  const d = JSON.parse(fs.readFileSync(f));
  if (!d.res[w]) throw new Error('parte ' + w + ' senza la larghezza');
  res[w] = d.res[w]; mapping = d.mapping; controlli = controlli.concat(d.controlli);
}
const banda = w => (w < 768 ? 'xs' : w < 992 ? 'sm' : w < 1200 ? 'md' : 'lg');
// pagine su cui il controllo positivo dell'hover ha funzionato: solo li' l'hover e' prova
const hoverOk = new Set(controlli.filter(c => c.cambiato).map(c => c.width + '|' + c.f));

const norm = cls => cls.split(/\s+/).filter(x => x && x !== 'btn').sort().join(' ');
const chiave = o => [o.bg, o.color, o.bc.split('|')[0], o.bw.split('|')[0], o.rad, o.pad, o.fs, o.lh, o.fw, o.td, o.h, o.svgFill || '—'].join(' | ');

const T = new Map();   // classe → stato → firma → Set(banda)
const RESI = new Map();
for (const w of ATTESE) for (const [f, rows] of Object.entries(res[w])) for (const r of rows) {
  const cl = norm(r.cls);
  if (!r.riposo || r.riposo.h === 0) continue;         // non reso a questa larghezza
  RESI.set(cl, (RESI.get(cl) || 0) + 1);
  for (const stato of ['riposo', 'hover', 'active', 'focus']) {
    const o = r[stato];
    if (!o || o.err) continue;
    if (stato === 'hover' && !hoverOk.has(w + '|' + f)) continue;   // hover non provato su questa pagina
    if (!T.has(cl)) T.set(cl, new Map());
    const S = T.get(cl);
    if (!S.has(stato)) S.set(stato, new Map());
    const k = chiave(o);
    if (!S.get(stato).has(k)) S.get(stato).set(k, new Set());
    S.get(stato).get(k).add(banda(w));
  }
}
console.log('legenda: bg | color | border-color | border-w | radius | padding | font-size | line-height | weight | text-decoration | height | svg-fill');
console.log('hover: misurato solo sulle pagine dove il controllo positivo ha attivato :hover (ui-elements-cards, ui-elements-form)\n');
const ordine = [...T.keys()].sort();
for (const cl of ordine) {
  console.log('\n### .btn' + (cl ? '.' + cl.replace(/ /g, '.') : '') + `   (esemplari resi: ${RESI.get(cl)})`);
  for (const stato of ['riposo', 'hover', 'active', 'focus']) {
    const S = T.get(cl).get(stato);
    if (!S) { console.log(`  ${stato.padEnd(7)} — non misurato`); continue; }
    for (const [k, bs] of [...S].sort((a, b) => a[0].localeCompare(b[0]))) {
      console.log(`  ${stato.padEnd(7)} [${[...bs].join(',')}]  ${k}`);
    }
  }
}
