// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=7153-133065
// source=kit_posteit_current/includes-da/footer/footer-content-info-milano-cortina.html
// component=Footer-MiCo
import figma from 'figma'

const instance = figma.selectedInstance

// Il footer nella versione con la partnership Milano Cortina 2026. Rispetto al
// `Footer` standard cambia l'IMPAGINAZIONE della prima riga: le colonne di link
// occupano `col-sm-6 col-md-9` a SINISTRA e il blocco logo + social + partnership
// sta a destra (footer-content-info-milano-cortina.html righe 4-5 e 178-238),
// mentre nel footer normale il logo è a sinistra in `col-md-2` e le colonne a
// destra in `col-md-10`. È uno scambio di posizione, non un componente diverso —
// vedi DIVERGENZE punto 1.
//
// Il blocco che lo distingue davvero è `.partnership-area` con il logo olimpico
// (righe 232-236).
//
// `area` e `breakpoint` hanno gli stessi valori e gli stessi limiti del `Footer`
// standard, **compreso lo stesso difetto già corretto lì**: una versione
// precedente mappava `info`/`extra`/`main`, che in Figma non esistono, quindi
// `getEnum` restituiva `undefined` per qualunque variante. I valori reali sono
// `pubblica` e `privata-dispositive-VOL-preventivatori`.
// Tutti i valori sono mappati: un valore non mappato diventerebbe `undefined`
// a runtime.
const area = instance.getEnum('area', {
  pubblica: 'pubblica',
  'privata-dispositive-VOL-preventivatori': 'privata',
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

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NON È UN FOOTER DIVERSO. Rispetto a `Footer` cambiano solo la larghezza e
//    l'ordine delle due colonne della prima riga, più il blocco
//    `.partnership-area`. Con una BOOLEAN `has-partnership` e una VARIANT per la
//    disposizione, i due componenti collasserebbero in uno — evitando che una
//    modifica al footer vada fatta due volte.
// 2) IL LOGO DEL PARTNER È CABLATO. `logo-milano-cortina-2026.png` è scritto nel
//    markup e non ha nessuna property: un footer di partnership serve proprio a
//    cambiare quel logo. Servono property TEXT per `src` e `alt`, e per l'URL.
// 3) IL PATH DEL LOGO NEL KIT CONTIENE UN A CAPO. L'attributo è
//    `src="/assets-da/publisher/logo-milano-cortina-2026.png\n                        "`
//    (riga 234): un ritorno a capo dentro il valore. I browser lo tollerano, ma è
//    un errore di formattazione da correggere nel kit. Lo emetto pulito.
// 4) `target="_blank"` senza `rel="noopener"` sul link al sito olimpico, come già
//    sui link social. Aggiungo `rel="noopener noreferrer"` e segnalo che va
//    aggiunto anche al kit.
// 5) Valgono anche qui i punti 2, 3, 4 e 6 di footer.figma.ts: le colonne di link
//    diventano un accordion sotto sm con markup duplicato, non hanno property, e
//    il back-to-top non è modellato.
export default {
  example: figma.code`
    <footer id="footer">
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
      </div>
    </footer>
  `,
  id: 'footer-mico',
  metadata: {
    nestable: true,
    props: { area, breakpoint },
  },
}
