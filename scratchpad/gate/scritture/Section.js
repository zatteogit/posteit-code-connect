const PAGE_ID = '8775:197490';
const VOCI = [["3447:67134","box-message/head-my-poste",".box-frame.box-yellow.flex.flex-row.m-0","/pages/posteit-area/private/myposte/index.shtml","1 resi, 1 firme, tag div"],["2935:57382","abstract/vol",".content.content-cart.concept-app.display-pop","/pages/posteit-area/form-generic/vol-01.shtml","1 resi, 1 firme, tag div"],["3159:56454",".building-blocks/advantage-detail-spec/boxed",".advantage-detail-spec.mb-3.mb-sm-2","/pages/posteit/banner.shtml","9 resi, 1 firme, tag div"],["3514:49867",".atom/carousel-servizio/sm-xs",".keybtn.keybtn-large","/pages/posteit/brand.shtml","10 resi, 1 firme, tag a"],["6251:104558",".atoms/carousel-arrows",".carousel-control-wrap","/pages/posteit-area/hub-content/hub-scheda.shtml","1 resi, 1 firme, tag div"],["2885:36222",".atoms/carousel-b-item",".slick-dots li","/pages/posteit/home.shtml","10 resi, 2 firme, tag li"],["2885:36225",".atoms/carousel-b",".hero-h-scroll-controls","/pages/posteit/banner.shtml","1 resi, 1 firme, tag div"],["2993:2104",".atoms/social-icons",".icon.icon-round.icon-round-blue","/pages/posteit-area/hub-content/hub-scheda.shtml","9 resi, 1 firme, tag span"],["7153:133065","Footer-MiCo",".content.content-footer.content-footer-info","/pages/posteit/approfondimento.shtml","1 resi, 1 firme, tag div"],["3657:96423","hero-homepage",".hero-h-scroll-element","/pages/posteit/banner.shtml","5 resi, 1 firme, tag div"],["11760:2736","media-wizard",".media.media-wizard","/pages/posteit-area/assistenza/assistenza-recupero-credenziali.shtml","1 resi, 1 firme, tag div"],["645:11491","pill-showcase",".main-pills.main-pills-showcase.equalize-wrap.equalize-wrap-1","/pages/posteit/brand.shtml","1 resi, 1 firme, tag div"]];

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
