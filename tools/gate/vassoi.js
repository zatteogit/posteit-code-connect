// Una forma sola per gli esemplari dei blocchi (28/09 notte, rilievo dell'utente: «due card vicine, due modi di
// raggrupparle e rappresentarle»). Il censimento ha trovato catene di frame intermedi tutte diverse — fondi bianchi o
// grigi, padding 0, 16 o 40, passo 16, 24 o 40. Forma unica:
//   sample tray: fondo grigio chiaro (quello che ha), margine 40, passo 40
//   frame intermedi senza testo: trasparenti, senza bordo, margine 0, passo 40
//   COMPONENT_SET / COMPONENT in auto-layout: margine 40, passo 40; il set senza fondo se il fondo era bianco/grigio;
//   il set hugga le sue varianti, salvo quando le varianti sono FILL (lì la larghezza del set È la misura).
// Restano fuori i vassoi con un fondo che significa qualcosa (immagine, colore: `body`, `content`, lo SPID…).
// Idempotente. Dopo: tools/gate/impagina.js (le larghezze naturali dei blocchi cambiano).
const SALTA = ['Cover', 'Indice', 'Foundations', 'Pages']
const neutro = n => { const f = (n.fills || []).filter(x => x.visible !== false); return f.length === 0 || f.every(x => x.type === 'SOLID' && x.color.r > 0.97 && x.color.g > 0.97 && x.color.b > 0.97) }
const cont = { tray: 0, wrap: 0, set: 0, hug: 0, saltati: [] }
for (const p of figma.root.children) {
  if (p.isPageDivider || SALTA.includes(p.name)) continue
  await p.loadAsync()
  for (const b of p.findAll(n => n.type === 'FRAME' && /^block — (COMPONENT|BUILDING BLOCK|ATOM|CONTENT|STRUCTURE) · /.test(n.name))) {
    const tray = b.findOne(n => n.name === 'sample tray'); if (!tray) continue
    if (!neutro(tray)) { cont.saltati.push(b.name.split(' · ').pop()); continue }
    tray.paddingTop = tray.paddingBottom = tray.paddingLeft = tray.paddingRight = 40; tray.itemSpacing = 40; cont.tray++
    const giu = n => {
      for (const c of n.children || []) {
        if (c.type === 'COMPONENT_SET' || c.type === 'COMPONENT') {
          // ⚠ SOLO il COMPONENT_SET: un COMPONENT singolo è una main, e il suo margine è il componente (28/09 notte:
          // la prima corsa lo ha scritto su 37 main — +3700 px sulle schermate, ripristinato dalla versione delle 21:52)
          if (c.type === 'COMPONENT_SET' && (c.layoutMode === 'VERTICAL' || c.layoutMode === 'HORIZONTAL')) { c.paddingTop = c.paddingBottom = c.paddingLeft = c.paddingRight = 40; c.itemSpacing = 40; if (c.layoutWrap === 'WRAP') c.counterAxisSpacing = 40 }
          if (c.type === 'COMPONENT_SET' && neutro(c)) c.fills = []
          if (c.type === 'COMPONENT_SET' && c.parent.layoutMode && c.parent.layoutMode !== 'NONE' && (c.layoutMode === 'VERTICAL' || c.layoutMode === 'HORIZONTAL') && c.layoutWrap !== 'WRAP' && !c.children.some(v => v.layoutSizingHorizontal === 'FILL') && c.layoutSizingHorizontal !== 'HUG') { c.layoutSizingHorizontal = 'HUG'; cont.hug++ }
          cont.set++; continue
        }
        if (c.type !== 'FRAME' || c.layoutPositioning === 'ABSOLUTE') continue
        if (c.layoutMode !== 'VERTICAL' && c.layoutMode !== 'HORIZONTAL') continue
        if (!neutro(c)) continue
        if ((c.children || []).some(k => k.type === 'TEXT')) continue   // un frame con testo è un'etichetta, non un involucro
        c.fills = []; c.strokes = []; c.paddingTop = c.paddingBottom = c.paddingLeft = c.paddingRight = 0; c.itemSpacing = 40; cont.wrap++
        giu(c)
      }
    }
    giu(tray)
  }
}
return cont
