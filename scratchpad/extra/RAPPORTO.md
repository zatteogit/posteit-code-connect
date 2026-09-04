# Page `Extra` — bottone TG Poste e banner cookie (28/08)

Richiesta: cercare nel kit il bottone «Guarda il TGPoste» che sta in produzione su
poste.it, il player PIP del TGPoste e il banner dei cookie, e ricostruirli su una page
`extra`.

**Esito della ricerca: nel kit non c'è nessuno dei tre.** Quello che c'è, e che va
distinto perché è la ragione per cui la domanda sembrava avere risposta:

| cercato | nel kit | in produzione |
|---|---|---|
| bottone «Guarda il TG Poste» | ✗ | ✓ `#floatingBtn.floating-tgposte`, modulo `test-tgposte`, **solo home** |
| player PIP del TG Poste | ✗ | ✗ — non esiste (v. §3) |
| banner cookie | ✗ (solo il link «Preferenze Cookie» del footer) | ✓ widget **TrustArc**, su **tutte** le pagine |

Nel kit «TG Poste» compare in tre punti e nessuno è il bottone: il marchio in fedbar
(`includes-da/header/header-content-fedbar.html:29` e la gemella `-logged`), con la voce
testuale accanto **commentata via** (`:24-27`); una voce di menu nel drawer siti
(`left-side-offcanvas-sites.html:42`); e il link «Preferenze Cookie» in
`includes-da/footer/footer-content-extra.html:15`.

Costruito sulla page **`Extra`** (`17308:99161`), due sezioni a `y=0`, gutter 80,
margini `[80,80,80,80]` su entrambe, zero materiale sciolto, zero sovrapposizioni.

---

## 1. `.atom/floating-tgposte` — `17311:91`

Ancora: home di www.poste.it, dentro `<!-- /moduli/test-tgposte -->`:

```html
<div id="floatingBtn" class="floating-tgposte">
  <a href="https://tgposte.poste.it/tgposte/" class="btn btn-primary btn-custom-img btn-tgposte"
     title="Guarda il TG Poste">
    <img src="../assets-custom/img/logo-tg-poste-2x.png">
    <div class="d-flex align-item-center pb-1">
      <span><img src="../assets-custom/img/svg-tgposte/play-small-k.svg"></span><span>Guarda</span>
    </div>
  </a>
</div>
```

CSS: `assets-custom/override-css/custom.min.css` (`.floating-tgposte`) sopra `core.css`
(`.btn`, `.btn-primary`).

**Misure dal DOM, riproduzione locale con `core.min.css` e `custom.min.css` veri, a
414 · 768 · 1024 · 1334 — identiche alle quattro larghezze, nessun asse responsive:**

| nodo | scatola | note |
|---|---|---|
| `a.btn` | **238,95 × 52** | radius 30, padding 2/24, bordo 1px (border-box), ombra `1px 1px 5px rgba(50,50,50,.65)` |
| `img` logo | 92,67 × 32 | inchiostro 82,67 × 30, `padding: 0 2px 2px 8px` |
| `.d-flex` | 96,28 × 50 | `pb-1` = 4 |
| `span` play | 40 × 46 | line box; l'`img` è 40 × 32 (inchiostro 30 × 30) a `y+8,64` (vertical-align middle) |
| «Guarda» | 56,28 × 46 | 16/46 Semi Bold, `#222427` |

Collocazione (fuori dal componente, sta nella descrizione): `#floatingBtn` è
`position: fixed; left: 12; bottom: 20; z-index: 99; max-width: 270`, e
`assets-custom/oneweb-js/tgposte-position.js` lo alza sopra `.content-footer-extra`
quando il footer entra in viewport (`bottom = offset + 16`) — stesso identico meccanismo
di `back-to-top-position.js`.

> **Il bottone è solo sulla home.** Verificato su quattro URL di produzione: il modulo
> `test-tgposte` non c'è altrove. Il banner cookie invece è ovunque, **404 comprese** —
> due perimetri diversi che è facile confondere perché i due oggetti flottano insieme.

### Il `resize()` di un'icona di libreria non scala il vettore

L'icona del kit è `play-small-k.svg`, un `play_circle` 24 × 24 reso a 30 × 30: il cerchio
copre 20 unità su 24, quindi **25 px** di inchiostro. La libreria ha lo stesso glifo
(`Type=Play, Style=Outline`), e la prima posa lo dava a **21**.

> **Il `Vector` dentro quel componente ha vincoli `CENTER/CENTER`: allargare il frame
> dell'istanza lo RICENTRA, non lo scala.** `resize(30,30)` non solleva, non è un no-op
> visibile — la scatola cambia davvero — e il glifo resta 20. Nessuna misura della
> scatola può vederlo: la scatola è quella giusta. Lo vede solo l'inchiostro sul render.
> La leva è **`rescale(1.25)`** su un'istanza riportata a 24: box 30, vettore 25, cioè il
> kit alla cifra. Dopo: inchiostro `(128,153,12,37)` **identico** ai due lati, diff a
> blocchi 10,34 % → **7,47 %**, picco 71,7 → 36,1.

**Token.** Il fondo `#EEDC00` resta **letterale**, dichiarato: i sei semantici che valgono
quel colore sono `display/border/accent`, `feedback/background/accent`,
`info/background/accent`, `interaction/default/border/accent`, `list/check-surface`,
`accessibility/surface/selection` — nessuno è «fondo interattivo accent», e legare al
ruolo sbagliato nasconderebbe il buco invece di dichiararlo. Anche `#222427`
dell'etichetta è letterale: **non sta nella palette** (il nero del kit è `#1A1C1E`).

Residuo dichiarato: la scatola del TEXT «Guarda» esce **57** dove Chromium dà 56,28
(arrotondamento della scatola di un TEXT, pavimento già noto). La larghezza del
componente resta `FIXED` al valore del kit e il di più cade nel `clipsContent` che
`.btn` ha comunque (`overflow: hidden`, `core.css:724`).

---

## 2. `.atom/cookie-banner` — set `17312:72`

**Non è nel kit e non è di Poste.** Lo serve TrustArc:

```
https://consent.trustarc.com/notice?domain=posteitaliane.com&c=teconsent
      &language=it&country=it&text=true&gtm=true&js=bb&noticeType=bb
```

iniettato da Adobe Launch (`launch-EN592261e36dc14b10a9936e854a4b30db`, regola
`[TRUSTARC] - Cookie Consent Manager`, azione `trustarc-notice/…/noticeDetailInput.js`
con `domain: "posteitaliane.com", banner: true, text: true, container: "teconsent"`).
Nel markup di poste.it esistono **solo i due contenitori vuoti**: `#consent_blackbar`
dentro `.content-alert-browser` in cima al `<body>`, e `#teconsent` nel footer — che
`header-area-pubblica-completo.bundle.js` riposiziona dentro lo shadow DOM del footer
(`preferenzeCookiePosition`).

Il markup e il CSS del banner sono **incorporati nello script notice**: estratti da lì
(`riproduzione/banner-trustarc.html`), rimessi in una pagina locale e misurati dal DOM.

**Altezze: 518 · 325 · 277 · 253 — il kit al pixel a tutte e quattro le bande.**

| | valore |
|---|---|
| pannello | fluido, bianco, **in flusso** in cima al documento (non fisso); dietro `#trustarc-banner-overlay`, nero al 30 % fisso a tutto schermo |
| padding | 24 / 25 |
| titolo | 18/24 bold `#222427`, `margin-bottom: 8` |
| corpo | 15/24 `#1A1C1E`, `margin-bottom: 8`, con «cookie policy» inline `#0047BB` sottolineato |
| «Gestisci preferenze» | 15/24 `#0047BB` sottolineato |
| bottoni | `margin-top` **25** (20 a xs), gap 10, 44 alti, radius 25, padding 10/15, `min-width` 80, 14/24 bold `ls .5`, fondo `#0047BB` |
| chiusura | assoluta `top 5 right 5`, scatola 30 × 44, icona 15 × 15 |

> **Due varianti, non quattro.** L'unica differenza di STRUTTURA è la direzione dei
> bottoni: `@media (max-width: 480px)` li mette in colonna a `calc(100% - 30px)`; da 480
> in su restano in riga. sm, md e lg differiscono solo per dove va a capo il testo, che
> si ottiene ridimensionando l'istanza — e infatti le quattro anteprime escono
> `518 · 325 · 277 · 253` senza una terza variante.

> ⚠ **Dopo un cambio di `layoutMode` vanno riscritti ENTRAMBI gli assi di sizing, e il
> sintomo non è un errore.** Portata la riga bottoni da `HORIZONTAL` a `VERTICAL` per la
> variante xs, i due bottoni si sono impilati alle `y` giuste (396 e 450, gap 10) e la
> riga continuava a dichiarare **61** — il valore che aveva da orizzontale — con la
> pagina a 469 invece di 518. Non era geometria stantia: né la perturbazione
> dell'`itemSpacing` né il round-trip di `counterAxisSizingMode` la sbloccavano. Dopo il
> cambio, `primaryAxisSizingMode` governa l'ALTEZZA e non più la larghezza: riscritti
> `primaryAxisSizingMode = 'AUTO'` + `layoutSizingVertical = 'HUG'`, la riga è passata a
> **110** e la pagina a **518**, alla cifra.

Il `margin-top` dei bottoni è reso come `paddingTop` della riga **meno** gli 8 di gap del
contenitore (17 e 12): il nome del nodo lo dice, così non si legge come un numero
arbitrario.

**Stili** `component/cookie-banner/{title,body,button}`. I corpi **15 e 18 non stanno
nella scala tipografica del kit**: valori letterali dichiarati nella descrizione dello
stile, non un buco da colmare — è un widget servito da terzi, non tipografia di prodotto.

**Icona di chiusura**: equivalente di libreria `dettaglio/009a-close-m` alla misura del
kit (15 × 15); l'originale è `consent.trustarc.com/get?name=trustarc_close.svg`, 19 × 19.

### La sottolineatura si calibra sul render

`textDecorationOffset` in `AUTO` metteva la sottolineatura dei due link a **372** dove
Chromium la mette a **370**. In `PIXELS` il valore è la distanza sotto la baseline, ma
non si deriva: a 2 usciva 371, a **1** esce **370**, il kit al pixel. Vale sia sul nodo
(`textDecorationOffset`) sia sull'intervallo (`setRangeTextDecorationOffset`) del link
inline.

Residuo dichiarato: il **titolo** sta 1 px più in alto del kit (minimo dello scostamento
a `dy=+1`, diff 24,17 → 5,83). È l'aritmetica della line box di un 18 px dentro
un'interlinea 24: la scatola è la stessa, il glifo dentro cade un pixel diverso.

---

## 3. Il player PIP: non esiste, e vale la pena scriverlo

Cercato in tre posti, tutti e tre negativi:

- **kit** — nessun `pip`, `picture-in-picture` o player flottante; l'unica occorrenza di
  `picture-in-picture` è nell'attributo `allow` dell'iframe YouTube di
  `pills-light-content-video-youtube.html`;
- **poste.it (home e altre pagine di produzione)** — nessun `<video>`, nessun iframe di
  streaming; il solo oggetto flottante è il bottone di §1, e il modulo che lo contiene si
  chiama `test-tgposte`;
- **tgposte.poste.it** — il video **è un iframe di terze parti**,
  `tgposte-service.postestreamhub.net/acn_player/index.html?contentId=…`, dentro
  `.article-header__iframe`. Nessun PIP: le uniche occorrenze di `picture-in-picture` nel
  suo bundle sono attributi `allow`.

> **Ciò che flotta su poste.it è il bottone, non un player.** È la ragione più probabile
> del ricordo: il bottone sta fisso in basso a sinistra su tutta la home, e apre il TG
> Poste in una pagina.

---

## 4. Cascata degli asset

- **Icona play** → libreria, `Type=Play, Style=Outline` (glifo identico al kit).
- **Icona chiusura** → libreria, `dettaglio/009a-close-m` (equivalente dichiarata).
- **Marchio TG Poste** → non è in libreria (cercato sui 2932 componenti: ci sono
  `app=TGPoste, mode=light|dark`, che sono l'**icona applicazione** quadrata, non il
  marchio) e non era nella page `Asset`: **terzo gradino**, creato lì come
  `logo-tg-poste` 226 × 82 dal PNG del kit. ⚠ Il file di produzione
  `assets-custom/img/logo-tg-poste-2x.png` e quello del kit
  `assets-da/core/img/loghi/logo-tg-poste@2x.png` sono **byte-identici** (stesso md5).

## 5. Cancelli

- **200 altezze delle Pagine di esempio: ferme alla cifra.** Le quattro parti del dump
  danno `167922,6424 · 130124,0096 · 129016,3335 · 128567,4197` = **555 630,4052**,
  identiche al baseline in repo. La base non è stata riscritta perché non è cambiata.
- **Igiene della page `Extra`**: origine `(0,0)`, due sezioni a `y=0` in ordine
  alfabetico, gutter 80, margini `[80,80,80,80]` su entrambe, zero materiale sciolto,
  zero sezioni vuote.
- **Cancello visivo** (scala 1, contro la riproduzione del kit):
  bottone **7,47 %** di blocchi (soglia 12), banner **11,52 %** a lg e **17,40 %** a xs —
  con il residuo di xs classificato: sul paragrafo e sui bottoni il minimo dello
  scostamento è a `(0,0)`, cioè antialiasing (sub-pixel in Chromium contro scala di grigi
  nell'export di Figma), non contenuto. Su una banda stretta e tutta testo quella
  percentuale è alta per costruzione.

## 6. Rieseguibilità

`scratchpad/extra/riproduzione/` contiene la sorgente della riproduzione (il CSS di
produzione, il template TrustArc estratto, i due asset) e `riproduzione.mjs` la copia in
`kit_posteit_current/__extra/` prima di misurare, ripulendola dopo.

> **Il doc root DEVE essere `kit_posteit_current`.** `core.min.css` dichiara le facce
> Inter con URL **assoluti dalla radice del sito** (`/assets-da/core/fonts/inter/…`):
> servendo un'altra cartella il carattere non si carica, il browser ripiega sul
> sans-serif di sistema e **ogni misura esce diversa senza che nulla fallisca** — il
> bottone dà 238,69 invece di 238,95 e il banner a xs **470 invece di 518**, cioè due
> righe di testo in meno. È successo spostando le sonde nel repo, e a smascherarlo è
> stato solo il confronto con i numeri di prima.

Sonde: `scratchpad/sonda-tgposte.mjs`, `scratchpad/sonda-cookie.mjs`,
`scratchpad/scatta-extra.mjs` (scatti a scala 1 in `scratchpad/extra/scatti/`,
gitignorata).

## 7. Chatbot: cercato, non modellato (decisione dell'utente)

Chiesto e poi revocato in corsa. Resta scritto solo per non ri-cercarlo: il pallino di
chat, il tooltip «Ciao! Come posso aiutarti?» e il pannello «Parla con Poste Italiane»
sono il widget **S2S** servito da `widget.poste.it/cloud/js/custom.js` (markup e CSS
dentro il bundle, CSS in `css/chat_common.css` + `chat_custom.css`), caricato da Adobe
Launch (regola `[BOT] - Assistente Digitale`) secondo una mappa per URL. Nel kit non c'è:
`assets-custom/oneweb-js/chatbot.js` si limita ad aprirlo da `#btn-chatbot`. **Non è
stato scritto niente in Figma.**
