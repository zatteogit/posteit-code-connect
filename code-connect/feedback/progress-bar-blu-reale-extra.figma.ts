// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2197-4937
// source=kit_posteit_current/includes-da/object/pills-light-genericform-bar.html
// component=progress-bar/blu-reale-extra
import figma from 'figma'

const instance = figma.selectedInstance

// La barra con il segmento "extra": tre `.progress-bar` sovrapposti dentro un
// `.progress.progress-multiple.progress-extra-content.progress-rounded`
// (pills-light-genericform-bar.html righe 47-57).
//
// L'ultimo segmento porta `progress-bar-extra`, che il CSS sposta FUORI dalla
// barra — `left: calc(100% + 5px)` (_forms.scss 1826-1829) — insieme al
// `margin-right: 60px` sul contenitore (riga 1815) che gli fa spazio. Il
// trattino verticale che lo separa è il suo `::before` (righe 1831-1839): è
// quello il `progress-bar/divider` di Figma, e non va emesso a parte — vedi
// progress-bar-divider.figma.ts.
//
// I segmenti sono figli già mappati (`progress-bar/item`): li risolvo per id
// Code Connect — condividono il nome del layer, quindi `findConnectedInstance`
// restituirebbe sempre il primo. `executeTemplate()` torna `ResultSection[]`:
// le sezioni vanno solo interpolate, mai concatenate con `+` o `.join()`.
const items = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'progress-bar-item',
)

function itemAt(index: number) {
  const item = items[index]
  if (item && item.type === 'INSTANCE') {
    return item.executeTemplate().example
  }
  return ''
}

const estimated = itemAt(0)
const real = itemAt(1)

// Il segmento extra NON è un'istanza risolvibile con la classe giusta: il
// template di `progress-bar/item` emette un `.progress-bar` semplice e non ha
// property per `progress-bar-extra` — vedi DIVERGENZE punto 2. Lo scrivo qui,
// con la larghezza in pixel che il kit usa (55px, riga 54) perché il segmento
// extra sta fuori dalla barra e una percentuale non avrebbe senso.
const extra = figma.code`<div class="progress-bar progress-bar-extra" aria-label="Consumo extra" role="progressbar" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="width: 55px; background-color: #0047bb">Consumo extra</div>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) COLORE E VALORI SONO NEL NOME. Come per `progress-bar/blu-stimato-25%`, il
//    componente cabla nel nome la tonalità e la composizione: servirebbe un solo
//    `progress-bar` con property per i segmenti.
// 2) `progress-bar/item` NON PUÒ ESSERE IL SEGMENTO EXTRA. Il suo enum `color`
//    copre solo la tonalità; non c'è nessuna property che aggiunga
//    `progress-bar-extra`, che è ciò che sposta il segmento fuori dalla barra e
//    ne cambia il border-radius (_forms.scss 1849-1854). Sono quindi costretto a
//    scrivere qui il terzo segmento invece di riusare il figlio mappato. Serve
//    una BOOLEAN `extra` sull'atomo.
// 3) IL SEGMENTO EXTRA SI MISURA IN PIXEL, non in percentuale: il kit scrive
//    `width: 55px` (righe 54 e 66) perché sta in un'area fuori dalla barra larga
//    60px. È un vincolo che nessuna property esprime e che va documentato.
// 4) LA LARGHEZZA MANCANTE HA UN EFFETTO COLLATERALE. Il secondo segmento del kit
//    a volte non ha `width` (riga 27: solo `background-color`), e con
//    `min-width: 1.25rem` su `.progress-bar` (riga 1787) esce comunque visibile:
//    è il modo in cui il kit rappresenta lo 0%. Da esplicitare, perché non è
//    ovvio.
export default {
  example: figma.code`<div class="progress progress-multiple progress-extra-content progress-rounded">${estimated}${real}${extra}</div>`,
  id: 'progress-bar-blu-reale-extra',
  metadata: { nestable: true },
}
