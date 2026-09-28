# Stile dei testi delle tavole (guide e anatomie)

Rilievo dell'utente (28/09): «sistema i testi, alcune cose non si possono leggere proprio. Per non
parlare di termini tipo "Impilati sul telefono", "Striscia che segue la scelta"». Queste regole
valgono per ogni testo che finisce su una tavola: guide `guide · <famiglia>`, legende e frase
d'apertura delle anatomie.

## Chi legge

Un designer di Poste che compone in Figma: conosce Figma, i design system, il gergo del mestiere.
Non gli si spiega che cos'è un bottone, e non gli si parla per metafore. Vuole sapere **che cosa
scegliere, quando, e che cosa cambia**.

## Il lessico

- **I nomi del sistema restano i nomi del sistema.** Componenti, property, valori delle varianti,
  breakpoint: si scrivono come in Figma (`button-solid`, `Size=xs`, `has-title`, `xs`/`sm`/`md`/`lg`).
  Non si traducono e non si parafrasano.
- **Breakpoint, non «telefono», «tablet», «desktop», «banda».** «Sotto 768» → «a xs»; «sul telefono»
  → «a xs»; «da desktop» → «da md».
- **Termini del mestiere, non perifrasi inventate.** «impilati» → «in colonna»; «striscia» → il nome
  del componente; «riquadro» → «box» o «card» se è quello; «fascia» → «sezione» (o il nome `content-*`);
  «cornice» → «bordo»; «pastiglia» → «pill»; «richiamo» → «callout».
  Anglicismi del mestiere ammessi e preferiti quando sono la parola che un designer usa davvero:
  full width, slot, placeholder, label, helper text, tag, CTA, hover, focus, overlay, scrim, stepper.
- **Niente CSS, niente esadecimali, niente righe di `core.css`, niente frazioni di pixel** nella prosa.
  Le misure solo quando aiutano a scegliere (altezza 52 contro 36, padding 16/24), in px interi.
  Colori per ruolo («blu primario», «giallo Poste»), non `#0047BB`. La classe del kit sta già nel
  campo «Classi del kit» della guida: non si ripete nel testo.

## I nomi delle configurazioni

Brevi (2–4 parole), descrittivi, nel linguaggio di chi compone. Si nomina **che cos'è**, non si
racconta **che cosa fa**.

| no | sì |
|---|---|
| A tutta larghezza sul telefono | Full width a xs |
| Testuale che segue la banda | Testuale responsive |
| Striscia che segue la scelta | Lever strip centrata |
| Gruppo impilato | Gruppo in colonna |
| Sì o no in riga | Scelta binaria in riga |
| Primario compatto | Primario xs |

## Le frasi

- **Corte, una cosa per frase**, soggetto e verbo. Niente frasi a effetto («non X: Y», «è la forma
  di…», «dice che…», «promette…») ripetute a catena: una ogni tanto va bene, in ogni riga stanca.
- **Italiano corretto con le accentate vere** (è, perché, più), apostrofo tipografico ’, virgolette « ».
- **Registro da collega competente**, non da manuale né da copywriter.
- Descrizione di una configurazione: **1 frase, massimo 2** (quando si usa + che cosa cambia).
- Righe «da fare / da evitare»: **massimo 2 frasi**; l'evitare dice la conseguenza concreta.
- Buone pratiche: **una riga ciascuna**, imperativo o constatazione, niente spiegoni.

## Le anatomie

- La **frase d'apertura** (`desc`) dice di che componente si tratta e a quale breakpoint è mostrato,
  in una frase. Niente «I numeri dei richiami corrispondono alla legenda sotto»: è evidente.
- **Titolo della parte**: il nome della parte, 1–2 parole (Container, Label, Icona, Helper text, Slot Body…).
- **Testo della parte**: che cos'è e che cosa si controlla da Figma (quale property o slot), più al
  massimo **una** misura utile. Massimo ~20 parole. Niente elenchi di padding a quattro valori,
  niente esadecimali, niente classi CSS.

Esempio, `card-default`:

| prima | dopo |
|---|---|
| La superficie del file: fondo bianco, raggio 8, bordo 1 (#F3F3F3 da sm, #E2E2E6 a xs), ombra 2 2 8 8 al 5% da sm. Padding 24 da sm, 16 a xs. Lo specimen è mostrato a sm. | Superficie bianca con bordo, raggio 8 e ombra leggera da sm. Padding 24, 16 a xs. |
| Facoltativo (has tag): sta sotto il titolo, prima del testo. | Facoltativo, con `has tag`. Sta fra titolo e testo. |
