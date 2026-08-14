// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2250-6420
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=.pattern/password/requirements
import figma from 'figma'

const instance = figma.selectedInstance

// La checklist dei criteri della password: sei riquadri che diventano verdi via
// via che la password li soddisfa (pills-light-genericform-otherelements.html
// righe 192-259).
//
// ⚠ QUESTO NON È UN COMPONENTE, È UNA VETRINA — e il suo asse lo dice. Il
// prefisso `.pattern/` in questo file marca i campionari, e `breakpoint` qui
// **è un asse della vetrina, non del requisito**: serve a mostrare come le sei
// righe si dispongono nella griglia, non a far variare il singolo criterio.
// Per questo `all` è uno dei valori: è la colonna che li mostra tutti insieme,
// e non corrisponde a nessuna larghezza.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
  all: '',
})

// Le righe sono istanze di `password/requirement`, che ha già il suo template:
// le risolvo per id Code Connect. `executeTemplate()` torna `ResultSection[]`:
// si interpola, non si concatena con `+` o `.join()`.
const criteri = instance.findConnectedInstances((node) => node.codeConnectId() === 'password-requirement')

function criterioAt(index: number) {
  const criterio = criteri[index]
  if (criterio && criterio.type === 'INSTANCE') {
    return criterio.executeTemplate().example
  }
  return ''
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LA GRIGLIA È DELLA PAGINA, non della checklist: nel kit la riga è
//    `equalize-wrap equalize-wrap-1 g-2 mb-4` con celle `col-sm-6 col-lg-4`,
//    cioè due colonne da sm e tre da lg. La emetto perché senza di essa i sei
//    riquadri stanno in colonna e la vetrina non mostra niente, ma è una
//    decisione della composizione.
// 2) `equalize-wrap-1` È JAVASCRIPT, e a xs è SPENTO. Pareggia le altezze dei
//    membri del gruppo scrivendo `min-height`, e sotto 768 si disattiva
//    (`utilita.js:315`). In Figma si riproduce con `layoutSizingVertical: FILL`
//    sui figli — ma **solo da sm**, perché a xs il kit lascia le altezze
//    diverse. Non è modellato.
// 3) LO STATO DI OGNI CRITERIO È `role="alert"` PIÙ UN TESTO `sr-only`, non un
//    colore: il kit scrive «Criterio di sicurezza soddisfatto: » o «non
//    soddisfatto: » dentro uno `<span class="sr-only">`, e il verde è solo la
//    conferma visiva. Chi implementa dal disegno emette il colore e perde
//    l'annuncio, che è l'unica parte che funziona senza vedere.
// 4) SE QUESTA VETRINA VA MAPPATA È UNA DOMANDA APERTA. Un campionario non è
//    riusabile per definizione — chi lo istanzia si porta in pagina sei
//    criteri di esempio. Il template esiste perché il pattern *rende* qualcosa
//    nel kit, ma la voce giusta potrebbe essere ritirarlo e tenere solo
//    `password/requirement`, che è il componente vero.
export default {
  example: figma.code`
    <div class="row equalize-wrap equalize-wrap-1 g-2 mb-4">
      <div class="col-sm-6 col-lg-4">${criterioAt(0)}</div>
      <div class="col-sm-6 col-lg-4">${criterioAt(1)}</div>
      <div class="col-sm-6 col-lg-4">${criterioAt(2)}</div>
      <div class="col-sm-6 col-lg-4">${criterioAt(3)}</div>
      <div class="col-sm-6 col-lg-4">${criterioAt(4)}</div>
      <div class="col-sm-6 col-lg-4">${criterioAt(5)}</div>
    </div>
  `,
  id: 'pattern-password-requirements',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
