# Le due forme di `mode-reverse` a xs (13/08)

Voce 2 di HANDOFF: «le due forme di `mode-reverse` a xs (`index`, `profilo`): larghe 110 %,
alte 100, `border-radius: 0 0 50% 50%`, visibili **solo** come `box-shadow` bianca a (−90,+56)
e (+180,+56)». Il meccanismo era descritto bene; le pagine e la figura no.

## Due correzioni alla voce

**`profilo` non le rende affatto.** `core.css:12926` spegne entrambi gli pseudo-elementi
quando c'e' `.mode-xs-basic`, che e' esattamente la classe di `profilo`
(`concept-app mode-reverse mode-xs-basic content-pattern pattern-01 profile`). Misurato dal
DOM: `display: none` su `::before` e `::after` a 414. **L'unico consumatore e' `index`.**

**Quello che si vede non e' la figura traslata: e' la figura traslata MENO la figura.** Una
`box-shadow` esterna e' ritagliata **fuori** dal border-box di chi la getta, e qui la figura e'
trasparente — quindi il bianco visibile e'

```
(P traslata di (dx, +56))  \  P          per ciascuno dei due pseudo, poi l'unione
```

cioe' una **mezzaluna**, non un'ellisse. E' la ragione per cui il bordo superiore del bianco
non e' la cima dell'ombra (piatta, a −44 dal fondo del blocco) ma **l'arco inferiore della
figura stessa**: a x=0 il kit stacca a 292,7 dal bordo pagina, non a 284.

## Il modello, e perche' e' calcolato e non campionato

Dai valori **usati** letti dal DOM a 414 (`core.css:12901-12920`):

| | ::before | ::after |
|---|---|---|
| scatola | 455,39 × 100, `bottom: 0` | 455,39 × 100, `bottom: 0` |
| ancoraggio | `left: -10` | `right: -10` |
| raggi | `0 0 50% 50%` → mezza ellisse 227,7 × 50 | idem |
| ombra | `#fff -90px 56px 0 0` | `#fff 180px 56px 0 0` |

Il campionamento dei pixel **non basta**: sotto la fascia c'e' contenuto di pagina (testi e
bottoni blu, `rgb(54,120,191)` e `rgb(0,71,187)`) che spezza qualunque regola del tipo «ultimo
pixel bianco» — infatti una prima lettura dava un bordo inferiore fra 363 e 383, cioe' rumore.
Il modello e' quindi **calcolato** (`scratchpad/calcola-mode-reverse.py`) e **validato sulle
colonne pulite**, dove combacia al centesimo:

| x | sopra kit | sopra modello | sotto kit | sotto modello |
|---|---|---|---|---|
| 0 | 292,7 | **292,65** | 375,4 | **375,40** |
| 127 | — | 323,86 | 384,0 | **384,00** |
| 216 | 327,8 | **327,81** | — | 380,09 |
| 413 | 293,4 | **293,35** | 383,4 | **383,35** |

## In Figma

Un **VECTOR** dentro la variante `breakpoint=xs` di `abstract/my-poste`, scatola **704 × 100**,
`ABSOLUTE`, vincoli `MIN`/`MAX`, a `x = −100` dal bordo sinistro del blocco e con il fondo
**56 sotto** il fondo del blocco. Acceso dallo **stesso** booleano `content-pattern` che da sm
accende l'onda cyan — che e' esattamente quello che fanno le due classi del kit: `.content-pattern`
seleziona rese diverse per banda.

Lo script che lo costruisce **porta la formula, non i 706 vertici**: chi lo rilegge vede il
modello, non una tabella di numeri.

Il bianco e' **letterale**. Il kit dichiara `#fff` nella `box-shadow`, il fondo pagina e'
`#FDFDFD` (`color/display/surface/page`) e nessun token semantico ha questo ruolo: legarlo a
`surface/default` sarebbe un errore di ruolo, e un legame inventato nasconde il buco.

## Verifica

Curva del bordo cyan/bianco, **relativa al fondo del blocco**, kit contro Figma su 23 colonne:
**21 esatte, 2 a 1px**, media **0,09**. Le due colonne sono nel tratto piu' ripido, dove il
passo di 2px del poligono incontra la curva.

**200 altezze invariate** — la sagoma e' assoluta e non occupa spazio.

## Due residui dichiarati

- **Il blocco di `index` a xs e' 292 in Figma e 276 nel kit.** La sagoma e' ancorata al fondo
  del blocco e lo segue, quindi in pagina sta 16px piu' in basso del kit: il difetto e' del
  blocco, non della sagoma, ed e' preesistente (`index` non e' fra le pagine chiuse). La
  verifica sopra e' fatta in coordinate relative al fondo apposta per **separare i due
  difetti** invece di sommarli.
- **Gli offset delle due ombre sono assoluti e non scalano** (−90 e +180 px), mentre la
  larghezza e i raggi sono al 110 % e al 50 %. A xs il blocco e' **fluido**, quindi il vettore
  e' fedele alla banda per cui e' calcolato — 414 — e su una banda diversa va **ricalcolato**,
  non stirato. Scritto nel nome del nodo e nella descrizione del set.
