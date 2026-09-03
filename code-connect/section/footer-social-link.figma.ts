// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18087-4869
// source=kit_posteit_current/includes-da/footer/footer-content-info.html
// component=footer-social-link
import figma from 'figma'

const instance = figma.selectedInstance
const network = instance.getEnum('network', {
  facebook: 'facebook',
  twitter: 'twitter',
  linkedin: 'linkedin',
  youtube: 'youtube',
  instagram: 'instagram',
})
// ⚠ «Href» NON E' DICHIARATA dal set: `getString` tornava `undefined` e il
// markup usciva `href="undefined"`. Nel kit l'href e' `#` su tutti e cinque
// (footer-content-main.html): non c'e' niente da leggere.
//
// ⚠ E L'ANNIDAMENTO ERA INVERTITO. Il kit mette l'«a» DENTRO lo «span.icon», non
// il contrario, e aggiunge uno «span.sr-only» col nome del canale — che e'
// l'unico testo che un lettore di schermo annuncia. Il title dell'«a» e'
// «Visita il nostro canale «Nome», in una nuova finestra del browser»; il
// «title» dentro l'svg e' un'altra stringa ancora.
// ⚠ Il kit non mette `rel="noopener noreferrer"` accanto a `target="_blank"`:
// e' un difetto del kit (v. CENSIMENTO.md), non una scelta da riprodurre —
// qui il rel si emette.

const icons: Record<string, string> = {
  facebook: '503a-facebook-c',
  twitter: '505a-twitter-c',
  linkedin: '507a-linkedin-c',
  youtube: '506a-youtube-c',
  instagram: '504a-Instagram-c',
}
const icon = network ? icons[network] ?? '' : ''

// Il kit scrive il nome del canale con le maiuscole sue: «FaceBook» nel title
// dell'«a» e «Facebook» nello «span.sr-only». Qui si usa una forma sola.
const nomiCanale: Record<string, string> = {
  facebook: 'Facebook', twitter: 'Twitter', linkedin: 'Linkedin',
  youtube: 'Youtube', instagram: 'Instagram',
}
const nomeCanale = network ? nomiCanale[network] ?? network : ''

export default {
  example: figma.code`<li><span class="icon icon-round icon-round-blue"><a title="Visita il nostro canale ${nomeCanale}, in una nuova finestra del browser" href="#" target="_blank" rel="noopener noreferrer"><svg focusable="false"><title>${nomeCanale}, link esterno si apre in una nuova finestra del browser</title><use xlink:href="/assets-da/core/img/iconset/sprite.svg#${icon}"></use></svg><span class="sr-only">${nomeCanale}</span></a></span></li>`,
  id: 'footer-social-link',
  metadata: { nestable: true, props: { network } },
}
