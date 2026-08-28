// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16879-108415
// source=kit_posteit_current/pages/posteit-area/login/login.shtml
// component=login-pp
import figma from 'figma'

// Il launcher dell'app PostePay nel pannello destro di `login`: nel kit e' un <img>
// 72x72 DENTRO UN <a>, quindi non e' un'illustrazione decorativa ma un bersaglio
// di click — l'ancora la porta il template, non l'asset.
//
// ⚠ IL NOME DEL FILE NON E' IL NOME DEL COMPONENTE. In Figma si chiama
// `login-pp`, nel kit e' `pp@1x.png` / `@2x.png`: chi cerca il file dal
// nome del componente non lo trova. E la coppia e' dichiarata a rovescio rispetto
// all'idioma del resto del kit — qui il `src` e' l'`@1x` esplicito, non il nome
// nudo.
//
// Le due misure sono nell'attributo, non nel CSS: `width="72" height="72"`.
export default {
  example: figma.code`<a href="#" title="lorem sed ipsum"><img width="72" height="72" src="/assets-da/app/login/img/pp@1x.png" srcset="/assets-da/app/login/img/pp@2x.png 2x" class="mt-4 mb-4 center-inline" alt="Sed iusdem"></a>`,
  id: 'login-pp',
  metadata: { nestable: true },
}
