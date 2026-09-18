# §94 — Il censimento del sizing sulle altre page (17/09, giro 367)

Perimetro: **undici page** (Foundations, Content sections, Action, Display, Feedback, Input,
Navigation, Overlay, Layout, Image assets, Extra). Fuori: `Pages` (le 204 bande sono
composizione, non tavole, e le misura il cancello), `Cover`, `.backup`, e **l'interno dei
componenti** — camminando ci si ferma su `COMPONENT`, `COMPONENT_SET` e `INSTANCE`, che è la
regola del tipo di `CLAUDE.md`: là un `FIXED` è una decisione di modello, e il rilevatore è un
altro (`absoluteRenderBounds ≠ absoluteBoundingBox`).

Nodi visitati: 4707 (Foundations) · 1531 (Display) · 676 (Navigation) · 542 (Image assets) ·
493 (Extra) · 454 (Layout) · 377 (Input) · 318 (Content sections) · 299 (Action) · 242
(Feedback) · 77 (Overlay).

## Il primo predicato accusava 341 nodi sulla sola Foundations

Cioè descriveva sé stesso. Due difetti, entrambi nel calcolo dell'altezza «huggata»:

1. **la stima dell'hug dipende dall'ASSE.** `max(figlio.y + figlio.h) + paddingBottom` vale
   su un auto-layout `VERTICAL`, dove il primo figlio sta a `paddingTop`. Su un `HORIZONTAL`
   coi figli **centrati** quella formula somma metà dello slack e **sovrastima**: le righe
   della `Token List` di Color (h 48) uscivano a 38 invece di 28. Sul counter axis l'hug è
   `paddingTop + max(figlio.h) + paddingBottom`.
2. **`layoutMode: 'NONE'` non può huggare.** Un frame senza auto-layout legge
   `layoutSizingVertical === 'FIXED'` sempre: sono 118 su Foundations (i viewport e i
   wireframe di Motion, gli overlay di misura di Layout) e non sono candidati, sono stage.

## Le cinque classi, dopo la correzione

| classe | che cos'è | n | esito |
|---|---|---:|---|
| `NONE` | stage simulati: non huggano per costruzione | 126 | fuori perimetro, dichiarato |
| `NONE` che sborda | la simulazione **è** lo sbordo | 10 | dichiarato (v. sotto) |
| pavimento | h > hug: il numero è un **pavimento**, non una misura | 204 | misurato, non toccato (v. sotto) |
| esatto | h == hug: la classe §94 | 150 | 13 veri, il resto dichiarato |
| sborda | h < hug con auto-layout | 3 | cattura DEM, resa integra |

## I tredici veri, e li ha trovati l'incoerenza fra FRATELLI

Non il predicato sulle altezze: il confronto fra nodi che hanno lo **stesso ruolo**.

- **wrapper di sezione: 60, uno solo `FIXED`** — `Boxes` su Display, 5396 contro 5391,52 di
  contenuto. Gli altri 59 huggano. È la page dove i blocchi si aggiungono, quindi un wrapper
  congelato è esattamente la trappola di §94. → `HUG`, 5396 → 5391,52 (i 4,48 di vuoto).
- **timbro `_Status`: 76, dodici `FIXED`**, tutti su Display, tutti `h 58` con padding 20/20 e
  `clipsContent`, cioè **congelati al valore esatto** del contenuto (18 + 20 + 20): una stringa
  di versione più lunga verrebbe tagliata senza che niente cresca. → `HUG`, 58 = 58 su 12 su 12.

## I dodici timbri hanno fatto uscire un difetto di un'altra classe

Censendo tutti e 76 per **stile** e non per altezza: **sei non hanno lo stile di testo** —
11px letterali invece di `.documentation/page-status` (12/18) — e **uno ha il padding fuori
scala** (Motion, 20/36 contro 20/20 di tutti gli altri).

E i sei portavano anche il **colore letterale**: `rgb(0, 0.28, 0.73)` scritto a mano dove gli
altri 70 legano `text/page-status` → `#0047BB` (`0, 0.278431, 0.733333`). Un livello di
scarto sul verde e sul blu, invisibile a occhio e a qualunque misura di altezza.

| nodo | page | prima | dopo |
|---|---|---|---|
| `Lists` 21870:165300 | Display | 53, senza stile, fill letterale | 58, stile, legato |
| `Tables & figures` 21870:165331 | Display | 53, senza stile, fill letterale | 58, stile, legato |
| `Progress` 18304:94 | Feedback | 53, senza stile, fill letterale | 58, stile, legato |
| `Tag` 18304:275 | Feedback | 53, senza stile, fill letterale | 58, stile, legato |
| `Messages` 18304:217 | Feedback | 53, senza stile, fill letterale | 58, stile, legato |
| `Outcome` 22382:374 | Feedback | 53, senza stile, fill letterale | 58, stile, legato |
| `Motion` 15754:110579 | Foundations | 74, padding 20/36 | 58, padding 20/20 |

I sei wrapper crescono di 5 (Display `Lists` e `Tables & figures` sono frame sciolti, i quattro
di Feedback pure: nessuna sezione da rifilare). Motion cala di 16, e la **sezione** è stata
rifilata di altrettanto: 9759 → 9743, margini `[0,0,0,0]`.

## Perché i 204 pavimenti NON sono stati convertiti

Sono il **ritmo dichiarato dalle tavole**, e un pavimento con aria sopra non è una trappola: la
trappola è `h == hug` con il ritaglio. Le tre popolazioni:

- righe della `Token List` di Color, `h 48` su `hug 28` — 150 righe;
- celle della griglia di `Breakpoint, Grid & Layout`, `h 80` su `hug 72`, padding 6/6 — 36;
- campioni di `Accessibility`, `h 34` su `hug 22` — 18.

Con 20px di aria una riga a due righe di testo ci sta comunque; convertirle a `HUG + minHeight`
sarebbe equivalente **oggi** e costerebbe 204 scritture su page chiuse, a resa identica. E la
misura ha un punto cieco che va nominato: quattro `Tabella` di Breakpoint danno `hug = 0`
perché hanno **tutti i figli invisibili** — e un frame `HUG` in quello stato non collassa,
tiene la scatola del contenuto nascosto (`CLAUDE.md`). Su quei quattro la formula non decide.

## I quattro sospetti che non erano difetti

- **`Popover · content 140 / radius 6`** (Motion, h 88, contenuto 107, **senza** ritaglio): i
  19px che escono sono la **freccia** del palloncino, `y = 97 h = 10`. Sta fuori dalla scatola
  per costruzione, come nel kit.
- **`Accordion viewport` / `Back-to-top viewport`**: un viewport con dentro una pagina più alta
  **è** la simulazione dello scroll.
- **`btn-default · click target`** (52 con dentro un ripple da 96) e i due
  `animation-0N-objgroup` (356 con dentro rail al 10-85%): lo sbordo ritagliato è il modello.
- **DEM su Extra**, 97 celle congelate al valore esatto e 3 che sbordano di 26px: è una
  **cattura** di una email, cioè un albero di tabelle annidate (`Body → Row → Data`) preso
  com'era. Screenshot delle due catture che sbordano: la resa è integra, il testo non è né
  tagliato né sovrapposto. Resta aperto il debito dei NOMI (§95).

## Cancello

Quattro parti **identiche al baseline**: `1451243761 · 3716707128 · 1553767267 · 3976820568`,
204 frame, zero stantie, zero sbordi. Nessuno dei nodi toccati ha consumatori su `Pages` —
sono timbri di documentazione e due wrapper — quindi la corsa non è esposta al cancello
stantio del giro 365.
