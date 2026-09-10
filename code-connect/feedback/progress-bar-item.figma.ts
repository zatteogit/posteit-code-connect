// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11820-284
// source=kit_posteit_current/includes-da/object/pills-light-genericform-bar.html
// component=progress-bar-item
// Rinominato il 10/09: da `.progress-bar-item` a `progress-bar-item`. Il punto
// come primo carattere escludeva dal pannello Assets un pezzo che 88 SLOT
// «Segments» ospitano — RESIDUI.md §66-b, decisione dell'utente. L'`id` di Code
// Connect NON cambia: il nome descrive, l'id referenzia.
import figma from 'figma'

const instance = figma.selectedInstance

// [tone] L'ASSE E' STATO RITIRATO IL 09/09 (decisione dell'utente, RESIDUI §34),
// e con lui la mappa dei colori che stava qui. Vale la pena scrivere perche',
// perche' il template era il posto in cui il difetto si vedeva meglio: nel file
// convivevano TRE vocabolari per lo stesso colore.
//
//     valore d'asse   Figma rendeva   questo template emetteva   il kit scrive
//     yellow          #eedc00         #fbcd45                    #eedc00 (default CSS, core.css:6534)
//     orange          #df7400         #f0873c                    #f0873c
//     blue-light      #0047bb         #458cfb                    #458cfb
//     blue-dark       #0047bb         #0047bb                    #0047bb
//
// Cioe': due valori d'asse rendevano IDENTICI in Figma (blue-light === blue-dark,
// perche' erano legati a due token semantici diversi con lo stesso valore), e la
// colonna che il template emetteva non coincideva con nessuna delle altre due.
// Un asse cosi' non discrimina niente e documenta una palette che non esiste.
//
// LA CAUSA E' DOVE IL KIT SCRIVE IL VALORE. I quattro colori diversi dal default
// stanno in un attributo `style=` inline sul singolo `.progress-bar`
// (`pills-light-genericform-bar.html`), cioe' sono EDITORIALI: non sono una
// proprieta' del componente, sono una scelta di chi compone quella barra. Un
// template Code Connect non puo' emettere un valore editoriale, e non deve:
// emette il markup con il colore di DEFAULT del CSS, che e' anche quello che il
// componente rende. Chi vuole un segmento colorato aggiunge lo `style=`, come
// nel kit.
//
// ⚠ E «completare» l'asse coi valori veri del kit non era un'alternativa: tre di
// quei quattro colori fra i primitivi del file NON ESISTONO, quindi allinearlo
// avrebbe voluto dire inventare una palette — la classe di difetto opposta a
// quella che l'asse sembrava avere.
const isExtra = instance.getEnum('kind', {
  standard: false,
  extra: true,
})

// ⚠ `value` e `label` NON CI SONO come property (dichiarate oggi: la sola
// `kind` — verificato anche con get_context_for_code_connect, nessun layer di
// testo residuo). Erano l'unico modo di parametrizzare la percentuale
// (`aria-valuenow`, `width`) e il nome accessibile per istanza: senza,
// leggerli darebbe `undefined`, cioè `width: undefined%` — markup non
// valido. Nel kit ogni segmento ha un valore diverso (pills-light-
// genericform-bar.html: 20, 25, 50, 75, 94, 100…), quindi non esiste UN
// valore di contenuto da riportare come nel caso di un id o un href fissi:
// non lo invento. Emetto un segnaposto dichiarato — `value=0` (barra vuota,
// non un riempimento a caso) e `label=''` — finché la property non torna.
const value = '0'
const label = ''

// `value` is semantic. Standard segments use it as a percentage; the extra
// segment is structurally fixed at 55px by the DLS and reserves 60px with its
// 5px offset. Its gradient and divider are CSS (`progress-bar-extra`/::before),
// not additional DOM nodes.
export default {
  example: figma.code`<div class="progress-bar${
    isExtra ? ' progress-bar-extra' : ''
  }" aria-label="${label}" role="progressbar" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100" style="width: ${
    isExtra ? '55px' : value + '%'
  }">${label} pari al ${value}%</div>`,
  id: 'progress-bar-item',
  metadata: {
    nestable: true,
    props: { isExtra, value, label },
  },
}
