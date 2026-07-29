// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2250-6299
// source=kit_posteit_current/includes-da/object/pills-light-genericform-list.html
// component=box-rack-item
import figma from 'figma'

const instance = figma.selectedInstance

const text = instance.getString('Text')

// La riga di un elenco di documenti: nel kit è un `<li>` con dentro un
// `.box-rack` azzurro, il nome del file a sinistra e — a esito avvenuto — un tag
// di stato più il bottone (pills-light-genericform-list.html righe 84-120).
//
// `state` distingue la riga neutra da quelle con esito. Tutti e tre i valori
// sono mappati: un valore non mappato diventerebbe `undefined` a runtime.
// Nel kit l'unico esito realizzato è quello positivo (`tag-success`, riga 111):
// per `ko` non c'è markup — vedi DIVERGENZE punto 1.
const state = instance.getEnum('state', {
  Default: 'default',
  ok: 'ok',
  ko: 'ko',
})

// L'icona di esito è un figlio già mappato (`.atom/input/state`, in
// code-connect/input): la riuso invece di riscrivere lo <span class="icon"><img>.
// È lo stesso asset set dei campi di form — i tre `input-state-*.svg` — ed è
// coerente col kit, che qui usa proprio `input-state-success.svg` (riga 113).
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
const stateAtom = instance.findConnectedInstance('atom-input-state')
let stateIconCode
if (state !== 'default' && stateAtom && stateAtom.type === 'INSTANCE') {
  stateIconCode = stateAtom.executeTemplate().example
}

// Nel kit il tag di esito è `tag-success` con dentro l'icona e il testo
// (righe 111-114). Per `ko` emetto `tag-danger`, che è il nome che il DLS usa per
// la famiglia di errore — vedi DIVERGENZE punto 1.
const tagClass = state === 'ko' ? 'tag-danger' : 'tag-success'

const statusTag = stateIconCode
  ? figma.code`<span class="tag ${tagClass} fs-extrasmall m-2 me-3">${stateIconCode}${
      state === 'ko' ? 'Non riuscito' : 'File scaricato'
    }</span>`
  : ''

// A esito avvenuto anche il bottone cambia: da `btn-primary` "Scarica" a
// `btn-default` "Scarica di nuovo" (righe 98 e 116).
const isDone = state !== 'default'
const buttonClass = isDone ? 'btn btn-xs btn-default m-0' : 'btn btn-xs btn-primary m-0'
const buttonLabel = isDone ? 'Scarica di nuovo' : 'Scarica'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LO STATO `ko` NON ESISTE NEL KIT. L'unico esito realizzato è quello
//    positivo: nell'include il tag di errore non compare, e nemmeno il blocco
//    di esito positivo è attivo — è dentro un commento HTML (righe 93-97),
//    mentre alla riga 111 è vivo. Emetto `tag-danger`, che è il nome corretto
//    della famiglia di errore nel DLS, ma la combinazione va validata col team:
//    oggi nessuna pagina la mostra.
// 2) MANCA IL TESTO DEL TAG. La property TEXT `Text` è il nome del documento;
//    l'etichetta dell'esito ("File scaricato") non ne ha una. Emetto i testi del
//    kit. Serve una seconda property TEXT.
// 3) MANCA LA LABEL DEL BOTTONE, e con essa il fatto che cambi con l'esito
//    ("Scarica" → "Scarica di nuovo"): in Figma non c'è nessuna property, quindi
//    quella logica resta implicita. La riproduco perché è ciò che fa il kit, ma
//    andrebbe esplicitata.
// 4) IL BOTTONE NON È UN'ISTANZA. In Figma è disegnato dentro il componente
//    invece di essere un'istanza di `button/default/on-light`, che un template ce
//    l'ha: non posso quindi riusarlo e devo scrivere il markup qui. Va sostituito
//    con l'istanza del componente.
// 5) `list-file-excel` sul <li> è la classe che porta l'icona del tipo di file,
//    ma nel kit è usata anche per i PDF (riga 85): incoerenza del kit. Non ha
//    property in Figma; la emetto come nel kit.
export default {
  example: figma.code`
    <li class="list-file-excel">
      <div class="box-rack flex flex-column flex-sm-row box-cyan">
        <div class="box-wrap flex justify-content-sm-start flex-sm-grow-1">
          <div class="box-body"><a href="#" title="${text}">${text}</a></div>
        </div>
        <div class="box-wrap flex justify-content-end align-items-center mt-2 mt-sm-0">
          ${statusTag}
          <button class="${buttonClass}" aria-label="${buttonLabel} ${text}">${buttonLabel}</button>
        </div>
      </div>
    </li>
  `,
  id: 'box-rack-item',
  metadata: {
    nestable: true,
    props: { state },
  },
}
