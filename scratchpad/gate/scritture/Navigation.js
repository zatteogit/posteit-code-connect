const PAGE_ID = '3417:59841';
const VOCI = [["6255:190657","breadcrumbs",".breadcrumb.breadcrumb-xs-trim-a.breadcrumb-sm-trim-a.breadcrumb-md-trim-b","/pages/posteit/approfondimento.shtml","1 resi, 1 firme, tag ol"],["587:4441","list/content",".nav.nav-tabs.vertical-nav-tabs.vertical-nav-tabs-left","/pages/posteit/brand.shtml","1 resi, 1 firme, tag ul"],["2250:10427","pagination",".pagination-wrap","/pages/posteit-area/private/myposte/bacheca.shtml","1 resi, 1 firme, tag div"],["11796:1734","tab/tab",".default-nav-tabs-container.scroll-content-x","/pages/posteit/documentale.shtml","1 resi, 1 firme, tag div"]];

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
