// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=13803-5119
// source=kit_posteit_current/pages/posteit-area/form-generic/form-02.shtml
// component=.atom/content-pattern
import figma from 'figma'

const instance = figma.selectedInstance

// L'ONDA AZZURRA sotto la fascia dell'intestazione — la sagoma segnalata
// dall'utente il 13/08. **Non è un elemento: è lo pseudo-elemento**
// `#content-abstract.concept-app.content-pattern::after` (core.css 8669-8692),
// e per questo il template non emette un `<div>` ma le due classi che lo
// accendono, che vanno sul `.content` dell'intestazione.
//
// Forma: largo quanto la banda, alto 120, `bottom: -120px` — cioè **attaccato
// sotto** il blocco e fuori dal flusso: non occupa spazio e non muove nessuna
// altezza, che è la ragione per cui la sua assenza non si vedeva in nessun
// confronto di altezze. Dentro, il PNG a grandezza naturale (3300×800) con
// `background-position: center bottom` e `background-size: auto`: se ne vedono
// le ultime 120 righe, centrate.
const pattern = instance.getEnum('pattern', {
  '01': 'pattern-01',
  '02': 'pattern-02',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ⚠ NON VA ISTANZIATO A xs. Sotto 768 il kit spegne l'onda
//    (`background-image: none !important`, core.css 12892): metterla nelle
//    varianti xs dei blocchi abstract disegna una cosa che il kit non rende.
// 2) ⚠ SU `.mode-reverse` NON È QUESTA SAGOMA. Con quella classe il kit rende
//    una figura diversa — alta 28, a `bottom: 0`, `background-position: top
//    center`, e a xs due forme fatte solo di `box-shadow` bianca
//    (core.css 8695-8703 e 12901-12920). Le due pagine dell'area clienti sono
//    entrambe `mode-reverse`, quindi per loro questo componente è quello
//    sbagliato: serve il suo gemello — che dal 15/08 **esiste**,
//    `.atom/content-pattern/reverse` (14014:5341), col filetto bianco alto 28
//    per sm·md·lg. La forma di xs resta un VECTOR dentro `abstract/my-poste`,
//    perché è fatta di box-shadow e non di immagine.
// 3) `concept-app` È UN PREREQUISITO, non un contorno: il selettore è
//    `#content-abstract.concept-app.content-pattern::after` e senza quella
//    classe la regola non aggancia. Non è modellato come dipendenza.
// 4) IL CARRIER SUI CONSUMATORI È QUESTA STESSA ISTANZA. Sui tre `abstract/*`
//    che ospitano l'onda la property è un BOOLEAN `content-pattern`, che non
//    sa dire quale dei due disegni; ma ogni variante da sm in su **contiene
//    un'istanza di questo set** (il layer `content-pattern ::after`), che
//    l'asse ce l'ha. Il booleano governa la visibilità, l'istanza il numero: i
//    tre template leggono il secondo dall'istanza annidata invece di emettere
//    `pattern-01` per maggioranza.
//    Vale come metodo, non solo come caso: prima di aggiungere una property a
//    un consumatore, guarda se il carrier non sia già dentro di lui.
export default {
  example: figma.code`<div class="content concept-app content-pattern ${pattern} display-pop" id="content-abstract">…</div>`,
  id: 'atom-content-pattern',
  metadata: {
    nestable: true,
    props: { pattern },
  },
}
