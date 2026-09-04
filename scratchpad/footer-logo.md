# Il `logo` del footer: la voce descriveva un modello che il file non ha più (04/09)

**Voce 5 di `RESIDUI.md`, chiusa senza scrivere niente.** Diceva: *«su tutte e 50 le pagine,
aperta dal 21/08 — il PNG del kit è 128×16 con 2px trasparenti per lato → inchiostro 124;
Figma scala sulla scatola della main remota (148×20) invece che sul suo inchiostro
(146,66×18,99), e rende 117»*. Ri-misurati i due lati: **Figma rende 123,997×16,056 a
dx = 2**, cioè l'inchiostro del kit al centesimo, su **184 bande su 184** con una firma sola.

## L'asset, letto sull'alpha

`logo-poste-italiane-medium.png` è **128×16** con inchiostro **124×16 a x = 2** — due pixel
trasparenti per lato, verticalmente pieno. Il gemello `@2x` è **256×33** — *non* il doppio —
con inchiostro **252×33**: i due file non hanno nemmeno lo stesso rapporto (7,75 contro 7,64).
Letto decodificando il PNG a mano (niente PIL nel container), non dedotto dal nome.

> **«La scatola dell'asset» e «l'inchiostro dell'asset» sono due numeri diversi, ed è la
> ragione per cui questa voce è esistita.** Il kit misura l'inchiostro: l'`<img>` rende la
> scatola 128×16 e ciò che si vede è largo 124. Un nodo Figma dimensionato sulla scatola di
> una main remota — la cui scatola comprende un margine che l'asset del kit non ha — rende un
> marchio più piccolo, con ogni numero dell'API che torna.

## I due lati, oggi

`scratchpad/sonda-footer-logo.mjs` → `footer-logo-kit.json`, 50 pagine × 4 larghezze.

| | kit | Figma |
|---|---|---|
| scatola | `<img>` **128×16** a tutte e quattro le bande, **47 pagine su 47** | frame `logo` **128×16**, 196 bande su 196 |
| inchiostro | **124×16 a x = 2** | VECTOR `Posteitaliane` **123,997×16,056 a dx = 2** |
| chi non ce l'ha | `login` e `banner` (footer con il solo `footer-content-extra`), `milano-cortina` | `milano-cortina` ×4 |

La struttura in Figma è `wrap-logo` → **frame `logo` 128×16** (la scatola del kit) → istanza
remota posata a `dx = 1,965` → `area` → VECTOR. La scatola porta il numero del kit e il
vettore ci cade dentro col suo inchiostro: nessuna scala da calibrare.

> **`milano-cortina` non ha il `logo` in nessuno dei due lati, e il markup dice perché: è
> dentro un commento HTML** (`footer-content-info-milano-cortina.html:173-179`). *La regola
> dell'ancora vale sui commenti come sul CSS morto* — quinta volta in questo progetto, e la
> quinta volta è servita a **non** aprire un difetto: i due lati concordano.

## Due artefatti di sonda, e nessuno dei due era un difetto

> ⚠ **Otto bande risultavano «senza vettore», ed era il flag di default.**
> `figma.skipInvisibleInstanceChildren` vale **`true`** in questo runtime: la ricerca del
> VECTOR dentro l'istanza remota tornava a mani vuote su `menu` e `menu-detail`. Con il flag a
> `false` il vettore c'è, visibile, su tutte e otto — `123,997×16,056 dx = 2` come le altre
> 184. *Prima di concludere che un nodo manca, metti `skipInvisibleInstanceChildren = false`.*

> ⚠ **E su quelle otto `absoluteRenderBounds` del frame `logo` è `null`**, con il vettore
> visibile e nessun antenato spento: è il **taglio al viewport** che `menu` e `menu-detail`
> portano per decisione dell'utente (26/08). Il footer sta sotto il taglio. Un `rb: null` non
> è un difetto finché la ragione per cui il nodo non arriva al raster è dichiarata — ed è la
> stessa che la guardia sullo sbordamento di `dump_altezze.js` conosce già per nome.
