# Handoff — stress test `provamatteoVOL` ⇄ UI Library Poste.it (11/09, sera)

Per chi riprende. Prima leggere `CLAUDE.md` (regole e trappole), poi `RESIDUI.md` §72 (lo stato voce per
voce), poi il README di questa cartella («Quinto», «Sesto», «Settimo giro»). Questo file dice solo **dove
siamo e che cosa viene dopo, in ordine**.

## Dove siamo

- **Library** `h5vaYJomRGgEPKXR1LsfYu`. Cancello delle altezze identico al baseline su 4/4
  (`scratchpad/gate-provamatteo/after4/impronte.txt`: 1451243761 · 3716707128 · 1553767267 · 3976820568,
  204 frame, zero sbordi). L'ultima pubblicazione dell'utente è di oggi pomeriggio; **dopo di essa sono
  cambiati in library, e NON sono ancora pubblicati**: `button-group` (asse `align`, 12 varianti,
  set `9187:14807`), `text-field`/`text-area` (13 label nascosti cancellati), gli alias
  `component/section/body/*` lg e `component/panel/lead/line-height` sm (rimessi), `panel` `has-content`
  (questo era già ripubblicato). La pubblicazione è **sempre dell'utente**.
- **Consumer** `ACiK7RvHunsoWjugIcG0Gu`, page «🧪 Stress test» `11014:2`, 13 root
  (`11015:130`, `11020:333`, `11024:404`, `11027:642`, `11028:779`, `11029:991`, `11029:1308`,
  `11030:1349`, `11052:1249`, `11053:1473`, `11056:1538`, `11058:1670`, `11060:1854`): tutte composte da
  istanze della library pubblicata (152 swap a chiave). I 9 `button-group` hanno l'allineamento come
  **override sullo slot** (8 `MAX`, 1 `CENTER`): regge finché non si scambiano alla variante nuova.
- **Repo**: PR [#86](https://github.com/zatteogit/posteit-code-connect/pull/86) sul ramo
  `claude/tender-bell-k3sq9l`; Code Connect `tsc` pulito. Guardie nuove: `tools/gate/pop_gemelle.js`
  (legami del pop su gemella costante), da lanciare **prima e dopo** ogni cancello.

## Che cosa viene dopo, in ordine

1. **Chiedere all'utente di ripubblicare** la library (button-group con `align`, label nascosti, alias).
   Prima: rilanciare `tools/gate/pop_gemelle.js` e il censimento delle property senza nodo
   (RESIDUI §72a-bis: `componentPropertyDefinitions` non-VARIANT senza `componentPropertyReferences`),
   perché Figma **esclude in silenzio** dal publish un set con una property senza nodo.
2. **Sul consumer, dopo la ripubblicazione**: swap a chiave dei 9 `button-group` alla main fresca
   (una `swapComponent` per camminata, entrando nelle istanze solo dagli SLOT — un lotto invalida i proxy
   e la transazione annulla tutto), poi `align=right` su 05.02-DP, 04.01.02, 09.03, 10.02, 15.01, 13.02,
   11.01 e `align=center` su 01.02; togliere l'override sullo slot; screenshot `rc7-*`.
3. **Fondere `content` + `content-wrap`** (deciso dall'utente: «Sì, fondi», RESIDUI §72y). Il censimento
   del §72p è la base: 303 blocchi, 16 FRAME grezzi negli slot wrap (`cerca-mappa`, `cerca-mappa-risultati`,
   `ui-elements-form`), 8 altri componenti dentro (`abstract-search`, `hero-content-double`), 4 fill su
   `posteid`. Forma attesa: fondo come property, slot = righe, −1 livello e −1 slot per fascia. Migrazione
   **un frame per chiamata**, idempotente, posa `(x,y,w,h)` prima/dopo in chiamata pulita; cancello identico
   atteso; Code Connect `section/*` da riallineare (`npx tsc --noEmit`, poi i due gate Code Connect).
4. **`panel tone=lead`: la `p` di default dello slot è 16/24** dove il kit dà 20/28 da sm (RESIDUI §72x-bis):
   legare `fontSize`/`lineHeight` per segmento a `component/panel/lead/font-size|line-height` sulle 4
   varianti. Muove solo chi non sovrascrive: cancello dopo.
5. **Estendere `pop_gemelle.js`** col caso sm (RESIDUI §72x): descrizione che dichiara «da sm» e sm risolto
   ≠ md risolto. Due alias ri-puntati in un pomeriggio, e il secondo la guardia non lo vedeva.
6. Voci ancora aperte di §72 che non dipendono da questo giro: `e-bis` (icona dentro il valore di sola
   lettura), `j`/`k`/`s` (`outcome`: breakpoint ereditato e illustrazione fissa), `l` (breadcrumb
   dell'abstract come property), `n` (senza ancora: non si fa), il caso `xs-center` di `button-group`
   (13 nel kit, nessun carrier), `footer` md a lg (1199 su 1334; del set, non dello stress test).

## Trappole pagate oggi (già in `CLAUDE.md`, qui solo l'elenco)

- Il cancello lanciato nella chiamata **dopo** una scrittura su stile/variabile è stantio: il verdetto è la
  seconda corsa; una scatola TEXT ferma si sblocca con il nudge **a due scritture** (`ch+' '`, poi `ch`).
- Il predicato «altezza / interlinea non intera» accusa anche i TEXT con `paragraphSpacing`: i 3 «residui»
  per parte sono liste a paragrafi.
- `layoutSizingHorizontal` di un nodo invisibile legge `FIXED` anche se è `FILL`.
- Uno SLOT con `clipsContent` taglia l'ombra; uno slot HUG non va mai a capo; uno slot vuoto rende 100×100
  (→ property `has-*`); `resetOverrides()` non riporta il contenuto di uno slot svuotato.
- `importComponentByKeyAsync` **dalla library stessa** restituisce la versione pubblicata (stale): le sonde
  si costruiscono dalle main locali.
- L'utente tocca le variabili tipografiche mentre si lavora (due alias ri-puntati in un pomeriggio, uno
  90 minuti dopo il censimento): **chiedere una pausa** sulle variabili mentre gira un cancello.

## Cose che NON si fanno

- Pubblicare in Figma (decisione umana). Routine/`send_later` sui PR di questo repo (CLAUDE.md 27/08).
- Scrivere identificativi di modello nei commit o nei PR. Il token Figma dell'utente non va scritto da
  nessuna parte.
- «Pills» nei nomi Figma: fuori (è `panel`); resta come ancora del kit (`.main-pills`) e in Code Connect.
