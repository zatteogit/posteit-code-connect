const PAGE_ID = '11060:11041';
const VOCI = [["10725:95",".building-blocks/list/item",".block.note.fs-extrasmall","/pages/posteit-area/private/myposte/bacheca-messaggio.shtml","3 resi, 1 firme, tag span"],["10695:83531",".building-blocks/table/responsive-viewport",".table-wrap.table-responsive","/pages/posteit/approfondimento.shtml","2 resi, 1 firme, tag div"],["10697:238","Table/Default",".table","/pages/posteit/approfondimento.shtml","2 resi, 1 firme, tag table"]];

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
