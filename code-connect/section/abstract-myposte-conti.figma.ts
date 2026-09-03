// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=4028-131786
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=abstract-myposte-conti
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione della sezione conti: breadcrumb, titolo a sinistra e — a
// destra — un blocco meta con il canale e la data dell'ultimo accesso
// (conti.shtml righe 40-80). Le due colonne sono `col-xs-12 col-sm-7` e
// `col-xs-12 col-sm-5`, con il meta allineato a destra e in `fs-small`.
const hasBreadcrumb = instance.getBoolean('has breadcrumb')

// ⚠ `has subtitle`, `has body text` e `has button` NON CI SONO PIÙ
// (dichiarate oggi: has breadcrumb, breakpoint): leggerle darebbe sempre
// `undefined`. Verificate su ENTRAMBI i consumatori reali di questa
// intestazione — conti.shtml e carte.shtml, righe 40-75 identiche a meno
// del titolo — il blocco meta (canale + ultimo accesso, mal chiamato
// "subtitle" — v. DIVERGENZE 1) c'è SEMPRE, mentre corpo e bottone non ci
// sono MAI (v. DIVERGENZE 3, già lo diceva prima che la property sparisse).
// Emetto quindi sempre il meta e mai corpo/bottone, senza più un booleano.

// ATTENZIONE — varianti breakpoint.
// Il markup non cambia: le differenze sono nelle colonne già presenti e in
// `hidden-sm hidden-xs` sul breadcrumb. Tutti i valori mappano quindi a
// stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la
// property resta esposta in metadata.props.
//
// ⚠ IL TAGLIO, NON L'ETICHETTA: il set espone `xs | sm | md`. Con la cascata Bootstrap
// `md` vale md-lg, quindi tre varianti coprono le quattro bande.
const breakpoint = instance.getEnum('breakpoint', {
  md: '',
  sm: '',
  xs: '',
})

const breadcrumbBlock = hasBreadcrumb
  ? figma.code`
          <div class="row">
            <div class="col-sm-7">
              <nav aria-label="Percorso di navigazione">
                <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                  <li><a href="#" title="Torna a MyPoste"><span>My Poste</span></a></li>
                  <li class="active" aria-current="page"><span>Conti</span></li>
                </ol>
              </nav>
            </div>
          </div>`
  : ''

// Nel kit il blocco a destra non è un sottotitolo ma due righe di metadati
// (canale e ultimo accesso) — vedi DIVERGENZE punto 1 — e c'è sempre.
const metaBlock = figma.code`
            <div class="col-xs-12 col-sm-5">
              <div class="abstract-wrap mt-0 mt-md-4">
                <div class="text-sm-right fs-small">
                  <p>
                    <span class="block">Canale di accesso</span>
                    <span class="block">Ultimo accesso: 00 mese 0000 ore 00:00</span>
                  </p>
                </div>
              </div>
            </div>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `has subtitle` NON GOVERNAVA UN SOTTOTITOLO, ed è sparita insieme alle
//    altre due — v. sopra. Nel kit il blocco a destra è fatto di due
//    metadati — il canale ("BancoPosta online - Internet Banking") e la
//    data dell'ultimo accesso — allineati a destra e in corpo piccolo: non
//    è un sottotitolo né per posizione né per funzione, ed essendo SEMPRE
//    presente ora lo emetto incondizionatamente. Servirebbero comunque due
//    property TEXT per i due valori, che sono dati applicativi.
// 2) Il markup reale del selettore di conto è a pillole.
// 3) ✅ CHIUSA: `has body text` e `has button` sono state tolte dal set —
//    non avevano mai avuto riscontro su questa intestazione (né su conti
//    né su carte), che nel kit ha solo breadcrumb, titolo e meta.
// 4) Il selettore di conto è coperto da `building-block/link/base/lever` (11696:282), con
//    gli stessi stati e misure di `a.link-lever`. Questo template si ferma
//    deliberatamente a `#content-abstract` (conti.shtml righe 40-80).
// 5) Dipendenze esterne: `breadcrumb/2` e `back-sm-xs`.
export default {
  example: figma.code`
    <div class="content display-pop" id="content-abstract">
      <div class="content-wrap">
        <div class="container">${breadcrumbBlock}
          <div class="row">
            <div class="col-xs-12 col-sm-7">
              <div class="abstract-wrap">
                <div class="abstract">
                  <div class="abstract-heading"><h1>Conti</h1></div>
                </div>
              </div>
            </div>
            ${metaBlock}
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'abstract-myposte-conti',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb },
  },
}
