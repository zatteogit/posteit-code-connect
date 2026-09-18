# Pagine — scheletro e composizione

Le pagine costruite servono: oltre ai singoli pezzi bisogna far vedere come si
mettono insieme. Questo documento tiene la parte che in Figma non è disegnata da
nessun componente — **lo scheletro** — e spiega come le famiglie di pagina si
compongono.

Lo scheletro pronto all'uso è in **[`page-shell.html`](./page-shell.html)**, con
i commenti che dicono a cosa serve ogni pezzo.

---

## Lo scheletro

```
<body id="…" class="no-js">
  <nav id="skiplink">          ← [NON IN FIGMA] tre link di salto
  <header class="sticky">      ← header (area=public | my | vol)
    <div class="sticky-wrap">
    <div id="content-sites-menu">
  <main id="accessibility-anchor" tabindex="-1">   ← [NON IN FIGMA] l'ancora
    <div class="content" id="content-abstract">    ← abstract/* o hero/*
    <div class="content" id="content-filter">      ← solo dove servono i filtri
    <div class="content" id="content-main">        ← le sezioni
  <aside>                      ← [NON IN FIGMA] pannelli offcanvas
  <footer id="footer">         ← Footer | Footer-MiCo
```

### I tre pezzi che mancano in Figma

Sono identici in tutte e trenta le pagine e non li disegna nessun componente,
quindi vengono dimenticati a ogni implementazione.

1. **Gli skip link.** Tre link nascosti in cima che permettono di saltare al
   contenuto, all'assistenza e al footer. Sono la prima cosa che incontra chi
   naviga da tastiera.
2. **`<main id="accessibility-anchor" tabindex="-1">`.** È la destinazione del
   primo skip link, e `tabindex="-1"` è ciò che rende il salto efficace: senza,
   il focus non si sposta.
3. **Gli `<aside>` con i pannelli offcanvas**, fuori dal `<main>`, prima del
   footer. L'id `assistenza-side` è la destinazione del secondo skip link.

Il modo giusto di risolverla è **un componente `layout/page-shell`** in Figma,
con tre slot (intestazione, contenuto, footer), che se li porti dietro. È
l'unica parte dello scheletro che sia davvero riusabile, e oggi è l'unica che
manca. Appena esiste, mapparlo in Code Connect è questione di minuti.

### Due regole di struttura che è facile sbagliare

- **`.content` contiene `.content-wrap` contiene `.container`.** Lo sfondo lo
  porta il `.content-wrap`, non il `.content`: una pagina con due fasce di
  colore diverse è un `.content` con due `.content-wrap`.
- **Intestazione e filtri sono due `.content` distinti.** In bacheca e conti la
  ricerca e i filtri stanno in `#content-filter`, separato da
  `#content-abstract`, perché il CSS li tratta diversamente. ✓ **Risolto il
  12/09**: `abstract-myposte-bacheca` e `abstract-myposte-conti` portavano dentro
  l'intestazione una copia di quei filtri (campo di ricerca, bottone, `link-lever`)
  che **dodici consumatori su dodici spegnevano**, mentre la fascia `content`
  sotto li rendeva già al posto giusto. I due set sono stati sostituiti da
  `abstract-default`, e la copia è sparita. *Una divergenza scritta qui dentro
  è rimasta vera per settimane: il censimento che l'ha chiusa è quello che
  guarda chi SPEGNE un contenuto, non chi lo accende.*

---

## Come si compongono le famiglie di pagina

Ricavato dalle trenta pagine della libreria e dai file corrispondenti del kit.

| Famiglia | Header | Intestazione | Corpo |
|---|---|---|---|
| Homepage | `header` (area=public) | carosello hero (`hero-homepage` + `.atoms/carousel-b`) | servizi in evidenza, card, banner, notizie |
| Area clienti | `header` (area=my) | `abstract_my-poste` | caroselli orizzontali di card |
| Profilo / bacheca / conti | `header` (area=my) | `abstract-default` (12/09: bacheca e conti erano due set propri, ora migrati) | + `#content-filter` su bacheca e conti |
| Scheda prodotto | `header` (area=public) | ⚠ **non più modellata** — vedi sotto | sezioni prodotto, vantaggi, banner |
| Ricerca | `header` (area=public) | `abstract-search` (nel kit sta dentro `#content-main`) | tab, accordion risultati |
| Login | `header` (area=vol, navbar ridotta) | `abstract-login` | blocchi modalità di accesso |
| Moduli e flussi | `header` (area=vol) | `abstract-vol` o `/registrazione-prelogin` | `stepper` + campi + CTA |
| Esito | `header` (area=vol) | nessuna (solo `<h1 class="sr-only">`) | `outcome` |

⚠ **Due righe della tabella non hanno più il componente che citano** (misurato il
14/08 sul file vivo):

- **Scheda prodotto.** Le quattro `hero/scheda-prodotto/{base,elenco,boxed,tabella}`
  erano state messe nella sezione «Deprecati» il 06/08; oggi la sezione non
  esiste più e nessun componente porta quei nomi. L'intestazione delle schede
  prodotto è ora `hero-intro` (`concept` = a · a-promo · b) con lo slot
  `Advantage`, che è la famiglia costruita al posto loro.
- **`abstract/profilo-PosteId`** è un **ghost**: risolve ancora per id, ma non
  sta su nessuna page. Insieme a `nav-posteID` è quel che resta della famiglia
  PosteID, di cui `header/PosteID`, `abstract/logo-PosteID-Prelogin` e
  `card/codice-sicurezza` sono già stati cancellati.

Due cose che il modello Figma sbaglia e che vale la pena correggere quando si
ricostruiscono le pagine:

- **`Login Template` dichiara `header` con area=public**, ma nel kit il login usa la
  navbar ridotta. È una scelta voluta: in un'autenticazione non si offre la
  navigazione del sito.
- **`template-myposte` dichiara `header` con area=public**, ma l'area clienti usa
  quella privata.

---

## Perché le pagine oggi non sono esempi utilizzabili

I trenta template dichiarano in media 15-25 dipendenze, e la grande maggioranza
sono componenti di **librerie esterne**: `pattern/*`, `main-header-DTO`,
`Footer/privata/*`, `card/default/*`, `card/detailed/*`, `banner md`,
`atoms/carousel-dots`, `hero/registrazione-prelogin/*`.

Sono le stesse cose già mappate in questa libreria, prese da un altro file. Su
`Homepage` compaiono **nello stesso elenco** `Footer` e `footer`,
`banner-campaign` e `banner-campaign-alfa/left/lg`, `card/bg` insieme a
`card/bg/lg/default` e `card/bg/lg/flush`.

La conseguenza pratica: **chi copia da una pagina esempio porta a casa
componenti che nella libreria non ci sono.** È il motivo per cui ricostruire le
pagine con i componenti interni non è cosmesi — è ciò che le rende esempi.

Un caso limite che dà la misura del problema: `template-Form - VOL` dichiara
**sei** componenti per lo stesso accordion (`.accordion-header-VOL-open-true`,
`atoms/accordion-header/closed/lg`, `accordion/sm/open`, `accordion/sm/close`,
`accordion/xs/open`, `accordion/xs/closed`), quando `Accordion/Default` più il
suo item li coprono tutti con due property. E
`input-field/special/phone-prefix-fixed/default/none/value` è un nome con sei
livelli, tutti valori di variante appiattiti nel percorso: qui lo stesso campo
sono due property.

---

## Stato del Code Connect su questa page

Le pagine diventano **frame, non componenti**: escono quindi dal Code Connect,
che mappa componenti riusabili.

**Eseguito il 14/08: la cartella non ha più template.** I 12 rimasti sono stati
rimossi nel giro di riallineamento, insieme ai 4 già andati il 30/07. Non è
stata una decisione presa allora: il comando era già scritto qui sotto, in
attesa che le pagine diventassero frame. Quando il riallineamento ha interrogato
il file vivo, nessuno degli 11 `node-id` risolveva più — la conversione era
avvenuta, e i template puntavano a nodi che non esistono.

> **Una previsione scritta non è una verifica.** Questo documento diceva anche
> «`atom-carousel-scroll.figma.ts` è un componente vero, non una pagina: va
> tenuto». Il suo node-id **non risolve** più di quelli delle pagine, quindi è
> stato rimosso con loro. Che una cosa *meriti* di sopravvivere non dice se sia
> sopravvissuta: la prima è una proprietà del modello, la seconda si misura sul
> file. Se il carosello di scorrimento va rifatto come componente, si rifà — e
> il template si riscrive sul nodo nuovo.

Restano invece validi, e vanno tenuti:

- **`page-shell.html`** — lo scheletro riusabile;
- **questo documento** — la composizione.

Il comando eseguito, per memoria:

```
git rm code-connect/pagine/template-*.figma.ts \
       code-connect/pagine/homepage.figma.ts \
       code-connect/pagine/login-template.figma.ts \
       code-connect/pagine/atom-carousel-scroll.figma.ts
```

Da spostare fuori da qui: **`template-modale`** è l'unico dei trenta che sia un
componente riusabile e non una pagina. Va in Section o in Feedback, senza il
prefisso `template-`.

> ⚠ **Nota del 05/08.** I nomi degli header in questo documento sono stati aggiornati alla
> famiglia unica: dal 31/07 esiste **un solo set `header`** con gli assi `area` (public · my ·
> vol) × `logged-user` × `sticky-cta` più il booleano `show-top-bar`, e i vecchi
> `header/pubblica`, `header/privata`, `header/VOL-…` non esistono più. Le due osservazioni
> qui sotto — «dichiara l'header pubblica ma il kit ne usa un'altra» — restano vere e ora
> si esprimono come un valore sbagliato dell'asse `area`, non come un componente sbagliato.
