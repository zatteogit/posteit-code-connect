// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11666-3035
// source=kit_posteit_current/pages/posteit-area/cerca/cerca-spedizioni.shtml
// component=.atom/steps/item
import figma from 'figma'

const instance = figma.selectedInstance

// Una voce della lista di stato spedizione: `<li>` di `ol.steps`
// (core.css:11899-11990, markup cerca-spedizioni.shtml:168 e altre quattro
// occorrenze identiche nella stessa pagina).
//
// ATTENZIONE — nel DLS ci sono DUE "stepper". Questo è la lista dei passi con
// pallini e descrizioni; l'altro è `stepper` (etichetta "Creazione account:
// 1 di 5" + progress-bar) usato nei wizard. Vedi stepper.figma.ts.
//
// Lo stato è una classe sul `<li>`: nessuna, `.active`, `.passed`. Mappo tutti
// e tre i valori, perché un valore non mappato diventerebbe `undefined`.
const state = instance.getEnum('state', {
  default: '',
  active: 'active',
  passed: 'passed',
})

// `ultimo` non produce markup: è `li:last-child::before`, cioè il CSS che
// spegne il tratto verticale dipingendolo di bianco. Esiste in Figma perché
// lì il "figlio ultimo" non è una condizione ma un disegno diverso. Lo leggo
// per poterlo dichiarare, non per emetterlo.
const ultimo = instance.getEnum('ultimo', { true: true, false: false })

const desc = instance.getString('desc')
const detail = instance.getString('detail')

// La classe finisce nell'attributo solo se c'è: `<li class="">` e `<li>` sono
// equivalenti, ma il kit scrive `class=""` sulla prima voce e niente sulle
// altre. Emetto la forma senza attributo quando lo stato è quello di default.
const classAttr = state ? ` class="${state}"` : ''

// DIVERGENZE FIGMA/CODICE.
// 1) IL NUMERO DEL PASSO NON È MODELLATO. Nel markup c'è
//    (`<span class="step-number" aria-hidden="true">6</span>`) ma il CSS lo
//    manda fuori schermo con `text-indent:-9999px`: nel render non si vede
//    nulla, e infatti in Figma il pallino è vuoto. Qui emetto un segnaposto:
//    servirebbe una property TEXT `numero` per farlo scendere dal disegno.
//    Finché non c'è, chi integra deve rinumerare a mano — ed è un attributo
//    `aria-hidden`, quindi un numero sbagliato non lo sente nessuno.
// 2) MANCA IL TESTO PER SCREEN READER. `<span class="step-sr sr-only">` porta
//    l'unico contenuto accessibile della voce ("Dettaglio stato aggiornato
//    al …"): nel disegno non esiste perché è invisibile, ma nel DOM è
//    obbligatorio, e `aria-describedby` lo lega al wrap. Emetto un segnaposto
//    con id progressivo: serve una property TEXT.
// 3) `ultimo` NON HA CONTROPARTE NEL MARKUP. In codice è `:last-child`, quindi
//    si risolve da sé componendo la lista; in Figma è un asse di variante. Se
//    l'ultima voce del disegno non ha `ultimo=true`, il markup emesso resta
//    corretto e a divergere è il disegno.
// 4) LA DATA È UNA STRINGA SOLA. Nel kit `<span aria-hidden="true">` separa
//    " - 12/11/2023 - Ore 10.00" dal luogo, per non farlo leggere due volte
//    (c'è già nello `step-sr`). In Figma `detail` è un testo unico: non posso
//    sapere dove finisce il luogo e comincia la data, quindi emetto tutto
//    dentro lo span esterno e perdo la separazione. Servirebbero due property.
export default {
  example: figma.code`<li${classAttr}>
    <div class="step-content">
        <span class="step-number" aria-hidden="true">1</span>
        <div class="step-content-wrap clearfix" aria-describedby="step-sr-01">
            <span class="step-sr sr-only" id="step-sr-01">Nessun dettaglio per lo stato</span>
            <span class="step-desc">${desc}</span>
            <span class="step-detail">${detail}</span>
        </div>
    </div>
</li>`,
  id: 'atom-steps-item',
  metadata: {
    nestable: true,
    props: { state, ultimo },
  },
}
