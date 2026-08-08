// Riduce dark-buttons.json a: (a) classi rese, (b) firma per stato e per banda,
// (c) partizione responsive. Nessun valore inventato: solo quello che il DOM dice.
import fs from 'fs';
import path from 'path';
// Il dump e' tagliato per larghezza (8 processi paralleli). Si RIFIUTA se ne manca una:
// un dump parziale e' JSON valido e risponde a tutto coi numeri di meta' misura.
const DIR = new URL('.', import.meta.url).pathname;
const ATTESE = [375, 414, 768, 900, 992, 1024, 1200, 1334];
const res = {}; let errori = [], controlli = [], mapping = null;
for (const w of ATTESE) {
  const f = path.join(DIR, `dark-buttons-${w}.json`);
  if (!fs.existsSync(f)) throw new Error('MANCA la parte ' + w + ' — dump incompleto, non analizzo');
  const d = JSON.parse(fs.readFileSync(f));
  if (!d.res[w]) throw new Error('la parte ' + w + ' non contiene la larghezza ' + w);
  res[w] = d.res[w]; errori = errori.concat(d.errori); controlli = controlli.concat(d.controlli); mapping = d.mapping;
}
const WIDTHS = Object.keys(res).map(Number).sort((a, b) => a - b);
const banda = w => (w < 768 ? 'xs' : w < 992 ? 'sm' : w < 1200 ? 'md' : 'lg');

console.log('ERRORI', errori.length, JSON.stringify(errori.slice(0, 10)));
const ctrlKo = controlli.filter(c => !c.cambiato);
console.log('CONTROLLO POSITIVO HOVER: ok', controlli.length - ctrlKo.length, 'ko', ctrlKo.length);
if (ctrlKo.length) console.log('  ', JSON.stringify(ctrlKo.slice(0, 5)));

// chiave d'identità di un bottone: pagina + indice
const chiavi = new Map();
for (const w of WIDTHS) for (const [f, rows] of Object.entries(res[w])) for (const r of rows) {
  const k = f + '#' + r.i;
  if (!chiavi.has(k)) chiavi.set(k, { f, pagina: mapping[f], cls: r.cls, tag: r.tag, txt: r.txt, dark: r.dark, catena: r.catena, disabled: r.disabled, per: {} });
  chiavi.get(k).per[w] = r;
}
console.log('\nBOTTONI DARK DISTINTI:', chiavi.size);

// classi normalizzate
const perClasse = new Map();
for (const [k, v] of chiavi) {
  const cl = v.cls.split(/\s+/).filter(x => x && x !== 'btn').sort().join(' ');
  if (!perClasse.has(cl)) perClasse.set(cl, []);
  perClasse.get(cl).push(k);
}
console.log('\n== CLASSI RESE DENTRO .mode-dark ==');
for (const [cl, ks] of [...perClasse].sort((a, b) => b[1].length - a[1].length)) {
  const pag = [...new Set(ks.map(k => chiavi.get(k).pagina))];
  console.log(`  .btn.${cl || '(nuda)'}  ×${ks.length}  su ${pag.length} pagine: ${pag.map(p => p.split('/').pop()).join(', ')}`);
}

const F = o => o && !o.err ? [o.bg, o.color, o.bc.split('|')[0], o.bw.split('|')[0], o.rad, o.pad, o.fs, o.lh, o.fw, o.td, o.h, o.svgFill, o.op].join(' ~ ') : 'ERR ' + (o && o.err);

console.log('\n== FIRMA PER CLASSE, STATO E BANDA ==');
console.log('   (bg ~ color ~ border-color ~ border-w ~ radius ~ padding ~ fs ~ lh ~ fw ~ text-dec ~ h ~ svgFill ~ opacity)');
for (const [cl, ks] of [...perClasse].sort((a, b) => b[1].length - a[1].length)) {
  console.log(`\n--- .btn.${cl || '(nuda)'}`);
  for (const stato of ['riposo', 'hover', 'active', 'focus']) {
    // raggruppa le larghezze per firma identica su TUTTI i bottoni di questa classe
    const perW = {};
    for (const w of WIDTHS) perW[w] = ks.map(k => F(chiavi.get(k).per[w] && chiavi.get(k).per[w][stato])).join(' || ');
    const gruppi = [];
    for (const w of WIDTHS) {
      const g = gruppi.find(g => g.firma === perW[w]);
      if (g) g.ws.push(w); else gruppi.push({ firma: perW[w], ws: [w] });
    }
    const part = gruppi.map(g => g.ws.map(banda).filter((v, i, a) => a.indexOf(v) === i).join('+') + '(' + g.ws.join(',') + ')').join(' | ');
    console.log(`  ${stato.padEnd(7)} partizione: ${gruppi.length === 1 ? 'NESSUNO SCATTO' : part}`);
    for (const g of gruppi) {
      const esempi = [...new Set(g.firma.split(' || '))];
      esempi.forEach(e => console.log(`      [${g.ws.join(',')}] ${e}`));
    }
  }
}
