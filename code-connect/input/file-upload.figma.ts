// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3665-27860
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=file-upload
import figma from 'figma'

const instance = figma.selectedInstance

// L'area di caricamento con trascinamento. Nel kit
// (pills-light-genericform.html righe 576-645) la struttura è sempre:
//   .dragging-upload > .dragging-upload-percentage > .dragging-upload-bordered
// dove `.dragging-upload-percentage` è l'elemento su cui il JS scrive il
// gradiente di avanzamento e `.dragging-upload-bordered` disegna il bordo
// tratteggiato (_forms.scss 1900-1930).
//
// I tre valori del set sono i tre che il kit rende davvero, misurati dal DOM il
// 05/08: riposo, hover e caricamento in corso. `success` ed `error` sono stati
// rimossi da Figma (v. DIVERGENZE punto 1), e `dropping` è diventato `hover`
// (punto 6). Tutti e tre i valori sono mappati.
const state = instance.getEnum('state', {
  default: 'default',
  hover: 'hover',
  uploading: 'uploading',
})

const ICO = '/assets-da/core/img/ico'

// I due blocchi del kit hanno lo STESSO markup e — misurato — la stessa resa al
// pixel: cambia solo la frase, da "Trascina qui il documento" (riga 583) a
// "Rilascia qui il documento" (riga 617). Non è uno stato: nel kit non esiste
// nessun handler drag&drop e nessuna classe `.dragover`. L'unico stato
// d'interazione reso è `:hover` (core.css:6658-6661), che NON cambia la frase.
const invite = 'Trascina qui il documento'

// L'`<input type="file">` è nascosto dal CSS (_forms.scss 1907-1910) e sta
// DENTRO la <label> insieme al bottone: è la label a renderlo attivabile, ed è
// per questo che il bottone non ha bisogno di JS. Lo `<span class="sr-only">` dà
// il nome accessibile al campo.
const dropArea = figma.code`
      <div class="dragging-upload-bordered p-3">
        <p class="text-center mt-4"><img src="${ICO}/ico-upload.png" srcset="${ICO}/ico-upload@2x.png 2x" alt="upload area"></p>
        <p class="text-center">${invite} <br>oppure</p>
        <p class="text-center">
          <label for="file-upload-01">
            <span class="sr-only">seleziona il file</span>
            <input type="file" id="file-upload-01" name="file-upload-01" tabindex="-1">
            <button type="button" class="btn btn-xs btn-primary mt-4">Carica</button>
          </label>
        </p>
      </div>`

// Durante il caricamento il kit sostituisce l'intero contenuto: percentuale in
// grande, nome del file e un bottone per annullare (righe 632-640). Il gradiente
// inline su `.dragging-upload-percentage` è la barra di avanzamento — vedi
// DIVERGENZE punto 2.
const uploadingArea = figma.code`
      <div class="dragging-upload-bordered p-3">
        <p class="text-center h2">54%</p>
        <p class="text-center">Caricamento di Documento.pdf <br>in corso ...</p>
        <p class="text-center"><button type="submit" class="btn btn-xs btn-default mt-4">Annulla</button></p>
      </div>`

const isUploading = state === 'uploading'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ~~`success` ed `error` non esistono nel kit~~ CHIUSA il 05/08: **rimosse da
//    Figma**. La prova è per valore, non per nome: scansione di color/background/
//    border-*/fill/stroke/outline su ogni nodo e pseudo dei sottoalberi upload
//    cercando #BA1B1B, #006D36 e #DF7400 → **zero occorrenze**, mentre gli stessi
//    tre colori compaiono su **213 elementi della stessa pagina**. Nel kit l'esito
//    di un caricamento è mostrato ALTROVE, nella `ul.list-file` fratella: è un
//    altro componente da comporre, non una variante.
// 2) LA PERCENTUALE È UNO STILE INLINE. Nel kit l'avanzamento è un
//    `style="background: linear-gradient(90deg, #eef0ff 54%, #f6f6f6 54%)"`
//    scritto a mano sul `.dragging-upload-percentage` (riga 631): due colori
//    cablati nel markup invece che nel CSS, e la percentuale ripetuta due volte
//    (nel gradiente e nel testo). È fragile e va rifatto nel DLS con una custom
//    property. In Figma non c'è nessuna property per il valore: emetto il 54% del
//    kit.
// 3) NON C'È IL NOME DEL FILE. Lo stato `uploading` mostra "Caricamento di
//    Documento.pdf": è un dato applicativo senza property in Figma. Emetto il
//    segnaposto del kit.
// 4) `button/href` è dichiarato fra le dipendenze in Figma ma è un componente di
//    una LIBRERIA ESTERNA a questo file, senza Code Connect. Nel kit quel posto è
//    occupato da un `<button type="button">` (riga 592) e da un
//    `<button type="submit">` (riga 638), non da un link: il componente Figma è
//    sbagliato e va sostituito con `button/default/on-light`, che un template ce
//    l'ha.
// 6) ~~`dropping`~~ RINOMINATA `hover` il 05/08. Il secondo blocco del kit è
//    identico al primo al pixel (diff zero su 13 nodi × 40 proprietà): la parola
//    "Rilascia" è copy, non stato. Lo stato reso è `:hover`, e cambia il fondo
//    **e** il bordo 1px del `.dragging-upload-percentage` in #EEF0FF, più
//    `cursor: grab`. Prima Figma dipingeva #F2F8FF, che il kit non usa qui.
// 7) IL BOTTONE NON HA ICONA nel kit: `<button class="btn btn-xs btn-primary">
//    Carica</button>` e `<button class="btn btn-xs btn-default">Annulla</button>`.
//    In Figma erano entrambi con l'icona `+`; spenta il 05/08 — «Carica» è passato
//    da 114 a 86 contro gli 85,80 misurati.
// 8) IL BOTTONE «ANNULLA» È 87×28 IN FIGMA E **53,06×36** NEL KIT. Non è un
//    difetto di questo componente: `button/text/on-light` con `Margin=none` porta
//    ~34px di padding orizzontale e un'altezza di 28, mentre `.btn-xs.btn-default`
//    dice `padding: 2px 0` e altezza 36 (line-height 30 + 2+2 + bordo 1+1). Va
//    corretto nel Ciclo Action, sulla famiglia, non qui.
// 5) MANCA L'ETICHETTA DEL CAMPO. L'unico nome accessibile è lo
//    `<span class="sr-only">seleziona il file</span>`, cablato nel kit e senza
//    property in Figma. Serve una property TEXT.
export default {
  example: figma.code`
    <div class="dragging-upload">
      <div class="dragging-upload-percentage p-3"${
        isUploading ? ' style="background: linear-gradient(90deg, #eef0ff 54%, #f6f6f6  54%)"' : ''
      }>${isUploading ? uploadingArea : dropArea}
      </div>
    </div>
  `,
  id: 'file-upload',
  metadata: {
    nestable: true,
    props: { state },
  },
}
