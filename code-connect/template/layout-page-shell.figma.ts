// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12580-47
// source=kit_posteit_current/pages/posteit/home.shtml
// component=layout/page-shell
import figma from 'figma'

const instance = figma.selectedInstance

// LO SCHELETRO, ed è il componente che `code-connect/pagine/README.md` chiedeva
// da luglio: «il modo giusto di risolverla è un componente `layout/page-shell`
// in Figma, con tre slot, che se li porti dietro». Ora esiste, e questo è il
// suo template.
//
// Cosa ci mette dentro il kit, uguale su tutte e 54 le pagine (home.shtml
// righe 9-493):
//   nav#skiplink                                    ← i salti da tastiera
//   <header class="sticky"> > .sticky-wrap          ← l'intestazione
//   <main id="accessibility-anchor" tabindex="-1">  ← il contenuto
//   <aside>…                                        ← i pannelli offcanvas
//   <footer id="footer">
//
// I tre pezzi che nessun altro componente disegna — e che quindi si
// dimenticano a ogni implementazione — sono gli skip link, l'ancora del
// `<main>` e gli `<aside>`. I primi due li porta questo componente; i terzi
// no, ed è una scelta: sono sovrapposizioni, e si compongono con
// `Offcanvas/Default` SOPRA la pagina invece che dentro il suo flusso.
const intestazione = instance.getSlot('Intestazione')
const contenuto = instance.getSlot('Contenuto')
const footer = instance.getSlot('Footer')

// `tabindex="-1"` sul `<main>` NON È DECORATIVO: è ciò che rende efficace il
// primo salto. Senza, il browser sposta la vista ma non il focus, e chi naviga
// da tastiera riparte dall'inizio della pagina — il link sembra funzionare e
// non fa nulla. Per questo è cablato qui e non è un parametro.
const mostraSkipLink = instance.getBoolean('mostra-skip-link')

// Lo sfondo di pagina è una CLASSE SUL `<body>` (`pattern-simple-01` &c.), non
// un elemento: è `.pattern/page-background` a modellarlo. Qui il booleano dice
// solo se la pagina ne ha uno — 15 delle 54 ce l'hanno — e la scelta di quale
// sta su quel componente. Emetto `pattern-simple-01`, che ne copre 13 su 15.
const mostraSfondo = instance.getBoolean('mostra-sfondo')
const bodyClasses = ['no-js', mostraSfondo ? 'pattern-simple-01' : ''].filter(Boolean).join(' ')

// Gli skip link sono istanze figlie di `.atom/skip-link`, gia' mappato: le
// risolvo per id Code Connect invece di riscriverle. Condividono il nome del
// layer, quindi `findConnectedInstance` restituirebbe sempre la prima.
// `executeTemplate()` torna `ResultSection[]`: si interpola, non si concatena.
const salti = instance.findConnectedInstances((node) => node.codeConnectId() === 'atom-skip-link')

function saltoAt(index: number) {
  const salto = salti[index]
  if (salto && salto.type === 'INSTANCE') {
    return salto.executeTemplate().example
  }
  return ''
}

const skipLinks = mostraSkipLink
  ? figma.code`
    <nav id="skiplink" aria-label="Navigazione di pagina">
      <ul>${saltoAt(0)}${saltoAt(1)}${saltoAt(2)}</ul>
    </nav>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) GLI SKIP LINK SONO SOVRAPPOSTI, E IL DISEGNO NON PUÒ MOSTRARLO. Misurato
//    dal DOM su tutte e 54 le pagine: le voci sono in `position: absolute` a
//    `top: 10, left: 0` rispetto al `<nav>`, cioè **tutte nello stesso punto**.
//    Se ne vede una per volta, quella che ha il focus. Una board che le
//    disegna in fila descrive una cosa che non accade mai; se il componente le
//    impila, va scritto sul componente perché nessuno «corregga» l'allineamento.
// 2) `<header class="sticky">` E `.sticky-wrap` NON SONO MODELLATI. Sono ciò
//    che tiene l'intestazione ancorata allo scroll, e appartengono a lei, non
//    alla pagina: li emetto attorno allo slot, ma il componente `header` non
//    li dichiara. Se un giorno li porta lui, vanno tolti da qui — è l'unico
//    punto in cui questi due template si sovrappongono.
// 3) IL MENU DEI SITI STA DENTRO `<header>` MA FUORI DA `.sticky-wrap`: non
//    scorre con la barra. Non è modellato né qui né sull'header. Non lo
//    emetto, ma è la ragione per cui `<header>` non può essere un solo slot
//    piatto.
// 4) L'`id` DEL `<body>` IDENTIFICA LA PAGINA (`#homepage`, …) ed è usato dal
//    CSS per gli scostamenti per-pagina. Nessuna property: emetto un
//    segnaposto. `no-js` invece è corretto che sia costante — la toglie il JS
//    all'avvio, ed è ciò che permette i fallback per chi non ha JavaScript.
// 5) GLI `<aside>` OFFCANVAS NON SONO QUI, per scelta (vedi sopra). Ma il
//    secondo skip link punta a `#assistenza-side`, che è l'id di uno di essi:
//    una pagina che monta questo scheletro senza montare l'offcanvas ha un
//    salto che non atterra da nessuna parte. Il legame va documentato.
export default {
  example: figma.code`
    <body id="nome-pagina" class="${bodyClasses}">${skipLinks}
      <header class="sticky">
        <div class="sticky-wrap">${intestazione}</div>
      </header>
      <main id="accessibility-anchor" tabindex="-1">${contenuto}</main>
      <footer id="footer">${footer}</footer>
    </body>
  `,
  id: 'layout-page-shell',
  metadata: {
    nestable: false,
    props: { mostraSkipLink, mostraSfondo },
  },
}
