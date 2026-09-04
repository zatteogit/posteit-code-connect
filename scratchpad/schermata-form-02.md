# Schermata `form-02 · Form Base` — chiusa in altezza, e il fondo pagina di tutto il file

> **Stato**: altezze **1161 · 923 · 939 · 966**, cioè il kit al pixel alle quattro bande, e
> **blocchi uguali uno per uno** (238/606 · 222/460 · 254/444 · 281/444). Blocchi 8×8 diversi
> **69,1 / 25,0 / 25,1 / 29,7 % → 13,4 / 7,8 / 6,4 / 5,7 %**. Guardia immagini 0·0·0·0 su
> entrambi i lati.

Terza schermata del ciclo, dopo `login` e `banner`. **Scelta con la misura**: Σ|Δ| = 62, la
seconda più vicina al kit, e la più piccola delle cinque pagine della sezione Form — che
condividono la struttura, quindi quello che si impara qui si spende quattro volte.

## Che cosa è la pagina

Due blocchi `main > .content`: l'abstract (`concept-app content-pattern pattern-02`) e il
form dentro una `.main-pills`. Nessuna immagine. Header 52·64·64·64 e footer 265·177·177·177
combaciavano già: **tutto il difetto stava in `main`**.

| | blocco 1 kit/Figma | blocco 2 kit/Figma |
|---|---|---|
| xs | 238 / 238 ✓ | 606 / 568 **−38** |
| sm | 222 / 214 **−8** | 460 / 452 **−8** |
| md | 254 / 254 ✓ | 444 / 436 **−8** |
| lg | 281 / 289 **+8** | 444 / 436 **−8** |

> **A lg i due blocchi sbagliavano di 8 in direzioni opposte, e la pagina tornava
> esattamente.** `966 = 966` era vero e non voleva dire niente: il delta di pagina è la
> *somma*, quindi due difetti di segno opposto si cancellano. Il controllo che li ha visti è
> il confronto **blocco per blocco**, che costa una riga in più e non è facoltativo.

## I cinque difetti, misurati

**1 · Il margine del paragrafo, a tutte e quattro le bande.** Il frame Figma si chiama
`row > col-sm-12 (box-editable-area)`, cioè rappresenta **la riga**, e la riga nel kit
contiene i margini che escono dalla colonna: il `p` ha `margin-bottom: 8` sempre, e l'`h2
.area-heading` ha `margin-top: 24` **a xs** (`mt-sm-0` lo azzera da sm). Kit
**196 · 124 · 100 · 100**, Figma 164 · 116 · 92 · 92. Corretto con `paddingBottom: 8` (quattro
bande) e `paddingTop: 24` (solo xs) — padding-come-margine è legittimo qui perché **il frame
non dipinge**.

**2 · `btn-container` a xs** ha `margin-bottom: 8` nel kit e 0 dalle altre bande.

**3 · A sm il blocco 1 aveva `padding: 40 0 32 0`** dove il kit dà 40/40.

**4 · A lg il margine fra titolo e sottotitolo era contato due volte**: `abstract-heading`
aveva `itemSpacing: 8` *oltre* al `paddingBottom: 8` che l'`h1` già portava.

**5 · La pillola a xs non è una pillola.** `main-pills-xs-basic` (`core.css:13360`) a xs
toglie **bordo, ombra e fondo**, tiene il raggio 8 e azzera il padding **orizzontale** del
wrap (`:13371`). Figma la teneva su `tone=default`, che a xs ha davvero bordo `#e2e2e6`
(`core.css:13349` — un `.main-pills` *non* basic ce l'ha). Portata a `tone=basic` con padding
`16/0/16/0` e raggio 8.

> **Il residuo dopo le prime quattro correzioni era esattamente +2 a xs, e nient'altro
> altrove.** Due pixel: il bordo `INSIDE` con `strokesIncludedInLayout`. Un delta che vale
> esattamente lo spessore di un bordo *nomina* il difetto — non è «quasi giusto», è
> «c'è un bordo di troppo». È la stessa firma delle caselle OTP sbagliate di 1px.

## Il fondo della pagina: `#FDFDFD`, e 192 frame su 200 lo sbagliavano

`core.css:7544` → `body { background-color: #FDFDFD }`, **senza media query**, verificato sul
DOM di sei pagine diverse a due larghezze.

In Figma: **148 frame di pagina bianchi** (legati a `color/display/surface/default`),
**44 senza nessun fondo** — tutta la sezione **Form** (20) e tutta **MyPoste** (24) — e
**8 a `#fdfdfd`**. Gli otto «anomali» erano `banner` e `login`: **le uniche due schermate già
passate dal cancello visivo**. La maggioranza aveva torto.

Creato **`color/display/surface/page`** (`VariableID:13209:38`, Semantic, scope `FRAME_FILL`,
alias di `color/gray/99` = `#FDFDFD` = `$color_base` del kit) e legato sui **200** frame.

> **`surface/default` sul corpo del documento è un errore di RUOLO, non di valore.** Quel
> token è il bianco delle superfici di *contenimento* — card, pannelli, pillole. Il `body` non
> è una card. La differenza si vede al pixel (253 contro 255) e per questo era sopravvissuta:
> nessun censimento sui letterali la trova, perché il legame c'era ed era *sbagliato*.

> **44 frame senza fondo non sono 44 frame bianchi.** Un frame trasparente lascia passare il
> fondo della tela, che su queste due sezioni è scuro: nello scatto di `form-02` il blocco del
> form usciva **nero**, e il confronto dava 69 % di blocchi diversi su una pagina che in
> altezza era già esatta al pixel.

## Un difetto nello strumento, trovato per questa via

`blocchi.py` faceva `Image.open(p).convert('RGB')`, e **`convert('RGB')` trasforma la
trasparenza in nero**. Chromium invece appiattisce già su bianco: il difetto è **asimmetrico**
e mente da un lato solo. Ora si compone sopra il bianco (il fondo del `body`), con la ragione
scritta nel codice.

Nel caso di `form-02` la trasparenza era reale *e* un difetto, quindi la correzione dello
strumento non ha cambiato il numero — ma la prossima volta lo cambierà, e sarebbe stata una
diagnosi da 69 % costruita su un artefatto del confronto.

## Aperto, e non è di questa schermata

- **`tone=basic` di `main-pills` ha padding `0/0/0/0` e raggio `0`**, mentre il kit
  (`.main-pills-basic`, `core.css:9529`) toglie solo bordo/ombra/fondo e **tiene** il padding
  del wrap (16 a xs, 24 da sm) e il raggio 8. Ha **78 istanze su ~20 pagine** — fra cui tutte
  le undici pagine concept, `menu`, `cerca`, `landing`, `premium`, `documentale` e i due
  `serv-online`. Va misurato lì, non qui: cambiare la variante adesso muoverebbe 78 istanze
  senza aver misurato una sola delle loro pagine. Le due righe di override su `form-02` sono
  il *sintomo* di questa voce, e spariranno quando sarà chiusa.
- **La sezione «Login» aveva un fondo `#f4f4f4`** e le altre tredici nessuno. Tolto (igiene
  della tavola: sfondi uniformi).
- **A 414 lo scatto del kit è largo 420**: la pagina scorre di 6px in orizzontale. Da capire
  su quale elemento, ed è probabilmente un difetto del kit da segnalare.
- Il residuo di 13,4 % a xs è **testo**: l'affiancamento a scala 1 mostra due pagine
  sovrapponibili, con la deriva di ~1px per riga già nota sull'header.

---

## Passo 5 — la lettura regione per regione (12/08)

Strumento nuovo: **`tools/gate/regioni.py`**. Il diff a blocchi dice *quanto* e *dove*, mai
*che cosa*: qui i blocchi accesi si uniscono in **componenti connesse**, si ordinano per
**somma** della differenza (non per area — una banda larga e tenue è antialiasing, una piccola
e satura è un difetto) e le prime N escono in un unico foglio, kit sopra e Figma sotto.

**A md le sei regioni più forti sono tutte testo identico** — stessi caratteri, stesso peso,
stessa posizione — più il marchio «Posteitaliane», che è un vettore remoto. Antialiasing.

**A xs no.** Le prime due regioni pesano `18235` e `18223` di somma contro `3857` della terza:
un fattore cinque. Sono i **due estremi arrotondati dello stesso bottone**. Nel kit la CTA è
larga **390** (`btn-xs-expand` → `display:block; width:100%`); in Figma la pillola dipinta è
larga **117**, centrata.

> **L'ordinamento per somma ha fatto il lavoro.** Per *area* quelle due regioni sono 160×56,
> più piccole di metà delle altre; per *picco* stanno alla pari con un titolo. È la somma —
> quanto inchiostro differisce, non su quanta superficie — che le ha messe al primo posto, e
> sono l'unico difetto vero della schermata.

### La property che c'era, e non serviva a niente

`button/default/on-light` **espone già** `Full Width At Xs` (BOOLEAN), che è esattamente
`btn-xs-expand`. Censito il kit: la classe sta su **24 bottoni di 6 pagine**
(`form-01`, `form-privacy`, `form-02`, `vol-01`, `conti`, `carte`), più la CTA sticky
dell'header su 13 pagine. In Figma erano **tutte e 24 a `false`**: messe a `true`.

E non è cambiato niente. Scandendo i `componentPropertyReferences` di tutte le varianti del
set: **zero lettori**. La property esiste nel pannello e non governa nessun nodo.

> **«La property è la garanzia» vale solo se qualcuno la legge.** Una property dichiarata e
> non referenziata supera ogni censimento di parità — c'è da tutte e due le parti, con lo
> stesso nome — e non fa niente. Il controllo che la trova non è confrontare gli elenchi: è
> chiedere **chi la referenzia**.

Cablarla non è banale, ed è stato misurato invece che supposto:
- un BOOLEAN può legarsi solo a `visible`, mai a `layoutSizingHorizontal`;
- portare il `wrap` a `FILL` nel main **è un no-op silenzioso** sulle istanze: `layoutGrow`
  risulta già `1`, `layoutSizingHorizontal` risponde `FILL`, e la larghezza resta 117 con il
  genitore a 390. Esperimento eseguito su una variante e **annullato**, con la controprova in
  chiamata pulita: le istanze `HUG` non collassano (119/117 e 202/200 invariati), quelle
  `FILL` non si stirano.

Le strade vere sono due: un **asse variante `Width = hug | full`**, oppure far ricalcolare
l'istanza. Il raggio d'azione è piccolo — **16 istanze su 1012** sono `FILL` in orizzontale —
quindi la decisione è economica, non tecnica. Scritta nella descrizione del set.

### Stato della schermata

🔄 **in corso**: altezze `0 · 0 · −1 · 0` (il −1 a md è il breadcrumb del kit, nominato),
regioni lette a **md** (tutte antialiasing) e a **xs** (un difetto vero, la CTA). Restano da
leggere **sm** e **lg**, e resta da chiudere la CTA.
