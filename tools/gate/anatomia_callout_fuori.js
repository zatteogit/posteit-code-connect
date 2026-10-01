// Passata correttiva sui callout delle anatomie (01/10, rilievo dell'utente: un pallino seduto sulla fascia del padding).
// Non ricalcola la posa dalle specifiche (anatomia_callout.js): tiene ogni callout dov'è e corregge solo le violazioni.
// Regola dei callout — il pallino:
//   1. sta FUORI dall'ingombro dell'esemplare: l'istanza, le fasce di misura (padding, gap, contorni) e l'etichetta del
//      raggio; distanza minima 16 dal bordo di ciò che invade;
//   2. non tocca un altro pallino né un filo (del raggio, di un'etichetta): distanza minima 8;
//   3. si sposta solo IN FUORI lungo il proprio filo: il bersaglio resta quello, il filo si allunga;
//   4. il filo può attraversare le fasce di traverso; se corre dentro una fascia per il lungo e la fascia non contiene il
//      bersaglio, lo si riporta nei conflitti (si decide a mano);
//   5. lo specimen si allarga per contenere i pallini spostati (16 di aria).
// Le etichette delle misure vanno rifatte DOPO (anatomia_misure.js): evitano pallini e fili.
// BLOCCHI = [id…] o null (tutti i blocchi «block — DOCUMENTATION · … anatomy» del file); PROVA = true annulla tutto e
// restituisce i conti nel messaggio d'errore.
const BLOCCHI = __BLOCCHI__
const PROVA = __PROVA__
const OUT = 16, GAP_M = 8, MARK = 20, TOLL = 2   // TOLL: uno scarto sotto i 2 px non è una violazione (arrotondamenti della posa)
const blocchi = []
if (BLOCCHI) { for (const id of BLOCCHI) { const b = await figma.getNodeByIdAsync(id); if (b) blocchi.push(b) } }
else for (const p of figma.root.children) { await p.loadAsync(); for (const b of p.findAll(n => n.type === 'FRAME' && /^block — DOCUMENTATION · .* anatomy$/.test(n.name))) blocchi.push(b) }
const ov = (a, b, m) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m
const ETI = ['misura · etichetta', 'misura · filo etichetta', 'misura · contorno nota']
const conta = { blocchi: 0, callout: 0, spostati: 0, lunghi: 0 }, conflitti = [], spostati = [], toccati = new Set()
for (const b of blocchi) {
  const sp = b.findOne(n => n.name === 'specimen'); if (!sp) continue
  const calls = sp.children.filter(k => k.name === '.doc-callout' && k.visible !== false && k.type === 'INSTANCE'); if (!calls.length) continue
  conta.blocchi++
  const nome = b.name.replace('block — DOCUMENTATION · ', '').replace(' anatomy', '')
  const sb = sp.absoluteBoundingBox
  const R = n => { const r = n.absoluteBoundingBox; return r && { x: r.x - sb.x, y: r.y - sb.y, w: r.width, h: r.height } }
  const ostacoli = []
  for (const k of sp.children) {
    if (k.visible === false || k.name === '.doc-callout' || ETI.includes(k.name)) continue
    const r = R(k); if (r) ostacoli.push(Object.assign(r, { n: k.layoutPositioning === 'ABSOLUTE' ? k.name : 'esemplare', fascia: k.name.startsWith('misura · ') && k.name !== 'misura · raggio' && !/filo/.test(k.name), sottile: /filo/.test(k.name) }))
  }
  const fasce = ostacoli.filter(o => o.fascia)
  const posati = []
  for (const c of calls) {
    conta.callout++
    const dir = c.mainComponent.name.replace(/.*direction=/, '').replace(/,.*/, '')
    if (!['down', 'up', 'right', 'left'].includes(dir)) { conflitti.push(nome + ' direzione ignota ' + c.mainComponent.name); continue }
    const num = (c.findOne(x => x.type === 'TEXT') || {}).characters
    const C = { x: c.x, y: c.y, w: c.width, h: c.height }
    // il marcatore sta in testa al filo: in alto per «down», in basso per «up», a sinistra per «right», a destra per «left»
    const marc = q => dir === 'down' ? { x: q.x, y: q.y, w: MARK, h: MARK } : dir === 'up' ? { x: q.x, y: q.y + q.h - MARK, w: MARK, h: MARK } :
      dir === 'right' ? { x: q.x, y: q.y, w: MARK, h: MARK } : { x: q.x + q.w - MARK, y: q.y, w: MARK, h: MARK }
    let q = Object.assign({}, C), giri = 0
    while (giri++ < 20) {
      const M = marc(q)
      const urti = ostacoli.filter(o => ov(M, o, (o.sottile ? GAP_M : OUT) - TOLL)).concat(posati.filter(o => ov(M, o, GAP_M - TOLL)))
      if (!urti.length) break
      if (dir === 'down') { const top = Math.min(...urti.map(o => o.y - (o.marc || o.sottile ? GAP_M : OUT))) - MARK; const fine = q.y + q.h; q.y = top; q.h = fine - top }
      if (dir === 'up') { const bot = Math.max(...urti.map(o => o.y + o.h + (o.marc || o.sottile ? GAP_M : OUT))) + MARK; q.h = bot - q.y }
      if (dir === 'right') { const left = Math.min(...urti.map(o => o.x - (o.marc || o.sottile ? GAP_M : OUT))) - MARK; const fine = q.x + q.w; q.x = left; q.w = fine - left }
      if (dir === 'left') { const right = Math.max(...urti.map(o => o.x + o.w + (o.marc || o.sottile ? GAP_M : OUT))) + MARK; q.w = right - q.x }
    }
    if (giri >= 20) conflitti.push(nome + ' #' + num + ' non trova posto')
    const mosso = Math.abs(q.x - C.x) > 0.5 || Math.abs(q.y - C.y) > 0.5 || Math.abs(q.w - C.w) > 0.5 || Math.abs(q.h - C.h) > 0.5
    if (mosso) { c.resize(q.w, q.h); c.x = q.x; c.y = q.y; conta.spostati++; spostati.push(nome + ' #' + num); toccati.add(b.id) }
    posati.push(Object.assign(marc(q), { marc: true }))
    // il filo per il lungo dentro una fascia che non contiene la sua punta
    const vert = dir === 'down' || dir === 'up'
    const L = vert ? { x: q.x + MARK / 2 - 0.5, y: q.y, w: 1, h: q.h } : { x: q.x, y: q.y + MARK / 2 - 0.5, w: q.w, h: 1 }
    const punta = dir === 'down' ? { x: L.x, y: q.y + q.h } : dir === 'up' ? { x: L.x, y: q.y } : dir === 'right' ? { x: q.x + q.w, y: L.y } : { x: q.x, y: L.y }
    for (const f of fasce) {
      if (!ov(L, f, -0.5)) continue
      const lungo = vert ? (f.h > f.w * 1.5 && f.h > 12) : (f.w > f.h * 1.5 && f.w > 12)
      const contiene = punta.x >= f.x - 1 && punta.x <= f.x + f.w + 1 && punta.y >= f.y - 1 && punta.y <= f.y + f.h + 1
      if (lungo && !contiene) { conta.lunghi++; conflitti.push(nome + ' #' + num + ' filo lungo dentro ' + f.n.slice(9)) }
    }
  }
  // lo specimen contiene i pallini, con 16 di aria (come anatomia_callout.js) — solo dove si è spostato qualcosa
  if (!toccati.has(b.id)) continue
  let top = 0, bot = sp.height, left = 0, right = sp.width
  for (const k of sp.children) { if (k.visible === false) continue; top = Math.min(top, k.y - OUT); bot = Math.max(bot, k.y + k.height + OUT); left = Math.min(left, k.x - OUT); right = Math.max(right, k.x + k.width + OUT) }
  if (top < 0) { sp.paddingTop -= top; for (const k of sp.children) if (k.layoutPositioning === 'ABSOLUTE') k.y -= top }
  if (bot > sp.height) sp.paddingBottom += bot - sp.height
  if (left < 0 || right > sp.width) {
    const col = sp.parent, extra = Math.ceil(Math.max(-left, right - sp.width)) * 2
    const x0 = sp.children.find(k => k.layoutPositioning !== 'ABSOLUTE').x
    col.resize(col.width + extra, col.height)
    const dx = sp.children.find(k => k.layoutPositioning !== 'ABSOLUTE').x - x0
    for (const k of sp.children) if (k.layoutPositioning === 'ABSOLUTE') k.x += dx
  }
}
if (PROVA) throw new Error('PROVA ' + JSON.stringify({ conta, spostati, conflitti, blocchi: [...toccati] }))
return { conta, spostati, conflitti, blocchi: [...toccati] }
