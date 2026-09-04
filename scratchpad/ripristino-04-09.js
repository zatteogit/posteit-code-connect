// Rifà, in una passata idempotente, le dieci scritture Figma del 04/09 che il
// ripristino della cronologia annulla insieme al danno.
//
// PERCHE' ESISTE. Il 04/09 una prova distruttiva (`slot.children[0].remove()`)
// messa DENTRO una passata che faceva anche altro ha svuotato lo slot `Content`
// di 64 istanze di `tile`, per −4430 su quattro schermate chiuse. Il Plugin API
// non ha undo e il contenuto era autorato per pagina: l'unica strada fedele e'
// la cronologia versioni di Figma, che pero' riporta indietro anche le scritture
// buone dello stesso giorno. Questo file e' quelle scritture.
//
// USO: incollare in `use_figma` (fileKey h5vaYJomRGgEPKXR1LsfYu) DOPO il
// ripristino. Ogni passo verifica prima di scrivere: rieseguirlo e' un no-op.

const log = [];
const nota = (s) => log.push(s);

// 1-4. prefisso «.» sui tre contenitori di famiglia + Ripple (direttiva utente 04/09)
for (const [id, nuovo] of [['17988:112551','.tab-content'], ['17996:2650','.offcanvas-item'],
                           ['17996:112733','.offcanvas-panel'], ['19417:23','.ripple']]) {
  const n = await figma.getNodeByIdAsync(id);
  if (!n) { nota(`⚠ ${id} non risolve`); continue; }
  if (n.name === nuovo) { nota(`= ${nuovo} gia' a posto`); continue; }
  nota(`${n.type} «${n.name}» -> ${nuovo}`); n.name = nuovo;
}

// 5. il titolo della sezione Dividers diceva ancora «.divider» (thread 1911246036)
const t = await figma.getNodeByIdAsync('15861:107462');
if (t && t.characters !== 'Dividers') {
  await figma.loadFontAsync(t.fontName);
  nota(`titolo «${t.characters}» -> «Dividers»`);
  t.characters = 'Dividers'; t.name = 'Dividers';
} else nota('= titolo Dividers gia\' a posto');

// 6. il fondo grigio del COMPONENT_SET tab-vertical-item (thread 1911251001).
// Su Navigation 20 set su 22 non hanno nessun fill: il grigio non ha ancora nel kit.
const tvi = await figma.getNodeByIdAsync('11314:454');
if (tvi && tvi.fills.length) { nota(`tab-vertical-item: tolti ${tvi.fills.length} fill`); tvi.fills = []; }
else nota('= tab-vertical-item gia\' senza fill');

// 7. main-pills su Layout (decisione utente 04/09, thread 1911257164)
const dest = await figma.getNodeByIdAsync('18474:9598');   // Layout > «Layout di pagina»
const blk  = await figma.getNodeByIdAsync('18478:10085');  // block — COMPONENT · main-pills
if (blk && dest && blk.parent.id !== dest.id) {
  dest.appendChild(blk); blk.layoutSizingHorizontal = 'FILL';
  nota('main-pills spostato su Layout');
} else nota('= main-pills gia\' su Layout');

// 8. abstract-default-6col cancellato, 12col rinominato (decisione utente 04/09)
const s6 = await figma.getNodeByIdAsync('4289:38891');
if (s6) {
  let b = s6.parent; while (b && !/^block — /.test(b.name)) b = b.parent;
  (b || s6).remove(); nota('6col rimosso');
} else nota('= 6col gia\' rimosso');
const s12 = await figma.getNodeByIdAsync('3155:74312');
if (s12 && s12.name !== 'abstract-default') {
  s12.name = 'abstract-default';
  let b = s12.parent; while (b && !/^block — /.test(b.name)) b = b.parent;
  if (b) { b.name = b.name.replace('abstract-default-12col', 'abstract-default');
    const tt = []; (function w(n){ if (n.type==='TEXT' && /12col/.test(n.characters)) tt.push(n);
      if ('children' in n) n.children.forEach(w); })(b);
    for (const x of tt) { await figma.loadFontAsync(x.fontName);
      x.characters = x.characters.replace(/abstract-default-12col/g, 'abstract-default'); } }
  nota('12col -> abstract-default');
} else nota('= abstract-default gia\' rinominato');

// 9-10. nomi di layer: «COMPONENTE» -> «COMPONENT» e le tre eccezioni con maiuscole.
// ⚠ La passata del 03/09 aveva corretto i `characters` e NON i nomi dei layer:
// 81 pill su 84 avevano il testo gia' inglese e il nome ancora italiano.
let nomi = 0, testi = 0, ecc = [];
for (const p of figma.root.children) {
  if (p.name === 'Pagine di esempio') continue;
  await p.loadAsync();
  const stack = [...p.children];
  while (stack.length) {
    const n = stack.pop();
    if (/COMPONENTE/.test(n.name)) {
      n.name = n.name.replace(/COMPONENTE/g, 'COMPONENT'); nomi++;
      if (n.type === 'TEXT' && /COMPONENTE/.test(n.characters)) {
        await figma.loadFontAsync(n.fontName);
        n.characters = n.characters.replace(/COMPONENTE/g, 'COMPONENT'); testi++; }
    }
    if ((n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') && /OTP|Postepay\+text/.test(n.name)) {
      const v = n.name;
      n.name = v.replace('text-field-OTP','text-field-otp')
                .replace('.input-OTP','.input-otp')
                .replace('abstract-logo-Postepay+text','abstract-logo-postepay-text');
      if (n.name !== v) ecc.push(`«${v}» -> «${n.name}»`);
      continue;  // non si scende dentro un componente
    }
    if ('children' in n) for (const k of n.children) stack.push(k);
  }
}
nota(`nomi COMPONENTE corretti: ${nomi} (di cui testi: ${testi})`);
nota(`eccezioni maiuscole: ${ecc.join(' · ') || 'gia\' a posto'}`);
return { log };
