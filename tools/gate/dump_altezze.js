// Lato Figma della base di misura del ciclo per schermata: legge l'altezza di
// OGNI frame di pagina su «Pages» (id 11039:77203) e la stampa come TSV grezzo.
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
//   1) incolla in `use_figma` (fileKey h5vaYJomRGgEPKXR1LsfYu) QUATTRO volte,
//      cambiando `PARTE` da 0 a 3 (il taglio e' interlacciato: v. sotto)
//   2) salva ogni `tsv` in `scratchpad/ciclo-schermate/grezzo/parti/p<PARTE>.txt`
//   3) python3 tools/gate/unisci_altezze.py   (si rifiuta se il taglio non torna)
//   4) python3 tools/gate/monta_altezze.py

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
// ⚠ L'EM DASH scritto letterale in una regex non sopravvive sempre al trasporto
// verso `use_figma`: si costruisce da `String.fromCharCode`, altrimenti la camminata
// risponde `frames: 0` senza fallire.
const RXFRAME = new RegExp('^(.*) ' + String.fromCharCode(8212) + ' (xs|sm|md|lg)$');
// ESCLUSIONE RIENTRATA (18/09). Dal 12/09 questa lista conteneva 22542:125040, il DUPLICATO
// delle quattro bande di `index · MyPoste (area clienti)` su `Pages / MyPoste / MyPoste —
// pagine`, in attesa che l'utente lo cancellasse dall'interfaccia (RESIDUI §87). L'utente lo
// ha risolto cancellando l'ORIGINALE (14272:107473, che oggi non si risolve piu') e tenendo
// la copia: le quattro bande vive sono quindi 22542:125041/3/5/7, cioe' proprio il sottoalbero
// che questa lista scartava.
// ⚠ COSTO: il gate ha risposto `frameTotali: 200` e `n: 50` — cioe' si e' RIFIUTATO, che e' il
// verso giusto in cui sbagliare, ma per un'esclusione stantia e non per un difetto. *Una lista
// di esclusione scritta su un id e' una fotografia con una data: quando il problema che la
// giustificava viene risolto, non diventa inerte — diventa il difetto.* La guardia che l'ha
// detto non e' l'impronta (sarebbe stata «qualcosa si e' mosso») ma il TOTALE ATTESO.
// Le quattro altezze della copia combaciano con la base in repo alla quarta cifra
// (5411,6401 · 4598,6401 · 4280,6396 · 4304,6396) e le quattro impronte sono tornate identiche,
// quindi la copia E' l'originale: niente da ri-misurare, e la lista torna vuota.
const ESCLUSI = [];
let scartati = 0;
const righe = [];
const stantie = [];
const frames = [];
(function cammina(n) {
  if (ESCLUSI.indexOf(n.id) !== -1) { scartati++; return; }
  const m = RXFRAME.exec(n.name || '');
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
// ⚠ IL RICALCOLO VA FINO ALLE FOGLIE, E UN CAMPIONE NON BASTA (26/08). La
// versione precedente toccava `absoluteBoundingBox` sui primi TRE figli di
// ognuno dei primi 60 nodi: un campione. Su un albero solo in parte ricalcolato
// `absoluteBoundingBox` del frame somma sottoalberi freschi e sottoalberi
// stantii, e il numero che ne esce non e' ne' il vecchio ne' il nuovo — e'
// UN FOTOGRAMMA. Costo reale: dopo una scrittura su un `imageHash` (che non
// tocca il layout) il dump ha riportato SETTE bande mosse su TRE schermate
// chiuse — `brand` +249 a sm, `serv-online-spedizioni` +849 — con `ok: true`,
// `stantie: []` e `sbordi: []`. Rimisurate con la camminata COMPLETA, tutte e
// sette erano ferme al valore di prima. Nessuna guardia poteva vederlo: la
// coerenza fra `n.height` e l'abb e' cio' che il campione stesso rompe.
//
// La camminata completa (~1050 nodi per frame, ~210k in tutto) non sta in una
// sola `use_figma`: si spezza col TAGLIO INTERLACCIATO, e `unisci_altezze.py`
// si rifiuta se manca una parte o se il totale non torna.
const PARTE = 0, PARTI = 4;   // [quale, quante] — cambiare `PARTE` a ogni corsa
const miei = frames.filter((_, i) => i % PARTI === PARTE);
const troppoGrandi = [];
for (const f of miei) {
  const q = [f]; let d = 0;
  while (q.length && d < 20000) {
    const x = q.shift(); d++;
    void x.absoluteBoundingBox;
    if (x.children) for (const c of x.children) q.push(c);
  }
  if (q.length) troppoGrandi.push(f.name + ' (' + d + ' nodi visitati, ' + q.length + ' in coda)');
}
righe.length = 0;
for (const f of miei) {
  const m = RXFRAME.exec(f.name);
  const h = f.absoluteBoundingBox ? f.absoluteBoundingBox.height : f.height;
  righe.push(m[1] + '\t' + m[2] + '\t' + f.width + '\t' + (Math.round(h * 10000) / 10000));
}

// SCHERMATE TAGLIATE DI PROPOSITO (decisione dell'utente, 26/08). `menu` rende il
// drilldown, che nel kit copre dal fondo dell'header al fondo del VIEWPORT: sotto,
// la pagina resta scoperta. La scelta e' stata tagliare il frame al viewport
// (`primaryAxisSizingMode: FIXED` + `clipsContent`). La guardia sullo sbordamento
// deve saperlo, altrimenti riporta `ok: false` per sempre — e il 26/08 il taglio e'
// stato scambiato per il difetto «frame di pagina FIXED» del 19/08 e disfatto.
const TAGLIATE = /^menu(-detail)? · /;

const sbordi = [];
for (const f of miei) {
  if (TAGLIATE.test(f.name)) continue;
  // ⚠ Dal 27/09 le bande xs portano le barre di Safari in testa e in coda (RESIDUI §124): il contenuto non e' piu'
  // il primo figlio, e' la SOMMA dei figli in flusso.
  const inFlusso = (f.children || []).filter(c => c.layoutPositioning !== 'ABSOLUTE' && c.absoluteBoundingBox);
  const fig = inFlusso.length ? inFlusso.reduce((s, c) => s + c.absoluteBoundingBox.height, 0) : null;
  const h = f.absoluteBoundingBox ? f.absoluteBoundingBox.height : f.height;
  if (fig !== null && Math.abs(fig - h) > 0.01)
    sbordi.push(f.name + ' Δ=' + (Math.round((fig - h) * 100) / 100) + ' (' + f.primaryAxisSizingMode + ')');
}

// La guardia sulla COPERTURA (quattro bande per schermata) e quella sui DUPLICATI
// non stanno piu' qui: col taglio interlacciato le bande di una stessa schermata
// finiscono in parti diverse, quindi l'unico posto dove sono verificabili e' il
// TSV ricucito — le fa `unisci_altezze.py`, che si rifiuta se non tornano.

// guardia sul TOTALE ATTESO. `monche` non basta: una schermata che sparisce
// per intero non e' monca, e' assente — il 14/08 il dump ha perso `menu` (4
// righe su 200) con `monche` vuoto, cioe' senza che niente lo dicesse. Il
// numero atteso: 200 da quando `menu` e' rientrata nella page (20/08). Era 196
// mentre stava fuori — e la deroga aveva gia' pagato il suo prezzo, perche' una
// schermata che sparisce per intero non e' «monca», e' assente, e senza questo
// totale il dump la perde in silenzio.
// 200 da quando `banner` e' stata TOLTA dalle pagine di esempio (decisione
// dell'utente, 03/09): non dava valore aggiunto come esempio, perche' e' un
// SOTTOINSIEME PROPRIO di `home` — misurato su tutti e due i lati: nel kit 8
// include, tutti gia' in `home` (che ne ha 33), zero esclusivi; in Figma 33 main
// contro i 65 di `home`, con l'insieme «solo in banner» VUOTO. Il ciclo passa da
// 50 schermate a 49, e il totale cala di 3533 = 1008+793+866+866.
// 200 con `menu-detail` (il drilldown al LIVELLO 2), entrata nella page il 02/09:
// 49 schermate del kit senza `banner`, piu' `menu` e `menu-detail`.
// 204 da quando `ui-elements-form · UI Forms Elements` e' entrata nella page
// (05/09, decisione dell'utente del 04/09): e' l'unica delle 50 schermate a non
// venire dal gruppo «Pagine esemplificative» di `index.shtml` ma da «Design
// language system», quindi sta in una sezione sua — la partizione della page la
// decide il kit, e il kit la mette in un altro gruppo. Il numero cambia con la
// page, e questa riga e' l'unico posto che se ne accorge: il
// 14/08 il dump ha perso `menu` (4 righe su 200) con `monche` vuoto, cioe'
// senza che niente lo dicesse.
// ⚠ E il 06/09 la costante diceva ancora 200 mentre la page ne aveva 204: la
// guardia sul totale si RIFIUTA, che e' il verso giusto in cui sbagliare — ma
// va aggiornata quando la page cambia, altrimenti blocca ogni corsa.
// ⚠ I quattro frame nuovi sono nati con lo STESSO NOME dei vecchi, e il nome e'
// la chiave del ciclo: `unisci_altezze.py` si rifiutava sui duplicati e
// `classifica.py` avrebbe visto due righe `menu` indistinguibili. Rinominati con
// lo slug proprio (decisione dell'utente, 02/09).
const ATTESI = 204;
const somma = righe.reduce((s, r) => s + Number(r.split('\t')[3]), 0);

// ⚠ `monche` non vale sulla PARTE: il taglio interlacciato spezza le bande di una
// stessa schermata fra parti diverse. La copertura la verifica `unisci_altezze.py`
// sul TSV ricucito, che e' anche il posto dove il totale ha senso.
// IMPRONTA DELLA PARTE. La somma non basta: due errori di segno opposto dentro
// la stessa parte la lasciano identica (successo il 03/09 con `landing` +24,
// `premium` +24 e `bacheca-messaggio` -48 tutti in `p1`). L'impronta e' FNV-1a a
// 32 bit calcolata con `Math.imul`, che e' esatta e quindi CONFRONTABILE con la
// stessa funzione in Python — a differenza di `h * 0x01000193`, che sfonda i 2^53
// del double e perde precisione. Con l'impronta il gate si legge in un numero
// senza dover ricucire il TSV a mano.
const impronta = (() => { let h = 0x811c9dc5;
  const s = righe.slice().sort().join('\n');
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h; })();

return { parte: PARTE, parti: PARTI, n: righe.length, attesi: ATTESI, impronta,
         sottoalberiScartati: scartati, esclusi: ESCLUSI,
         attesiParte: ATTESI / PARTI,
         ok: righe.length === ATTESI / PARTI && sbordi.length === 0 && troppoGrandi.length === 0,
         frameTotali: frames.length, stantie: stantie.filter(x => miei.some(f => f.name === x)),
         sbordi, troppoGrandi,
         sommaParte: Math.round(somma * 10000) / 10000, tsv: righe.join('\n') };
