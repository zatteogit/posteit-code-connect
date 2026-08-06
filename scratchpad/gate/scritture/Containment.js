const PAGE_ID = '11060:11040';
const VOCI = [["10712:139","Accordion/Default",".panel-group","/pages/posteit-area/cerca/cerca-spedizioni.shtml","2 resi, 1 firme, tag div"],["10700:13707",".atom/divider/separator",".separator","/pages/posteit-area/form-generic/form-01.shtml","1 resi, 1 firme, tag div"],["609:5107",".atom/level-range/value",".level-value","/pages/posteit/gamma.shtml","7 resi, 2 firme, tag li"],["10593:23900",".building-blocks/level-range",".level-range.list-inline","/pages/posteit/gamma.shtml","1 resi, 1 firme, tag ul"],["8847:24224",".building-blocks/media/trendy/subject",".cards-wrap.picture-wrap","/pages/posteit/scheda-default.shtml","15 resi, 1 firme, tag div"],["10717:154",".building-blocks/tile/content",".tile-col.tile-col-addon.align-content-start.align-content-md-center","/pages/posteit-area/private/myposte/bacheca.shtml","4 resi, 1 firme, tag div"],["10612:12945",".building-blocks/tile/field",".tile-wrap","/pages/posteit-area/private/myposte/bpol/carte.shtml","32 resi, 4 firme, tag div"],["8910:13469","Card/bg/config-01-stretch",".panel.panel-cards.panel-cards-bg.mode-stretch.mode-ctaset.bg-config-01","/pages/posteit-area/private/myposte/index.shtml","2 resi, 1 firme, tag div"],["9403:14532","Card/bg/stretch",".panel.panel-cards.panel-cards-bg.mode-stretch.bg-config-default","/pages/posteit/scheda-default.shtml","1 resi, 1 firme, tag div"],["633:9270","Card/call/default",".panel.panel-cards.panel-cards-default.panel-cards-default-call","/pages/posteit-area/assistenza/assistenza-chiamaci.shtml","4 resi, 1 firme, tag div"],["389:2257","Card/comparison/default",".panel.panel-cards.panel-cards-picture.panel-cards-comparison.mode-center","/pages/posteit/scheda-default.shtml","11 resi, 1 firme, tag div"],["8752:19308","Card/detailed/bg-stretch",".panel.panel-cards.panel-cards-detailed-bg.mode-img-top.mode-stretch","/pages/posteit-area/cerca/cerca-risultati.shtml","3 resi, 1 firme, tag div"],["8847:27602",".pattern/card/news",".panel.panel-cards.panel-cards-basic.panel-cards-default.panel-cards-default-news","/pages/posteit/brand.shtml","7 resi, 1 firme, tag div"],["8820:28885",".pattern/card/picture/mosaic-stretch",".panel.panel-cards.panel-cards-picture.mode-lg-stretch.mode-md-stretch","/pages/posteit/home.shtml","2 resi, 1 firme, tag div"],["10718:165","Tile/Default",".panel.panel-tile","/pages/posteit-area/private/myposte/bpol/carte.shtml","7 resi, 2 firme, tag div"],["2242:7701","box-message/rack/custom",".box-rack.flex.flex-row.box-cyan.mb-3.gap-3","/pages/posteit-area/private/myposte/bpol/carte.shtml","3 resi, 2 firme, tag div"],["2250:6299","list/file/item",".list-file-excel","/pages/posteit-area/private/myposte/bacheca-messaggio.shtml","5 resi, 1 firme, tag li"],["11867:10704","list/file",".list-file","/pages/posteit-area/private/myposte/bacheca.shtml","4 resi, 1 firme, tag ul"]];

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
