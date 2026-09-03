// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2993-2104
// source=kit_posteit_current/includes-da/footer/footer-content-main.html
// component=.social-icons
import figma from 'figma'

const instance = figma.selectedInstance

// Una voce della barra social del footer: nel kit è
//   <li><span class="icon icon-round icon-round-blue">
//         <a title="…" href="#" target="_blank">
//           <svg focusable="false"><title>…</title><use xlink:href="…#503a-facebook-c"></use></svg>
//           <span class="sr-only">Facebook</span>
//         </a>
//       </span></li>
// (footer-content-main.html righe 14-22). Nota la nidificazione insolita:
// l'<a> sta DENTRO lo <span class="icon">, non viceversa — vedi DIVERGENZE
// punto 3.
//
// Tutti i valori del set sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const spriteId = instance.getEnum('social-media', {
  facebook: '503a-facebook-c',
  twitter: '505a-twitter-c',
  youtube: '506a-youtube-c',
  linkedin: '507a-linkedin-c',
  // Maiuscola voluta: nello sprite il simbolo è `504a-Instagram-c` — vedi
  // DIVERGENZE punto 2.
  instagram: '504a-Instagram-c',
  // `mail` non è della serie 500: nello sprite è `083a-mail-m` — vedi
  // DIVERGENZE punto 6.
  mail: '083a-mail-m',
})

const socialName = instance.getEnum('social-media', {
  facebook: 'Facebook',
  twitter: 'Twitter',
  youtube: 'YouTube',
  linkedin: 'Linkedin',
  instagram: 'Instagram',
  mail: 'Mail',
})

// QUALE DELLE DUE BARRE, e perché è una property e non un asse. La resa è
// identica — stesso cerchio blu, stesso glifo, stesse misure — mentre a cambiare
// sono tre cose che stanno solo nel markup: il verbo del `title`, l'href e il
// testo `sr-only`. È esattamente la forma di `Is Link` sui bottoni: una domanda
// a cui il disegno non risponde e il codice sì:
// facebook, twitter e linkedin stanno in ENTRAMBE le barre, e per loro la
// deduzione non poteva funzionare.
//
// ⚠ `Condividi` NON C'È PIÙ come property (dichiarata oggi: la sola
// `social-media`): leggerla darebbe sempre `undefined`, cioè sempre la
// forma "Visita il nostro canale" — che è comunque il caso di gran lunga
// più frequente e anche quello del `source=` citato in testa a questo
// file: il footer (`footer-content-main.html`) è incluso su tutte le
// pagine del kit, la barra Condividi (`pills-light-content-social.html`)
// su una sola (`hub-scheda.shtml`). Per facebook/twitter/linkedin —
// presenti in entrambe le barre — resta quindi il footer; per instagram e
// youtube, che esistono solo lì, non cambia nulla; solo per `mail`, che
// esiste solo nella barra Condividi, la deduzione via `isMail` sotto
// continua a funzionare da sola.
const condividi = false
const isMail = socialName === 'Mail'
// `mail` esiste solo nella barra Condividi: anche con `condividi` fisso a
// `false`, per quel caso la frase resta "Condividi via Mail" e non
// "Visita il nostro canale Mail", che sarebbe scorretta.
const isCondividiContext = condividi || isMail
const linkTitle = isCondividiContext
  ? `Condividi via ${socialName}, in una nuova finestra del browser`
  : `Visita il nostro canale ${socialName}, in una nuova finestra del browser`
const href = isMail
  ? 'mailto:?subject=PosteItaliane&amp;body=Guarda%20questa%20pagina:%20http://www.poste.it&amp;title=Condividi%20via%20mail'
  : condividi
    ? 'http://www.facebook.com/sharer.php?u=http://www.poste.it'
    : '#'
const srText = isCondividiContext ? `via ${socialName}` : socialName

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LE ICONE SOCIAL NON ESISTONO COME COMPONENTI FIGMA. Nello sprite del kit ci
//    sono `503a-facebook-c`, `505a-twitter-c`, `506a-youtube-c` e
//    `507a-linkedin-c`, ma nella libreria icone di Figma gli id 501a-510a sono
//    occupati da CATEGORIE DI PRODOTTO (`501a-puntoposte-c`, `502a-sportello-c`
//    sono gli unici due mappati in questo repo): la numerazione delle due parti
//    è disallineata. Non posso quindi risolvere istanze figlie ed emetto
//    direttamente gli id dello sprite. Va riallineata la numerazione, o vanno
//    aggiunte le icone social alla libreria Figma.
// 2) L'ID DI INSTAGRAM HA UNA MAIUSCOLA. Nello sprite il simbolo è
//    `504a-Instagram-c`, unico fra gli otto id della serie 500 a non essere tutto
//    minuscolo (gli altri sono `503a-facebook-c`, `505a-twitter-c`,
//    `506a-youtube-c`, `507a-linkedin-c`). Gli id dei frammenti SVG sono
//    case-sensitive, quindi `504a-instagram-c` non risolverebbe nulla: emetto la
//    forma con la maiuscola, che è quella reale. Va normalizzato nello sprite —
//    è il tipo di incoerenza che si scopre solo quando l'icona non compare.
// 3) LA NIDIFICAZIONE NEL KIT È SBAGLIATA. `<span class="icon"><a>…</a></span>`
//    mette il contenitore decorativo FUORI dall'elemento interattivo: l'area
//    cliccabile è solo l'<a> interno, mentre il cerchio blu che l'utente vede è
//    lo <span>. Andrebbe invertito (`<a><span class="icon">…</span></a>`). La
//    riproduco per fedeltà al kit, ma va corretta lì.
// 4) L'`href` è per-istanza e non ha property: emetto `#`. Su un link social
//    l'URL è il contenuto principale, quindi serve una property TEXT.
// 5) `target="_blank"` senza `rel="noopener"`: il kit lo omette su tutti e
//    quattro i link. Aggiungo `rel="noopener noreferrer"`, che è la forma sicura,
//    e segnalo che va aggiunto anche al kit.
// 6) IL COMPONENTE COPRE DUE BARRE DIVERSE, e il nome dice solo la prima. Nel
//    kit lo stesso markup serve la barra del FOOTER
//    (`includes-da/footer/footer-content-main.html`: facebook, instagram,
//    twitter, youtube, linkedin — «Visita il nostro canale X», href al profilo)
//    e la barra CONDIVIDI (`includes-da/object/pills-light-content-social.html`:
//    facebook, twitter, linkedin, mail — «Condividi via X», href allo sharer o
//    `mailto:`). `mail` appartiene alla sola seconda, ed è per questo che porta
//    un id di un'altra serie dello sprite (`083a-mail-m`, `-m` e non `-c`).
//    Le due liste non coincidono in nessuna direzione: il footer ha instagram e
//    youtube che condividi non ha, condividi ha mail che il footer non ha. In
//    Figma manca l'asse che le distingue — finché non c'è, il template deduce
//    il contesto dal solo valore che lo rivela.
export default {
  example: figma.code`<li><span class="icon icon-round icon-round-blue"><a title="${linkTitle}" href="${href}" target="_blank" rel="noopener noreferrer"><svg focusable="false"><title>${socialName}, link esterno si apre in una nuova finestra del browser</title><use xlink:href="${SPRITE}#${spriteId}" href="${SPRITE}#${spriteId}"></use></svg><span class="sr-only">${srText}</span></a></span></li>`,
  id: 'atoms-social-icons',
  metadata: {
    nestable: true,
    props: { social: socialName },
  },
}
