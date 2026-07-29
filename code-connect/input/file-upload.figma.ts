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
// Tutti e cinque i valori del set sono mappati: un valore non mappato
// diventerebbe `undefined` a runtime. Due però non hanno controparte nel kit —
// vedi DIVERGENZE punto 1.
const state = instance.getEnum('state', {
  default: 'default',
  dropping: 'dropping',
  uploading: 'uploading',
  success: 'success',
  error: 'error',
})

const ICO = '/assets-da/core/img/ico'

// `default` e `dropping` hanno lo STESSO markup: cambia solo la frase, da
// "Trascina qui il documento" (riga 583) a "Rilascia qui il documento"
// (riga 617). Lo stato di trascinamento in corso lo disegna il CSS con
// `.dragging-upload:hover` (_forms.scss 1928), che è una pseudo-classe.
const invite = state === 'dropping' ? 'Rilascia qui il documento' : 'Trascina qui il documento'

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
// 1) `success` ED `error` NON ESISTONO NEL KIT. L'include mostra tre stati soli —
//    riposo, trascinamento e caricamento in corso — e il DLS non ha nessuna
//    classe per l'esito (`.dragging-upload-success`, `.has-error` su
//    `.dragging-upload`: nessuna occorrenza). Per questi due valori emetto quindi
//    l'area a riposo: è l'unico markup esistente, e inventare classi sarebbe
//    peggio. Va deciso col team: o si aggiungono gli stati al DLS, o si tolgono
//    da Figma. Nel kit l'esito di un caricamento è mostrato ALTROVE, nella lista
//    dei file caricati — vedi file-upload_small.figma.ts.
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
// 5) MANCA L'ETICHETTA DEL CAMPO. L'unico nome accessibile è lo
//    `<span class="sr-only">seleziona il file</span>`, cablato nel kit e senza
//    property in Figma. Serve una property TEXT.
export default {
  example: figma.code`
    <div class="dragging-upload">
      <div class="dragging-upload-percentage p-3"${
        isUploading ? ' style="background: linear-gradient(90deg, #eef0ff 54%, #f6f6f6 54%)"' : ''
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
