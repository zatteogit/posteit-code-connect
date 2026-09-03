# I gusci vuoti col nome di un componente (03/09)

Rilievo dell'utente: *«Vedo dei problemi su myposte index, prendi appuntamento, e
sulle trendy della hp.»* Tutte e tre le segnalazioni sono la stessa classe, e la
misura ne ha trovata una quarta che nessuno aveva ancora visto.

## Che cosa sono

Un **FRAME senza figli che porta il nome di un componente vivo**, alla scatola
esatta che la card avrebbe da istanza. Ne restano 27 su quattro schermate:

| classe | n | schermate | ha fill? |
|---|---:|---|---|
| `card-trendy-stretch` | 8 | `home` ×4 bande × 2 card | sì (`#e2e2e6` / `#00297a`) |
| `card-bg-config-01-stretch` | 8 | `index` (myposte) ×4 × 2 slide | no |
| `card-bg-config-01` | 4 | `index` ×4 | no |
| `card-appointment-consultant` | 4 | `appuntamenti-home` ×4 | no |
| `card-bg-stretch` | 3 | `scheda-default` xs·sm·md | no |

Gli id sono un **blocco contiguo** `18431:117530…117557`: 28 nodi nati insieme,
cioè un evento unico, non un accumulo.

Stato di partenza (l'undo): [`stato-partenza.tsv`](stato-partenza.tsv).

## Perché nessun cancello li vedeva

- **Le 204 altezze**: la scatola del guscio è quella giusta al centesimo — su
  `home` 390×518,62 · 348×525,54 · 458×545,69 · 558×620 contro i
  518,61 · 525,53 · 545,69 · 620 del kit. È l'**alibi perfetto** già pagato tre
  volte in questo progetto (blocco 2 di `landing`, la riga di `card-picture`, il
  piede di `milano-cortina`), stavolta in forma pura: il contenitore non è
  congelato al totale giusto, *è* il totale giusto e basta.
- **Il censimento dei gusci vuoti del 26/08** (che aveva chiuso la classe a zero)
  ha come predicato «FRAME visibile, 0 figli, **senza fill**, senza stroke,
  >8×8»: gli otto di `home` hanno il fondo della card e sono fuori per
  costruzione. Gli altri 19 il predicato li prenderebbe — quindi sono nati dopo.
- **Il censimento dei componenti scollegati del 02/09** («59 grezzi → 0»)
  guardava le **page di libreria**. Questi vivono sulle pagine d'esempio.

> **Il predicato che li trova non è nessuno dei due: è «FRAME senza figli col
> nome di un componente vivo».** Il primo chiede l'assenza di vernice, il secondo
> il perimetro sbagliato. Ogni volta che una classe chiusa ricompare, il
> sospettato è il predicato che l'ha chiusa — e qui i predicati erano due, e
> sbagliavano in due modi diversi.

## Il giro su `home` (trendy)

Il main `card-trendy-stretch` è **sano e completo**: `theme = light | dark`,
property `heading` e `p`, sfondo per tema (due `imageHash`), CTA di default
`building-block-button-default-on-intro` `Size=xs` con l'icona in testa e
l'etichetta «Scopri l'offerta» — cioè il kit. Non c'era niente da costruire:
solo da istanziare.

Ricetta, per ogni guscio: si legge `layoutSizing`, indice e fill; si crea
l'istanza della variante che il fill dichiara (`#00297a` → dark); si inserisce
all'indice, si rimuove il guscio, si rimette il sizing; si scrivono `heading` e
`p` dal kit.

**Esito: otto istanze su otto alla scatola del kit, gate a delta zero** — le
quattro parti identiche alla cifra (168 658,6424 · 131 318,0096 · 130 040,3335 ·
129 861,4197 = **559 878,4052**), zero stantie, zero sbordi.

> **L'altezza è uscita da sé.** Nessun numero scritto: `HUG` verticale
> sull'istanza produce 620 a lg, 545,69 a md, 525,54 a sm — il kit al centesimo.
> È la verifica più forte che il modello sia fedele, e vale più del gate: un
> totale si azzecca col valore sbagliato, tre altezze naturali diverse per banda
> no.

Testi del kit (`cards-trendy-02.html` e `-03.html`, `home.shtml:366-369`):

| | light (02) | dark (03) |
|---|---|---|
| titolo | Poste Delivery Web | Nuova Postepay Digital |
| corpo | Spedire con noi è più conveniente. A partire da 5,90 €. Scopri le nuove tariffe nazionali per spedire online anche da casa. | **Puè** essere tua in pochi click. Gratis. E se hai SPID è ancora più facile e veloce! |

⚠ Il «Puè» è un **refuso del kit** (`Pu&egrave;` dove serve `Pu&ograve;`),
riprodotto per fedeltà e segnalato in `CENSIMENTO.md`.

## Aperte

- `index` (myposte-index): 8 `card-bg-config-01-stretch` + 4 `card-bg-config-01`
- `appuntamenti-home`: 4 `card-appointment-consultant`
- `scheda-default`: 3 `card-bg-stretch`
- il soggetto delle trendy è lo **stesso segnaposto** sui due temi
  (`654dbe96`), mentre il kit dà `cards-trendy-02.png` e `-03.png`: cascata
  degli asset, da percorrere
- l'etichetta di default della CTA usa l'apostrofo tipografico `’` dove il kit
  ne ha uno dritto
