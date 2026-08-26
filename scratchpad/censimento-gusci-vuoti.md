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
