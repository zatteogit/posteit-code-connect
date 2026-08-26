# Schermata `a03` — tabella offerta, 25/08

`a03` partiva già a Σ **0**: **2368 · 1850 · 2048,1875 · 2151** coincidono
con il kit alle quattro bande. Il turno è quindi stato un cancello visivo e di
contenuto, non una correzione delle altezze.

## Difetti locali corretti

- la CTA secondaria mostrava il placeholder `Button` a sm, md e lg; le tre
  istanze ora dicono `Acquista con operatore`, come il kit e come l'istanza xs;
- il titolo `L'offerta` era centrato a xs, mentre il markup usa
  `text-left text-sm-center`: corretto l'override della sola istanza xs;
- nel corpo mancavano colore blu e sottolineatura di `Poste Delivery Web`,
  `servizi Instant` e `Cerca Spedizioni`; ripreso lo stesso trattamento inline
  già usato dalle istanze corrette della famiglia, senza cambiare i testi o i
  componenti condivisi;
- a xs il simbolo `€` del prezzo era tagliato: il label `A partire da` aveva
  conservato una larghezza `FILL` stantia di **276px** invece dei **261px**
  disponibili. Il gruppo prezzo finiva a x=401 oltre il bordo interno x=386;
  riconciliato il solo consumer xs, ora finisce esattamente a **x=386**.

## Verifica geometrica

La misura browser a md è stata confrontata nodo per nodo con Figma. Le coordinate
coincidono per `L'offerta` (**y 706,1875**), `Convenienza e velocità`
(**774,1875**), primo paragrafo (**812,1875**), `Anche online`
(**908,1875**), secondo paragrafo (**946,1875**) e
`Restituzione gratuita e Monitoraggio` (**1114,1875**). Anche le liste hanno lo
stesso box: il testo Figma parte 4px dentro il `li` alto 32/56px del kit.

| banda | kit | Figma | delta |
|---|---:|---:|---:|
| xs · 414 | 2368 | 2368 | 0 |
| sm · 768 | 1850 | 1850 | 0 |
| md · 1024 | 2048,1875 | 2048,1875 | 0 |
| lg · 1334 | 2151 | 2151 | 0 |

## Cancello

- confronto visivo eseguito a 414, 768, 1024 e 1334;
- CTA, allineamento responsive e link inline coincidono col kit;
- audit globale: **50/50** tavole, **200/200** frame responsive, nessuna tavola
  incompleta e nessun frame fuori bordo; somma live **564881,47**;
- il logo `Crescere sostenibili` resta il segnaposto dichiarato del master
  Footer (`logo assente in library`), comune a 196 istanze e non specifico di
  `a03`;
- il back-to-top che compare nello scatto xs è uno stato runtime `position:fixed`
  attivato dallo scroll della cattura e non entra nella geometria della tavola;
- `a03` è chiusa a Σ **0**.

La riconciliazione finale del dump ha inoltre trovato un cambio live non ancora
registrato su `milano-cortina`: **+26px** a xs e **+26px** a sm. Il cache locale e
la tavola di stato sono stati riallineati; quella schermata torna prima fra le
aperte con Σ **52**.
