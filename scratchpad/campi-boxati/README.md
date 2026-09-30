# Campi «boxed» — prova di fattibilità (30/09)

Bozza di partenza: file Figma `test-form` (`Kze7HM3YamkQdhAWe3rV2Q`), frame `LH-Form` e `XS-Form`,
componente `draft_input v1` (remoto, da **Zenit · Libreria · Fondamenti App e Web**: token
`radius/md`, `card-ticket/neutral/top`, `border/neutral/soft`, stili `App/Body/*`). Ricostruita
nella page **WIP** della UI Library (branch `ML60V51le35kRiRZKb0O2u`, page `24459:1303`) con
componenti, variabili e stili della library, e prototipata sul kit HTML.

## 1. Il kit: si fa con solo CSS, sullo stesso markup

**Fatto misurato.** Il kit ha già l'etichetta flottante in CSS puro
(`core.css:4896-4910`, `label:has(+ .form-control:not(:placeholder-shown))`), e la usa in
produzione (`.form-group-abs`). Il boxed è quindi un **modificatore** di `.form-group-abs`:

```html
<div class="form-group form-group-abs form-group-boxed">
  <label class="control-label" for="x">Quantità</label>
  <input type="text" class="form-control" id="x" placeholder="">
</div>
```

- nessun markup nuovo: select (`.select-wrapper`), addon in coda (`€`), addon in testa
  (icona calendario), nota (`.note`) e OTP (`.form-otp .input-group-otp`) sono quelli del kit;
- nessun JS nuovo: il riposizionamento dell'etichetta dopo l'icona, che il kit fa in JS
  (`utilita.js:738 labelrePosition`), qui lo fa un `:has()`;
- il foglio è `boxed.css` (≈ 150 righe), in coda a `core.min.css`. Il nome `boxed` c'è già nel
  kit (`.form-check.form-boxed`, le radio in riquadro), quindi il vocabolario è coerente.

Due trappole trovate mettendolo in piedi, tutte e due di Bootstrap 3:
`.input-group-addon` ha `width: 1%` (è una table-cell) e in flex collassa a 16 px — va rimesso
a `width: auto`; e il gruppo `.form-otp .form-group` è 24 px più stretto della colonna (412 su
436), quindi le caselle vanno allargate a mano (`width: 100%`).

**Misura** (`sonda.mjs`, 360 · 414 · 767 · 768 · 1024 · 1440, vuoto e compilato, `misure-kit.json`):
scatola **66** a tutte le larghezze; etichetta a riposo 16/24 a `17,21` dal box, alzata 14/20 a
`17,9` (`57,9` dopo l'icona); valore a 33 dalla cima; caselle OTP 66 di altezza che si dividono
la colonna (58,33 a 414, 66 a lg). Il focus da tastiera accende bordo blu 2 px **più** l'anello
arancio 3 px del kit (`focus-qta-1440.png`), che segue il raggio.

## 2. Figma: quattro componenti nella page WIP

| set | varianti | property |
|---|---|---|
| `text-field_boxed` | state default·active·disabled × feedback none·error × content placeholder·value (5) | label, value, has-supporting-text, supporting-text, has-prefix-icon + Icon Type, has-suffix + suffix |
| `select_boxed` | state default·active·disabled | label, value, has-supporting-text, supporting-text |
| `.input-otp_boxed` (atom) | status default·active × content placeholder·value (3) | digit |
| `text-field-otp_boxed` | — | label, has-supporting-text, supporting-text |

Ricetta della superficie di questo file: `strokeAlign INSIDE` + `strokesIncludedInLayout`,
`stroke/default` (1) o `stroke/strong` (2), `radius/large` (16), fondo `color/neutral/97`,
bordo `color/neutral/60` (disabled `neutral/80` tratteggiato) / `interaction/default/border/enabled` / `feedback/border/error`;
padding `spacing/padding/small`·`medium`, gap `spacing/gap/large` e `extrasmall`; stili
`body/medium/regular`, `body/small/regular`, `.component/form/supporting-text`,
`.component/form/label`. Icone **remote** dalla library illustrazioni (`dettaglio/012a-calendar-month-m`,
`base/007a-expand-more-m`). ⚠ Negli stati active ed error il bordo a 2 cresce dentro, quindi il
padding scende a 7/15 per tenere la scatola a 66 (letterale, dichiarato nella descrizione).

Due schermate, `form-boxed · Prova campi boxed — xs` (compilata) e `— lg` (vuota), clonate dalle
bande `form-01` di Pages: il guscio (header `area=vol`, `abstract-funnel`, stepper, `panel
tone=xs-basic`, `form-row`, `divider-separator`, `toggle-group`, `button-group`, footer) è tutto
istanze della library.

## 3. Kit ⇄ Figma alla stessa larghezza

| | kit | Figma | Δ |
|---|---:|---:|---:|
| lg 1440, pannello | 670 | 670 | **0** |
| lg, dal titolo del pannello all'OTP (ogni blocco) | — | — | **0** |
| lg, pagina | 1341 | 1339 | −2 |
| xs 414, pannello | 914 | 914 | **0** |
| xs, pagina (senza le barre Safari, 148) | 1602 | 1601 | −1 |

Il −2 / −1 sta **fuori** dal pannello, ed è del guscio: `abstract-funnel` senza breadcrumb
rende 168 contro 169 a lg, e lo stacco stepper → pannello è 1 px corto a entrambe le bande.
Non tocca i campi (RESIDUI §134-c). Affiancati a scala 1: `scatti/affianca-lg.png`,
`scatti/affianca-xs.png`; l'unica differenza visibile è il logo «Crescere sostenibili»,
censurato di proposito in Figma.

Tre margini del kit che la composizione deve portare, e che la bozza non aveva: 8 fra titolo e
testo del pannello (`area-heading` mb 8 → gap dello slot), 8 fra testo e prima riga (`row.mt-2`
→ `paddingTop` della riga), **20** sopra l'`hr.separator` (margine di Bootstrap → `paddingBottom`
della riga che precede, letterale).

## 4. Dove la bozza diverge dalla library (scelte da fare)

Nei componenti ho usato **la library**, non i valori della bozza, che viene da un altro
design system. Le differenze, da decidere:

| elemento | bozza (Zenit) | usato qui (library / kit) |
|---|---|---|
| fondo del box | `#F9F9FA` | `color/neutral/97` `#F5F5F7` |
| bordo | `#CACCCE` — **1,61:1 sul bianco, non passa WCAG 1.4.11** | `color/neutral/60` `#909194`, il bordo della `.form-control` del kit: **3,15:1** |
| etichetta | `#62656A`, Medium a riposo | `color/text/hint` `#5D5E61`, Regular |
| valore | `#000000` Medium | `color/text/default` `#1A1C1E` Regular (è la `.form-control` del kit) |
| nota sotto il campo | 14/20 regular, 8 sotto | nota del kit 12/18 **corsivo** (`.note`), 8 sotto |
| icona data | a sinistra | a sinistra (nel kit la data ha l'icona a **destra**, come bottone) |
| footer | slim (VOL dispositive) | quello di `form-01` del kit (`footer area=privata`) |

⚠ **Il bordo è l'unica correzione di sostanza alla bozza**: il contorno di un controllo deve fare 3:1
contro ciò che gli sta attorno (WCAG 2.2, 1.4.11), e il fondo `#F5F5F7` sul bianco fa 1,1:1, quindi
il box lo delimita solo il bordo. Con `#CACCCE` (bozza) o `#C6C6C9` il campo non si vede come campo.

Tre cose restano da provare prima di portarlo in libreria: il focus dentro un `.input-group`
(l'anello del kit sta sull'`<input>` interno e l'`overflow: hidden` del box lo taglia), il
colore del testo sul fondo `#F5F5F7` (`#5D5E61` su `#F5F5F7` = 5,95:1, AA per il testo) e
gli stati warning/valid, che nel CSS ci sono e in Figma no.

## Come si rilancia

```
python3 tools/ssi_inline.py /pages/posteit-area/form-generic/form-01.shtml __form01.html
python3 scratchpad/campi-boxati/costruisci.py
(cd kit_posteit_current && python3 -m http.server 8077 &)
NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda.mjs
```

La sonda cancella gli artefatti `__*` dal kit nel `finally`.
