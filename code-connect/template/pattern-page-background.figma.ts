// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12890-116781
// source=kit_posteit_current/pages/posteit-area/login/login.shtml
// component=.pattern/page-background
import figma from 'figma'

const instance = figma.selectedInstance

// Lo sfondo di pagina. **Non è un elemento: è una classe sul `<body>`**
// (core.css 7553-7612), e per questo il template non emette un `<div>` ma la
// classe da aggiungere — è `layout/page-shell` a portarla.
//
// L'SVG è 2300×6000 con `background-position: 50% 0%`, `no-repeat`,
// `background-size: auto`: **centrato sul viewport e ancorato in alto**. Ne
// discendono due cose che si sbagliano volentieri: ogni bolla sta a una
// distanza fissa dal CENTRO (non dal bordo), quindi in Figma il vincolo è
// CENTER e non una x calcolata; e sotto i 6000px non si ripete — lì si vede il
// fondo del `<body>`, che è `#FDFDFD` e non bianco.
const pattern = instance.getEnum('pattern', {
  'simple-01': 'pattern-simple-01',
  'full-01': 'pattern-full-01',
  'bottom-02': 'pattern-bottom-02',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL CSS NE DICHIARA NOVE, IL KIT NE USA TRE, E IL SET MODELLA I TRE USATI.
//    In `core.css` esistono `circle-01`, `simple-01`, `full-01|02|03`,
//    `top-01|02`, `bottom-01|02`; nei 54 file del kit compaiono solo
//    `pattern-simple-01` (13 pagine), `pattern-full-01` (brand) e
//    `pattern-bottom-02` (2). Il set fa la cosa giusta — la regola dell'ancora
//    dice di modellare ciò che il kit RENDE, non ciò che il CSS dichiara — ma
//    va scritto sul componente, altrimenti la prossima lettura del CSS lo
//    accusa di essere incompleto. Le sei classi restanti sono CSS morto: da
//    segnalare a chi mantiene il kit.
// 2) NON È COMPONIBILE COME SEMBRA. Un componente Figma è un rettangolo che si
//    posa sulla board; questa cosa invece è un `background-image` del `<body>`
//    e non ha una scatola propria. Chi la trascina dentro una pagina disegnata
//    ottiene la resa giusta e il markup sbagliato: nel codice non c'è nessun
//    nodo da emettere. Per questo qui l'esempio è la classe, non un elemento.
export default {
  example: figma.code`<body class="no-js ${pattern}">…</body>`,
  id: 'pattern-page-background',
  metadata: {
    nestable: false,
    props: { pattern },
  },
}
