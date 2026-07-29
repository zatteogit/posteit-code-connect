// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2993-2104
// source=kit_posteit_current/includes-da/footer/footer-content-main.html
// component=.atoms/social-icons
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
  instagram: '504a-instagram-c',
})

const socialName = instance.getEnum('social-media', {
  facebook: 'Facebook',
  twitter: 'Twitter',
  youtube: 'YouTube',
  linkedin: 'Linkedin',
  instagram: 'Instagram',
})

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
// 2) `instagram` NON HA UN ID NELLO SPRITE. Il kit usa solo quattro social
//    (facebook, twitter, youtube, linkedin): mappo `504a-instagram-c` per
//    coerenza con la numerazione, ma quel simbolo nello sprite NON C'È e il
//    riferimento non risolverebbe nulla. Va aggiunto allo sprite, o il valore va
//    tolto da Figma.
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
export default {
  example: figma.code`<li><span class="icon icon-round icon-round-blue"><a title="Visita il nostro canale ${socialName}, in una nuova finestra del browser" href="#" target="_blank" rel="noopener noreferrer"><svg focusable="false"><title>${socialName}, link esterno si apre in una nuova finestra del browser</title><use xlink:href="${SPRITE}#${spriteId}" href="${SPRITE}#${spriteId}"></use></svg><span class="sr-only">${socialName}</span></a></span></li>`,
  id: 'atoms-social-icons',
  metadata: {
    nestable: true,
    props: { social: socialName },
  },
}
