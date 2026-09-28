# Anatomie, terzo giro: il comportamento, non le misure (29/09)

Rilievo dell'utente: **«Mettiamo le info che davvero contano. Ad esempio, nella label dei textfield non è importante
specificare le dimensioni del testo ma il suo comportamento al focus, che può essere diverso a seconda delle
casistiche. Per le misure ricordiamoci che alcune sono responsive.»**

Il brief di stile resta `scratchpad/guide/COPY.md` (italiano vero, frasi con verbo, niente gergo inventato, apici
inversi per i nomi). Questo giro cambia **che cosa** si dice.

## Che cosa è cambiato sulla tavola

- **Le misure sono disegnate.** Padding, gap e raggio hanno un badge sull'esemplare, e se il valore cambia per
  breakpoint il badge lo dice (`16 · sm 24`). Il testo **non le ripete**.
- **Le property diventano pillole.** Ogni nome fra apici inversi che è una property del componente esce sotto il
  testo come pillola (interruttore, rombo, T, slot). Quindi i nomi vanno scritti **esattamente come nell'elenco
  `props`** del blocco: `has tag`, non `has-tag`; `state=active` per un valore di un asse.
- **Il comportamento ha un blocco suo** per le famiglie dove conta molto (`scratchpad/comportamento/*.json`): lì ci
  sono i casi affiancati. Nelle parti si dice comunque, in una frase, che cosa fa quella parte.

## Che cosa deve dire il testo di una parte (1–2 frasi, ≤ 30 parole)

In ordine di importanza, e solo ciò che è vero per quella parte:

1. **Che cosa fa, quando cambia**: al focus, all'hover, in errore, disabilitata, aperta/chiusa, selezionata, allo
   scroll, quando il testo è lungo (va a capo? si tronca con i puntini? quante righe?), quando l'immagine non ci sta
   (scala intera? si taglia? dove resta l'area focus?).
2. **Le casistiche diverse**: se nel kit la stessa parte si comporta in due modi, dillo. Esempio vero, misurato:
   la label di un campo nel kit ha **due** comportamenti — fissa sopra il campo (`.form-group`, 171 campi) e
   **flottante** (`.form-group-abs`, circa 52 campi: sta dentro il campo come un placeholder e, al focus o quando il
   campo è pieno, sale sopra e passa da 16 a 14 px, `core.css:4851-4915`). Se Figma ne modella uno solo, scrivilo:
   «In Figma c'è la label fissa; la flottante non è ancora modellata».
3. **Che cosa cambia per breakpoint**: «a xs va in colonna», «da md il titolo cresce», «a xs l'ombra sparisce».
   Mai un numero che vale per una banda sola presentato come unico.
4. **Come si controlla**: la property, l'asse, lo slot — per nome esatto, fra apici inversi.
5. **Una misura solo se è una decisione che il badge non mostra**: un'altezza fissa che non cambia fra gli stati
   («il campo resta alto 40 px anche in errore»), una larghezza massima, il numero di righe prima del troncamento, un
   corpo tipografico **solo** se è ciò che distingue la parte dalle vicine (es. titolo più grande a lg).

Da **togliere**: «Il titolo è Semibold 20/30», «8 px sotto», «padding 16 px», «alto 24 px» quando non dicono niente di
più del disegno. Se dopo averli tolti la parte non dice niente, scrivi che cosa si configura o che cosa succede — c'è
sempre qualcosa (dove si scrive il testo, se va a capo, se è facoltativa).

## Verificare sul kit, non inventare

Il kit è in `kit_posteit_current/` (fonte di verità). Per ogni comportamento che scrivi:
- cerca la classe in `kit_posteit_current/assets-da/core/css/core.css` (le pagine caricano `core.min.css`, stesso
  contenuto) e nei CSS delle app (`assets-da/app/**`), gli stati (`:hover`, `:focus`, `.active`, `.has-error`,
  `.disabled`, `.collapsed`, `.in`) e le media query (`@media (min-width: 768px)` = sm, 992 = md, 1200 = lg);
- il JS in `kit_posteit_current/assets-da/core/js/utilita.js` e `start-script.js` (equalizzazione, accordion,
  caroselli, sticky, tronchi);
- il markup negli include (`kit_posteit_current/includes-da/**`) e nelle pagine (`kit_posteit_current/pages/**`),
  per sapere quale variante è davvero usata e quanto.
- ⚠ un selettore nel CSS dice cosa è **possibile**, non cosa il kit **rende**: conta le occorrenze nel markup prima di
  dire «nel kit succede». Le regole dentro `/* */` non valgono.
- Fatti già misurati e scritti in `CLAUDE.md` (sezioni «Fatti del kit trasversali», «Gli stati d'interazione», le
  voci su `.block-xs`, `doEqualize`, `.main-pills-xs-basic`, la label del footer): usali, non ri-derivarli.

Se non riesci a verificare un comportamento, **non scriverlo**: lascia il testo neutro e annotalo nel file delle
note. Un testo prudente e vero vale più di uno ricco e verosimile.

## Che cosa consegni

Due file nella tua cartella `scratchpad/anatomie/giro3/<gruppo>/`:

1. `testi.json` — **solo le parti che cambi**: `[{"xid": "<id del testo>", "testo": "…"}]`. Stesso `xid` del file
   di ingresso. Puoi cambiare anche la `desc` del blocco con `{"xid": "<desc.id>", "testo": "…"}`.
2. `note.md` — per ogni blocco dove hai trovato qualcosa che **Figma non modella** o modella diversamente dal kit
   (come la label flottante), una riga: blocco, che cosa fa il kit (con `file:riga`), che cosa fa Figma. E i
   comportamenti che non sei riuscito a verificare.

Non toccare Figma, non toccare altri file del repo. Non committare.

## Controllo prima di consegnare

- ogni nome fra apici inversi è **esattamente** in `props` (o è `asse=valore` con un valore dell'elenco), oppure è
  una classe del kit (quelle scrivile senza apici: «la classe .form-group-abs»);
- nessuna frase ripete una misura che il badge già mostra;
- ogni comportamento dichiarato ha un riscontro nel kit che sapresti citare;
- italiano vero, accenti veri (è, perché), apostrofo ’, niente «e'».
