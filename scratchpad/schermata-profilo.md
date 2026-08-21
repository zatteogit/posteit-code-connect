# `profilo` — diario del ciclo per schermata

Aperta il 21/08 dalla fascia **post login**, prima aperta dopo `appuntamenti-home`
(Σ 1,81, chiusa). Base: checksum 543.296,6788.

Partenza: **Σ 1267** — `-396 / -372 / -207 / -292` contro il kit
`2653 / 2005 / 1735 / 1726`.

## 1. La scomposizione, e l'aritmetica che chiude

Il kit ha **quattro** blocchi `main > .content`, e Figma anche. Contributo di ogni
blocco = `h + margin-bottom` (in Figma il margine sta ripiegato nel `paddingBottom`,
quindi le due quantita' sono confrontabili):

| blocco | kit xs/sm/md/lg | Figma | Δ |
|---|---|---|---|
| 0 `abstract/default-12col` | 123 · 219 · 245 · 257 | 90 · 122 · 189 · 201 | −33 · −97 · −56 · −56 |
| 1 `content · Nome utente` | 81 · 89 · 97 · 124 | 76 · 84 · 92 · 106 | −5 · −5 · −5 · −18 |
| 2 `content · Livello profilo` | 218 · 136 · 120 · 120 | 170 · 128 · 112 · 112 | −48 · −8 · −8 · −8 |
| 3 `content-main` | 1914 · 1320 · 1032 · 984 | 1604 · 1058 · 894 · 774 | −310 · −262 · −138 · −210 |

Somma = il delta di pagina alla cifra su tutte e quattro le bande. La scomposizione
e' sana, e il blocco 3 vale da solo il **70%**.

## 2. Dentro il blocco 3: `media-wizard` al posto del contenuto

`#content-main` ha due pezzi:

| | kit xs/sm/md/lg | Figma | Δ |
|---|---|---|---|
| `.main-pills mb-4` | 560 · 368 · 344 · 344 | 328 · 190 · 190 · 190 | **−232 · −178 · −154 · −154** |
| `.row row-group myp row-fix` | 1314 · 912 · 648 · 600 | 1236 · 828 · 664 · 544 | −78 · −84 · **+16** · −56 |

Dentro la pillola c'era **`media-wizard` col contenuto di default** — illustrazione a
destra, link, testo di un'altra pagina — dove il kit ha `.box-editable-area` (un `h2`)
piu' `.box-summary` con quattro `.form-group` e una CTA.

> **E' lo stesso difetto gia' pagato su `cerca-spedizioni` il 16/08, e si chiude con la
> stessa prova: `media-wizard` non compare nel markup di `profilo`.** Non serve il
> confronto visivo — la regola dell'ancora decide da sola. Il conto delle istanze non lo
> vede (istanza sana di un main vivo) e nemmeno il cancello delle altezze, che vedeva
> «una pillola alta 190» senza avere niente con cui contraddirla.

**E la pillola era anche larga male**: `FIXED 336` dentro un container da 390 a xs,
**744 dentro 720** a sm e **964 dentro 940** a md — il gutter contato due volte. A lg era
gia' giusta (1140), cioe' la banda su cui un controllo si sarebbe fermato.

### La struttura del kit, misurata (non ri-derivare)

`.main-pills-wrap` padding **16 a xs, 24 da sm**; pillola = wrap + 2 di bordo.

```
h2.h3            30   (20/30 peso 600 → heading/small)   margin-bottom 8
.box-editable-area    margin-bottom 24  ← l'8 dell'h2 e il 24 COLLASSANO a 24
.box-summary     448 · 240 · 216 · 216
   .form-group    76 = label 24 + gap 4 + valore 24 + padding-bottom 24
                 124 = ... + valore 72 (l'indirizzo va a capo 3 volte)
                 100 = ... + valore 48 (a lg 2 righe)
   .btn-container 40 = btn 24 + margini 8+8   (+8 di margin-bottom solo a xs)
```

Le celle sono `col-sm-6`: **affiancate da sm, impilate a xs**, gutter 24 fra le due e
zero ai bordi esterni → `itemSpacing: 24` con i campi a `FILL`. Larghezze del kit
**356 · 323 · 433 · 533**, uscite identiche in Figma.

### Cosa esisteva gia', e non andava costruito

- **`.building-blocks/summary/field`** (`11305:10474`) — `component/form/label` 14/24 +
  `body/medium/regular` 16/24, gap 4 = **52**, cioe' il contenuto della `.form-group`
  del kit al pixel. Mancava solo il `padding-bottom: 24`.
- **`button-group/default` `responsive=true, layout=inline`** — padding 8/8: con dentro
  un `link/default` (24) fa **40**, il valore del kit. Il default dello slot e' un
  bottone da 36, che ne faceva 52.
- **`link/default`** — oggi 24 (la voce «e' 28 dove il kit rende 24» e' chiusa), e il suo
  `Icon Type` di default e' **gia'** `base/001b-arrow-forward-m`, remoto, cioe' l'icona
  che il kit mette in quel link.

Esito: **536 · 344 · 320 · 320**, il kit al pixel su tutte e quattro le bande.

## 3. Quattro trappole, tutte gia' scritte e tutte ri-pagate

> **`textAutoResize: 'WIDTH_AND_HEIGHT'` ignora il `FILL`.** Il `Value` del campo e'
> HUG sulla main: con l'indirizzo lungo usciva **largo 400 dentro un campo da 356**, e
> non andava a capo. Portato a `HEIGHT` + `FILL`, i quattro campi sono usciti
> **76 · 76 · 124 · 124** da soli. ⚠ Il difetto e' della **main**, quindi vale per ogni
> consumatore di `summary/field` con un valore lungo: censire prima di correggerlo li',
> perche' `conti` e `carte` sono chiuse.

> **Un `\n` in Figma e' un paragrafo, e prende gli 8 di `paragraphSpacing`; nel kit c'e'
> un `<br>`.** Il campo usciva 108 invece di 124 — e la firma e' che il numero non e'
> multiplo dell'interlinea. Il `<br>` di Figma e' `U+2028`, non `\n`: e' la stessa
> lezione di `serv-online-pagamenti`, dove era costata uno stile gemello.

> **Il figlio EREDITATO di uno slot si toglie solo dopo aver materializzato lo slot**, e
> **una rimozione rigenera gli id dei fratelli**: due `remove()` nella stessa chiamata
> falliscono sul secondo con «Node not found». Una rimozione per chiamata.

> **`clone()` di un'istanza puo' perdere un padding senza dirlo.** Il `btn-container`
> clonato a sm rendeva **32** invece di 40: `paddingBottom` a 0 invece degli 8 della main.
> Per tornare alla main **si scrive il valore della main**, letto da `mainComponent` — non
> zero, che creerebbe un altro override.

## 4. Stato

Σ **1267 → 549**: `-164 / -194 / -53 / -138`. Restano, in ordine di taglia:

| | Δ xs/sm/md/lg | note |
|---|---|---|
| blocco 0 `abstract/default-12col` | −33 · −97 · −56 · −56 | main **condivisa da 6 pagine**: censire prima |
| blocco 3, riga card | −78 · −84 · +16 · −56 | 5 card `Card/simple/default` × 4 bande |
| blocco 2 `Livello profilo` | −48 · −8 · −8 · −8 | |
| blocco 1 `Nome utente` | −5 · −5 · −5 · −18 | |

**La riga card, misurata** (kit): celle `col-xs-12 col-sm-6 col-md-4`, larghezze
390 · 348 · 297,33 · 364 — **identiche in Figma**, sbagliano solo le altezze. Card
**250 · 288 · 312 · 288**, tutte e cinque uguali perche' `equalize-group-1` +
`equalize-height` le pareggia; a guidare e' la **quinta**, che ha il titolo lungo («Il tuo
Profilo e il tuo Contratto MiFID») e va a capo. Margine fra le card **16 a xs, 24 da sm**
(non 32: `.row-group myp` non e' `.panel-cards` generico), e la `.row-fix` mangia quello
dell'ultima riga → in auto-layout e' il `counterAxisSpacing` senza coda. Il gap a xs in
Figma e' 24 e va portato a 16.

Anatomia della card nel kit: `.panel-wrap` padding **16 xs / 24 sm+**;
`.panel-heading` **72** (h3 30 + mb 8 + tag 24 con margini 2/8); `.panel-body mt-3` (16);
`.panel-footer` **40** = `.btn-container mt-2` (8) + btn 24 + margin-top 8 — il
`margin-bottom` del `.btn` lo azzera `.panel-cards` (`core.css:9112`) — e **48 a xs**,
dove il `.btn-container` porta il suo `margin-bottom: 8`.

⚠ Nella card Figma ci sono **due nodi che il kit non ha**: `p2` («Seconda riga», la
property `has second line` accesa) e un `button-group` con **due bottoni da 52** dove il
kit ha un solo `btn-link` da 24.
