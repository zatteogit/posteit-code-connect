// Il lato Figma della tavola «Le otto collection» di Foundations: stampa la riga
// di ogni collection con i numeri che la tavola dichiara.
//
// PERCHE' ESISTE. La tavola e' una TAVOLA DI TESTO, cioe' una cache senza sorgente:
// non c'e' nessun legame da cui rigenerarla, ed e' la classe di difetto che questo
// progetto ha gia' pagato due volte (le due righe stantie del blocco Component di
// `Radius`, i tre nomi di `Tassonomia` che citavano un prefisso abolito). Finche'
// la tavola non puo' essere rigenerata da un campione, l'unica difesa e' un
// censimento che si possa RIESEGUIRE e confrontare a mano.
//
// USO: incollare in `use_figma` (fileKey h5vaYJomRGgEPKXR1LsfYu) e confrontare
// l'uscita con la sezione «Tokens» (22842:65). Se un numero diverge, a essere
// stantia e' la tavola, non il file.
//
// ⚠ «CHE COSA CAMBIA FRA I MODI» E' MISURATO SUL GREZZO, non sul risolto, ed e'
// una scelta dichiarata: le due domande danno numeri diversi (71 contro 82 su
// `Responsive`) e sbagliano in direzioni opposte — lo stesso alias ai quattro modi
// puo' risolvere quattro valori, e quattro alias diversi lo stesso valore. Il
// grezzo dice «l'autore ha scritto quattro cose diverse», che e' la domanda giusta
// per una tavola che spiega i MODI.
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const vars = await figma.variables.getLocalVariablesAsync();
const righe = [];
for (const c of cols) {
  const mie = vars.filter(v => v.variableCollectionId === c.id);
  let conAlias = 0, variano = 0;
  for (const v of mie) {
    const vals = Object.values(v.valuesByMode);
    if (vals.some(x => x && x.type === 'VARIABLE_ALIAS')) conAlias++;
    if (new Set(vals.map(x => JSON.stringify(x))).size > 1) variano++;
  }
  righe.push([c.name, c.modes.length + (c.modes.length > 1 ? ' · ' + c.modes.map(m => m.name).join(' ') : ''),
              c.hiddenFromPublishing ? 'no' : 'si', mie.length, conAlias, variano].join('\t'));
}
return 'COLLECTION\tMODI\tPUBBLICATA\tN\tCON ALIAS\tVARIANO\n' + righe.join('\n') +
       '\n\ntotale variabili: ' + vars.length;
