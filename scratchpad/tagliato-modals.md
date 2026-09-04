# I «tagliato»: 11 pin, due cause (03/09)

> Rapporto di un agente lanciato in parallelo. ⚠ L'agente ha **finito il lavoro**
> ma la sua notifica non e' mai arrivata — l'ultimo write del transcript e' delle
> 08:07 e la sessione l'ha atteso invano per due ore. Il rapporto e' stato
> recuperato dal transcript. *Un agente che non notifica non e' un agente che non
> ha lavorato: i metadati del suo file di output lo dicono in una riga, e sono
> l'unico modo di distinguere «sta ancora lavorando» da «e' morto in silenzio».*

Done. Report below.

## Verdetto per pin

| # | pin → nodo | verdetto | cosa ho fatto | prova (bb → rb) |
|---|---|---|---|---|
| 1 | Overlay/Modals · `size=default, basic=false, breakpoint=md` COMPONENT | **difetto vivo** | vedi «la correzione» | 992×1024 → rb **748**×1024 · dopo rb **992**×1024 |
| 2-3 | `p` FRAME 852×72 ×2 (+2 gemelle trovate misurando) | difetto vivo | idem | 852 → rb **678** (md) / **574** (lg) · dopo rb **852** |
| 4 | `body` FRAME 900×166 | difetto vivo | idem | 900 → rb **702** / **598** · dopo rb **900** |
| 5 | `.atoms/modal-header` INSTANCE 900×56 | difetto vivo | idem | 900 → rb **702** / **598** · dopo rb **900** |
| 6 | `h3` FRAME 552×30 | difetto vivo | idem | 552 → rb **528** (md) / **424** (lg) · dopo rb **552** |
| 7-10 | Card/BG · `default` 1215×2636, `config-01` 1215×1192, `config-01-stretch` 1215×1200, `stretch` 1215×678 | **già chiuso dal sample tray** | niente | rb == bb, **40 px di gioco** dentro `bg` (1295), `clipsContent` del genitore inerte |
| 11 | Card/Call · pin (1303,1667) | **già chiuso dal sample tray** | niente | proiettato → `default` 1220×1448, rb 1220×1448, 40 px di gioco dentro `call` (1300) |

**Gli 11 pin di Modals hanno una causa sola.** Il COMPONENT_SET `modal` (`2610:35267`) era `counterAxisSizingMode: FIXED` a **764×9664** con `clipsContent: true` — la scatola della sola variante xs, mai ricresciuta — mentre le varianti arrivano a 1200. Tutto oltre **748** (764 − 16 di padding) veniva tagliato: **8 varianti su 10, fino a 452 px**. Nella catena degli antenati l'unico che ritaglia con sbordo positivo era il set stesso (`corpo` e `Frame 2` avevano −214…−500 di margine).

## La correzione, in tre passi

1. **Le 10 varianti da `FILL` a `FIXED`** alla larghezza che già rendevano (732 · 768 · 992 · 1200). Erano `FILL` con `minWidth` = pavimento di banda e `maxWidth: null`: sedevano al pavimento **e** rendevano circolare l'hug del set — *un contenitore in HUG i cui figli sono tutti `FILL` non ha niente che ne definisca la misura*. È la convenzione di tutti e quattro i set sorella su Card (`card-bg-default`, `card-bg-config-01`, `card-bg-stretch`, `card-default-call`): varianti `FIXED`, set che hugga.
2. **Set a HUG** → **1232** = 1200 + 16 + 16, derivato, nessun numero inventato.
3. **Sezione `Modals` 1320 → 1780** = 1232 + 24 (gap `corpo`) + 380 (`col`) + 64 (padding `blocco`) + 80 (padding sezione). Tutta la catena in mezzo è `FILL`, quindi la sezione era l'unico knob. Fila della page ricollocata al gutter **76** dichiarato dal file: Popovers 1396→1856, Scrim 2792→3252. Igiene finale: tre sezioni a `y=0`, gutter 76/76, margini `[70,40,40,40]` uniformi.

⚠ **Trappola pagata**: `layoutSizingHorizontal = 'FIXED'` ha congelato il valore **risolto**, non quello letto nella stessa chiamata — dopo il primo `AUTO` il layout era già passato a 1200/767 e lo snapshot `prima` era stantio. Ripristinato con `resizeWithoutConstraints` esplicito sui valori registrati.

## Cancello

**Delta 0, riga per riga.** Quattro parti identiche prima e dopo, sia in somma sia in impronta FNV-1a del TSV:

| parte | somma | FNV prima | FNV dopo |
|---|---:|---|---|
| p0 | 168 658,6424 | 3183842413 | 3183842413 |
| p1 | 131 318,0096 | 4041423222 | 4041423222 |
| p2 | 130 040,3335 | 323950768 | 323950768 |
| p3 | 129 861,4197 | 2110576287 | 2110576287 |

Totale **559 878,4052**, 204/204 frame, `ok: true`, zero stantie, zero sbordi — e le quattro somme coincidono col baseline committato in `scratchpad/ciclo-schermate/grezzo/parti/`, che ho solo letto (`git status` su quella cartella: 0 modifiche).

## Ritagli legittimi, misurati e lasciati stare

- **12 × `building-block-button-solid < wrap`** (Modals): box 123×52 e 186×52, figli che sbordano 45 sopra e 43 sotto — è il **ripple** (anello 140×140). Il kit lo ritaglia: `.btn { overflow: hidden }`, `core.css:724`.
- **`wrap` di `card-bg-config-01` e `-config-01-stretch`**: sbordo 420 in orizzontale e ~200 in verticale — è `cards-pattern-0N`, 1140 di larghezza naturale, ancorato `0% 0%` sul primo e `bottom right` sul secondo. In CSS il background è ritagliato dal border box della card.
- **6 × `.Asset/Cross/Pavimento`**: 0,18 / 0,38 px, arrotondamento dentro un asset remoto.

## Aperte, con la misura — non eseguite

1. **La variante `breakpoint=xs` di `modal` rende 732**, che non è né il pavimento (`minWidth` 360) né il tetto (`maxWidth` 767) della sua banda: era la larghezza interna del vecchio set da 764, cioè un accidente che ora è congelato. *Quale viewport debba mostrare ogni variante è una scelta di design, non una misura* — l'ho lasciata a te e l'ho scritta nella descrizione del set.
2. **`maxWidth` resta `null` su 8 varianti su 10** di `modal`, dove i quattro set sorella lo mettono pari alla larghezza della variante (`card-bg-config-01`: xs 336..743, sm 720..720, md 458..940, lg 558..1140). Completare la convenzione dei morsetti è la stessa chiamata che CLAUDE.md ha deliberatamente declinato sugli altri set parziali.
3. **Osservazione dal render, non misurata contro il kit**: i due bottoni del footer della modale portano entrambi l'icona **`+`** (`019a-plus-m`, il default della property `Icon Type`) su «Close» e «Save changes» — la firma documentata «il default di una property è indistinguibile da una scelta». Va confrontata con `includes-da/object/pills-light-genericform-modal.html`, cosa che non ho fatto.

La ragione della larghezza (catena aritmetica compresa) e le due voci aperte sono ora nella descrizione del set `modal`, in forma stabile — verificata a **0 entità accumulate** dopo la scrittura.