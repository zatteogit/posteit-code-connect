// LEGA I LETTERALI DI SPAZIATURA CHE HANNO UN PRECEDENTE UNIVOCO NELLA PROPRIA FAMIGLIA.
//
// PERCHE' ESISTE. `CLAUDE.md` dice da agosto che le spaziature NON sono automatizzabili:
// `itemSpacing = 16` ha quattro candidati e la scelta dipende dal RUOLO. Vero, e c'e' un
// caso in cui l'ambiguita' la scioglie il file stesso — quando la STESSA famiglia lega gia'
// un token su quello stesso campo con quello stesso valore. Li' la scelta di ruolo l'ha
// gia' fatta un essere umano dentro lo stesso componente, e il letterale accanto e' una
// dimenticanza. Fuori da quel caso lo strumento NON scrive: riporta e basta.
//
// USO: incollare in `use_figma` (fileKey h5vaYJomRGgEPKXR1LsfYu) cambiando PAGES e SCRIVI.
//   1) SCRIVI = false  -> censimento a secco (letterali, univoci, ambigui, senza precedente)
//   2) SCRIVI = true   -> scrive, con le tre guardie sotto
//   3) il cancello delle 200 altezze, RIGA PER RIGA: v. la trappola in fondo
//
// LE TRE GUARDIE, e perche' ognuna serve:
//   (1) PRECEDENTE UNIVOCO. Con due o piu' candidati non si sceglie: e' la classe che la
//       regola di agosto descrive, e si chiude misurando il kit per famiglia.
//   (2) TOKEN COSTANTE. Nessuna variabile della catena di alias varia fra i propri modi.
//       Un token PER MODO risolverebbe un altro numero in un'istanza che pinna un'altra
//       banda, e la verifica sulla main non lo vedrebbe. Le rampe si riportano, non si
//       legano: legarle e' giusto solo dove il consumatore vuole davvero la rampa.
//   (3) RISOLVE AL LETTERALE NEL CONTESTO DEL NODO — `resolveForConsumer(nodo).value`.
//       E' cio' che rende la scrittura neutra SUL MAIN.
//
// ⚠ E LA GUARDIA CHE MANCA, perche' non e' esprimibile qui (03/09, costata 5 righe di
// cancello su due schermate chiuse): LEGARE UNA VARIABILE SU UNA MAIN SOVRASCRIVE
// L'OVERRIDE D'ISTANZA DI QUEL CAMPO. La guardia (3) verifica il valore sulla main; se
// un'istanza porta un override DIVERSO, la scrittura lo cancella e l'istanza prende il
// valore del token. Non e' un difetto dello strumento — e' come si comporta il motore — e
// il rimedio e' il protocollo:
//   a) le ALTEZZE sono il rilevatore completo per i campi che governano un'altezza: un
//      override sovrascritto con lo stesso valore non muove niente, uno con un valore
//      diverso muove la geometria e il cancello lo vede;
//   b) per il residuo di LARGHEZZA si censiscono i nodi d'istanza con un override sul
//      campo legato che stiano su un contenitore ORIZZONTALE in HUG, e si guarda se lo
//      stesso nodo porta piu' di un valore fra le 200 bande: un clobbering produce DUE
//      valori (le pagine che l'override ce l'avevano contro quelle che no), l'uniformita'
//      e' la prova che non e' successo;
//   c) quando una riga si muove, la riparazione NON e' rimettere l'override: e' chiedersi
//      perche' l'istanza sovrascriveva. Le due volte su due del 03/09 l'override
//      mascherava un difetto della MAIN contro il kit, e la correzione giusta era un tier
//      piu' su.
// ⚠ E dopo aver corretto una main le istanze restano STANTIE: nessuna lettura le scioglie
// (nemmeno il BFS su `absoluteBoundingBox` di ogni discendente). Serve la scrittura di
// perturbazione (`itemSpacing = v + 0.01` e ritorno), seguita dal RI-LEGAMENTO, perche'
// scrivere `itemSpacing` dentro un'istanza cancella il legame a variabile.

const SCRIVI = false;
const PAGES = ["Card","Section","Containment","Feedback","Navigation","Overlay",
               "Action","Data display","Input","Layout","Extra"];
const CAMPI = ['paddingTop','paddingRight','paddingBottom','paddingLeft','itemSpacing','counterAxisSpacing'];

figma.skipInvisibleInstanceChildren = false;
const get = (n, p) => { try { return n[p]; } catch (e) { return undefined; } };

const cache = new Map();
async function costante(id, prof) {
  if (prof > 6) return false;
  if (cache.has(id)) return cache.get(id);
  const v = await figma.variables.getVariableByIdAsync(id);
  if (!v) return false;
  const vals = Object.values(v.valuesByMode);
  let esito = true;
  if (new Set(vals.map(x => JSON.stringify(x))).size > 1) esito = false;
  else if (vals.length && vals[0] && vals[0].type === 'VARIABLE_ALIAS') esito = await costante(vals[0].id, prof + 1);
  cache.set(id, esito);
  return esito;
}

const out = [];
for (const PAGE of PAGES) {
  const pg = figma.root.children.find(p => p.name === PAGE);
  if (!pg) { out.push({ page: PAGE, errore: 'assente' }); continue; }
  await pg.loadAsync();

  // le RADICI sono i component set e i component sciolti: il contenuto di un'istanza
  // appartiene alla propria main e si censisce li', non dove lo si incontra
  const radici = [];
  (function cam(n, d) {
    if (d > 12) return;
    if (n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') { radici.push(n); return; }
    for (const c of (n.children || [])) cam(c, d + 1);
  })(pg, 0);

  const letterali = [], precedenti = new Map();
  for (const r of radici) {
    const fam = r.name;
    (function cam(n, d, inIst) {
      if (d > 16) return;
      if (n.type === 'INSTANCE') inIst = true;   // entrando in un'istanza il contenuto e' del main
      if (n.type === 'SLOT') inIst = false;      // entrando in uno slot torna autorato sul posto
      const lm = get(n, 'layoutMode');
      if (lm && lm !== 'NONE') {
        const bv = get(n, 'boundVariables') || {};
        for (const c of CAMPI) {
          const v = get(n, c);
          if (typeof v !== 'number' || v === 0) continue;
          if (bv[c]) {
            const k = fam + '|' + c + '|' + v;
            if (!precedenti.has(k)) precedenti.set(k, new Set());
            precedenti.get(k).add(bv[c].id);
          } else if (!inIst) letterali.push({ fam, campo: c, val: v, id: n.id });
        }
      }
      for (const ch of (get(n, 'children') || [])) cam(ch, d + 1, inIst);
    })(r, 0, false);
  }

  const univoci = []; let ambigui = 0, senza = 0;
  for (const L of letterali) {
    const s = precedenti.get(L.fam + '|' + L.campo + '|' + L.val);
    if (!s) senza++;
    else if (s.size === 1) univoci.push(Object.assign({}, L, { varId: [...s][0] }));
    else ambigui++;
  }

  let legati = 0, rampe = 0, saltati = 0;
  const dettSalt = [], dettRampe = {};
  for (const U of univoci) {
    if (!(await costante(U.varId, 0))) {                       // guardia (2)
      rampe++;
      const v = await figma.variables.getVariableByIdAsync(U.varId);
      const k = U.fam + ' · ' + U.campo + ' ' + U.val + ' → ' + (v ? v.name : '?');
      dettRampe[k] = (dettRampe[k] || 0) + 1;
      continue;
    }
    if (!SCRIVI) { legati++; continue; }
    const n = await figma.getNodeByIdAsync(U.id);
    if (!n || n[U.campo] !== U.val) { saltati++; dettSalt.push('nodo/valore cambiato'); continue; }
    const v = await figma.variables.getVariableByIdAsync(U.varId);
    let ris; try { ris = v.resolveForConsumer(n).value; } catch (e) { ris = undefined; }
    if (ris !== U.val) { saltati++; dettSalt.push(v.name + ' risolve ' + ris + ' != ' + U.val); continue; }   // guardia (3)
    n.setBoundVariable(U.campo, v);
    legati++;
  }

  out.push({ page: PAGE, radici: radici.length, letterali: letterali.length, univoci: univoci.length,
             ambigui, senza, legati, rampeLasciate: rampe, saltati,
             dettSalt: dettSalt.slice(0, 8), dettRampe: Object.keys(dettRampe).slice(0, 10) });
}
return out;
