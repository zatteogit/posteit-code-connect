// FOTOGRAFIA DELLA GEOMETRIA, nodo per nodo — l'invariante per un cambio di
// motore di layout (la conversione all'auto-layout «CSS Flexbox» di Figma).
//
// PERCHE' LE 200 ALTEZZE NON BASTANO. E' la lezione piu' ripetuta di questo
// repo: *un contenitore congelato al totale giusto e' l'alibi perfetto*. Il
// blocco 2 di `landing`, la riga di `card-picture`, il footer di
// `milano-cortina` — tre volte una pagina ha misurato il numero del kit con
// ogni pezzo dentro sbagliato. Un cambio di motore rompe esattamente li':
// dentro, a totale invariato.
//
// COSA REGISTRA. Per ogni frame di pagina, la camminata COMPLETA dei
// discendenti (che forza anche il ricalcolo, v. dump_altezze.js) e, per ogni
// nodo, la scatola RELATIVA al frame arrotondata al centesimo. Di quella lista
// tiene tre cose:
//   n     quanti nodi         -> un nodo che sparisce o compare
//   sw/sh somma di w e di h   -> di quanto, e in che verso
//   hash  FNV-1a della lista  -> SE qualcosa si e' mosso, anche di 0,01
// Il conto e' compatto (200 righe) e il dettaglio si paga solo sui frame il cui
// hash e' cambiato: `--dettaglio=<nome frame>` li stampa nodo per nodo.
//
// PERCHE' RELATIVA AL FRAME. Se la page si riordina, le coordinate assolute
// cambiano tutte e la fotografia diventa inservibile. Il relativo isola il
// contenuto dal posto in cui sta.
//
// USO
//   1) incolla in `use_figma` (fileKey h5vaYJomRGgEPKXR1LsfYu) QUATTRO volte,
//      cambiando PARTE da 0 a 3
//   2) salva ogni `tsv` in scratchpad/ciclo-schermate/geometria/<prima|dopo>/p<PARTE>.txt
//      (cartella TRACCIATA: la fotografia e' l'undo, e `scratchpad/tmp/` e'
//      gitignored — un undo che muore col container non e' un undo)
//   3) python3 tools/gate/confronta_geometria.py prima dopo
//
// ⚠ Il taglio interlacciato e' obbligatorio: la camminata completa dei 200
// frame non sta in una sola chiamata (~210k nodi).
//
// ⚠ E LA FOTOGRAFIA NON VEDE CIO' CHE E' SPENTO.
// `figma.skipInvisibleInstanceChildren` vale **true per default in questo
// runtime** (non `false` come dice la documentazione), quindi un sottoalbero
// `visible: false` dentro un'istanza sparisce dal conteggio. Costo reale, 27/08:
// un `wrap` spento per sbaglio su `scheda-default — lg` ha fatto dire alla firma
// «quattro nodi in meno», cioe' CANCELLATI — una diagnosi diversa, che manda a
// cercare un'altra cosa. Se il confronto riporta un Δn negativo, il primo
// controllo e' rifare la camminata con `figma.skipInvisibleInstanceChildren =
// false`: se i nodi ricompaiono, non sono spariti, sono spenti.

const PARTE = 0, PARTI = 4, ATTESI = 200;
const DETTAGLIO = null;   // metti il nome di un frame per averne le righe

const page = await figma.getNodeByIdAsync('11039:77203');
await figma.setCurrentPageAsync(page);

const frames = [];
(function cammina(n) {
  const m = /^(.*) — (xs|sm|md|lg)$/.exec(n.name || '');
  if (m && n.width && n.height) { frames.push(n); return; }
  if (n.children) for (const c of n.children) cammina(c);
})(page);

const miei = frames.filter((_, i) => i % PARTI === PARTE);
const righe = [], dettaglio = [];
const troppoGrandi = [];

for (const f of miei) {
  const base = f.absoluteBoundingBox;
  const q = [f]; let d = 0, n = 0, sw = 0, sh = 0, h = 0x811c9dc5;
  const pezzi = [];
  while (q.length && d < 20000) {
    const x = q.shift(); d++;
    const b = x.absoluteBoundingBox;
    if (b) {
      const rx = Math.round((b.x - base.x) * 100) / 100;
      const ry = Math.round((b.y - base.y) * 100) / 100;
      const rw = Math.round(b.width * 100) / 100;
      const rh = Math.round(b.height * 100) / 100;
      n++; sw += rw; sh += rh;
      const s = x.id + '|' + rx + '|' + ry + '|' + rw + '|' + rh;
      for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
      if (DETTAGLIO && f.name === DETTAGLIO) pezzi.push(x.id + '\t' + x.name.slice(0, 60) + '\t' + rx + '\t' + ry + '\t' + rw + '\t' + rh);
    }
    if (x.children) for (const c of x.children) q.push(c);
  }
  if (q.length) troppoGrandi.push(f.name + ' (' + d + ' visitati, ' + q.length + ' in coda)');
  righe.push([f.name, n, Math.round(sw * 100) / 100, Math.round(sh * 100) / 100, (h >>> 0).toString(16)].join('\t'));
  if (pezzi.length) dettaglio.push(...pezzi);
}

return { parte: PARTE, parti: PARTI, n: righe.length, attesiParte: ATTESI / PARTI,
         ok: righe.length === ATTESI / PARTI && troppoGrandi.length === 0,
         frameTotali: frames.length, troppoGrandi,
         tsv: righe.join('\n'), dettaglio: dettaglio.length ? dettaglio.join('\n') : undefined };
