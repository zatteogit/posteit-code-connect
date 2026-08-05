
---

## Cinquantanovesimo atto (05/08): lo stepper che c'era già, e un salto di anello che sembrava un difetto di valori

Due righe medie, e di nuovo nessuna delle due era come la descriveva.

### La quinta voce stantia

«DA COSTRUIRE: il secondo stepper del kit — **non ha nessuna controparte in Figma**». Ce l'ha: è
stato costruito il **01/08**, atto 23, e la riga non è mai stata aggiornata. `.atom/steps/item`
**11666:3035** con 6 varianti e il contenitore `steps` **11668:221** stanno nella sezione Progress di
Feedback. Quinta voce falsa o stantia in una sessione sola — e questa era classificata come «l'unica
vera lacuna che il censimento abbia prodotto».

### `heading/extralarge`: i valori erano giusti, la catena no

La riga diceva «scala 28/42 a **tutti e quattro** i breakpoint in default e 48/56 a tutti e quattro in
pop: manca il passo md/lg e la pop scatta ovunque». La resa descritta era esatta. La causa no.

Il token in `Responsive` è costruito **correttamente**:

```
semantic/typography/heading/size/extralarge
  xs -> typography/size/8      sm -> typography/size/8
  md -> typography/size/10     lg -> variant/heading/size/extralarge
```

cioè: valori fissi fino a `md`, e **solo a `lg`** la parola passa alla variante tipografica — che è
esattamente `@media (min-width: 1200px) { .display-pop .title-extralarge { font-size: 3rem } }`
(`core.css:14378-14392`).

Il difetto stava un anello più su: il token **`Semantic`** che lo stile consuma puntava **dritto alla
variante**, saltando il gemello responsive. Con quel salto la variante pop vince a ogni breakpoint, ed
è la resa che la riga descriveva.

E la prova che si trattava di un difetto e non di una scelta era **dentro la stessa famiglia**:
`typography/heading/size/large` puntava già al suo gemello responsive. Un fratello giusto e uno
sbagliato, stessa forma, stesso file — usato come **controllo positivo dentro lo script**, che si
rifiuta di scrivere se `large` non segue il modello atteso.

Ripuntati i tre alias. Risolti gli 8 contesti (4 breakpoint × 2 varianti): 28 a `xs`/`sm`, 36 a `md`,
e **48 solo a `lg` in pop**.

> **Quando la resa descritta da una voce è esatta, la voce può ancora sbagliare tutto.** Qui i numeri
> osservati erano giusti, il rimedio proposto («manca il passo md/lg», cioè *aggiungere valori*) era
> l'opposto di quello necessario: i valori c'erano tutti, e bastava smettere di scavalcarli. Una
> diagnosi che parte dalla resa e non risale la catena degli alias propone di riscrivere ciò che è già
> corretto.

### E la verifica ha aperto una domanda nuova

Risolvendo i due token in tutti gli otto contesti per controllare la correzione, salta fuori che a
`lg` in variante **default** `extralarge` vale **28** e `large` vale **36**: il gradino «extra» è più
piccolo di quello sotto. Può essere una verità del kit — i due nomi modellano elementi diversi, non due
gradini della stessa rampa — oppure un difetto. Si decide misurando **i due elementi**, non i due
token, ed è una voce nuova.

Rifilate le tavole toccate: Foundations (dove il campione tipografico si è mosso) e Navigation, che
aveva due margini fuori standard da prima. **Foundations è stata normalizzata mantenendo l'ordine di
lettura**, non risortata in alfabetico: è l'eccezione dichiarata del cancello, e risortarla sarebbe
stato un danno fatto da uno script che credeva di far pulizia.
