const PAGE_ID = '8775:197490';
const VOCI = [["2894:47135","abstract/logo-Postepay+text",".content.display-pop","/pages/posteit/brand.shtml","6 resi, 1 firme, tag div"],["3447:63563","abstract/my-poste",".content.display-pop","/pages/posteit-area/private/myposte/index.shtml","1 resi, 1 firme, tag div"],["3988:100021","abstract/myposte-bacheca",".content.display-pop","/pages/posteit-area/private/myposte/bacheca.shtml","1 resi, 1 firme, tag div"],["4028:131786","abstract/myposte-conti",".content.display-pop","/pages/posteit-area/private/myposte/bpol/conti.shtml","1 resi, 1 firme, tag div"],["3416:10480","banner-campagna",".main-pills.main-pills-basic","/pages/posteit/scheda-default.shtml","5 resi, 1 firme, tag div"],["3055:34208","hero/scheda-prodotto/base",".content.display-pop.concept-a","/pages/posteit/scheda-concept-a04-base.shtml","1 resi, 1 firme, tag div"],["3110:49492","hero/scheda-prodotto/boxed",".content.display-pop.concept-a","/pages/posteit/scheda-concept-a05-boxed.shtml","1 resi, 1 firme, tag div"],["3132:46073","hero/scheda-prodotto/elenco",".content.display-pop.concept-a","/pages/posteit/scheda-concept-a01-elenco.shtml","1 resi, 1 firme, tag div"],["3132:45698","hero/scheda-prodotto/tabella",".content.display-pop.concept-a","/pages/posteit/scheda-concept-a03-tabella.shtml","1 resi, 1 firme, tag div"]];

const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);

const esito = [];
for (const v of VOCI) {
  const id = v[0], fam = v[1], sel = v[2], pag = v[3], nota = v[4];
  const n = await figma.getNodeByIdAsync(id);
  if (!n) { esito.push([id, fam, 'NON TROVATO']); continue; }
  if (n.type !== 'COMPONENT_SET' && n.type !== 'COMPONENT') { esito.push([id, fam, 'tipo ' + n.type]); continue; }
  const d = n.description || '';
  // guardia: non si sovrascrive un'ancora esistente, si salta e lo si dice
  if (/@ancora\s/.test(d)) { esito.push([id, fam, 'ha gia un @ancora']); continue; }
  n.description = d + (d ? '\n\n' : '') +
    '@ancora sel="' + sel + '" pagina="' + pag + '"\n' +
    '(selettore estratto dal template Code Connect della famiglia; il 06/08 verificato contro il kit ' +
    'RENDERIZZATO con tools/gate/ancore.mjs --proponi (rende in produzione) e --discrimina ' +
    '(prende una cosa sola): ' + nota + '.)';
  esito.push([id, fam, 'scritta']);
}
return { page: page.name, n: esito.length, esito };
