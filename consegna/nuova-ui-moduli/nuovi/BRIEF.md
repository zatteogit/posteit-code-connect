# Controlli nuovi — regole comuni per chi li costruisce (02/10)

> **Brief chiuso (02/10 notte):** i quattro gruppi sono integrati nel modulo e queste cartelle non si caricano più. Due
> regole qui sotto sono superate da decisioni prese dopo: le **icone comando** nel box sono `#1A1C1E` (bianche in scuro),
> non del colore d'interazione; la **chip scelta** di una scelta singola non ha hover, quella multipla si sottolinea
> (il fondo resta `#0047BB`). Vale il README del pacchetto.

Ogni controllo nuovo nasce in `consegna/nuova-ui-moduli/nuovi/<nome>/` e viene integrato nel modulo da chi coordina.
**Non modificare** i file condivisi: `assets-da/core/css/form-boxed.css`, `assets-da/core/js/form-boxed.js`,
`includes-da/object/pills-light-genericform-boxed.html`, `assets-da/core/css/tema-scuro-proposta.css`, la pagina `.shtml`,
gli script di build/verifica. Mai toccare `kit_posteit_current/` (sola lettura; file temporanei solo `__<nome>-*`, cancellati).

## Cosa consegnare, per ogni controllo
- `frammento.html` — una sezione pronta da incollare nel modulo: `<div class="main-pills main-pills-xs-basic separator">
  <div class="main-pills-wrap">` con `<h2 class="area-heading mt-sm-0">Titolo</h2>`, righe Bootstrap del kit, esempi con
  dati Poste verosimili, e gli stati principali (vuoto, compilato, errore con esito + nota, disabilitato dove serve).
- `stile.css` — solo le regole nuove, con selettori specifici del controllo; in coda il **tema scuro** dentro
  `@scope (.tema-scuro) to (.tema-chiaro) { ... }` con la palette sotto.
- `script.js` — IIFE, nessuna variabile globale, inizializzazione da attributi `data-*`, idempotente.
- `prova.mjs` — test Playwright che stampa righe `OK ...` / `NO ...` (comportamento, tastiera, ARIA, assenza di errori JS).
- `NOTE.md` — decisioni, pattern seguito con fonti linkate (APG W3C, GOV.UK, Material 3, Carbon…), differenze dal KIT HTML
  attuale (cosa c'è nel kit, cosa cambia), stati, accessibilità, cosa resta aperto. Scritto in italiano naturale.

## Pagina di prova
Il modulo costruito sta in `scratchpad/campi-boxati/modulo/prova.html` (servito su http://localhost:8091/ — se non risponde:
`python3 -m http.server 8091 -d scratchpad/campi-boxati/modulo` dalla radice del repo; NON ricostruirlo con
costruisci-modulo.py). Per provare: copia `prova.html` in `scratchpad/campi-boxati/modulo/__<nome>.html`, inserisci il tuo
frammento in testa al `<form class="form-ui-boxed">`, aggiungi `<link>` al tuo CSS e `<script>` al tuo JS (copiali accanto,
es. `modulo/__<nome>.css`). Playwright: `NODE_PATH=$(npm root -g)`, `createRequire(join(process.env.NODE_PATH,'x'))`,
`require('playwright')`, `executablePath` da `tools/gate/chromium.mjs` (`trovaChromium()`). axe-core:
`/tmp/claude-0/-home-user-posteit-code-connect/09fbc9b3-329c-5f24-ad24-5ef594508ad0/scratchpad/axe/node_modules/axe-core/axe.min.js`.
Guarda gli scatti a 414 e 1024, in chiaro e in scuro (`html.tema-scuro`).

## La grammatica (riusa, non reinventare)
Leggi prima `consegna/nuova-ui-moduli/README.md` e le parti pertinenti di `form-boxed.css` e `form-boxed.js` (calendario,
orario, autocomplete, tendina custom, chip `.container-switch.switch-boxed`, scelte in box, interruttore): riusa classi e
comportamenti. Grammatica del KIT HTML as-is il più possibile; ogni deviazione si dichiara in NOTE.md.
- **Campo boxed**: box alto 66, raggio 16, fondo #F7F7F9, bordo 1 #909194; hover bordo #5D5E61 (solo `@media (hover: hover)`);
  focus bordo 2 #0047BB (box-shadow inset) e focus ring da tastiera della proposta; etichetta dentro il box che sale a 14/20.
- **Sotto il campo**: esito colorato (errore #BA1B1B, attenzione testo #A85700, valido #006D36) e poi la nota grigia 14/20 #5D5E61;
  8 dal box, 4 fra esito e nota; icona di stato nell'etichetta.
- **Icone**: a sinistra indicano (neutre, niente hover né focus, `aria-hidden`), a destra si cliccano (colore d'interazione,
  disco di hover al 10%, focus ring, area di tocco 48, nome accessibile).
- **Hover per famiglia**: box → bordo #5D5E61; comandi a icona → disco 10%; comandi testuali nel box → sottolineatura;
  voci di lista e giorni → #F5F5F7; bottoni e chip → #F2F8FF (primario #1456C0).
- **Microinterazioni**: entro 0,2 s, ease-out, solo con `prefers-reduced-motion: no-preference`.
- **Chip**: alte 48, raggio 8, testo 16 semibold; scelta piena #0047BB testo bianco.
- **Tema scuro** (palette dell'app): fondo #252628, box #313335, bordo #989B9F, testo #FFFFFF, etichette e note #989B9F,
  interazione #EEDC00 (focus ring, link, scelte, chip scelti col testo #1A1C1E), errore #F2A6A6, valido #7DD9A0,
  attenzione #FFB95C, voce attiva #3D3F42.
- **Testi**: italiano, frasi brevi, «box» non «scatola», «focus ring»; niente nomi di persone.
- Contrasto: testo ≥ 4,5:1, bordi e controlli ≥ 3:1 (misurali, in chiaro e in scuro).
