# `gamma` — Σ 84 → 0 (26/08)

**5072 · 3604 · 3813 · 3815**, il kit al pixel alle quattro bande. Diff a blocchi 8×8
**13,94 / 11,29 / 8,88 / 8,38 %**. Checksum delle 200 altezze 555.640,8827 → **555.724,8827**,
cioè **+84 esatti**: nessun'altra pagina si è mossa.

## 0. Commenti aperti

Passo 0 del ciclo (direttiva del 26/08): proiettando i 77 thread aperti sui nodi, su `gamma`
**non ne cade nessuno**.

## 1. La scomposizione: due cause, non quattro

Il delta era `-52 / -16 / -8 / -8`, e i quattro blocchi `main > .content` lo dividono subito:

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| hero | **−52** | 0 | **−8** | **−8** |
| content-main | 0 | **−16** | 0 | 0 |
| I vantaggi | 0 | 0 | 0 | 0 |
| Link utili | 0 | 0 | 0 | 0 |

E dentro l'hero, il difetto è tutto nella colonna di testo (l'immagine e il breadcrumb
combaciano): 190 contro 242 a xs, 224 contro 232 a md, 252 contro 260 a lg.

## 2. L'hero: `.block-xs` mancante, un bottone spento, e la rampa dell'utility

Il kit (`gamma.shtml:95`) dà **due** `<span class="block-xs">`, ognuno con un
`.btn.btn-responsive`: `btn-primary` «Spedisci online» e `btn-default` «Scopri di più» con
`001b-arrow-forward-m`. Il `.btn-container` porta `mt-3 mt-md-4`.

Figma aveva: **un bottone solo** (il secondo spento), `layout=inline` a xs, e `paddingTop 24`
a tutte e quattro le bande.

- **xs** → `layout=stacked` (l'asse `.block-xs` costruito il 14/08, e `gamma` era una delle
  tre pagine rimaste da montare). Gruppo 76 → **128** = 16 (`mt-3`) + 104 + 8 (il
  `margin-bottom` del `.btn-container` a xs).
- **md·lg** → `paddingTop` 24 → **32**, cioè `mt-md-4` (24) + gli 8 del `margin-top` del
  `.btn`. È il difetto già nominato il 19/08 («un letterale per banda esprime qualunque rampa
  e non ha nessun cancello»), qui su una terza pagina.
- Etichette: erano «Acquista online» e «Button».

> ⚠ **`setProperties` che cambia una VARIANTE svuota lo SLOT quando la variante d'arrivo ha
> una property SLOT diversa.** Passando a `layout=stacked` il gruppo ha perso il secondo
> bottone *e* le etichette appena scritte: `button-group/default` ha una property `Bottoni`
> **per variante** (debito noto di `createSlot()`). Si scrive **prima** la variante e **poi**
> il contenuto.

## 3. `content-main` a sm: i pallini della scala di rischio

Card 3 su cinque era 302 contro 318. Il difetto sta in `.atom/level-range/value`, e sono
**tre** cose:

1. **Il testo era `body/small/*` (14/20) dove il kit dà 16/24.** Nel kit lo `span` del
   `li.level-value` non ha nessuna classe di corpo: eredita il body, cioè
   `body/medium/regular` e — per `.active`, che è `font-weight: 600` (`core.css:10968`) —
   `body/medium/semibold`.
2. **Il TEXT era `FILL` dentro una pillola che hugga**, quindi collassava a **1px**: cinque
   pillole su sette rendevano 16 di larghezza (solo padding). Va `HUG`.
3. **Le istanze sovrascrivevano il padding a 8/8 a tutte le bande**, scavalcando
   `component/level-range/value/padding-x` (3·8·8·8) e `…/padding-x-active` (5·8·8·8) — che
   **esistevano già, corrette e per modo**, dal giro del 06/08. Ri-legate.

Con le larghezze giuste (24 · 26 · 27 · 27 · 26 · 26 · 26 contro le 23,44…26,66 del kit) i
sette pallini non entrano più nei 183 di sm e **vanno a capo da soli**: `level-range` 32 → 56,
esattamente i 48 + 8 di padding del kit.

> **Il punto di andata a capo è la prova, l'altezza è il sintomo.** Non ho scritto nessun
> numero di altezza: ho corretto il corpo del testo e il sizing, e la seconda riga di pallini
> è comparsa da sé — che è anche il motivo per cui a md e lg (dove la colonna è più larga)
> nulla si è mosso.

> **Il censimento che autorizza la correzione della main**: `.atom/level-range/value` ha
> **28 istanze vive, tutte su `gamma`** (7 × 4 bande). Camminando i 200 frame, non una fuori.

> ⚠ **Scrivere `layoutSizingHorizontal` NON invalida i fratelli; `setProperties` sì.** Le 28
> pillole si sono corrette in **una** chiamata per il sizing, mentre le etichette dei bottoni
> hanno richiesto una ri-camminata per ogni scrittura. La differenza non è il nodo, è la
> proprietà.

> ⚠ E fra i due c'è un terzo caso: dopo aver portato il TEXT a `HUG` la **scatola restava
> stantia** (10px di testo dentro una pillola da 16). La leva è il round-trip dei
> `characters` (`c + ' '` e poi `c`), che forza il ri-calcolo del testo — e poi, separatamente,
> `layoutSizingHorizontal = 'HUG'` sulla **pillola**, che portava un override `FIXED`.

## 4. Il cancello visivo

Nessun difetto strutturale. Verificato per misura, non a occhio:

- le foto delle card hanno **la stessa scatola** dei due lati (a sm 22..316 × 1780..2144
  contro 21..316 × 1780..2145): la differenza che si vede è il ricampionamento del JPEG
  contro l'`@2x` di Figma;
- lo spec boxed a xs è 29..384 contro 29..379 — 5px sul totale delle tre scatole;
- il marchio «Crescere sostenibili» del footer è il rettangolo grigio **voluto**;
- le due regioni da ~400 blocchi a xs sono le due foto, picco 32.

## 5. Fatti del kit da non ri-derivare

- `.level-range > li.level-value`: `padding: 0 .5rem` di base, **`0 3px` a xs**
  (`core.css:13464`) e **`0 5px` a xs per `.active`** (`:13468`); `li` alto 24, testo 16/24,
  `.active` peso 600. Il pallino giallo è un `::before` **assoluto** 26×26 `#EEDC00` raggio 16
  (`:10972`), che **non occupa spazio**.
- L'hero di `gamma` ha un breadcrumb `col-sm-7 hidden-sm hidden-xs` alto **33**, quindi
  presente solo da md.
- `.advantage-detail-spec` di `gamma` è
  `pt-3 py-md-1 my-md-2 ps-sm-4 ps-md-5 border-sm-left`: padding `16/0/0/0` a xs,
  `16/0/0/24` a sm, `4/0/4/32` con `margin: 8px 0` da md — e il filetto sinistro esiste
  **solo da sm**.
