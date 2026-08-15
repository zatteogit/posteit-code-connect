// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=14014-5341
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=.atom/content-pattern/reverse
import figma from 'figma'

// IL GEMELLO REVERSE DELLA SAGOMA — `#content-abstract.concept-app.mode-reverse
// .content-pattern::after` (core.css 8695-8703).
//
// ⚠ NON È UNA VARIANTE DI `.atom/content-pattern`, ed è la ragione per cui è un
// componente a parte. Le due forme condividono la classe e nient'altro:
//   onda     -> azzurra, alta 120, `bottom: -120px`: SBORDA sotto la fascia e la
//               card ci si appoggia sopra;
//   filetto  -> bianco, alto 28, `bottom: 0`: sta DENTRO il bordo basso.
// Chi le tratta come due valori di un asse si aspetta che una sia «l'altra più
// piccola», e sbaglia sia l'altezza sia il verso sia il colore.
//
// Come il gemello, **non è un elemento**: è uno pseudo-elemento, quindi il
// template non emette un `<div>` ma le classi che lo accendono, che vanno sul
// `.content` dell'intestazione. `mode-reverse` è parte del selettore, non un
// contorno: senza, si accende l'altra sagoma.

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ⚠ VALE DA sm IN SU, E A xs C'È UN'ALTRA COSA ANCORA. Sotto 768 la stessa
//    coppia di pseudo-elementi rende **due mezze ellissi** — `width: 110%`
//    (412,5 su una banda da 375), `height: 100`, `border-radius: 0 0 50% 50%` —
//    che sono **trasparenti**: la loro unica resa è una `box-shadow` bianca
//    senza sfocatura spostata di `(-90,+56)` e `(+180,+56)`
//    (core.css 12901-12920). È la stessa tecnica dell'ellisse di Concept A, e
//    la stessa trappola: leggere i numeri dell'elemento descrive con precisione
//    una figura che non c'è. Quella forma è modellata come VECTOR dentro
//    `abstract/my-poste` variante xs e **non passa da qui** — quindi questo
//    componente non va istanziato a xs.
// 2) NON ESISTE UN `pattern-02` REVERSE. Entrambe le pagine reverse del kit —
//    `myposte/index` e `myposte/profilo` — sono `pattern-01`, e per questo qui
//    non c'è l'asse `pattern` che il gemello ha. Se ne comparisse un secondo,
//    l'asse va aggiunto qui e non lì.
// 3) `myposte/profilo` NON PUÒ USARLO OGGI. È modellata con
//    `abstract/default-12col`, che non ha nessun nodo reverse: a xs non può
//    mostrare la sagoma e a sm+ mostrava quella sbagliata. Non è un valore da
//    cambiare, è il componente sbagliato per quella pagina.
// 4) IL FONDO DELLA FASCIA È `#F2F8FF` a tutte le bande, e non è di questo
//    componente: lo porta `.concept-app.mode-reverse` (core.css 12896). Un
//    filetto bianco su fondo bianco non si vede — è la ragione per cui questa
//    sagoma sembra assente in uno screenshot ridotto.
export default {
  example: figma.code`<div class="content concept-app mode-reverse content-pattern pattern-01 display-pop" id="content-abstract">…</div>`,
  id: 'atom-content-pattern-reverse',
  metadata: {
    nestable: true,
  },
}
