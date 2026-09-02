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
const href = instance.getString('Href')

const icons: Record<string, string> = {
  facebook: '503a-facebook-c',
  twitter: '505a-twitter-c',
  linkedin: '507a-linkedin-c',
  youtube: '506a-youtube-c',
  instagram: '504a-Instagram-c',
}
const icon = network ? icons[network] ?? '' : ''

export default {
  example: figma.code`<li><a href="${href}" target="_blank" rel="noopener noreferrer" title="Poste Italiane su ${network}"><span class="icon icon-round icon-round-blue"><svg focusable="false"><title>Poste Italiane su ${network}</title><use xlink:href="/assets-da/core/img/iconset/sprite.svg#${icon}"></use></svg></span></a></li>`,
  id: 'footer-social-link',
  metadata: { nestable: true, props: { network } },
}
