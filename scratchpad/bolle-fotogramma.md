# Le bolle `.animation-objgroup`: il fotogramma dichiarato, misurato (13/08)

Decisione dell'utente sulla voce 5 di HANDOFF: **rappresentare un fotogramma dichiarato**.
Scelto **t = 12,5 s** di orologio dal caricamento. Misura completa in
`scratchpad/bolle-spec.json` (spec per forma) e `scratchpad/bolle-kit.json` (grezzo per
pagina × banda); sonda `scratchpad/sonda-bolle.mjs`.

⚠ **La misura e' finita e verificata; la POSA in Figma e' bloccata** — v. l'ultima sezione.

## Come si ferma un fotogramma quando ogni pezzo ha il suo ciclo

`animation-delay` negativo **non basta**: ogni span ha la sua durata (25, 12, 20, 18, 12,
15 s) e il suo ritardo, quindi non esiste un «mezzo ciclo» comune e ogni span andrebbe
sfasato di un valore diverso. Un fotogramma dichiarato e' un **tempo di orologio**: si porta
ogni animazione a `currentTime = t` sulla **propria** linea temporale con la Web Animations
API, che tiene conto del ritardo da sola. 29 animazioni fermate per pagina.

## Cinque correzioni ai fatti che avevamo scritti

1. **Sono 5 pagine, non 6.** `b05` **non ha nessun `.animation-objgroup`**. CLAUDE.md diceva
   «b01–b05 e menu».
2. **I due gruppi non convivono**: `animation-01-objgroup` sta su `b01`, `b03`, `b04`, `menu`;
   `animation-02-objgroup` **solo su `b02`**.
3. **Gli span sono 10, non 6.** Il CSS ne stila `nth-child(1..6)`, il markup ne ha dieci: nel
   gruppo 01 i quattro in piu' cadono sulla regola base (20×20) e finiscono **sovrapposti nello
   stesso punto**. Nel gruppo 02 tutti e dieci sono distinti.
4. **Uno span non e' una bolla: e' un TRIANGOLO.** Il n. 4 del gruppo 01 e' `width:0;height:0`
   con `border-left/right: 50px transparent` e `border-bottom: 100px solid` — il trucco classico
   — piu' `border-radius: 8px`. Modellarlo come disco sarebbe sbagliato.
5. **`nth-child(6)` e' dichiarato due volte** (`core.css` ~1040 e ~1050) e vince il secondo: la
   prima regola (left 35 %, 40×40, `animate-move-06`) e' **CSS morto**. Difetto del kit da
   segnalare.

## Il modello, e i due invarianti che lo rendono semplice

Ogni span e' un **rettangolo arrotondato ruotato** (o un anello con bordo 4px, o il triangolo),
con opacita' e raggio a meta' morphing. Dalla matrice si estraggono angolo e traslazione;
verificato ricostruendo lo span 7 di `b01@1334`: calcolato (252,5, 244), misurato **(252,5,
244)**.

Misurato su 5 pagine × 4 bande, **due invarianti reggono senza eccezioni**:

- **forma, rotazione, opacita', raggio, bordo e colore sono costanti** fra pagine e bande —
  sono guidati dal tempo, non dalla dimensione: **0 span su 20 variano**;
- **la distanza dal FONDO del contenitore e' costante** — `bottom` e `ty` sono costanti, quindi
  in Figma il verticale si esprime **esattamente** con un vincolo `MAX`, a ogni banda e pagina,
  senza un solo numero per modo.

L'unica cosa che varia e' **`left`, che e' una percentuale** del contenitore (25 %, 10 %, 35 %,
40 %, 65 %, 50 %, 0 % per il gruppo 01) — e Figma non ha un vincolo «x proporzionale a
larghezza fissa» (`SCALE` scalerebbe anche la forma). Quindi: **un componente per
gruppo × tema con i 10 pezzi, e la sola `x` per istanza.**

Temi: base `rgba(57, 65, 70, .3)`, `.mode-dark` `rgba(255, 255, 255, .2)` (per gli anelli e' il
`border-color`). `mode-dark` e' vero su `b01`, `b02`, `menu` e falso su `b03`, `b04`: **l'asse
serve in entrambi i versi**.

## Perche' la posa e' bloccata

Il contenitore delle bolle e' il *picture wrap* dell'hero (`width:100%; height:100%`), e le sue
misure nel kit sono:

| | xs | sm | md | lg |
|---|---|---|---|---|
| larghezza | 414 | 310 | 401,66 | 485 (582 su `b03`) |
| altezza | 270 | 336–402 | 356–419 | 370–495 |

**In Figma non esiste un nodo con quelle dimensioni** su nessuna delle cinque pagine (cercato
con tolleranza ±2/±3 su tutto l'albero delle bande interessate: **zero candidati**). La colonna
immagine di Concept B in Figma e' modellata con una geometria diversa — e' la stessa voce
gia' scritta in CLAUDE.md: *«in Concept B la colonna e' alta davvero (`min-height` 290/356),
vincolata in altezza (270/370/470), larghezza in proporzione all'asset»*.

Posare le bolle su un contenitore di misura diversa **sposta tutte e dieci**, perche' `left` e'
una percentuale di quella larghezza e il vincolo `MAX` misura da quel fondo. Quindi la posa
**dipende dalla riconciliazione della colonna immagine di Concept B**, che e' un lavoro suo e
piu' grande di questo.

> **Una misura completa non e' un lavoro completabile.** Tutto il difficile e' fatto e
> verificato — il fotogramma, le forme, i due invarianti, i cinque fatti sbagliati corretti — e
> il passo che resta e' meccanico *a condizione* che il contenitore esista. Cercarlo e non
> trovarlo e' un risultato: dice che il prossimo lavoro non e' «disegnare le bolle» ma
> «riconciliare la colonna», e che farlo al contrario produrrebbe dieci forme messe bene su una
> scatola sbagliata.
