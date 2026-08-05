// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3665-27901
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=file-upload_small
import figma from 'figma'

const instance = figma.selectedInstance

// La versione compatta del caricamento file: nel kit è `.input-upload`
// (pills-light-genericform.html righe 664-680), cioè un campo di testo in sola
// lettura che mostra il nome del file, con l'icona cartella in un addon e
// l'`<input type="file">` vero nascosto dal CSS (_forms.scss 1907-1910).
//
// L'input di testo porta `tabindex="-1"` e `aria-hidden="true"`, e l'addon
// anch'esso `aria-hidden`: sono decorazione. L'unico elemento davvero
// raggiungibile è l'input file, a cui punta il `for` della label.
//
// Tutti e quattro i valori del set sono mappati: un valore non mappato
// diventerebbe `undefined` a runtime. Due però non hanno controparte — vedi
// DIVERGENZE punto 1.
const state = instance.getEnum('state', {
  default: 'default',
  uploading: 'uploading',
  success: 'success',
  error: 'error',
})

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// Lo stato `success` nel kit non è una variante del campo ma un ELEMENTO
// DIVERSO: la riga del file caricato, un `.box-rack.box-cyan` dentro una
// `ul.list-file` con il nome del documento e il link per eliminarlo
// (righe 718-745). Lo emetto perché è l'unico markup di esito esistente, ma è
// markup di un altro componente — vedi DIVERGENZE punto 2.
const uploadedFile = figma.code`
    <ul class="list-file">
      <li class="list-file-excel">
        <div class="box-rack flex flex-column flex-sm-row box-cyan my-3">
          <div class="box-wrap flex justify-content-sm-start flex-sm-grow-1">
            <div class="box-body"><a href="#" title="Documento.pdf">Documento.pdf</a></div>
          </div>
          <div class="box-wrap flex justify-content-end">
            <a href="#" title="Elimina il documento Documento.pdf">
              <span class="icon hidden-xs"><svg focusable="false"><title>Elimina il documento</title><use xlink:href="${SPRITE}#036a-delete-m" href="${SPRITE}#036a-delete-m"></use></svg></span>
              <span class="visible-xs fs-small fw-semibold">elimina</span>
            </a>
          </div>
        </div>
      </li>
    </ul>`

const uploadField = figma.code`
    <div class="form-group form-group-abs">
      <div class="input-upload">
        <label class="control-label stable" for="file-upload-small-01"><span>Carica il documento</span></label>
        <div class="input-group">
          <input type="text" value="" aria-label="Seleziona il file" placeholder="Seleziona il file" id="file-upload-small-01-display" class="form-control" tabindex="-1" aria-hidden="true">
          <div class="input-group-addon" aria-hidden="true">
            <span class="icon"><svg focusable="false"><title>Upload file</title><use xlink:href="${SPRITE}#022a-folder-open-m" href="${SPRITE}#022a-folder-open-m"></use></svg></span>
          </div>
        </div>
        <input type="file" class="form-control" id="file-upload-small-01">
      </div>
    </div>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 0) ⚠ MISURATO IL 05/08: QUESTA FAMIGLIA NON RENDE NESSUNA DELLE DUE FORME DEL
//    KIT. Le classi di upload sono esattamente due: `.dragging-upload`
//    (core.css:6640, il box con trascinamento, alto 311 → è `file-upload`) e
//    `.input-upload` (core.css:6610), che NON è un widget di upload ma il CAMPO
//    DI TESTO del kit con l'addon cartella, alto 40. Il disegno Figma è invece
//    una riga da 68 con disco grigio, titolo, sottotitolo e bottone icona: né
//    l'una né l'altra. Le sue stringhe («Carica il tuo documento», «info limiti
//    peso / tipologia file», «Errore nel caricamento», «24,5 MB») non compaiono
//    in NESSUN file del kit.
//    Dove va a finire: lo stato `success` è la riga del file caricato, che nel kit
//    è `<li class="list-file-excel"><div class="box-rack box-cyan">` dentro
//    `<ul class="list-file">` (righe 718-760) — la STESSA classe della lista
//    download già modellata da `list/file/item` (2250:6299), a cui però manca lo
//    stato con l'azione «elimina». Il risultato non è una cancellazione ma un
//    ASSE MANCANTE su quella famiglia: misurare la riga caricata, aggiungere lo
//    stato, ripuntare le istanze, ritirare questa.
//    Consolidato il 05/08: le 6 istanze che puntavano al gemello ghost 2479:27129
//    (che usava ancora `button/href`) sono state ripuntate qui, a resa invariata.
// 1) `uploading` ED `error` NON ESISTONO NEL KIT per questo componente: non c'è
//    nessuna classe di avanzamento o di errore su `.input-upload`. Il
//    `progress-bar-circle` dichiarato fra le dipendenze in Figma esiste nel DLS
//    come `.circle-progress` (_base-element.scss 895-925, un conic-gradient
//    pilotato dalle custom property `--p1` / `--p2`), ma è usato SOLO
//    nell'avatar della navbar e della fedbar
//    (navbar-content-default-logged.html righe 59-62): non è mai stato applicato
//    al caricamento file. Per questi due valori emetto quindi il campo a riposo.
//    Va deciso col team se comporre i due pezzi nel DLS o togliere gli stati da
//    Figma. Prova aggiunta il 05/08, per valore: i tre colori di stato del kit
//    (#BA1B1B, #006D36, #DF7400) compaiono su 213 elementi della pagina e ZERO
//    volte nei sottoalberi upload; e forzando `.has-error` sul `.form-group` la
//    sottolineatura si spezza in DUE rossi (#BA1B1B sull'input, #A94442
//    sull'addon, perché core.css:5012-5018 dà `border-width` ma non
//    `border-color`) — cioè quello stato, su questa forma, nel kit non è mai
//    stato guardato.
// 2) `success` È UN ALTRO COMPONENTE. Nel kit il file caricato non è uno stato
//    del campo ma una riga separata (`ul.list-file > li > .box-rack.box-cyan`,
//    righe 718-745) che compare SOTTO al campo, il quale resta disponibile per
//    caricare altri documenti — infatti il kit ne mostra due. Modellarlo come
//    variante nasconde che i due elementi coesistono. Servono due componenti
//    Figma distinti: il campo e la riga del file caricato.
// 3) IL TIPO DI FILE È CABLATO NELLA CLASSE. La riga usa `list-file-excel` anche
//    per un PDF (riga 719 del kit): incoerenza del kit, non di Figma. Da notare
//    che oggi `list-file-pdf`, `-doc` e `-excel` puntano tutte allo stesso
//    background-image, quindi la svista non si vede — vedi il punto 4 di
//    building-blocks-list-item.figma.ts.
// 4) NESSUN TESTO HA UNA PROPERTY: etichetta del campo, placeholder, nome del
//    file. Emetto i valori del kit. Servono property TEXT.
// 5) `button/href` è dichiarato fra le dipendenze ma è di una LIBRERIA ESTERNA,
//    senza Code Connect. Nel kit il bottone "Carica" accanto al campo è un
//    `<button type="submit" class="btn btn-xs btn-primary">` (riga 685) e sta
//    FUORI dal componente, in una colonna sua: non lo emetto. Il componente
//    Figma corretto sarebbe `button/default/on-light`.
// 6) Le altre icone dichiarate in Figma (`009a-close-m`, `006a-success-m`,
//    `003a-error-m`, `reload`) appartengono agli stati che nel kit non esistono:
//    non sono risolvibili in markup finché quegli stati non vengono implementati.
export default {
  example: state === 'success' ? uploadedFile : uploadField,
  id: 'file-upload-small',
  metadata: {
    nestable: true,
    props: { state },
  },
}
