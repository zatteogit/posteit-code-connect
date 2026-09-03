// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12580-47
// source=kit_posteit_current/pages/posteit/home.shtml
// component=.layout-body
import figma from 'figma'

const instance = figma.selectedInstance

// LO SCHELETRO (`layout/page-shell`): ospita i tre slot principali della pagina
// (skip link, header, main, footer).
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
const intestazione = instance.getSlot('header')
const contenuto = instance.getSlot('main')
const footer = instance.getSlot('footer')

// `tabindex="-1"` sul `<main>` NON È DECORATIVO: è ciò che rende efficace il
// primo salto. Senza, il browser sposta la vista ma non il focus, e chi naviga
// da tastiera riparte dall'inizio della pagina — il link sembra funzionare e
// non fa nulla. Per questo è cablato qui e non è un parametro.
// ⚠ NON e' un parametro, e il gate lo ha detto: il template leggeva
// `mostra-skip-link`, che il componente NON dichiara — `getBoolean` su una
// property inesistente torna `undefined`, cioe' falsy, quindi i tre skip link
// non venivano emessi MAI. Il markup restava valido e nessuno se ne accorgeva.
// Nel kit `nav#skiplink` sta su 55 pagine su 55: e' incondizionato, e per
// questo qui e' cablato invece di essere letto.

// Lo sfondo di pagina è una CLASSE SUL `<body>` (`pattern-simple-01` &c.), non
// un elemento: è `.pattern/page-background` a modellarlo. Qui il booleano dice
// solo se la pagina ne ha uno — 15 delle 54 ce l'hanno — e la scelta di quale
// sta su quel componente. Emetto `pattern-simple-01`, che ne copre 13 su 15.
const mostraSfondo = instance.getBoolean('mostra-sfondo')
const bodyClasses = ['no-js', mostraSfondo ? 'pattern-simple-01' : ''].filter(Boolean).join(' ')

const skipLinks = figma.code`
    <nav id="skiplink" aria-label="Navigazione di pagina">
      <ul>
        <li><a class="skip-link sr-only-focusable-abs" href="#accessibility-anchor">Passa al contenuto</a></li>
        <li><button id="skipBtnHelp" class="skip-link sr-only-focusable-abs">Apri la barra di assistenza</button></li>
        <li><a class="skip-link sr-only-focusable-abs" href="#footer">Passa al footer</a></li>
      </ul>
    </nav>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) GLI SKIP LINK SONO SOVRAPPOSTI, E IL DISEGNO NON PUÒ MOSTRARLO. Nel DOM
//    le voci sono in `position: absolute` a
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
    props: { mostraSfondo },
  },
}
