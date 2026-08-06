const PAGE_ID = '8836:146135';
const VOCI = [["2228:16829",".atom/message/state",".icon.icon-small-square.me-1","/pages/posteit-area/iniziative/posteid/posteid.shtml","2 resi, 1 firme, tag span"],["10706:52",".atom/tag",".tag","/pages/posteit-area/private/myposte/profilo.shtml","6 resi, 3 firme, tag span"],["2228:20499","box-message/default/medium",".box-messages.box-messages-medium","/pages/posteit-area/form-generic/form-01.shtml","1 resi, 1 firme, tag div"],["2230:23164","box-message/default/small",".box-messages.box-messages-small","/pages/posteit-area/iniziative/posteid/posteid.shtml","2 resi, 1 firme, tag div"],["2480:27177","progress-bar-circle",".icon.icon-round.icon-round-white.icon-circle-progress","/pages/posteit-area/appuntamenti/appuntamenti-home.shtml","1 resi, 1 firme, tag span"],["11820:284","progress-bar/item",".progress-bar","/pages/posteit-area/cerca/cerca-spedizioni.shtml","5 resi, 1 firme, tag div"]];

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
