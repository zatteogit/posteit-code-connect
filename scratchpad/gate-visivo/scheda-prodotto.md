# Sezione: Scheda prodotto (concept a01-a06, b01-b05)
Riquadri esaminati: 98 su 98

## Testata e piede (difetti comuni a tutte le pagine)

- **Icone social del footer sbagliate, su tutte le 11 pagine, tutte le bande.** L'icona
  Facebook è sostituita da un glifo diverso dalla "f" (una forma simile a un fulmine/lettera
  stilizzata); l'icona LinkedIn è sostituita da un riquadro con le lettere "UI" al posto del
  logo "in". Le altre tre icone (X, YouTube, Instagram) corrispondono al kit.
- **Pulsante flottante "torna su" (sm/md/xs).** Dove il kit mostra un cerchio blu con freccia
  in alto, nello stesso punto Figma mostra un cerchio nero con una "X" (placeholder di
  elemento non risolto) o nulla. Presente in modo ricorrente su quasi tutte le pagine a
  sm/md/xs (es. b01, b02, b03, b04, b05). Vedi nota in "Da verificare misurando": non è chiaro
  se sia un difetto del componente o un artefatto dello strumento di cattura su elementi fissi.
- Per il resto testata (menu, ricerca, breadcrumb) e piede (colonne link, logo, copyright)
  corrispondono correttamente al kit su tutte le pagine e bande esaminate.

## Difetti che valgono su più pagine

| gravità | pagine | bande | blocco | kit | figma |
|---|---|---|---|---|---|
| alta | a03, b03 | lg, md, sm, xs | tabella specifiche ("Chiamate e SMS / Traffico dati / A partire da") | 3 righe distinte + testo fine-stampa ("Costo attivazione SIM 15€…") + link secondario "→ Acquista con operatore" | la riga "Chiamate e SMS" compare **due volte** (in testa e ripetuta in coda al posto di "A partire da" mancante altrove), manca il testo fine-stampa e manca il link "Acquista con operatore" |
| alta | a05, b04 | lg, md, sm, xs | riga di 3 pillole/card specifica ("Chiamate e SMS" / "Internet" / "A partire da") | tre pillole con contenuto distinto (Chiamate e SMS 18cent · Internet 50Gb in 4G+ · A partire da €6,99) | tutte e tre le pillole mostrano lo stesso contenuto "Chiamate e SMS 18cent" |
| alta | a01, a03, b01 | solo lg | sezioni "Anche online" e "Restituzione gratuita e Monitoraggio" (paragrafo + bullet) | testo su righe distinte, leggibile | righe di testo sovrapposte fra loro, illeggibili (il box non sembra ridimensionarsi al contenuto) |
| media | b01, b02, b03 | tutte | area CTA nell'hero | bottone principale + link secondario ("→ Scopri di più" o analogo) affiancati | manca il link secondario, resta solo il bottone |
| media | b01, b02, b04 | tutte | sfondo hero | gradiente per pagina (verde→blu su b01/b02, giallo su b04) | sempre lo stesso gradiente azzurro chiaro piatto, indipendente dalla pagina |

## Difetti specifici di una pagina

| gravità | pagina | bande | blocco | kit | figma |
|---|---|---|---|---|---|
| molto alta | a02 | lg, md, sm, xs | sezione "Scegli l'opzione" | carosello di 3 card con prezzo, bottone ("Button label") e pagination dots | **l'intero blocco è assente**: la pagina passa direttamente dall'hero a "L'offerta" |
| alta | a01 | lg, md, sm, xs | blocco prezzo/CTA nell'hero | "A partire da / 250mila€ / fino al 31/12/2016" + bottone "Spedisci online" | contenuto placeholder: "Advantage / 7,00€ / 8,99€ / Lorem ipsum dolet" + bottone "Acquista online" |
| alta | a06 | lg, md, sm | blocco prezzo/CTA nell'hero | come sopra (contenuto reale) | stesso placeholder "Advantage / 7,00€ / 8,99€ / Lorem ipsum dolet" + "Acquista online" (a **xs** invece il contenuto è corretto e combacia col kit) |
| media | b02 | md, sm, xs | etichetta bottone principale hero | "Spedisci online" | "Acquista online" (a **lg** invece l'etichetta corrisponde) |
| alta | b05 | lg, md, sm, xs | immagine hero | foto specifica e diversa per banda (donna con auricolari a lg/md/sm; coppia con caffè a xs) | sempre la stessa foto generica "donna in giacca nera a braccia conserte", riusata identica a tutte le bande |
| media | b05 | lg, md, sm, xs | sottotitolo hero | riga aggiuntiva "Lorem ipsum dolor sit amet mea examine." sotto il paragrafo principale | riga assente |

## Corretti

- Testata, piede (a parte le icone social) e struttura generale della sezione "L'offerta"
  (titoli "Convenienza e velocità" / "Anche online" / "Restituzione gratuita e Monitoraggio",
  paragrafi, elenchi puntati) corrispondono bene al kit su tutte e 11 le pagine, in tutte le
  bande dove il testo non è affetto dal difetto di sovrapposizione sopra citato.
- a04: nessun difetto strutturale o di contenuto rilevato in nessuna banda.
- a02, a03, a05, b01-b05: contenuto testuale di "L'offerta" corretto e presente in tutte le
  bande esaminate (a parte i blocchi elencati sopra).
- Footer accordion mobile (sm/xs): ordine e nomi delle voci ("Lorem ipsum" incluso, presente
  già così nel kit) corrispondono su tutte le pagine.

## Da verificare misurando

- a04, banda xs: il titolo "L'offerta" sembra allineato a sinistra nel kit (in linea con
  "Convenienza e velocità" sotto) mentre in Figma appare centrato. Alle altre bande di a04
  (sm/md/lg) il titolo è centrato su entrambi i lati. Non certo per la bassa risoluzione
  dell'immagine, da confermare misurando l'allineamento reale.
- Il placeholder "cerchio nero con X" che compare ripetutamente sul lato Figma vicino al
  pulsante "torna su" (vedi sezione Testata e piede): non è chiaro se indichi un componente
  rotto/non risolto in Figma o sia un artefatto dello strumento di confronto su elementi a
  posizione fissa: da verificare guardando direttamente il nodo in Figma.
