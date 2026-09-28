# Gruppo A — note del terzo giro (28/09)

168 voci in `testi.json`: tutte le 148 parti più 20 `desc`.
Le `desc` riscritte sono quelle che mettevano fra apici inversi nomi di componente o valori senza l’asse
(`button-solid`, `panel`, `default`/`round`, `md-lg`…): per il brief gli apici valgono solo per le property.
Tutti i nomi fra apici sono stati verificati contro `props` con uno script (0 errori).

Riferimenti: `core.css` = `kit_posteit_current/assets-da/core/css/core.css`; media query xs = 12703-13595,
sm = 13596-14028, md = 14029-14256, lg = 14257+.

## Differenze kit / Figma (da decidere, non corrette)

| blocco | che cosa fa il kit | che cosa fa Figma |
|---|---|---|
| abstract-login | `.abstract-subtitle` è 20/28 a ogni breakpoint (`core.css:8834`); login non ha `display-pop`, quindi niente crescita a lg | il testo di ingresso dichiarava 16/24 a xs e sm: da misurare sul nodo |
| abstract-logo | `brand.shtml` ha `display-pop`: a lg il sottotitolo sale a 24/36 (`core.css:14410`); il logo è alto al massimo 32 px a xs e 44 da sm (`core.css:8843`, `:13534`) | il testo dichiarava 20/28 a tutti i breakpoint |
| abstract-default | nessuna intestazione generica del kit (senza `concept-*`) ha bottoni: i bottoni in un `#content-abstract` stanno solo sulle pagine prodotto e sono `.btn-responsive` dentro `.block-xs`, centrati e in colonna a xs (`gamma.shtml`, `core.css:2449`, `:13487`) | `has button` / `has second button` esistono; il secondo si accende anche senza il primo |
| abstract-default, abstract-funnel | a xs `#content-abstract .abstract-heading` è centrato (`core.css:12886`), tranne con `.concept-app`, che resta a sinistra (`:12898`) e perde il fondo azzurro (`:12889`) | il template di abstract-funnel emette `concept-app` solo con `content-pattern` acceso, ma tutte e quattro le pagine funnel del kit lo hanno sempre: a xs il markup emesso centra un titolo che il kit tiene a sinistra |
| abstract-vol | «Mostra dettaglio» c’è DUE volte: `visible-md visible-lg` sotto il titolo e `hidden-md hidden-lg` sotto la riga del prezzo (`vol-01.shtml:68` e `:103`); il dettaglio è un collapse a tutta riga sotto le due colonne | il template (DIVERGENZE 6) dice che sotto md il dettaglio non è raggiungibile: è falso, il secondo toggle c’è. Da verificare dove Figma mette il link a xs/sm e dove apre il dettaglio |
| abstract-vol | a lg `.display-pop h1` porta il titolo a 48/56 (`core.css:14383`), e l’asse Figma si ferma a `md` | la variante `md` serve anche lg: il titolo a lg resta al corpo di md |
| abstract-vol | `.cart-promoimg` max 100 px a xs e sm, 160 px (naturale) da md (`core.css:6731`, `:6754`) | il testo di ingresso dava 100×100 senza distinzione |
| hero-intro | l’asse `columns` ha i valori `5+7`, `6+6`, `5+6` | il testo di ingresso citava `4+8`, che non esiste |
| hero-content-double | l’immagine è `hidden-xs` (`content-hero-double-01.html`); l’eyebrow è `hidden-md hidden-lg`; da md `.carousel-text` è alto 18rem con `overflow: auto` (`core.css:8887`), cioè un testo lungo scorre dentro | il testo diceva «sotto il testo fino a sm»: a xs l’immagine non c’è proprio |
| content-outcome | a xs `#content-outcome` diventa giallo `#EEDC00` (`core.css:6687`) e il pannello è `main-pills-xs-basic` (niente card); da sm padding 64 e card centrata `col-sm-10 col-sm-push-1` (`form-esito-01.shtml`) | da verificare che la variante xs abbia il fondo giallo |
| .grid-row | `.row-space` è 16 a xs e sm, 24 da md (`core.css:7791`, `:12709`, `:13600`) | il testo diceva 16 come valore unico |
| .offcanvas-item | spazio sotto la voce 24 a xs, 32 da sm (`core.css:12050`, `:12840`) | il testo diceva 24 come valore unico |
| .offcanvas-panel | la transizione fra livelli (`translateX` ±488, `core.css:12442-12466`) esiste ma il JS che la attiva è commentato (`utilita.js` 494-560, già in CLAUDE.md): nel kit si vede un pannello e basta | nessuna differenza di resa; il testo non promette l’animazione |
| button-default | `Padding=adjacent` è 4 px per lato (`core.css:9974`), non 8; `.btn-responsive.btn-default` è basso con rientro 8 fino a sm e da md torna un `.btn` pieno alto 52 con padding 24 (`:13494`, `:13705`) | il testo diceva «adjacent e responsive mettono 8 px». Da verificare se la variante `Padding=responsive` modella anche la resa da md |
| button-default | in hover e premuto `Size=default` mostra un bordo blu a pill (`core.css:10220-10231`), `Size=xs` solo la sottolineatura (`:10277-10289`); dentro `.concept-b` chiaro e `.panel-cards-trendy` la label è scura (`:10057`) | il caso scuro (`.mode-dark`, label bianca) non è modellato, come già scritto nel template |
| button-solid | la label non va mai a capo (`white-space: nowrap` di Bootstrap su `.btn`, non ridefinito) e `.btn` taglia (`overflow: hidden`, `core.css:9931`); `.btn-ellipsis` tronca con i puntini, usata 7 volte su `assistenza-home` | la property `Truncate Label` non c’è più (template button-default.figma.ts); `.btn-responsive` (36 fino a sm, 52 da md) non è un valore di `Size` su button-solid: lo porta solo button-group con `responsive=true` |
| .ripple | il JS esclude `.btn-cta`, `.btn-link`, `.back-side-panel` e gli attributi `disabled`/`readonly`, ma NON la classe `.disabled` (`poste-it.js:559-578`): un `.btn.disabled` fa l’anello | Figma non lo disegna sulle varianti disabilitate: è la resa corretta per l’attributo, non per la classe |
| button-group-chip | tre forme nel kit: fila che scorre (`.scroll-content-x`, `core.css:632`), fila che va a capo, e fila in `.slick-scroll-filter` (template button-group-chip, DIVERGENZE 1) | la radice ritaglia: in Figma ciò che esce si taglia |
| .cookie-banner | fonte: produzione poste.it (widget TrustArc, non nel kit, `scratchpad/extra/RAPPORTO.md`): i bottoni vanno in colonna sotto **480 px**, non sotto 768 | la variante `breakpoint=xs` copre 360-767: fra 480 e 767 il banner vero ha i bottoni in riga |
| .floating-tgposte | fonte: produzione poste.it, non il kit: `position: fixed; left: 12; bottom: 20`, e uno script lo alza quando entra il footer (`RAPPORTO.md` §TG Poste) | il testo lo dice come comportamento; non verificabile sul kit |

## Comportamenti non verificati (lasciati fuori dai testi)

- **abstract-default, `bg-profilo` e `content-pattern-reverse`**: property presenti, ma senza ancora che sia riuscito
  a leggere nel kit (profilo.shtml usa `mode-reverse mode-xs-basic`). Non le ho descritte.
- **abstract-default, `has body text`**: nessuna intestazione generica del kit ha un testo di corpo; testo lasciato
  neutro.
- **chip (`button-group-chip-*`)**: se la label vada a capo con un testo lungo. `.lever` non dichiara `nowrap`; non
  l’ho scritto.
- **link-icon**: se l’icona segua il colore degli stati del link (in `.btn-link:hover` cambia il `color`, non ho
  verificato il `fill` dello svg). Non scritto.
- **hero-homepage**: il riempimento del puntino attivo lo fa `progCounter` (`poste-it.js:494`) a ogni larghezza; a
  xs `.prog-dots` è nascosto (`core.css:7298`) ma quell’elemento non è il puntino: resa a xs non misurata.
- **hero-intro, `show-bubbles`**: le bolle compaiono sulle pagine concept B e su `menu`; il ciclo dell’animazione non
  l’ho misurato, quindi ho scritto solo «animate».
- **content-cards**: «le card si pareggiano da sm» vale dove la riga porta una classe `equalize-*`
  (`start-script.js:14-32`); non ho contato quante righe del kit la portano.
- **.cookie-banner, titolo in grassetto**: dalla misura su produzione, non dal kit.
