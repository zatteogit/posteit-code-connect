// Lato Figma della base di misura del ciclo per schermata: legge l'altezza di
// OGNI frame di pagina su «Pagine di esempio» e la stampa come TSV grezzo.
//
// PERCHE' ESISTE. `scratchpad/ciclo-schermate/figma-altezze.json` era stato
// compilato senza uno strumento, e il 13/08 era stale su quattro pagine (a01,
// a06, b01, gamma) senza che niente lo dicesse: un JSON vecchio si apre,
// risponde a tutto, e classifica.py ci ordina sopra le schermate come se fosse
// fresco. Una base che non si rigenera non e' una base.
//
// I frame di pagina NON stanno tutti alla stessa profondita': Assistenza,
// Cerca, Scheda prodotto... li tengono a 3 livelli (sezione > Container >
// frame), Form e MyPoste a 4 (sezione > Container > gruppo > frame). Per
// questo la ricerca e' per NOME e non per profondita': vale il frame il cui
// nome finisce con ' — <banda>'.
//
// USO
//   1) incolla in `use_figma` (fileKey h5vaYJomRGgEPKXR1LsfYu)
//   2) salva il TSV in `scratchpad/ciclo-schermate/grezzo/figma.tsv`
//   3) python3 tools/gate/monta_altezze.py

// ⚠ E `absoluteBoundingBox` SUL FRAME DI PAGINA NON BASTA (trovato il 21/08 su
// `myposte-index`). Forza il ricalcolo del nodo che interroghi, non di un
// discendente la cui scatola e' stantia: il padre allora somma un numero vecchio
// senza fallire — la pagina e' uscita 4202,28 con dentro 163,64 di contenuto, e la
// lettura successiva, che era scesa nell'albero, ha detto 4136,64. Rimedio: prima
// di leggere il frame si SCENDE (bastano un po' di livelli e i primi figli), che e'
// cio' che chiede il layout dei discendenti. Il totale resta la guardia che lo
// verifica.

const page = await figma.getNodeByIdAsync('11039:77203');
await figma.setCurrentPageAsync(page);

const BANDE = ['xs', 'sm', 'md', 'lg'];
const righe = [];
const stantie = [];
const frames = [];
(function cammina(n) {
  const m = /^(.*) — (xs|sm|md|lg)$/.exec(n.name || '');
  if (m && n.width && n.height) {
    // `n.height` puo' essere STANTIO: dopo una scrittura su una main condivisa
    // Figma non ricalcola le scatole degli antenati finche' qualcuno non chiede
    // il layout, e questa camminata si ferma al frame di pagina senza mai
    // scendere. Il 13/08 il dump ha riportato SETTE pagine ferme che erano
    // cresciute di 12 ciascuna. `absoluteBoundingBox` forza il ricalcolo, e
    // un dump vecchio e' TSV valido: si apre, risponde a tutto, coi numeri di
    // ieri. Si legge l'abb, e si dichiara quante righe erano stantie.
    const h = n.absoluteBoundingBox ? n.absoluteBoundingBox.height : n.height;
    if (Math.abs(h - n.height) > 0.001) stantie.push(m[1] + ' — ' + m[2]);
    righe.push(m[1] + '\t' + m[2] + '\t' + n.width + '\t' + (Math.round(h * 10000) / 10000));
    frames.push(n);
    return; // un frame di pagina non ne contiene un altro
  }
  if (n.children) for (const c of n.children) cammina(c);
})(page);

// GUARDIA SULLO SBORDAMENTO (aggiunta il 19/08). Un frame di pagina con
// `primaryAxisSizingMode: 'FIXED'` NON segue il proprio contenuto: dichiara
// un'altezza e se la tiene mentre dentro cresce qualunque cosa. Ventiquattro
// frame su 196 — tutta la sezione MyPoste — stavano cosi', e due schermate ci
// sbordavano dentro: `bacheca`, DICHIARATA CHIUSA A SIGMA 0, era in realta' 32
// piu' alta del suo box a tutte e quattro le bande, e `carte` fino a 797. La
// misura non era imprecisa: misurava la scatola invece del contenuto, cioe'
// esattamente il difetto gia' pagato sul blocco 2 di `landing`. Il rilevatore
// e' la differenza fra il frame e il suo unico figlio, e costa una riga.
// il giro che scioglie la geometria stantia: si tocca l'abb dei discendenti prima
// di leggere quello del frame (v. la nota in testa)
for (const f of frames) {
  const q = [f]; let d = 0;
  while (q.length && d < 400) {
    const x = q.shift(); d++;
    void x.absoluteBoundingBox;
    if (x.children && x.children.length && d < 60) for (const c of x.children.slice(0, 3)) q.push(c);
  }
}
righe.length = 0;
for (const f of frames) {
  const m = /^(.*) — (xs|sm|md|lg)$/.exec(f.name);
  const h = f.absoluteBoundingBox ? f.absoluteBoundingBox.height : f.height;
  righe.push(m[1] + '\t' + m[2] + '\t' + f.width + '\t' + (Math.round(h * 10000) / 10000));
}

// SCHERMATE TAGLIATE DI PROPOSITO (decisione dell'utente, 26/08). `menu` rende il
// drilldown, che nel kit copre dal fondo della testata al fondo del VIEWPORT: sotto,
// la pagina resta scoperta. La scelta e' stata tagliare il frame al viewport
// (`primaryAxisSizingMode: FIXED` + `clipsContent`). La guardia sullo sbordamento
// deve saperlo, altrimenti riporta `ok: false` per sempre — e il 26/08 il taglio e'
// stato scambiato per il difetto «frame di pagina FIXED» del 19/08 e disfatto.
const TAGLIATE = /^menu · /;

const sbordi = [];
for (const f of frames) {
  if (TAGLIATE.test(f.name)) continue;
  const fig = (f.children && f.children[0] && f.children[0].absoluteBoundingBox)
    ? f.children[0].absoluteBoundingBox.height : null;
  const h = f.absoluteBoundingBox ? f.absoluteBoundingBox.height : f.height;
  if (fig !== null && Math.abs(fig - h) > 0.01)
    sbordi.push(f.name + ' Δ=' + (Math.round((fig - h) * 100) / 100) + ' (' + f.primaryAxisSizingMode + ')');
}

// guardia: ogni pagina deve avere tutte e quattro le bande, altrimenti la
// ricorsione ha saltato un ramo e il TSV mente per omissione.
const per = {};
for (const r of righe) { const [p, b] = r.split('\t'); (per[p] = per[p] || []).push(b); }
const monche = Object.entries(per).filter(([, b]) => b.length !== 4);

// guardia sul TOTALE ATTESO. `monche` non basta: una schermata che sparisce
// per intero non e' monca, e' assente — il 14/08 il dump ha perso `menu` (4
// righe su 200) con `monche` vuoto, cioe' senza che niente lo dicesse. Il
// numero atteso: 200 da quando `menu` e' rientrata nella page (20/08). Era 196
// mentre stava fuori — e la deroga aveva gia' pagato il suo prezzo, perche' una
// schermata che sparisce per intero non e' «monca», e' assente, e senza questo
// totale il dump la perde in silenzio.
const ATTESI = 200;
const somma = righe.reduce((s, r) => s + Number(r.split('\t')[3]), 0);

return { n: righe.length, attesi: ATTESI, ok: righe.length === ATTESI && sbordi.length === 0,
         pagine: Object.keys(per).length, monche, stantie, sbordi,
         somma: Math.round(somma * 10000) / 10000, tsv: righe.join('\n') };
