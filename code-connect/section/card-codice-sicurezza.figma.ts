// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2760-5000
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=card/codice-sicurezza
import figma from 'figma'

const instance = figma.selectedInstance

// IL COMPONENTE NON HA CONTROPARTE NEL KIT.
//
// Ricerca esaustiva e case-insensitive su tutti gli `.html`, `.shtml` e `.scss`
// del kit per `cvv`, `cvc`, `codice sicurezza`, `security code`, `retro della
// carta`, `tre cifre`: ZERO risultati. Non esiste nessuna classe, nessun campo
// etichettato "codice di sicurezza", nessun componente "carta con codice".
//
// I costrutti più vicini, e perché NON sono questo:
//   - `.payment-card` (cards-payment-00.html e seguenti) sono solo illustrazioni
//     SVG inline di carte dentro un <a>, senza nessun campo;
//   - il blocco QR di pills-light-login.html righe 63-80 ha un timer di validità
//     ma è il login con QR, non un codice di sicurezza;
//   - la checklist dei criteri password
//     (pills-light-genericform-otherelements.html righe 198-253) è un
//     password-strength, altra cosa.
//
// Emetto quindi la forma minima che il DLS può esprimere: un campo di testo
// standard dentro il suo `.form-group`, che è ciò che le dipendenze dichiarate
// in Figma (`input-field/default`) lasciano intendere. È una RICOSTRUZIONE, non
// markup del kit — vedi DIVERGENZE punto 1.
//
// ATTENZIONE — varianti breakpoint.
// Non essendoci markup di riferimento non c'è nulla di responsive da esprimere:
// tutti i valori mappano a stringa vuota — mappati TUTTI, così nessuno resta
// `undefined` — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NON C'È MARKUP DI RIFERIMENTO. Questo template è l'unico di tutta la
//    libreria a emettere una ricostruzione invece del markup del kit, perché il
//    kit non ha nulla da riprodurre. Va deciso col team: o il componente si
//    implementa nel DLS — e allora questo template va riscritto sul markup vero —
//    o va rimosso da Figma. Finché resta così, quello che emetto NON è
//    verificato.
// 2) IL CAMPO CVV HA REQUISITI CHE UN `input` GENERICO NON COPRE:
//    `inputmode="numeric"`, `maxlength="3"` (o 4 per American Express),
//    `autocomplete="cc-csc"` e `type="password"` o meno a seconda della policy.
//    Nessuno di questi è modellato in Figma né presente nel kit. Li emetto
//    perché sono il minimo per un campo di questo tipo, ma vanno confermati.
// 3) `input-field/default`, `button/href` e `single-button/on-light` sono
//    dichiarati fra le dipendenze ma sono TUTTI E TRE di LIBRERIE ESTERNE a
//    questo file, senza Code Connect. Gli equivalenti interni esistono —
//    `text-field/text-field` e `button/default/on-light` — e vanno sostituiti in
//    Figma.
// 4) MANCA L'AIUTO VISIVO. Un campo codice di sicurezza si accompagna quasi
//    sempre a un'illustrazione che mostra dove trovare il numero sulla carta:
//    in Figma non c'è, e nel kit nemmeno. Da valutare.
export default {
  example: figma.code`
    <div class="form-group form-group-abs">
      <label for="codice-sicurezza-01" class="control-label stable">Codice di sicurezza</label>
      <input type="text" class="form-control" id="codice-sicurezza-01" inputmode="numeric" maxlength="3" autocomplete="cc-csc" placeholder="CVV" aria-describedby="codice-sicurezza-01-help">
      <small id="codice-sicurezza-01-help" class="note">Le tre cifre sul retro della carta</small>
    </div>
  `,
  id: 'card-codice-sicurezza',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
