# Renderer locale del kit (ground truth visiva)

Le pagine del kit sono `.shtml` con include SSI: per renderle serve
risolvere gli include. Flusso usato per la verifica degli header
(31/07, v. ELIMINAZIONI.md quinto atto):

1. `python3 tools/ssi_inline.py /pages/posteit/home.shtml __render_home.html`
   (scrive la pagina risolta dentro `kit_posteit_current/`, così i path
   assoluti `/assets-da/...` funzionano — file temporaneo, NON committarlo);
2. `cd kit_posteit_current && python3 -m http.server 8077 &`
3. screenshot con il Chromium di Playwright:
   `chrome --headless=new --no-sandbox --window-size=375,500 \
    --screenshot=out.png --virtual-time-budget=6000 \
    http://localhost:8077/__render_home.html`
   alle larghezze 375 / 768 / 992 / 1280 (soglie kit: 767/768, 991/992,
   1199/1200);
4. confronto con le sonde Figma (istanze con modo Responsive esplicito).

Le altezze si misurano al pixel dal PNG (v. sessione: fedbar 44,
navbar 52 xs / 64 sm+).

## Misure dal DOM (Playwright)

`measure_kit.js` e `detail_probe.js` sono gli script della verifica 31/07
(settimo atto di ELIMINAZIONI.md): misurano gli header del kit dal DOM
renderizzato — `getComputedStyle` + `getBoundingClientRect` sulle pagine di
produzione, screenshot d'elemento a scala 4x per i dettagli (anello del
bollino, badge campanella).

Prerequisiti: server del kit attivo su :8077 (v. sopra) con le pagine
inlinate (`__render_home.html`, `__render_myposte.html` da
`/pages/posteit-area/private/myposte/index.shtml`, `__render_scheda.html`);
`npm i playwright-core` in una dir di lavoro; Chromium in
`/opt/pw-browsers/chromium-1194/chrome-linux/chrome` (adattare il path).
Output: `kitmeas/measures.json`, `kitmeas/details.json` + PNG di riscontro.
Nota: gli script scrivono accanto a sé (`__dirname`) — eseguirli da una dir
di lavoro, non da dentro il repo, per non sporcare l'albero.

## Sonda su sottoalbero (`probe_subtree.js`)

Aggiunta il 31/07 per misurare gli header degli ambiti non coperti
(v. `HEADER-AMBITI.md`). Cammina un sottoalbero e per ogni elemento riporta
`getBoundingClientRect` + gli stili calcolati che contano, a 375/768/992/1200.
Serve quando non basta un pugno di selettori noti ma va ricostruita la
**catena dei box** — è così che sono venuti fuori i 3.98px di spazio inline
della lente e la centratura del logo per `max-width`.

Due accorgimenti che hanno fatto la differenza:

- **stati nascosti**: `#content-cart` e la fedbar di landing sono nel markup ma
  su `div.content.hide`. Si toglie la classe nel browser e si misura: lo stato
  esiste, il markup e il CSS sono quelli del kit. Stesso principio dello scroll
  simulato per gli stati sticky.
- **verificare i font**: il kit serve Inter da `assets-da/core/fonts/inter/`
  via `@font-face`. Se il server non li serve, il browser ripiega su un
  sans-serif e **ogni larghezza di testo misurata è sbagliata**.

Una lettura statica del CSS non basta e può contraddire il render: su
`bootstrap.css:1081` c'è `html{font-size:10px}`, ma il DOM dice **16px** su
tutte le pagine. Il DOM decide.

## Dove va a capo il testo (`probe_cart.js`)

Aggiunta il 01/08 per la barra carrello (v. `HEADER-AMBITI.md` §4-bis). Oltre ai
box misura **le righe reali**: costruisce un `Range` su ogni singolo carattere e
li raggruppa per `top`, quindi restituisce il testo di ciascuna riga e dove
comincia il grassetto. È l'unico modo per sapere se il ritorno a capo cade *fra*
due nodi o *dentro* uno — distinzione che decide come si modella in Figma.

Serve ogni volta che un'altezza cambia con la larghezza e non si sa se è una
regola del kit o solo testo che rifluisce. Sulla barra carrello ha smentito la
voce di backlog «variante xs»: misurando anche **414** (stesso breakpoint di 375)
il kit dà 41 come a 768, quindi nessuna regola per xs esiste.

> **Misurare sempre due larghezze dentro lo stesso breakpoint.** Una sola misura
> non distingue una regola di modo da un riflusso, e la differenza è fra un token
> per modo e nessun token.

Il binario di Chromium si cerca da solo (cache Playwright su macOS, `/opt` sul
cloud); `PW_CHROME` lo forza, `KIT_URL` cambia la pagina.

## Scomposizione dei bottoni (`probe_buttons.js`)

Aggiunto il 31/07 (v. `ELIMINAZIONI.md`, nono atto). Misura **ogni** `.btn`
renderizzato in un gruppo di pagine e ne scompone la larghezza in
`padding + bordo + [icona + gap] + testo`. La larghezza del **solo testo** si
prende con un `Range` sul nodo di testo: il bounding box del bottone comprende
padding e icona, e sommare a occhio porta a diagnosi sbagliate.

Serve quando un componente Figma e' piu' largo del kit e non si sa quale strato
lo allarga. Su 74 bottoni ha dato la regola in una riga — senza icona la
larghezza e' esattamente `2×padding + 2×bordo + testo`, delta 0.00 — e ha
mostrato che il difetto sospettato «su tutta la famiglia» era in realta' solo
sulla taglia `xs`.
