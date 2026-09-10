// GUARDIA DEL TIER — da incollare in `use_figma` (fileKey h5vaYJomRGgEPKXR1LsfYu).
//
// PERCHE' ESISTE. Fino al 03/09 il tier di un componente si leggeva dal NOME:
// il punto iniziale per gli atom, il prefisso «building-block-» per i building
// block, nessun marcatore per i componenti. Il prefisso e' stato tolto
// (decisione dell'utente): nel pannello Assets i 41 building block si
// ordinavano tutti sotto «b», quindi la FAMIGLIA — l'informazione con cui uno
// cerca — spariva.
//
// Il punto degli atom resta, e resta per una ragione che non e' estetica: un
// nome che comincia col punto NON entra nella library pubblicata. E' un effetto
// TECNICO, quindi quel marcatore non puo' marcire — se qualcuno lo toglie, il
// componente compare fra gli Assets e si vede.
//
// Il building block invece e' pubblicato come un componente: dal suo nome, ora,
// i due sono indistinguibili. Il tier gli resta addosso in TRE posti, e questa
// guardia verifica che concordino:
//
//   1. il NOME DEL BLOCCO sulla page di libreria — «blocco — <TIER> · <nome>»
//   2. il TESTO della pill del cartiglio — ATOM / BUILDING BLOCK / COMPONENTE
//   3. il COLORE della pill, legato a `tier/<livello>/pill`
//
// Tre carrier che devono dire la stessa cosa. Uno solo che si puo' riscrivere
// per distrazione non basta: e' il difetto che l'utente ha giustamente temuto
// scegliendo di togliere il prefisso — «una descrizione si riscrive senza
// accorgersene». Tre concordi si smentiscono a vicenda, e questa e' la riga che
// li interroga.
//
// ⚠ La descrizione porta la stessa dichiarazione in testa («BUILDING BLOCK · va
// in uno SLOT…»), ma NON e' un carrier di questa guardia: e' prosa, e la prosa
// non si confronta. Serve al lettore nel tooltip del pannello, non al gate.

// ⚠ RISCRITTA IL 10/09 col vocabolario di oggi. La versione precedente cercava `blocco —`,
// `COMPONENTE` e le page `Card`/`Containment`/`Section`/`Data display`, che non esistono piu'
// dal 03/09: rispondeva ZERO cartigli su tutto il file, e zero si legge come verde. Le page si
// leggono dal file (con una lista di ESCLUSIONE dichiarata), i tier sono sei — ATOM,
// BUILDING BLOCK, COMPONENT, EXAMPLE, STRUCTURE, CONTENT — ognuno con la sua variabile
// `tier/<x>/pill`, e il punto in testa al nome vale per DUE tier: atom e structure.
// ⚠ Un nodo che si chiama `header` non e' per forza un cartiglio: le istanze del component
// `header` nei sample tray di Navigation e lo SLOT `header` del campione di `body` si chiamano
// cosi'. Il cartiglio si riconosce dal figlio `pill`, non dal nome.

const SKIP_PAGES = /^(Cover|Foundations|Asset|Image assets|sandbox|Templates|Pages|Backup|\.backup|---|STATO.*|Deprecati)$/;
const DA_PILL = { 'ATOM': 'atom', 'BUILDING BLOCK': 'bb', 'COMPONENT': 'comp',
                  'EXAMPLE': 'doc', 'STRUCTURE': 'structure', 'CONTENT': 'content' };
const DA_VAR  = { 'tier/atom/pill': 'atom', 'tier/internal/pill': 'bb',
                  'tier/public/pill': 'comp', 'tier/example/pill': 'doc',
                  'tier/structure/pill': 'structure', 'tier/content/pill': 'content' };
// il punto in testa: si' per atom e structure, no per tutti gli altri
const COL_PUNTO = { atom: true, structure: true, bb: false, comp: false, content: false, doc: false };
// ⚠ DUE STRUCTURE PUBBLICATE, DICHIARATE (10/09): `main-pills` e `form-fieldset` portano la pill
// STRUCTURE e un nome SENZA punto. Non e' un difetto da correggere in silenzio: e' la stessa
// domanda decisa il 10/09 per il guscio di pagina (pubblicato come building block perche' chi
// compone lo importa), e la risposta per questi due — retier a building block, o STRUCTURE
// che resta pubblicata — spetta all'utente (RESIDUI §72g). Finche' non decide, la guardia le
// nomina qui invece di restare rossa: una riga rossa che nessuno puo' leggere nasconde il
// prossimo drift vero.
const STRUCTURE_PUBBLICATE_DICHIARATE = new Set(['main-pills', 'form-fieldset']);

const varName = async id => { const v = await figma.variables.getVariableByIdAsync(id); return v ? v.name : '?'; };
const difetti = [];
const dichiarate = [];
const conteggi = { atom: 0, bb: 0, comp: 0, doc: 0, structure: 0, content: 0 };
const perPage = {};
let tot = 0, senzaSet = 0, nonCartigli = 0;

for (const p of figma.root.children) {
  if (SKIP_PAGES.test(p.name)) continue;
  await p.loadAsync();
  const header = [];
  const cerca = (n, d) => { if (d > 6) return;
    if (n.name === 'header') { header.push(n); return; }
    for (const c of (n.children || [])) cerca(c, d + 1); };
  for (const c of p.children) cerca(c, 0);
  perPage[p.name] = 0;

  for (const t of header) {
    const pill = (t.children || []).find(c => c.name === 'pill');
    if (t.type === 'SLOT' || !pill) { nonCartigli++; continue; }   // istanze di `header`, lo SLOT del body
    tot++; perPage[p.name]++;
    const blocco = t.parent.parent;
    const m = /^block — ([A-Z\/ ]+) · (.+)$/.exec(blocco.name);
    const daBlocco = m ? DA_PILL[m[1].trim()] : null;

    const txt = pill.children && pill.children[0];
    const daPill = txt ? DA_PILL[txt.characters.trim()] : null;
    const bv = pill.boundVariables && pill.boundVariables.fills && pill.boundVariables.fills[0];
    const daColore = bv ? DA_VAR[await varName(bv.id)] : null;

    // ⚠ TUTTI i set del blocco, non il primo: «link» sta col fratello «title-link».
    const sets = [];
    const giu = (n, dd) => { if (dd > 6) return;
      if (n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && n.parent.type !== 'COMPONENT_SET')) { sets.push(n); return; }
      for (const c of (n.children || [])) giu(c, dd + 1); };
    giu(blocco, 0);
    if (!sets.length) { senzaSet++; }

    const eti = p.name + ' › ' + blocco.name.slice(0, 60);
    if (!daBlocco) difetti.push(eti + ' — il nome del blocco non dichiara il tier');
    else if (daBlocco !== daPill)   difetti.push(eti + ' — blocco=' + daBlocco + ' ma pill=' + daPill);
    else if (daBlocco !== daColore) difetti.push(eti + ' — blocco=' + daBlocco + ' ma colore=' + daColore);
    else {
      let sano = true;
      for (const set of sets) {
        if (daBlocco === 'structure' && STRUCTURE_PUBBLICATE_DICHIARATE.has(set.name)) { dichiarate.push(eti + ' — STRUCTURE pubblicata, dichiarata: ' + set.name); continue; }
        if ((set.name.charAt(0) === '.') !== COL_PUNTO[daBlocco]) {
          difetti.push(eti + ' — tier=' + daBlocco + ' ma il nome ' + (set.name.charAt(0) === '.' ? 'COMINCIA' : 'NON comincia') + ' col punto: ' + set.name); sano = false;
        } else if (/^\.?building-blocks?[-\/]/.test(set.name)) {
          difetti.push(eti + ' — il prefisso e stato ritirato il 03/09: ' + set.name); sano = false;
        }
      }
      // e il nome del blocco deve nominare un componente che esiste davvero (un EXAMPLE puo' non averne)
      if (sano && m && sets.length && daBlocco !== 'doc' && !sets.some(s2 => s2.name === m[2]))
        difetti.push(eti + ' — il blocco nomina «' + m[2] + '», che non e fra i suoi set: ' + sets.map(s2 => s2.name).join(', '));
      else if (sano && daBlocco) conteggi[daBlocco]++;
    }
  }
}
return { tot, nonCartigli, senzaSet, perPage, conteggi, ok: difetti.length === 0, difetti: difetti.slice(0, 30), dichiarate };
