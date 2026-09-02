// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12377-10458
// source=kit_posteit_current/pages/posteit-area/private/myposte/bacheca.shtml
// component=box-message-rack-file
import figma from 'figma'

// Il riquadro azzurro con dentro l'allegato scaricabile.
//
// ⚠ L'ANNIDAMENTO È INVERTITO RISPETTO ALL'ALTRO CASO, ed è la ragione per cui
// questo componente esiste separato. Ci sono due modi in cui `.box-rack` e
// `.list-file` si incontrano nel kit:
//   qui        -> `.box-rack.bg-cyan` AVVOLGE una `.list-file`;
//   list/file  -> il `.box-rack` sta DENTRO il `<li>`.
// Stessi due elementi, due gerarchie: non sono due varianti di uno stesso
// componente, e trattarli come tali produce markup che non rende.
//
// E il glifo cambia con l'antenato, non con la classe della riga. La stessa
// `li.list-file-excel` rende **blu** dentro una `.list-file` normale
// (`076a-description-m-primary33.svg`, core.css 11103-11140) e **nero** dentro
// una `.list-file.list-black` (`076a-description-m`, core.css 11093-11140).
// Qui la lista è `list-black`, quindi il glifo è nero: è il caso che
// `.icon-link-document` — che modella quello blu — esplicitamente non copre.

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NESSUNA PROPERTY. Il nome del file e il suo `href` sono le uniche due
//    cose che questo componente comunica, e non sono modellati: emetto
//    segnaposto. Servono due property TEXT.
// 2) IL TIPO DI FILE È UNA CLASSE, non un dato: `list-file-pdf`, `-doc`,
//    `-excel` scelgono il glifo. In Figma non c'è l'asse corrispondente, e nel
//    kit di produzione compare `list-file-excel`. Emetto quella, ma un
//    componente che disegna un allegato senza saperne il tipo è incompleto.
// 3) LE UTILITY SONO CABLATE NEL MARKUP DEL KIT (`inline-block m-0 mt-1 py-2
//    pe-5`): spaziature per-occorrenza che in Figma diventano geometria del
//    componente. Le emetto verbatim perché sono identiche in tutte le
//    occorrenze, ma se una sola pagina le cambia il componente non lo sa.
export default {
  example: figma.code`
    <div class="box-rack bg-cyan inline-block m-0 mt-1 py-2 pe-5">
      <div class="box-body">
        <ul class="list-file list-black m-0">
          <li class="list-file-excel"><a href="#" title="Scarica la ricevuta">Ricevuta 2</a></li>
        </ul>
      </div>
    </div>
  `,
  id: 'box-message-rack-file',
  metadata: {
    nestable: true,
  },
}
