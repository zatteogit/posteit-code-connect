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

const PAGES = ['Action','Card','Containment','Data display','Feedback','Input',
               'Navigation','Overlay','Section','Layout','Extra'];
const DA_PILL = { 'ATOM': 'atom', 'BUILDING BLOCK': 'bb', 'COMPONENTE': 'comp', 'ESEMPIO / DOC': 'doc' };
const DA_VAR  = { 'tier/atom/pill': 'atom', 'tier/internal/pill': 'bb',
                  'tier/public/pill': 'comp', 'tier/example/pill': 'doc' };

const varName = async id => { const v = await figma.variables.getVariableByIdAsync(id); return v ? v.name : '?'; };
const difetti = [];
const conteggi = { atom: 0, bb: 0, comp: 0, doc: 0 };
let tot = 0, senzaSet = 0;

for (const nome of PAGES) {
  const p = figma.root.children.find(x => x.name === nome);
  if (!p) continue;
  await p.loadAsync();
  const testate = [];
  const cerca = (n, d) => { if (d > 6) return;
    if (n.name === 'testata') { testate.push(n); return; }
    for (const c of (n.children || [])) cerca(c, d + 1); };
  for (const c of p.children) cerca(c, 0);

  for (const t of testate) {
    tot++;
    const blocco = t.parent.parent;
    const m = /^blocco — ([A-Z\/ ]+) · (.+)$/.exec(blocco.name);
    const daBlocco = m ? DA_PILL[m[1].trim()] : null;

    const pill = (t.children || []).find(c => c.name === 'pill');
    const txt = pill && pill.children && pill.children[0];
    const daPill = txt ? DA_PILL[txt.characters.trim()] : null;
    const bv = pill && pill.boundVariables && pill.boundVariables.fills && pill.boundVariables.fills[0];
    const daColore = bv ? DA_VAR[await varName(bv.id)] : null;

    // ⚠ TUTTI i set del blocco, non il primo. Un blocco puo' ospitarne piu' di
    // uno — «link» sta col fratello «title-link», «button-default» con
    // «button-default-on-intro» — e una guardia che si ferma al primo dichiara
    // «senza carrier» due building block che il carrier ce l'hanno, e insieme
    // smette di verificarli. Il conto lo dice: 216 componenti, 210 cartigli.
    const sets = [];
    const giu = (n, dd) => { if (dd > 6) return;
      if (n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && n.parent.type !== 'COMPONENT_SET')) { sets.push(n); return; }
      for (const c of (n.children || [])) giu(c, dd + 1); };
    giu(blocco, 0);
    if (!sets.length) { senzaSet++; }

    const eti = nome + ' › ' + blocco.name.slice(0, 60);
    if (!daBlocco) difetti.push(eti + ' — il nome del blocco non dichiara il tier');
    else if (daBlocco !== daPill)   difetti.push(eti + ' — blocco=' + daBlocco + ' ma pill=' + daPill);
    else if (daBlocco !== daColore) difetti.push(eti + ' — blocco=' + daBlocco + ' ma colore=' + daColore);
    // il punto e' l'unico marcatore che resta nel nome, e vale SOLO per gli atom
    else {
      let sano = true;
      for (const set of sets) {
        if ((set.name.charAt(0) === '.') !== (daBlocco === 'atom')) {
          difetti.push(eti + ' — tier=' + daBlocco + ' ma il nome ' + (set.name.charAt(0) === '.' ? 'COMINCIA' : 'NON comincia') + ' col punto: ' + set.name); sano = false;
        } else if (/^\.?building-blocks?[-\/]/.test(set.name)) {
          difetti.push(eti + ' — il prefisso e stato ritirato il 03/09: ' + set.name); sano = false;
        }
      }
      // e il nome del blocco deve nominare un componente che esiste davvero
      if (sano && m && sets.length && !sets.some(s2 => s2.name === m[2]))
        difetti.push(eti + ' — il blocco nomina «' + m[2] + '», che non e fra i suoi set: ' + sets.map(s2 => s2.name).join(', '));
      else if (sano && daBlocco) conteggi[daBlocco]++;
    }
  }
}
return { tot, senzaSet, conteggi, ok: difetti.length === 0, difetti: difetti.slice(0, 20) };
