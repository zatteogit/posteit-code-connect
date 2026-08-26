# I gusci vuoti — 459 su 33 pagine (26/08)

Rilievo dell'utente, in forma di commenti Figma lasciati stamattina: *«sparito il
contenuto»* (`assistenza-home`) e *«scomparsi...»* (`cerca-mappa-risultati`).
Proiettati i due pin sui nodi, puntano tutti e due allo stesso oggetto: un **FRAME
che porta il nome di un componente, occupa la scatola giusta e non ha figli**.

## La firma

Il predicato che li trova non chiede il kit e non chiede il nome:

```
FRAME · visibile · children.length === 0 · nessun fill visibile · nessuno stroke
      · larghezza > 8 e altezza > 8
```

Un frame che non dipinge e non contiene niente non rende **nulla**: e' un buco della
misura esatta del pezzo che manca. Per questo:

- **il cancello delle 200 altezze non lo vede**, perche' la scatola c'e' ed e' giusta;
- **il diff a blocchi lo vede appena**, perche' al suo posto c'e' lo sfondo di pagina;
- **lo vede l'occhio**, ed e' esattamente quello che i commenti dicono.

## Il conto

**459 gusci su 33 pagine.** Per famiglia (nome del frame):

| nome | n | che cosa manca |
|---|---|---|
| `link/lever` | 64 | il selettore di conto/carta |
| `.atom/button-group/chip/single` | 60 | le chip del filtro di ricerca |
| `button/default/on-light` | 58 | bottoni pieni |
| `Track` | 32 | la pista della progress bar |
| `btn-secondary btn-ellipsis` | 28 | i link della lista assistenza |
| `button/text/default` | 24 | bottoni testuali |
| `button.btn-xs.btn-default.btn-link` | 20 | link-bottone |
| `left` | 18 | (da verificare: puo' essere strutturale) |
| `link/default` · `btn-container *` · `.atom/button-group/chip/multiple` | 16 · 40 · 12 | |
| altri 12 nomi | ~87 | etichette letterali (`Elimina`, `Segna come letto`, …) |

Per pagina (bande sommate): `cerca-spedizioni` 48, `bpol/conti` 44, `bpol/carte` 44,
`bacheca` 42, `cerca-mappa` 36, `assistenza-home` 28, `brand` 28, `home` 23,
`form-privacy` 20, `login` 19, `vol-01` 19, `cerca-risultati-luoghi` 16,
`bacheca-messaggio` 16, `index` 12, `cerca-mappa-risultati` 12, `profilo` 8,
`form-01` 8, `form-02` 7, `documentale` 4, `glossario` 4, `gamma` 4, `landing` 4,
`premium` 4, `cerca-risultati` 4, `a02` 2, `form-esito-01` 3.

## Perche' e' una classe e non 459 casi

Il 25/08 una sessione ne ha chiusi **12 su `form-01`** («eliminate 12/12 shell vuote e
inserite 12/12 istanze Button canoniche»), trattandoli come un difetto di quella
schermata. Il censimento dice che non lo erano: la stessa firma sta su **33 pagine su
50**, e la ripartizione per banda e' quasi sempre **uguale su tutte e quattro** — cioe'
il guscio nasce una volta e viene duplicato con la banda.

> **Un difetto che occupa la scatola giusta e' il piu' longevo che ci sia.** Ogni cancello
> numerico di questo progetto lo conferma: le altezze tornano, i blocchi tornano, la
> struttura c'e'. A dirlo e' solo chi guarda — ed e' la direttiva dell'utente del 19/08
> (*attenzione alle cose che sfuggono alle misure ma non a una comparazione visiva
> accurata*) in forma di conto.

## Come si chiude, e perche' non e' meccanico

Il nome del guscio dice **quale** componente ci va, mai **con che contenuto**: l'etichetta
e' persa. Ricostruirla chiede il kit, pagina per pagina. Quindi:

1. il guscio si sostituisce con un'istanza del componente che il suo nome dichiara;
2. l'etichetta si legge dal markup del kit della **sua** pagina;
3. la scatola non deve muoversi — se si muove, il guscio non era della misura giusta e
   quello e' un secondo difetto.

⚠ Due nomi vanno verificati prima di toccarli, perche' potrebbero essere strutturali e non
gusci: **`left`** (18) e **`col`** (3). `Track` (32) invece e' un difetto certo: la pista
della progress bar senza fill non disegna la barra.

## Primo giro di chiusura (26/08) — 76 su 459, checksum invariato

Chiuse le tre pagine che i commenti nominavano: **`assistenza-home`** (28
`btn-secondary btn-ellipsis`), **`cerca-mappa`** (36 `.atom/button-group/chip/single`)
e **`cerca-mappa-risultati`** (12 `.atom/button-group/chip/multiple`). Ogni guscio
sostituito da un'istanza del componente che il suo nome dichiarava, con l'etichetta
letta dal markup del kit della sua pagina.

**Le 200 altezze sono rimaste identiche alla cifra — 557.250,8827 prima e dopo.** E'
la dimostrazione della classe: il guscio occupava la scatola giusta, quindi nessun
cancello numerico poteva vederlo, e riempirlo non muove un pixel.

> **La larghezza del guscio e' la verifica gratuita.** Ogni guscio portava la
> larghezza che il kit rende (`128 · 199 · 141 · 174 · 153 · 144 · 121 · 117 · 118`
> su `cerca-mappa`); l'istanza ricostruita dall'etichetta e dal padding del componente
> esce **identica al decimo**, `234,5` compreso — la chip selezionata, larga di quanto
> serve al segno di spunta. Un'altezza si azzecca col valore sbagliato; nove larghezze
> diverse che tornano tutte, no.

> ⚠ **`shape=round` non e' «la pillola», e' la chip CIRCOLARE.** Su
> `.atom/button-group/chip/single` la variante `round` ha `padding 2/2` (38×35, la chip
> di una lettera sola) e `default` ha `padding 2/20` — che e' proprio la pillola del kit
> (`.switch/.lever`, `core.css:5844-5911`, raggio 999 sul wrap). Scelta `round` per il
> nome, le nove chip sono uscite **36px piu' strette ciascuna**. Il controllo che l'ha
> smascherata non e' il nome della variante ma il confronto con la larghezza del guscio.

Restano **383 gusci su 23 pagine**: `cerca-spedizioni` 48, `bpol/conti` 44,
`bpol/carte` 44, `bacheca` 42, `brand` 28, `home` 23, `form-privacy` 20, `login` 19,
`vol-01` 19, `cerca-risultati-luoghi` 16, `bacheca-messaggio` 16, `index` 12,
`profilo` 8, `form-01` 8, `form-02` 7, `cerca-risultati` 4, `gamma` 4, `landing` 4,
`premium` 4, `documentale` 4, `glossario` 4, `form-esito-01` 3, `a02` 2.

## Secondo giro (26/08) — `conti` e `carte` svuotate della classe, 459 → 295

Chiusi gli **88** gusci delle due pagine bpol (11 per banda ciascuna). Il checksum delle
200 altezze **non si e' mosso di un centesimo** in tutto il giro: 557.250,8827 prima dei
76 di `assistenza-home`/`cerca-mappa*` e dopo gli 88 di `conti`/`carte`.

| guscio | quante | componente | esito |
|---|---|---|---|
| `link/lever` | 24 | `link/lever` `State=active` sul primo, `enabled` sugli altri | larghezze **esatte** al centesimo |
| `.atom/button-group/chip/single` | 24 | `shape=round`, terza `Selected=true` (il `checked` del markup) | 37×35 = guscio |
| `button/text/default` (Scarica Excel/Pdf) | 16 | `Size=xs, Margin=none`, icona `017a-file-download-m` | 121 e 115 contro 120,14 e 115,03 |
| `link/default` (Filtra / Filtri di ricerca) | 8 | `Has Icon=false`, etichetta per banda | 40 e 111 contro 39,17 e 110,17 |
| `button/icon/on-light` (CTA filtri) | 8 | `Type=secondary`, icona `042a-panorama-m` | 36 a xs·sm, 52 da md |
| Condividi · Copia (solo `conti`) | 8 | **due famiglie**: `button/icon/on-light` a xs, `button/text/default` da sm | 30/38 e 95/78, il kit al decimo |

> **La stessa cosa cambia famiglia col breakpoint, e va bene cosi'.** `Condividi` e `Copia`
> hanno l'etichetta `hidden-xs`: a xs il kit rende **solo l'icona** in una scatola alta 30,
> da sm icona + testo in una alta 36. `button/text/default` non ha un booleano per spegnere
> l'etichetta — quel caso e' **`button/icon/on-light`**. Ogni banda e' un frame a se', quindi
> montare due famiglie diverse non e' un compromesso: e' il modello.

> ⚠ **Due carrier per l'icona, di nuovo.** `setProperties({'Icon Type…': id})` sul bottone
> **non cambia il glifo**: l'istanza interna continua a rendere il default `019a-plus-m`.
> Si scrive la property *e* si fa `swapComponent` sul nodo, e si rilegge. E' la stessa
> trappola gia' pagata sulla X dell'header (13/08) e su `bacheca` (16/08).

> ⚠ **Un'istanza appena inserita puo' nascere `FIXED` alla larghezza della main.** Le otto
> `link/default` sono uscite **142** — la larghezza del componente — con l'etichetta gia'
> giusta: il cablaggio di `Has Icon` era corretto e il difetto era il sizing. Messe a `HUG`
> sono andate a **40 / 111**, cioe' il kit. *Prima di sospettare il cablaggio di una property,
> guarda `layoutSizingHorizontal`.*

> **Il divario di 8px su «Scarica Pdf» era del kit, e ha una causa scritta.** Il guscio dava
> 107 e il kit 115,03: la differenza e' `padding: 4px` per lato, che
> `.btn + .btn-xs.btn-default:not(.btn-cta)` (`core.css:9974`) da' al **secondo** `.btn` della
> riga — la regola posizionale gia' documentata il 05/08. Vale anche per `Copia`, secondo
> della sua riga. *Un residuo costante fra due fratelli identici e' quasi sempre una regola
> che guarda la posizione.*

⚠ Residuo dichiarato: `.atom/button-group/chip/single` rende **37** dove il kit da' **35,03**
(2px), e `button/icon/on-light` non ha una misura da **36** — ha solo 52 e 30 — quindi il CTA
filtri a xs·sm e' fissato sull'istanza, con la ragione nel nome del nodo.

**Restano 295 gusci su 21 pagine**: `cerca-spedizioni` 48, `bacheca` 42, `brand` 28,
`home` 23, `form-privacy` 20, `login` 19, `vol-01` 19, `cerca-risultati-luoghi` 16,
`bacheca-messaggio` 16, `index` 12, `profilo` 8, `form-01` 8, `form-02` 7, `gamma` 4,
`landing` 4, `premium` 4, `documentale` 4, `glossario` 4, `cerca-risultati` 4,
`form-esito-01` 3, `a02` 2.
