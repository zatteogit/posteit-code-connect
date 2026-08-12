# `.atom/top-menu-action` ricostruito (12/08)

Decisione dell'utente: **«ok, ricostruisci `.atom/top-menu-action`»**, in risposta al difetto
di modello trovato chiudendo `banner` — le azioni della fedbar erano istanze di
`button/text/on-light` e rendevano 14/30 dove il kit dà **16/32 semibold**.

Il vecchio atomo (`3018:15119`) è **ghost** dal 01/08 e resta tale: la regola dice di
ricostruire, non di ri-ancorare.

Nuovo set **`13279:1441`**, sezione Headers della page Navigation.

## Le misure del kit, da non ri-derivare

Sonda su `banner` a 414 · 768 · 1024 · 1334 (`.fedbar-object`, `core.css:8249-8258`).

| proprietà | valore | dove |
|---|---|---|
| altezza | **38, dichiarata** (`height: 38px`) | `core.css:8255` |
| padding base | **10** su tutti i lati | `core.css:8254` |
| padding `:has(.fedbar-object-login)` | **6 / 10** | `core.css:8334-8336` |
| padding `:has(.icon-circle-progress)` | **6 / 8** | `core.css:8338-8340` |
| colore | `#1A1C1E` (**non** il blu della fedbar-nav) | `core.css:8250` |
| peso | **600** | `core.css:8257` |
| etichetta | 16 / **32** | computato su `.obj-label` |
| gap icona → testo | **8** — è il `margin-left` dello span, non un gap del wrapper | `core.css:8330-8332` |
| icona | 24 × 24, `margin-top: -2` | `core.css:8278-8281` |

**L'icona sta a 6px dal bordo alto, non a 7.** La centratura flex di un elemento alto 24 in
una scatola da 38 darebbe 7; il `margin-top: -2` la porta a 6. In Figma è reso con un
`padding-bottom: 2` sul wrap dell'icona, che è l'unico modo di spostare di 1 un figlio
centrato senza uscire dall'auto-layout.

### Larghezze rese

| | 768 | 1024 | 1334 |
|---|---|---|---|
| «Assistenza» | 44 | 44 | **137,38** |
| «Area personale» | **169,16** | **169,16** | **169,16** |

## Il modello

`type = azione | login`, più tre property: `label` (BOOLEAN), `Etichetta` (TEXT),
`Icona` (INSTANCE_SWAP, main **remoto** con guardia che rifiuta se `remote !== true`).

**La visibilità dell'etichetta non è una sola variabile per modo**, ed è il fatto che ha
deciso la forma: nel kit i due span portano classi diverse — «Assistenza» ha
`sr-xs-only sr-sm-only sr-md-only` (si vede **solo a lg**), «Area personale» solo
`sr-xs-only` (si vede **da sm**). Servono quindi **due** booleane per modo, legate alla
stessa property su istanze diverse:

- `component/header/fedbar/show-assistenza-label` — `false · false · false · true`
- `component/header/fedbar/show-login-label` — `false · true · true · true`

Il terzo padding del kit (6 / 8, il bollino dell'utente loggato) **non è una terza variante**:
quel contenuto ha già il suo atomo, `.atom/user`, e va avvolto in un contenitore con quel
padding. Scritto nella descrizione del set.

## Verifica

Anteprime per modo della sezione Headers: **138 / 170** a lg, **44 / 170** a md e sm,
**44 / 44** a xs — dove a xs la fedbar non rende comunque.

Sui frame di pagina, dopo la riconciliazione: **278 istanze**, 138 a 44 (sola icona), 35 a
138 («Assistenza» a lg), 105 a 170 («Area personale» da sm). I conti tornano da soli: 139
testate con fedbar, 35 frame lg, 3 × 35 = 105.

Su `banner`, contro il kit:

| banda | kit | Figma |
|---|---|---|
| lg | x 928,47 w 137,38 · x 1073,84 w 169,16 | x 927 w 138 · x 1073 w 170 |
| md | x 766,84 w 44 · x 818,84 w 169,16 | x 766 w 44 · x 818 w 170 |
| sm | x 528,84 w 44 · x 580,84 w 169,16 | x 528 w 44 · x 580 w 170 |
| xs | fedbar non resa | nessuna azione |

Altezze di pagina invariate (banner 1008 · 793 · 866 · 866).

## Due trappole nuove

> **Il default di una property `INSTANCE_SWAP` vuole l'`id` del componente, non la `key`.**
> Con la key `addComponentProperty` risponde *«Property value is incompatible with component
> property type»* — un messaggio che sembra parlare del tipo della property e parla invece
> del formato del valore. Provate tutte e due nella stessa chiamata, con l'esito a fianco:
> è il modo più economico di risolvere un'ambiguità di API.

> **Una property TEXT ha UN default per tutto il set, e riscriverlo su una variante lo
> riscrive su tutte.** Aggiungendo `Etichetta` con default «Assistenza», la variante `login`
> ha perso il suo «Area personale»; rimettendolo a mano è cambiato anche su `azione`. Non è
> un difetto: è la property che fa il suo mestiere. Va saputo prima, perché decide se il
> testo debba essere una property (garanzia per Code Connect, un solo default) o un semplice
> override d'istanza (nessuna garanzia, ma anteprime oneste).

## Non fatto, e perché

Le altre **quattro varianti dell'header** (public loggato, my, VOL, sticky-cta) hanno azioni
di fedbar diverse — notifiche, bollino utente, chiusura — e le loro misure stanno su pagine
che non ho ancora sondato (`conti`, `carte`, le pagine VOL). Sostituirle adesso vorrebbe dire
inventare la geometria. Restano su `button/text/on-light` finché non sono misurate.
