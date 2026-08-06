// Verifica le ancore strutturate contro il kit RENDERIZZATO, e sa anche trovarle.
//
// PERCHÉ ESISTE. `gate_fedelta.mjs` conta quante famiglie portano un'ancora
// misurabile (`@ancora sel="…" pagina="…"`), ma non può sapere se quell'ancora
// dice il vero: è Node, non vede il kit renderizzato. E un'ancora sbagliata è
// peggio di nessuna ancora — fa misurare l'elemento sbagliato e produce un
// verde falso, che è l'unico esito che nessuno va a ricontrollare.
//
// Fa due cose, e la seconda serve a produrre la prima:
//
//   --verifica            per ogni famiglia con `@ancora`, apre la pagina citata
//                         e controlla che il selettore risolva. Riporta quanti
//                         elementi trova e quanti ne RENDONO davvero (il kit è
//                         pieno di `hidden-xs`/`hidden-sm`: un nodo che esiste
//                         nel DOM e non rende non è un'ancora).
//   --cerca "<sel>"       cerca quel selettore in TUTTE le pagine di produzione e
//                         dice dove compare e quante volte. È il modo di scoprire
//                         `pagina=` invece di indovinarla, e di misurare la forza
//                         dell'ancora: zero pagine di produzione = solo-vetrina o
//                         morta, comunque non «produzione».
//   --proponi <file.tsv>  la stessa cosa per N selettori in UNA passata. Il file ha
//                         righe `famiglia⇥selettore`; l'uscita è la riga `@ancora`
//                         già pronta, con la pagina che ne rende di più. Ogni
//                         pagina viene caricata UNA volta e vi si valutano tutti i
//                         selettori: il costo è 50 caricamenti in tutto, non 50 per
//                         selettore — che è la differenza fra farlo e non farlo.
//
// USO
//   node tools/gate/ancore.mjs --verifica
//   node tools/gate/ancore.mjs --cerca ".btn.btn-link" [--larghezza=1200]
//   node tools/gate/ancore.mjs --proponi scratchpad/gate/candidati.tsv
//
// Esce 1 se una verifica fallisce. Le pagine inlinate (`__gate_*.html`) sono
// temporanee, stanno in gitignore e vengono cancellate alla fine.

import { readFileSync, readdirSync, existsSync, writeFileSync, unlinkSync, statSync } from 'node:fs'
import { join, basename, relative } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { utility, STATO, modificatoreDi } from './utility.mjs'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const KIT = join(ROOT, 'kit_posteit_current')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const PORTA = 8090
const LARGHEZZA = Number((process.argv.find(a => a.startsWith('--larghezza=')) || '').split('=')[1]) || 1200

// ─────────────────────────────────────────────────────────────────────────────
// Il Chromium di Playwright: il path cambia fra le macchine, quindi si cerca.
// Trovarlo per tentativi e fallire con un messaggio chiaro è meglio che
// incastonare `/opt/pw-browsers/chromium-1194/…`, che è già stato rotto una volta.
// ─────────────────────────────────────────────────────────────────────────────
function trovaChromium() {
  const basi = ['/opt/pw-browsers']
  for (const b of basi) {
    if (!existsSync(b)) continue
    for (const d of readdirSync(b)) {
      for (const c of [join(b, d, 'chrome-linux', 'chrome'), join(b, d, 'chrome-linux', 'headless_shell')]) {
        if (existsSync(c)) return c
      }
    }
  }
  throw new Error('Chromium di Playwright non trovato sotto /opt/pw-browsers')
}

// Le pagine di PRODUZIONE, e — con `--anche-vetrina` — anche quelle di vetrina.
//
// La distinzione resta, e conta: la forza dell'ancora e' diversa e il cancello la
// riporta. Ma «non rende in produzione» non vuol dire «non va modellato»: la
// direttiva del 04/08 dice che tutto cio' che il kit rende, demo comprese, va in
// Figma nella forma corretta. Cercando solo in produzione, diciassette famiglie
// — modale, slider, upload, OTP, select, textarea, square-control, i toggle, le
// didascalie di tabella — restavano senza ancora non perche' non ne abbiano una,
// ma perche' la si cercava dove non c'e'.
const VETRINA = process.argv.includes('--anche-vetrina')
const eVetrina = p => basename(p).startsWith('ui-elements')
function pagineProduzione() {
  const out = []
  const cammina = d => {
    for (const n of readdirSync(d)) {
      if (n.startsWith('__')) continue
      const p = join(d, n)
      if (statSync(p).isDirectory()) cammina(p)
      else if (n.endsWith('.shtml') && (VETRINA || !eVetrina(n))) out.push(p)
    }
  }
  cammina(join(KIT, 'pages'))
  return out
}

const slug = p => '__gate_' + relative(join(KIT, 'pages'), p).replace(/[/\\]/g, '_').replace(/\.shtml$/, '') + '.html'

function inlinea(pagine) {
  const fatte = []
  for (const p of pagine) {
    const rel = '/' + relative(KIT, p)
    const out = slug(p)
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), rel, out], { cwd: ROOT })
    fatte.push({ sorgente: rel, file: out })
  }
  return fatte
}

async function conBrowser(fn) {
  const { chromium } = await import('playwright-core')
  const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
  await new Promise(r => setTimeout(r, 700))
  const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage({ viewport: { width: LARGHEZZA, height: 900 } })
    return await fn(page)
  } finally {
    await browser.close()
    server.kill()
  }
}

// Quanti elementi corrispondono, e quanti RENDONO. La distinzione non è
// pedanteria: il kit nasconde con `hidden-xs`/`hidden-sm` e con `sr-only`, e un
// elemento presente nel DOM ma non reso non è ciò che il componente modella.
async function conta(page, url, sel) {
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  return await page.evaluate(s => {
    let nodi
    try { nodi = Array.from(document.querySelectorAll(s)) } catch (e) { return { errore: String(e.message || e) } }
    let resi = 0
    for (const n of nodi) {
      const r = n.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) resi++
    }
    return { trovati: nodi.length, resi }
  }, sel)
}

function pulisci(fatte) {
  for (const f of fatte) { const p = join(KIT, f.file); if (existsSync(p)) unlinkSync(p) }
}

// ─────────────────────────────────────────────────────────────────────────────
const modo = process.argv.includes('--verifica') ? 'verifica'
  : (process.argv.includes('--cerca') ? 'cerca'
  : (process.argv.includes('--proponi') ? 'proponi'
  : (process.argv.includes('--discrimina') ? 'discrimina'
  : (process.argv.includes('--dai-template') ? 'dai-template'
  : (process.argv.includes('--dalle-descrizioni') ? 'dalle-descrizioni' : null)))))
if (!modo) {
  console.error('Uso: node tools/gate/ancore.mjs --verifica | --cerca "<sel>" | --proponi <file.tsv> | --discrimina <file.tsv> | --dai-template | --dalle-descrizioni [--larghezza=1200]')
  process.exit(2)
}

// ─────────────────────────────────────────────────────────────────────────────
// --discrimina: un'ancora che RISOLVE non è ancora un'ancora
//
// `--proponi` risponde a «il selettore rende in produzione?». È una condizione
// necessaria e la si scambia facilmente per sufficiente: il template di
// `stepper` ha per radice `<div class="mb-2">`, e `.mb-2` rende su 23 pagine.
// Scriverlo come ancora fa passare il cancello misurando un margine a caso —
// il verde falso che questo file esiste per impedire.
//
// Il criterio aggiuntivo è la DISCRIMINAZIONE, e si misura: si guardano gli
// elementi che il selettore prende sulla pagina dichiarata e si chiede se sono
// LA STESSA COSA. Due segnali oggettivi, nessuno dei due opinabile:
//   · quante `class` COMPLETE distinte hanno — un selettore che prende
//     `mb-2`, `mb-2 text-center` e `row mb-2` sta prendendo tre cose diverse;
//   · quanti tag distinti — `.icon` su `<a>`, `<span>` e `<i>` idem.
// Un componente legittimamente ripetuto (13 `.form-check` in un form) dà molte
// occorrenze ma UNA firma: la ripetizione non è il difetto, l'eterogeneità sì.
// ─────────────────────────────────────────────────────────────────────────────
// Le ancore gia' scritte, lette dai dump: servono come elenco dei vicini.
function ancoreDaiDump() {
  const out = []
  for (const f of readdirSync(DUMPS)) {
    if (!f.startsWith('figma-') || !f.endsWith('.json')) continue
    const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
    const iN = d.campi.indexOf('nome'), iS = d.campi.indexOf('sel'), iP = d.campi.indexOf('pagina')
    for (const r of d.famiglie) if (r[iS]) out.push({ famiglia: r[iN], sel: r[iS], pagina: r[iP], page: d.page })
  }
  return out
}

if (modo === 'discrimina') {
  const ancoreScritte = ancoreDaiDump()
  const file = process.argv[process.argv.indexOf('--discrimina') + 1]
  if (!file || !existsSync(file)) { console.error('--discrimina vuole un file TSV (famiglia⇥selettore⇥pagina)'); process.exit(2) }
  const cand = readFileSync(file, 'utf8').split('\n').map(r => r.trim()).filter(Boolean)
    .map(r => { const [famiglia, sel, pagina] = r.split('\t'); return { famiglia, sel, pagina } })
    .filter(c => c.famiglia && c.sel && c.pagina)

  // Si carica UNA volta ogni pagina citata, non una volta per candidato.
  const perPagina = new Map()
  for (const c of cand) { if (!perPagina.has(c.pagina)) perPagina.set(c.pagina, []); perPagina.get(c.pagina).push(c) }
  const fatte = inlinea([...perPagina.keys()].map(p => join(KIT, p.replace(/^\//, ''))))

  const esiti = await conBrowser(async page => {
    const out = []
    for (const f of fatte) {
      await page.goto(`http://localhost:${PORTA}/${f.file}`, { waitUntil: 'domcontentloaded' })
      const lista = perPagina.get(f.sorgente) || []
      const r = await page.evaluate(l => l.map(c => {
        let nodi
        try { nodi = Array.from(document.querySelectorAll(c.sel)) } catch (e) { return { famiglia: c.famiglia, errore: String(e.message || e) } }
        const resi = nodi.filter(n => { const b = n.getBoundingClientRect(); return b.width > 0 && b.height > 0 })
        const firme = new Map()
        for (const n of resi) {
          const k = n.tagName.toLowerCase() + '.' + (n.getAttribute('class') || '').trim().split(/\s+/).sort().join('.')
          const b = n.getBoundingClientRect()
          if (!firme.has(k)) firme.set(k, { firma: k, n: 0, box: Math.round(b.width) + '×' + Math.round(b.height) })
          firme.get(k).n++
        }
        return {
          famiglia: c.famiglia, sel: c.sel, pagina: c.pagina,
          resi: resi.length,
          tag: [...new Set(resi.map(n => n.tagName.toLowerCase()))],
          firme: [...firme.values()].sort((a, b) => b.n - a.n),
        }
      }), lista)
      out.push(...r)
    }
    return out
  })
  pulisci(fatte)

  const perNome = new Map(esiti.map(e => [e.famiglia, e]))
  let ok = 0, dubbi = 0
  console.log(`\nDISCRIMINAZIONE — ${cand.length} ancore candidate, larghezza ${LARGHEZZA}\n`)
  for (const c of cand) {
    const e = perNome.get(c.famiglia)
    if (!e || e.errore) { console.log(`  ✗ ${c.famiglia} — ${e ? e.errore : 'non valutata'}`); dubbi++; continue }
    // Più firme NON è di per sé un difetto, ed è qui che il criterio si guadagna
    // il nome: `.tag` prende `tag-success` e `tag-warning`, `.level-value` prende
    // `li.active.level-value`. Quelle sono le VARIANTI della famiglia — cioè
    // esattamente ciò che l'ancora deve coprire. Le classi in più si giudicano:
    // un'utilità o un modificatore che porta il nome della famiglia lasciano
    // l'identità intatta; una classe estranea o un TAG diverso no, e `.slick-active`
    // — che prende 9 slide, 4 slide correnti e 3 pallini di navigazione — è la
    // prova che una classe di stato messa lì da JS non identifica un componente.
    // Si giudicano SOLO le classi che VARIANO fra un match e l'altro. Una classe
    // presente in tutti non distingue niente per costruzione: `.box-messages-medium`
    // prende un elemento solo, che porta anche `box-danger` — quello è il colore
    // di quel sito d'uso, non un'ambiguità del selettore. Al primo giro il
    // controllo guardava TUTTE le classi in più e bocciava nove ancore su
    // quarantasei, otto delle quali con una firma sola: un test che si accende
    // dove non c'è niente da distinguere non sta misurando ciò che dice.
    // `modificatoreDi` legge la convenzione BEM-ish del kit — `tag-success` sotto
    // `.tag` — ma su una radice dal nome generico la convenzione mente:
    // `content-footer` sembra una variante di `.content` e invece è **un'altra
    // famiglia**, che nell'elenco dei candidati sta scritta a chiare lettere
    // (`Footer-MiCo` → `.content.content-footer.content-footer-info`). Se una
    // classe in più compare nel selettore di QUALCUN ALTRO, non è una variante:
    // è il vicino. Senza questo, `abstract/login` passava con `.content`, che su
    // login.shtml prende tre scatole più il piede della pagina.
    // L'elenco dei vicini sono i candidati di QUESTO giro **più le ancore già
    // scritte**: `Footer-MiCo` è stato ancorato in una tornata precedente, non è
    // nel TSV, e senza i dump `abstract/login` passava con `.content` — che su
    // login.shtml prende tre scatole e il piede della pagina.
    const cs = c.sel.split('.').filter(Boolean)
    const altrui = new Set()
    const aggiungi = (nome, sel) => {
      if (!sel || nome === c.famiglia) return
      for (const k of sel.split(/[.\s>]+/).filter(Boolean)) if (!cs.includes(k)) altrui.add(k)
    }
    for (const x of cand) aggiungi(x.famiglia, x.sel)
    for (const x of ancoreScritte) aggiungi(x.famiglia, x.sel)
    const inTutte = e.firme.length
      ? e.firme.map(f => new Set(f.firma.split('.').slice(1))).reduce((a, b) => new Set([...a].filter(x => b.has(x))))
      : new Set()
    const estranee = new Set()
    for (const f of e.firme) {
      for (const x of f.firma.split('.').slice(1)) {
        if (!x || inTutte.has(x) || cs.includes(x) || utility(x) || STATO.has(x)) continue
        if (modificatoreDi(x, cs) && !altrui.has(x)) continue
        estranee.add(x)
      }
    }
    // `<a>` e `<button>` NON contano come due tag. Non è una concessione: il
    // 05/08 (atto 42) il kit è stato misurato a 375·768·992·1200 su 49 proprietà,
    // e **22 combinazioni di classe su 23 rendono identiche** fra i due tag —
    // l'unica eccezione è `.btn-overlay`, che nel kit sta solo su `<a>`. In Figma
    // la scelta è una property (`Is Link`), non una famiglia: contarli separati
    // farebbe bocciare l'ancora giusta di ogni famiglia di bottoni.
    const tagDistinti = new Set(e.tag.map(t => (t === 'a' || t === 'button') ? 'a/button' : t))
    const buono = tagDistinti.size === 1 && estranee.size === 0
    if (buono) ok++; else dubbi++
    console.log(`  ${buono ? '✓' : '⚠'} ${c.famiglia}  \`${c.sel}\``)
    console.log(`      ${e.resi} resi · ${e.firme.length} firme · tag: ${e.tag.join(', ')}`
      + (estranee.size ? ` · estranee: ${[...estranee].join(', ')}` : ''))
    if (!buono) for (const f of e.firme.slice(0, 6)) console.log(`        ${String(f.n).padStart(3)}× ${f.firma}  (${f.box})`)
  }
  console.log(`\n  ${ok} discriminanti, ${dubbi} da guardare a mano.\n`)
  writeFileSync(join(DUMPS, 'discriminazione.json'), JSON.stringify(esiti, null, 1))
  process.exit(0)
}

// ─────────────────────────────────────────────────────────────────────────────
// --dai-template: i selettori NON si indovinano, si estraggono
//
// I 256 template Code Connect sono la misura accumulata delle sessioni passate:
// ciascuno dichiara `// component=`, il `node-id`, il file CSS sorgente e — quel
// che conta qui — **le classi che il componente emette**. Per `link/default` il
// template dice `['btn','btn-xs','btn-default','btn-link']` e annota pure che è
// la forma dominante nel kit (32 occorrenze contro 2). Chi scrive l'ancora a
// mano rifà, peggio, un lavoro già fatto.
//
// Si prendono solo le classi LETTERALI: le variabili (`sizeClass`, `stateClass`,
// `typeClass`) sono per-variante, e un'ancora di famiglia deve identificare la
// famiglia, non una sua variante.
// ─────────────────────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────────────────────
// --dalle-descrizioni: la seconda fonte, per le famiglie che un template non ce
// l'hanno.
//
// Ventiquattro famiglie non hanno nessun template Code Connect — `Media/Default`,
// `Offcanvas/Default`, la famiglia drilldown, la barra carrello. Ma la loro
// DESCRIZIONE in Figma quasi sempre cita gia' la classe del kit: e' la forma «in
// prosa» dell'ancora, scritta nelle sessioni passate. `dump_figma.js` la estrae
// gia' nella colonna `classi`.
//
// Si propone la combinazione PIU' LUNGA di classi citate, perche' e' la piu'
// specifica — ma qui la fiducia e' minore che nei template: una descrizione cita
// anche le classi dei FIGLI e quelle dei parenti, senza distinguerle. E' un
// generatore di candidati, e sono `--proponi` e `--discrimina` a decidere.
if (process.argv.includes('--dalle-descrizioni')) {
  const righe = []
  for (const f of readdirSync(DUMPS).filter(x => x.startsWith('figma-') && x.endsWith('.json'))) {
    const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
    if (!d.campi) continue
    const i = Object.fromEntries(d.campi.map((c, k) => [c, k]))
    for (const r of d.famiglie) {
      if (r[i.sel]) continue                      // ha gia' un'ancora
      const cl = (r[i.classi] || '').split(/\s+/).filter(Boolean)
      if (!cl.length) continue
      // Una classe per volta: le combinazioni le prova `--proponi`, che le
      // misura. Proporre qui una congiunzione di classi che nel markup non
      // stanno mai insieme darebbe un selettore che non trova niente e
      // nasconderebbe quelle che invece funzionano.
      for (const c of cl.slice(0, 4)) righe.push([r[i.nome], '.' + c, ''].join('\t'))
    }
  }
  console.log(righe.join('\n'))
  console.error(`\n${righe.length} candidati da ${new Set(righe.map(r => r.split('\t')[0])).size} famiglie senza ancora, presi dalle CLASSI CITATE NELLA DESCRIZIONE.`)
  console.error(`⚠ Fonte piu' debole dei template: una descrizione cita anche le classi dei figli.`)
  process.exit(0)
}

if (process.argv.includes('--dai-template')) {
  const CC = join(ROOT, 'code-connect')
  const file = []
  const cammina = d => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) cammina(p); else if (n.endsWith('.figma.ts')) file.push(p) } }
  cammina(CC)
  const righe = [], senza = []
  for (const f of file.sort()) {
    const t = readFileSync(f, 'utf8')
    const comp = /^\/\/\s*component=(.+)$/m.exec(t)
    if (!comp) { senza.push([relative(ROOT, f), 'senza `// component=`']); continue }
    const nome = comp[1].trim()
    // Solo le stringhe che sono DAVVERO nomi di classe. Un `const classes` contiene
    // anche ternari (`fullWidthAtXs ? 'btn-xs-expand' : ''`) e stringhe vuote: al
    // primo tentativo ne è uscito `a.btn.btn-xs-expand., truncate ? . :`, che non è
    // un selettore ed è comunque una classe per-variante, non della famiglia.
    // ⚠ LE UTILITY NON SONO DEL COMPONENTE, SONO DELL'ISTANZA.
    //
    // Il 06/08 sei famiglie guardate a mano hanno dato sei ancore difettose, e la
    // specie più numerosa era questa: `advantage-detail-spec/boxed` ancorata a
    // `.advantage-detail-spec.mb-3.mb-sm-2`, `button-group/default` con `mt-md-3`,
    // `tile/content` con `align-content-start.align-content-md-center`. Sono
    // margini e allineamenti che *quell'istanza su quella pagina* aveva, e il
    // template li porta perché è stato scritto copiando un frammento di pagina.
    //
    // Il danno non è cosmetico. `mb-3`/`mb-sm-2` CAMBIANO COL BREAKPOINT (16 → 8):
    // finiscono nella firma misurata come se fossero del componente, e ne esce un
    // «il kit cambia col breakpoint» che è vero dell'istanza e falso della
    // famiglia. Su venti voci della lista «manca l'asse», diciassette erano rumore
    // di questa origine.
    //
    // Il filtro sta QUI e non solo nei template di proposito: è la difesa che
    // regge anche se un template nuovo nasce sporco. Se dopo il filtro non resta
    // nessuna classe, la famiglia va nell'elenco dei muti — **un'ancora mancante è
    // meglio di una sbagliata**, perché la seconda si presenta come verificata.
    const UTILITY = new RegExp([
      '^(m|p)[tblrxy]?-(xs-|sm-|md-|lg-)?(auto|n?\\d+)$', // mb-3, mt-md-3, p-0, mx-auto
      '^(hidden|visible)-(xs|sm|md|lg)(-(up|down))?$',    // hidden-xs, visible-sm
      '^d-(xs-|sm-|md-|lg-)?(none|block|flex|inline|inline-block|inline-flex|table)$',
      '^col(-(xs|sm|md|lg))?-\\d+$', '^col(-(xs|sm|md|lg))?$', '^offset-', '^order-',
      '^row$', '^container$', '^container-fluid$', '^clearfix$',
      '^(align|justify)-(content|items|self)-', '^flex-',
      '^text-(left|center|right|start|end|justify)$',
      '^text-(xs|sm|md|lg)-(left|center|right|start|end)$',
      '^(pull|float)-(left|right|none|start|end)$',
      '^w-100$', '^h-100$', '^mw-100$',
      // ⚠ Anche le utility RESPONSIVE del kit, non solo quelle di Bootstrap.
      // `.advantage-detail-spec.border-xs-bottom.border-sm-bottom` accendeva un
      // bordo a certe bande e non ad altre: in un'ancora è la peggiore specie di
      // rumore, perché produce esattamente il falso «il kit cambia col
      // breakpoint» che questo filtro esiste per impedire.
      '^border-(xs|sm|md|lg)-(top|bottom|left|right|start|end)$',
    ].join('|'))
    // ⚠ E il limite, che va detto perché il filtro non lo copre: **togliere una
    // utility dal SELETTORE non la toglie dall'ELEMENTO.** L'elemento scelto sulla
    // pagina porta comunque le sue classi, e se sono responsive la misura del kit
    // le vede come se fossero del componente. Il filtro rende l'ancora onesta su
    // *che cosa* identifica; per rendere onesta la MISURA bisogna scegliere una
    // pagina in cui l'istanza non abbia utility responsive addosso. Quando la
    // firma di una famiglia scatta senza una regola CSS che lo spieghi, guardare
    // lì per primo.
    const nomeClasse = c => /^[a-z][a-z0-9-]*$/.test(c) && !UTILITY.test(c)
    let classi = []
    // ⚠ LA VARIABILE NON SI CHIAMA SEMPRE `classes`. `Card/simple/default` ha per
    // radice `<div class="${panelClasses}">` e definisce
    // `const panelClasses = ['panel', 'panel-cards', 'panel-cards-default', modeClass]`.
    // Cercando il nome letterale `classes` l'estrattore non la vedeva, e la
    // famiglia finiva fra i 26 "template muti" — che muti non erano: erano
    // interrogati con la chiave sbagliata.
    // Si legge quindi il nome DALLA RADICE e lo si risolve, invece di indovinarlo.
    const es0 = t.search(/^\s*(?:let |const )?example\s*[:=]/m)
    const clRadice = /class="([^"]*)"/.exec(es0 >= 0 ? t.slice(es0) : t)
    const nomiVar = clRadice ? [...clRadice[1].matchAll(/\$\{([A-Za-z_$][\w$]*)\}/g)].map(m => m[1]) : []
    const arr = nomiVar.map(n => new RegExp('const ' + n + '\\s*=\\s*\\[([^\\]]*)\\]').exec(t)).find(Boolean)
      || /const classes\s*=\s*\[([^\]]*)\]/.exec(t)
    if (arr) {
      // I ternari sono modificatori OPZIONALI (`fullWidthAtXs ? 'btn-xs-expand' : ''`):
      // stanno nel template perché una property può accenderli, non perché la
      // famiglia li abbia sempre. In un'ancora di famiglia sono rumore, e sono
      // nomi di classe validi — quindi nessun filtro sulla forma li scarta.
      const senzaTernari = arr[1].replace(/[A-Za-z_$][\w$]*\s*\?[^,]*:[^,]*/g, '')
      classi = [...senzaTernari.matchAll(/'([^']*)'/g)].map(m => m[1]).filter(nomeClasse)
    }
    if (!classi.length) {
      // ⚠ `indexOf('example')` trova PRIMA `icon.executeTemplate().example`, che sta
      // nel corpo di quasi ogni template: da lì usciva `class="icon"` come ancora di
      // tre famiglie diverse. La chiave dell'oggetto è `example:`, coi due punti.
      // ⚠ ANCHE LA FORMA ABBREVIATA. Un template puo' costruire il markup in una
      // variabile e poi scrivere `example,` invece di `example:` — e allora la
      // ricerca di `example:` fallisce, `search` torna -1, e si finisce a
      // scandire il file DALL'INIZIO: su `.building-blocks/list/item` ne usciva
      // `.block.note.fs-extrasmall`, cioe' un frammento definito settanta righe
      // sopra il punto in cui il componente si decide. Un -1 usato come indice
      // non da' errore: allarga la ricerca in silenzio.
      const es = t.search(/^\s*(?:let |const )?example\s*[:=]/m)
      const corpo = es >= 0 ? t.slice(es) : t
      // ⚠ SI PRENDE LA PRIMA `class=`, INTERPOLAZIONI COMPRESE. Il filtro
      // `[^$"]` di prima escludeva l'attributo che contiene un `${…}` — e la
      // regex, non trovandolo, proseguiva fino al `class=` successivo, cioè a un
      // FIGLIO. Su `box-message/default/medium` la radice è
      // `class="box-messages box-messages-medium ${stateClass}"` e ne usciva
      // `.box-body`: il corpo interno, condiviso da TUTTE le box, che in
      // produzione prende quattordici elementi in quattro forme diverse. Il
      // difetto non si vedeva perché il risultato era un selettore valido che
      // rendeva — cioè passava `--proponi`.
      // Le interpolazioni si tolgono DOPO aver scelto l'attributo: `${…}` è una
      // classe per-variante, i letterali attorno sono la famiglia.
      const cl = /class="([^"]*)"/.exec(corpo)
      if (cl) classi = cl[1].replace(/\$\{[^}]*\}/g, ' ').split(/\s+/).filter(nomeClasse)
    }
    // Se non ci sono classi letterali, resta l'ID. `<footer id="footer">` non ha
    // nessuna classe e l'estrattore lo dava per muto — ma `footer#footer` e' il
    // selettore piu' discriminante che esista: uno per pagina, su 50 pagine.
    // Cercato solo come ripiego: la classe dice CHE COSA e' un componente, l'id
    // dice QUALE — e un id interpolato non e' un id, e' un segnaposto.
    if (!classi.length) {
      const es2 = t.search(/^\s*example:/m)
      const idm = /<([a-z][a-z0-9]*)[^>]*\sid="([^"$]+)"/.exec(es2 >= 0 ? t.slice(es2) : t)
      if (idm) { righe.push([nome, idm[1] + '#' + idm[2], (/^\/\/\s*source=(.+)$/m.exec(t) || ['', ''])[1].trim()].join('\t')); continue }
    }
    if (!classi.length) { senza.push([nome, 'nessuna classe letterale ne id nel template']); continue }
    // NIENTE tag. Il primo `<…` dopo `example` è spesso un figlio — su
    // `link/default` è lo `<span class="icon">`, e ne usciva `span.btn.btn-link`,
    // cioè un selettore che non trova niente. Le classi bastano a identificare la
    // famiglia; il tag, dove serve davvero, si aggiunge a mano dopo averlo visto.
    // Terza colonna: il `// source=` del template, cioè il file di markup che la
    // famiglia modella. Non serve al selettore — serve a DISAMBIGUARLO. Sette
    // famiglie `abstract/*` emettono tutte `.content.display-pop`, e per il
    // selettore da solo sono indistinguibili; ma ognuna sta in un include diverso,
    // e la chiusura degli include dice quali pagine di produzione lo tirano dentro.
    // L'ancora ha DUE campi, `sel` e `pagina`: buttare via la seconda metà del
    // discriminante e poi dichiarare ambigue trentuno famiglie è un errore di
    // strumento, non un fatto sul file.
    const src = /^\/\/\s*source=(.+)$/m.exec(t)
    righe.push([nome, classi.map(c => '.' + c).join(''), src ? src[1].trim() : ''].join('\t'))
  }
  console.log(righe.join('\n'))
  if (senza.length) {
    console.error(`\n${senza.length} template senza classi estraibili (vanno guardati a mano):`)
    for (const [a, b] of senza) console.error(`  ${a} — ${b}`)
  }
  console.error(`\n${righe.length} selettori estratti da ${file.length} template.`)
  process.exit(0)
}

if (modo === 'proponi') {
  const file = process.argv[process.argv.indexOf('--proponi') + 1]
  if (!file || !existsSync(file)) { console.error('--proponi vuole un file TSV esistente (famiglia⇥selettore)'); process.exit(2) }
  // Terza colonna facoltativa: le pagine in cui la famiglia PUÒ stare, calcolate
  // da `vaglia.mjs` sulla chiusura degli include del suo `// source=`. Senza il
  // vincolo si sceglie «la pagina che ne rende di più», che su un selettore
  // condiviso da sette `abstract/*` darebbe a tutte e sette la stessa pagina —
  // cioè un'ancora che risolve, discrimina, e indica il componente sbagliato.
  const cand = readFileSync(file, 'utf8').split('\n').map(r => r.trim()).filter(Boolean)
    .map(r => { const [famiglia, sel, pagine] = r.split('\t'); return { famiglia, sel, pagine: pagine ? pagine.split(',').filter(Boolean) : null } })
    .filter(c => c.famiglia && c.sel)
  const pagine = pagineProduzione()
  const fatte = inlinea(pagine)
  const risultati = await conBrowser(async page => {
    const acc = Object.fromEntries(cand.map(c => [c.famiglia, []]))
    for (const f of fatte) {
      await page.goto(`http://localhost:${PORTA}/${f.file}`, { waitUntil: 'domcontentloaded' })
      // TUTTI i selettori su UNA pagina già caricata: è qui che sta il risparmio.
      const r = await page.evaluate(lista => lista.map(c => {
        let nodi
        try { nodi = Array.from(document.querySelectorAll(c.sel)) } catch (e) { return { famiglia: c.famiglia, errore: String(e.message || e) } }
        let resi = 0
        for (const n of nodi) { const b = n.getBoundingClientRect(); if (b.width > 0 && b.height > 0) resi++ }
        return { famiglia: c.famiglia, trovati: nodi.length, resi }
      }), cand)
      for (const x of r) if (x.errore || x.trovati) acc[x.famiglia].push({ pagina: f.sorgente, ...x })
    }
    // Il vincolo si applica DOPO aver raccolto: così il rapporto può dire che il
    // selettore rende anche altrove, invece di far sparire il dato.
    for (const c of cand) {
      if (!c.pagine) continue
      const dentro = acc[c.famiglia].filter(h => c.pagine.includes(h.pagina))
      if (dentro.length) acc[c.famiglia] = dentro
    }
    return acc
  })
  pulisci(fatte)
  console.log(`\nPROPOSTA DI ANCORE — ${cand.length} candidati, ${pagine.length} pagine di produzione, larghezza ${LARGHEZZA}\n`)
  let senza = 0
  for (const c of cand) {
    // A parita' di resa la PRODUZIONE vince sulla vetrina: un'ancora di
    // produzione e' piu' forte, e sceglierla non e' una preferenza estetica —
    // e' il grado di prova che il cancello riporta.
    const hit = risultati[c.famiglia].filter(h => !h.errore).sort((a, b) => {
      const va = eVetrina(a.pagina) ? 1 : 0, vb = eVetrina(b.pagina) ? 1 : 0
      return va - vb || b.resi - a.resi || b.trovati - a.trovati
    })
    const err = risultati[c.famiglia].find(h => h.errore)
    if (err) { console.log(`  ✗ ${c.famiglia}\n      selettore non valido: ${err.errore}`); senza++; continue }
    if (!hit.length || hit[0].resi === 0) {
      senza++
      console.log(`  ✗ ${c.famiglia}`)
      console.log(`      \`${c.sel}\` non RENDE su nessuna pagina di produzione` + (hit.length ? ` (in ${hit.length} sta nel DOM ma nascosto)` : ''))
      continue
    }
    console.log(`  ✓ ${c.famiglia}`)
    console.log(`      @ancora sel="${c.sel}" pagina="${hit[0].pagina}"`)
    console.log(`      ${hit[0].resi} resi su quella pagina; ${hit.length} pagine lo rendono`
      + (eVetrina(hit[0].pagina) ? '  ⚠ SOLO-VETRINA' : ''))
  }
  console.log(`\n  ${cand.length - senza} ancore proposte, ${senza} senza riscontro in produzione.\n`)
  process.exit(senza ? 1 : 0)
}

if (modo === 'cerca') {
  const i = process.argv.indexOf('--cerca')
  const sel = process.argv[i + 1]
  if (!sel) { console.error('--cerca vuole un selettore'); process.exit(2) }
  const pagine = pagineProduzione()
  const fatte = inlinea(pagine)
  const esiti = await conBrowser(async page => {
    const out = []
    for (const f of fatte) {
      const r = await conta(page, `http://localhost:${PORTA}/${f.file}`, sel)
      if (r.errore) { console.error(`selettore non valido: ${r.errore}`); process.exit(2) }
      if (r.trovati) out.push({ pagina: f.sorgente, ...r })
    }
    return out
  })
  pulisci(fatte)
  console.log(`\nSELETTORE  ${sel}   (larghezza ${LARGHEZZA}, ${pagine.length} pagine di produzione)\n`)
  if (!esiti.length) {
    console.log('  NESSUNA pagina di produzione lo rende.')
    console.log('  Non è un errore di per sé: può essere solo-vetrina o morto — ma allora')
    console.log('  la forza dell\'ancora non è «produzione», e va detto nella descrizione.\n')
    process.exit(1)
  }
  esiti.sort((a, b) => b.resi - a.resi || b.trovati - a.trovati)
  for (const e of esiti) console.log(`  ${String(e.resi).padStart(4)} resi / ${String(e.trovati).padStart(4)} nel DOM   ${e.pagina}`)
  const zero = esiti.filter(e => e.resi === 0)
  if (zero.length) console.log(`\n  ⚠ su ${zero.length} pagine l'elemento c'è nel DOM ma NON rende (hidden-*/sr-only): non usarle come \`pagina=\`.`)
  console.log('')
  process.exit(0)
}

// --verifica
if (!existsSync(DUMPS)) { console.error('Mancano i dump: esegui prima tools/gate/dump_figma.js'); process.exit(2) }
const ancore = []
for (const f of readdirSync(DUMPS).filter(x => x.startsWith('figma-') && x.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  if (!d.campi) continue
  const idx = Object.fromEntries(d.campi.map((c, i) => [c, i]))
  for (const rec of d.famiglie) {
    if (rec[idx.sel] && rec[idx.pagina]) ancore.push({ page: d.page, famiglia: rec[idx.nome], sel: rec[idx.sel], pagina: rec[idx.pagina] })
  }
}
if (!ancore.length) {
  console.log('\nNessuna famiglia porta ancora un\'ancora strutturata: non c\'è niente da verificare.')
  console.log('È il punto di partenza del ratchet — il numero da far salire è questo.\n')
  process.exit(0)
}
const daInlineare = [...new Set(ancore.map(a => a.pagina))]
  .map(p => join(KIT, p.replace(/^\//, '')))
  .filter(p => { if (existsSync(p)) return true; console.error(`pagina citata inesistente: ${p}`); return false })
const fatte = inlinea(daInlineare)
const mappa = Object.fromEntries(fatte.map(f => [f.sorgente, f.file]))
const esiti = await conBrowser(async page => {
  const out = []
  for (const a of ancore) {
    const file = mappa[a.pagina.startsWith('/') ? a.pagina : '/' + a.pagina]
    if (!file) { out.push({ ...a, errore: 'pagina non risolta' }); continue }
    out.push({ ...a, ...(await conta(page, `http://localhost:${PORTA}/${file}`, a.sel)) })
  }
  return out
})
pulisci(fatte)

console.log(`\nVERIFICA DELLE ANCORE — ${esiti.length} famiglie con \`@ancora\`, larghezza ${LARGHEZZA}\n`)
let rotte = 0
for (const e of esiti) {
  const ok = !e.errore && e.resi > 0
  if (!ok) rotte++
  console.log(`  ${ok ? 'ok  ' : 'ROTTA'} ${e.famiglia.padEnd(40)} ${e.errore || `${e.resi} resi / ${e.trovati} nel DOM`}   ${e.sel}`)
}
console.log(`\n  ${esiti.length - rotte} ancore verificate, ${rotte} rotte.\n`)
process.exit(rotte ? 1 : 0)
