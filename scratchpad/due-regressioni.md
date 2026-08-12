# Le due schermate chiuse che erano tornate indietro (12/08)

`form-privacy` (Σ0 → Σ44) e `glossario` (Σ1,6 → Σ50) erano regredite *dopo* la chiusura.
Rimesse a **Σ0** e **Σ0,63**. Con loro il conto delle schermate a delta zero sale a **sei**:
`banner`, `form-01`, `form-02`, `form-esito-01`, `approfondimento`, `form-privacy`.

| | xs | sm | md | lg |
|---|---|---|---|---|
| `form-privacy` | 3093 / **3093** | 2299 / **2299** | 2262 / **2262** | 2274 / **2274** |
| `glossario` | 2078,84 / **2079** | 1714,84 / **1715** | 1781,03 / **1781,19** | 1759,84 / **1760** |

## `form-privacy`: una correzione giusta per un'altra pagina

Il −36 a xs e −8 a sm stavano tutti nella **prima pillola**, e dentro di essa nei soli
`box-rack` che contengono un documento. La causa: il titolo di `box-message/rack/file`
era stato portato a **14/20** con questa motivazione, scritta nella descrizione del main:

> «[kit] tipografia del titolo: `.list-file` porta `fs-sm`, quindi 14/20.»

**`fs-sm` non esiste.** La classe è **`fs-small`** (`core.css:407`, 14px / 20px /
+0,3 di spaziatura) e nel kit compare su **una pagina sola**:

| markup | occorrenze | dove | resa |
|---|---|---|---|
| `list-file list-black m-0` | 10 | form-privacy, bacheca, bacheca-messaggio, 3 include | **16/24** |
| `list-file list-black list-tailback fs-small` | 5 | **solo `documentale`** | 14/20 |

Le due popolazioni condividono lo stesso main Figma (12 istanze su `form-privacy`, 16 su
`documentale`), quindi la correzione che ha reso giusta `documentale` ha reso sbagliata
`form-privacy` — e nessuna delle due misure poteva accorgersene da sola, perché ognuna
guardava la propria pagina.

Rimesso il main sulla **propria ancora** (`body/medium/regular`, 16/24) e messo
`body/small/regular` come override esplicito sulle 16 istanze di `documentale`, che è
esattamente ciò che il kit fa: `fs-small` è una **utility scritta sul `<ul>` di quella
pagina**, non una proprietà del componente. Esito: `form-privacy` torna al kit al pixel
(box-rack 110·86·62 a xs, 86·62·62 a sm), `documentale` non si muove di un pixel.

> **La verifica che conta non è «il numero è tornato», è «l'altro numero non si è mosso».**
> Le due pagine sono l'unica coppia di consumatori del componente: senza rileggere
> `documentale` nella stessa passata, la correzione sarebbe stata identica a quella che
> aveva creato il difetto, col segno invertito.

> **Una geometria stantia può fermarsi a metà.** Dopo il cambio di stile, due `box-rack` su
> tre avevano ricalcolato (24 = una riga a 24) e il terzo era rimasto a **60**, cioè 3×20 —
> un numero che con `lineHeight: 24` non è possibile, ed è per questo che si riconosce.
> Sbloccati col round-trip `textAutoResize = 'NONE' → 'HEIGHT'`: **11 testi mossi su 12**,
> e la pagina è passata da 3057 a 3093 senza toccare altro.

> **Una guardia ha impedito una correzione inventata.** Stavo per «ripristinare» la stringa
> del primo documento, che nella mia lettura finiva a «…dal Gruppo»: era **il mio `slice(0,
> 90)`** a troncarla, non Figma. Lo script cercava la stringa vecchia per sostituirla, non
> l'ha trovata, e ha riportato zero scritture invece di rovinare quattro etichette.

📐 **Aperto**: `documentale` usa il componente sbagliato. Nel kit i due annidamenti sono
invertiti — su `form-privacy` il `.box-rack` **avvolge** la `.list-file`, su `documentale`
sta **dentro** ogni `<li>`, che è un `col-sm-6` — e la famiglia giusta esiste già
(`list/file/item`, set **2250:6299**, asse `action=download|downloaded|delete`). Da fare al
turno di `documentale`; finché non è fatto, l'override sulle 16 istanze è ciò che tiene.

## `glossario`: una larghezza congelata dalla soglia di wrap

Il +47 a xs si scompone in **+32** (due card su quattro alte 24 di troppo) e **+15** (la
barra tab).

**Le card.** A xs erano `FIXED` a **360** dentro un contenitore da 390, perché avevano un
legame su **`width`** oltre che su `minWidth`. 360 è il valore della **soglia di wrap**
(`tech/grid/width/content/col-6` a xs), non una larghezza: con 30px in meno il testo di due
card andava a capo una riga in più. Tolto il legame su `width` e rimesse `FILL` con
`layoutGrow: 1` — la ricetta del progetto — le quattro card escono **248 · 176 · 224 · 200**,
il kit al pixel, e il blocco 912 contro 912.

> **`minWidth` è lo strumento del wrap; `width` è il modo di romperlo.** Il legame in più
> era invisibile alle altre tre bande, dove `FILL` vince e il valore resta inerte: si è
> visto solo a xs, cioè dove il contenitore è più stretto della soglia. Un legame inerte non
> è innocuo, è una trappola che aspetta il breakpoint giusto.

**La barra tab.** Il kit dà `.default-nav-tabs-container` con `margin-bottom` **8 a xs e 16
da sm**, più gli **8** del `margin-top` del suo `ul` che escono dal contenitore (che non ha
padding): `8 + 73,84 + 8` a xs, `8 + 73,84 + 16` da sm. Figma aveva `4 + 74 + 26,84` — cioè
numeri tarati a mano perché il totale tornasse con le card sbagliate. Rimesso `paddingTop 8`
e `paddingBottom` legato a **`component/tabs/container/margin-bottom`** (8·16·16·16), che
esisteva già e non era applicato.

**Il `mb-3` del `tab-content`** (16 costante) non era modellato affatto: aggiunto come
`paddingBottom` di `col-structure`.

**E un −8 a md e lg che era nascosto da un +7.** Sistemata la barra tab, md e lg sono
peggiorate — da −1 a −7,84 — e questo *è* il risultato utile: il `content` di `main` ha
`padding-bottom: 40` a tutte le bande nel kit, e a md e lg Figma ne portava **32**. Finché
il blocco dei tab era 7 troppo alto, i due errori si annullavano quasi esattamente.

> **Un delta piccolo su una schermata «chiusa» va scomposto lo stesso.** Il −1 di
> `glossario` a md non era un residuo di arrotondamento: era **+7 nella barra tab meno 8 nel
> padding del contenitore**. Due difetti veri, entrambi da correggere, che insieme
> producevano il numero più innocuo possibile.

Residuo dichiarato, **+0,16 a tutte e quattro le bande**: la barra tab rende **74** in Figma
contro i **73,84** del kit (`ul.nav-tabs`, `padding 4/0/24/0` su voci da 45,84). Una sola
causa, uguale a ogni banda.

📐 **Aperto**: a `sm` il kit collassa 8px fra `.col-structure` (909,84) e il suo div interno
(917,84), e Figma li porta dentro. Il totale torna perché il `padding-bottom` di `.content`
vale 40 nel kit e 32 in Figma — di nuovo due errori che si annullano. Va sciolto misurando
il collasso, non spostando numeri.
