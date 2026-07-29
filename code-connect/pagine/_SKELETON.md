# Nota sui template di pagina (page `Pagine`)

I 30 componenti di questa page non sono componenti: sono **pagine intere**. In
Figma servono a mostrare come si compongono header, intestazione, contenuto e
footer; in codice non hanno un equivalente da "istanziare", perché una pagina
non si usa — si costruisce.

I template in questa cartella emettono quindi lo **scheletro di pagina** del kit,
con dentro le istanze figlie che questo file ha davvero mappato. Sono una
documentazione della composizione, non markup da copiare.

## Lo scheletro comune

Tutte le pagine del kit hanno la stessa ossatura (`pages/posteit/home.shtml`
righe 8-492):

```html
<body id="<nome-pagina>" class="no-js">
  <nav id="skiplink" aria-label="Navigazione di pagina">
    <ul>
      <li><a tabindex="0" class="skip-link sr-only-focusable-abs" href="#accessibility-anchor">Passa al contenuto principale</a></li>
      <li><a class="skip-link sr-only-focusable-abs" href="#assistenza-side">Passa all'help</a></li>
      <li><a class="skip-link sr-only-focusable-abs" href="#footer">Passa al footer di pagina</a></li>
    </ul>
  </nav>
  <header class="sticky">…</header>
  <main id="accessibility-anchor" tabindex="-1">
    <div class="content" id="content-abstract">…</div>
    <div class="content" id="content-main">…</div>
  </main>
  <footer id="footer">…</footer>
  <aside>…offcanvas…</aside>
</body>
```

Tre cose di questa ossatura **non sono modellate in nessun componente Figma** e
valgono per tutte e trenta le pagine:

1. **Gli skip link.** Tre link nascosti in cima che permettono di saltare al
   contenuto, all'assistenza e al footer. Sono la prima cosa che incontra chi
   naviga da tastiera, e in Figma non esistono.
2. **`<main id="accessibility-anchor" tabindex="-1">`.** È la destinazione del
   primo skip link: senza `tabindex="-1"` il salto non sposta il focus.
3. **Gli `<aside>` con i pannelli offcanvas** (assistenza, profilo, bacheca,
   menu siti), che stanno fuori dal `<main>` in fondo al body.

## Perché quasi tutte le dipendenze non sono risolvibili

I template di pagina dichiarano in media 15-25 dipendenze, e la grande
maggioranza sono componenti di **librerie esterne** a questo file: `pattern/*`,
`main-header-DTO`, `Footer/privata/*`, `card/default/*`, `card/detailed/*`,
`banner md`, `atoms/carousel-dots`, `hero/registrazione-prelogin/*`.

Sono le stesse composizioni che questo file ha già mappate, ma prese da un altro
file Figma: per esempio `Footer/privata/sm` e `Footer/privata/xs` convivono con
il `Footer` di questo file, e `card/default/icon-txt-cta/1-md` è una variante di
`Card/simple/icon` con il breakpoint nel nome.

**È la divergenza più grossa di tutta la libreria**: la stessa cosa esiste in due
posti, con nomi diversi e granularità diverse. Finché è così, i template di
pagina non possono risolvere i propri figli e restano documentazione parziale.

## Cosa fare

Prima di mappare seriamente questa page vanno prese due decisioni:

1. **I template di pagina servono nella libreria?** Se servono a documentare la
   composizione, vanno segnati come tali e tolti dal Code Connect, che è pensato
   per componenti riusabili. Se servono a generare pagine, allora vanno costruiti
   con gli stessi componenti della libreria, non con istanze da altri file.
2. **Va sciolto il doppione con le librerie esterne.** Ogni `pattern/*` e ogni
   `card/default/*` va confrontato con l'equivalente interno e uno dei due va
   eliminato.
