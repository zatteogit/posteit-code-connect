// CENSIMENTO DELLE RAMPE ESPRESSE COME LETTERALI PER BANDA (passo 6 della pulizia).
//
// L'IDEA. Su una MAIN una rampa e' per forza una variabile per modo: un letterale
// li' e' costante. Sulle PAGINE no — ogni banda e' un frame a se', quindi quattro
// letterali diversi sullo stesso nodo SONO la rampa, e si leggono senza il kit.
// Il join che serviva (markup vs nodo) diventa un confronto interno al file.
//
// IL PREDICATO CHE DIVIDE IL LAVORO DAL RISCHIO. Per ogni candidato si risolve la
// variabile NEL CONTESTO di ogni banda (`resolveForConsumer`): se i quattro valori
// coincidono coi quattro letterali, legare e' un cambio di carrier PURO — zero
// pixel, e il cancello che non si muove e' la verifica. Se anche uno solo diverge,
// il nodo porta un valore che la rampa non ha: e' un difetto, e va misurato contro
// il kit prima di scrivere. Le due popolazioni non si mescolano.
//
// ATTENZIONE: il contenuto di un'ISTANZA appartiene alla sua main; si entra solo
// attraverso uno SLOT, dove il contenuto torna di pagina. Un censimento che scende
// dentro le istanze conta i letterali del main come se fossero di pagina.
//
// USO: incollare in `use_figma`, una PARTE per chiamata (PARTE 0..3).
const PARTE = 0, PARTI = 4;
figma.skipInvisibleInstanceChildren = false;
const CAMPI = ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'itemSpacing', 'counterAxisSpacing'];
const vars = await figma.variables.getLocalVariablesAsync();
const rampe = vars.filter(v => /^utility\/spacing\/[^/]+$/.test(v.name) && /-/.test(v.name.split('/')[2]));
const p = figma.root.children.find(x => x.name === 'Pagine di esempio');
await figma.setCurrentPageAsync(p);
const EM = String.fromCharCode(8212);
const RE = new RegExp('^(.*) ' + EM + ' (xs|sm|md|lg)$');
const frames = [];
(function w(n, d) {
  if (d > 6) return;
  const m = RE.exec(n.name || '');
  if (m) { frames.push({ slug: m[1], banda: m[2], n }); return; }
  for (const c of (n.children || [])) w(c, d + 1);
})(p, 0);
const slugs = [...new Set(frames.map(f => f.slug))].sort();
const miei = new Set(slugs.filter((_, i) => i % PARTI === PARTE));
const SEP = String.fromCharCode(1);
const BANDE = ['xs', 'sm', 'md', 'lg'];
const racc = {};
for (const f of frames) {
  if (!miei.has(f.slug)) continue;
  (function w(n, path, dentroIstanza) {
    const bv = n.boundVariables || {};
    // si registra SOLO il contenuto autorato di pagina: dentro la struttura
    // interna di un'istanza il letterale e' del main, non di questa banda.
    if (!dentroIstanza) for (const c of CAMPI) {
      if (bv[c]) continue;
      const v = n[c];
      if (typeof v !== 'number') continue;
      const k = f.slug + SEP + path + SEP + c;
      (racc[k] = racc[k] || {})[f.banda] = { v, id: n.id };
    }
    const figli = n.children || [];
    for (let i = 0; i < figli.length; i++) {
      const c = figli[i];
      const np = path + '/' + i + ':' + c.name;
      if (dentroIstanza) { if (c.type === 'SLOT') w(c, np, false); else w(c, np, true); continue; }
      w(c, np, c.type === 'INSTANCE');
    }
  })(f.n, '', false);
}
const cand = [];
for (const [k, per] of Object.entries(racc)) {
  if (BANDE.some(b => !per[b])) continue;
  const q = BANDE.map(b => per[b].v);
  if (q.every(x => x === q[0])) continue;
  const nodi = BANDE.map(b => figma.getNodeById(per[b].id));
  if (nodi.some(x => !x)) continue;
  for (const r of rampe) {
    let ris;
    try { ris = nodi.map(n => r.resolveForConsumer(n).value); } catch (e) { continue; }
    if (ris.some(x => typeof x !== 'number')) continue;
    if (!ris.every((x, i) => Math.abs(x - q[i]) < 0.01)) continue;
    const [slug, path, campo] = k.split(SEP);
    cand.push({ slug, path, campo, r: r.name.replace('utility/spacing/', ''), q, ids: BANDE.map(b => per[b].id) });
    break;
  }
}
const perRampa = {};
for (const c of cand) (perRampa[c.r] = perRampa[c.r] || []).push(c);
return {
  parte: PARTE, slugs: miei.size, chiavi: Object.keys(racc).length, cand: cand.length,
  perRampa: Object.entries(perRampa).sort((a, b) => b[1].length - a[1].length).map(([r, v]) => r + ':' + v.length).join(' '),
  righe: cand.map(c => [c.slug, c.r, c.campo, c.q.join(','), c.ids.join(',')].join('\t')).join('\n')
};
