// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=7153-133065
// source=kit_posteit_current/includes-da/footer/footer-content-info-milano-cortina.html
// component=footer_co-branding
import figma from 'figma'

const instance = figma.selectedInstance

// Il footer in co-branding (in Figma `footer_co-branding`, neutro rispetto al partner; il kit HTML
// lo rende per la partnership Milano Cortina 2026). Rispetto al
// `Footer` standard cambia l'IMPAGINAZIONE della prima riga: le colonne di link
// occupano `col-sm-6 col-md-9` a SINISTRA e il blocco social + partnership sta a
// destra (footer-content-info-milano-cortina.html righe 4-5 e 178-238), mentre
// nel footer normale il logo Poste è a sinistra e le colonne a destra.
//
// Il blocco che lo distingue davvero è `.partnership-area` con il logo olimpico
// (righe 232-236).
//
// ⚠ QUESTO SET HA UN SOLO VALORE DI `area`: `pubblica` (misurato il 12/09 sullo
// snapshot rigenerato). La variante privata è uscita di qui l'11/09, quando il
// footer dei funnel dispositivi è diventato `footer area=funnel`: la partnership
// Milano Cortina è contenuto pubblico e non ha un gemello privato. Restava
// mappata una chiave morta (`privata-dispositive-VOL-preventivatori`), che non
// fallisce — semplicemente non si verifica mai.
const area = instance.getEnum('area', {
  pubblica: 'pubblica',
})

// Come `Footer`, il set ha solo `xs`, `sm` e `md`: la variante `lg` non esiste.
const breakpoint = instance.getEnum('breakpoint', {
  md: '',
  sm: '',
  xs: '',
})

// Le icone social sono istanze figlie ripetute di `.atoms/social-icons`, già
// mappato: le risolvo per id Code Connect. `executeTemplate()` torna
// `ResultSection[]`: le sezioni vanno solo interpolate, mai concatenate con `+`
// o `.join()`.
const socials = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atoms-social-icons',
)

function socialAt(index: number) {
  const social = socials[index]
  if (social && social.type === 'INSTANCE') {
    return social.executeTemplate().example
  }
  return ''
}

const s1 = socialAt(0)
const s2 = socialAt(1)
const s3 = socialAt(2)
const s4 = socialAt(3)
const s5 = socialAt(4)

const MICO_LOGO = '/assets-da/publisher/logo-milano-cortina-2026.png'
const LOGHI = '/assets-da/core/img/loghi'

const infoBlock = figma.code`
      <div class="content content-footer content-footer-info">
        <div class="content-wrap">
          <div class="container">
            <h2 class="sr-only">Collegamenti e informazioni di Poste Italiane</h2>
            <div class="row my-4 my-md-3">
              <div class="col-sm-6 col-md-9">
                <div class="row hidden-sm hidden-xs mt-2">
                  <div class="col-sm-4">
                    <h3 class="h6 block">Titolo colonna</h3>
                    <ul class="footer-column list-unstyled">
                      <li><a title="Voce" href="#">Voce</a></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div class="col-sm-6 col-md-3">
                <div class="text-xs-center text-md-left social-bar-container mb-3 mb-sm-4 mb-md-6">
                  <ul class="social-bar pt-3 p-sm-0">${s1}${s2}${s3}${s4}${s5}</ul>
                </div>
                <div class="partnership-area">
                  <a href="https://milanocortina2026.olympics.com/it" title="Milano Cortina 2026" target="_blank" rel="noopener noreferrer">
                    <img alt="Milano Cortina 2026" class="img-responsive" src="${MICO_LOGO}">
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`

const extraBlock = figma.code`
      <div class="content content-footer content-footer-extra">
        <div class="content-wrap">
          <div class="container">
            <div class="row my-4">
              <div class="col-sm-4">
                <div class="text-xs-center text-md-left clearfix">
                  <a class="pull-sm-left" href="#" title="Sostenibilit&agrave;"><img loading="lazy" src="${LOGHI}/crescere-sostenibili.png" srcset="${LOGHI}/crescere-sostenibili@2x.png 2x" alt="Crescere Sostenibili"></a>
                </div>
              </div>
              <div class="col-sm-8">
                <div class="clearfix">
                  <div class="base-footer mt-3 mt-sm-0">
                    <div class="clearfix">
                      <ul class="list-unstyled pull-sm-right">
                        <li><span class="block fs-small text-xs-center text-sm-right">&copy; Poste Italiane 2025 - Partita iva : 01114601006</span></li>
                        <li><a class="block fs-small text-xs-center text-sm-right" href="#" title="Preferenze Cookie">Preferenze Cookie</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`

// Un solo ramo, perché `area` ha un solo valore: fascia informativa + coda. Il
// ramo `privata`, che rendeva la sola coda, è morto con la variante.
const body = figma.code`${infoBlock}${extraBlock}`

// DIVERGENZE FIGMA/CODICE RESIDUE.
// 1) Le colonne di link diventano un accordion sotto sm nel kit, con markup
//    duplicato. Il template emette la forma desktop finché quel contenuto non è
//    esposto come slot/property nel componente.
// 2) Il logo partnership è specifico di questa famiglia e non è parametrizzato.
// 3) Il kit contiene un ritorno a capo nel valore `src` del logo e apre il link
//    esterno senza `rel="noopener"`; qui il path è normalizzato e il `rel` è
//    presente.
// 4) Il back-to-top del kit non è modellato nel componente.
export default {
  example: figma.code`<footer id="footer">${body}</footer>`,
  id: 'footer-mico',
  metadata: {
    nestable: true,
    props: { area, breakpoint },
  },
}
