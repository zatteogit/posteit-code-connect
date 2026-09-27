# Specifica di una tavola guida (`guide · <famiglia>`)

Una guida per ogni **famiglia** della library Figma — cioè per un gruppo di set che condividono anatomia e scopo
(il set base, le sue specializzazioni con l'underscore e i pezzi che vanno nei suoi slot). **Mai una guida che mette
insieme componenti diversi**: configurazioni e anatomia di briciole, paginazione e leve nella stessa tavola sono
fuorvianti (rilievo dell'utente, 28/09). Una page con più famiglie ha più guide, e ognuna sta davanti alla sua sezione (vedi `CLAUDE.md`, direttiva 28/09 «più page»).
La guida la costruisce `tools/gate/guida.js` a partire da un JSON in `scratchpad/guide/<Page>.json`.
Il modello è la guida già fatta per `header` (testi in fondo a questo file).

## Il JSON

Il file `<Page>.json` contiene **una lista** di guide, una per famiglia della page (un oggetto solo se la page ha una famiglia).

```json
{
  "page": "Buttons",                         // nome ESATTO della page
  "sezione": "Buttons",                      // nome ESATTO della sezione della famiglia: la guida si impagina subito prima
  "guida": "button",                         // la tavola si chiamerà «guide · button»
  "set": ["button-solid", "button-default"], // set principali (nomi ESATTI da famiglie.json): da qui l'intro elenca varianti e property
  "occhiello": "ACTION  ·  COMPONENT",
  "titolo": "Buttons",
  "intro": "2-3 frasi: che cos'è la famiglia, come è organizzata, la scelta che conta",
  "classi": ".btn · .btn-primary · .btn-default",   // classi del kit, separate da « · »
  "anatomia": { "blocchi": ["button-solid anatomy"], "intro": "una frase" },   // uno o più cartigli «<x> anatomy» DELLA FAMIGLIA   // nome del blocco DOCUMENTATION «<x> anatomy» esistente (da famiglie.json), o null
  "configurazioni": {
    "intro": "1-2 frasi: quante sono e perché",
    "voci": [
      { "nome": "Primario",
        "set": "button-solid",
        "valori": { "Type": "primary", "Size": "md" },   // property del set (nome esatto senza #): VARIANT → stringa, BOOLEAN → true/false, TEXT → stringa
        "chip": ["Type=primary"],                        // come citarla: «asse=valore» (variante), «nome:on» / «nome:off» (booleano)
        "testo": "1-2 frasi" }
    ]
  },
  "uso": {
    "intro": "1 frase, coi numeri del censimento",
    "righe": [ { "voce": "Primario", "pagine": "home, schede prodotto…: 31 pagine", "perche": "1 frase" } ]
  },
  "bande": { "xs": "…", "sm": "…", "md": "…", "lg": "…" },    // SOLO se la resa cambia davvero con la larghezza; altrimenti null
  "da_fare": {
    "intro": "1 frase (può restare quella standard: null)",
    "coppie": [
      { "fare":    { "testo": "…", "fonte": "Dal kit", "esempio": { "set": "…", "valori": {…} } },
        "evitare": { "testo": "…", "fonte": "Raccomandazione", "esempio": null } }
    ],
    "buone_pratiche": ["…", "…"]
  }
}
```

- `valori` usa i nomi di property **esatti** del set (li trovi in `scratchpad/uso/famiglie.json`, campo `property`, con `tipo`, `default`, `valori`). Un valore di variante deve essere fra i `valori` elencati. Lo verifica un controllo automatico: un nome sbagliato blocca la guida.
- `esempio` rende l'istanza nella card; `null` lascia la card di solo testo. Un «da evitare» si illustra solo se una combinazione di property basta a mostrarlo.
- 3–8 configurazioni, 2–3 coppie da fare/da evitare, 3–5 buone pratiche.

## Le fonti (non scrivere a memoria)

- `scratchpad/uso/famiglie.json` — per ogni page e sezione: i cartigli (`tier`, `nome`), il set con descrizione e property, i testi delle anatomie.
- `scratchpad/uso/usi.json` — per ogni set: in quante pagine del kit compare (`pagine`) e con quali combinazioni di varianti/booleani (`combinazioni[].props`, `combinazioni[].pagine`). Le pagine sono slug delle 51 schermate (`home`, `landing`, `form-01`…). **I numeri dell'uso vengono da qui.**
- `kit_posteit_current/` — il kit HTML (fonte di verità): CSS in `assets*/**/core.css`, markup nelle pagine `.shtml` e negli `includes*`. Serve per «Dal kit» e per le classi.
- `CLAUDE.md` — regole del progetto (vocabolario inglese nei nomi, prosa italiana, niente «pills» nella prosa: si dice «contenitori»).

## Le regole di scrittura (direttive dell'utente — vincolanti)

- **Linguaggio da designer, chiaro, non banale.** Frasi brevi, italiano naturale, niente burocratese, niente tono da manuale.
- **Solo cose utili.** Mai descrivere ciò che si vede («il bottone è blu»): si dice a che cosa serve una parte, quando si sceglie una configurazione e non un'altra, che cosa succede se si sbaglia. Se su un punto non c'è niente di utile da dire, si omette.
- **Da fare / da evitare**: «Dal kit» solo se il kit lo rende davvero (verificato su markup o CSS); altrimenti «Raccomandazione». Il «da evitare» dice la conseguenza, non solo il divieto.
- **Uso**: le righe dicono dove (pagine del kit, contate) e perché. Niente pagine inventate: se una configurazione non compare in nessuna pagina, si scrive così («Nessuna tavola: …»).
- **Bande**: solo se la resa cambia con la larghezza (lo dicono le varianti `breakpoint`, le property per modo, o il CSS con media query). Una riga per banda, cosa cambia.
- Apostrofi e accenti tipografici veri: `’` e vocali accentate (`è`, `perché`), mai `e'`.
- Nomi di property e di set **esattamente** come nel file.

## Esempio: la guida `header` (testi reali)

Intro: «La testata del sito. Una famiglia sola per tutti gli ambiti: cambia l’ambito, non il componente. Ha due livelli — i segmenti, che orientano fra le parti del sito, e il marchio con menu e ricerca — e il primo si toglie quando la pagina non deve orientare.»

Configurazioni (intro): «Ambito e autenticazione non sono assi indipendenti: l’area personale presuppone un utente riconosciuto, il flusso operativo non lo mostra mai. Le combinazioni che il kit usa sono sette.»
- Pubblico [area=public] — «La configurazione di partenza. Segmenti, aiuto e accesso sopra; menu e ricerca ai lati del marchio.»
- Campagna [area=public][show-top-bar:off] — «Stessa variante pubblica, senza la fascia dei segmenti. Non è una testata a parte.»
- Flusso operativo [area=vol] — «Nessun comando di navigazione: solo l’aiuto e Chiudi, che abbandona il flusso.»

Uso: Pubblico — «Home, schede prodotto, ricerca degli uffici, assistenza, hub, servizi online: 32 pagine.» — «Chi arriva sul sito deve potersi orientare fra le sue parti: servono i segmenti, l’aiuto e l’accesso.»

Da fare (Dal kit): «Per togliere un comando spegni la sua property: il gruppo resta al suo posto e il marchio resta al centro.»
Da evitare (Dal kit): «Nascondere un gruppo laterale intero sposta il marchio fuori asse: la sua centratura dipende dalla simmetria dei due lati.»
Buona pratica: «Un solo segmento corrente per volta: il filetto dice dove si è, non dove si può andare.»
