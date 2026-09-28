# Commenti Figma dell'utente, 28/09 mattina (58 + 10 risposte «vale ovunque»)

Letti dalla REST, ogni pin risolto all'elemento sotto il punto (i commenti sono delle 06:14–07:02 UTC, dopo
l'ultima impaginazione). Raggruppati per lo strumento che li risolve: dove un commento dice «vale ovunque» si
corregge il generatore, non il caso.

## 1. Misure delle anatomie (`anatomia_misure.js`)
- [ ] 1942976258 / 1942977313 button-solid, button-default: «troppo affollato», «non serve rappresentare il raggio qui» → niente raggio quando è pieno (pill); meno bande sugli esemplari piccoli
- [ ] 1942989379 link-lever: «brutte queste etichette del raggio» · 1942989943 card-default: «collegare etichetta raggio al cerchio e rendere cerchio più discreto»
- [ ] 1942991796 card-bg-default: «rappresentare meglio i gap/margin accoppiati» (vale ovunque)
- [ ] 1943014039 header-cart-bar: «blu su blu non si vede» + «valutiamo se inserire motivo (se non fa troppo rumore), vale ovunque»
- [ ] 1943006733 Messages: «valutare se specificare il token di margini, padding ecc. quando non è specifico del componente» (vale ovunque)
- [ ] 1943006986 Tag: «caos»
- [ ] 1943027082 Layout › panel: nei blocchi componente le vecchie `misure` non servono più (vale anche per gli altri)

## 2. Guide (`guida.js` + specifiche)
- [ ] 1942972131 «Property» → «proprietà» (vale ovunque)
- [ ] 1942973250 nomi delle configurazioni: il nome vero della variante, non tradotto o adattato
- [ ] 1942974620 varianti booleane (yes/no, true/false): pillola a interruttore invece del valore
- [ ] 1942975316 «Uso e breakpoint › larghezza»: raffigurare le casistiche
- [ ] 1942975627 «Pagine del kit» → «Pagine di esempio»
- [ ] 1942983767 / 1942984021 «perché ripetiamo "Button groups"?» (vale ovunque nel file)
- [ ] 1942982949 Button groups, «Chip tonde»: spiegazione da rivedere
- [ ] 1942988179 icona dei modi di variabile di Figma (la mazzetta colore) al posto dello schermo
- [ ] 1942993480 Accordions: «vale la pena scrivere tutte queste cose se poi abbiamo le varianti sotto?» (riflettere anche per altre page)
- [ ] 1942998905 Lists: separare l'introduzione dall'elenco delle tipologie (vale ovunque)
- [ ] 1942997603 / 1942997686 Tables, Da fare / da evitare: «ndo sta?», «?» — esempi mancanti
- [ ] 1943009267 Text inputs: spiegare che in alcuni form la label resta esterna di default e sotto c'è il placeholder
- [ ] 1943013553 Headers, config «Pubblico»: «che è successo qui?»
- [ ] 1943022298 Wayfinding, «Lever strip centrata»: «non si vede la differenza»
- [ ] 1943023840 Modals «Header essenziale»: verificare lo stile del titolo sul kit
- [ ] 1943024276 Popovers «Con titolo»: verificare la linea sul kit

## 3. Testate e impaginazione (`testate.js`, `impagina.js`)
- [ ] 1942971612 testate: tutte come group senza sfondo, senza «torna all'indice»
- [ ] 1943000572 legenda dei tier ripetuta in ogni testata: toglierla, dire invece se la page parla sempre di un building block ecc.
- [ ] 1943003182 Summaries & showcases: «abbiamo unito mele con pere»
- [ ] 1943010466 Toggles: «quando c'è spazio a destra nella pagina, sfruttiamolo» (vale ovunque)
- [ ] 1943018073 Tabs: «ci siamo allargati un bel po'»
- [ ] 1943004793 Progress: gli atom specifici di un componente vanno vicino a lui, nel suo gruppo e nella sua descrizione (vale ovunque)
- [ ] 1943026444 Scrim: metterli come atom nelle page di chi li usa?
- [ ] 1943028182 Layout › Composizione: portarla a sinistra, nello stile delle altre documentazioni

## 4. Componenti e casi puntuali
- [ ] 1942976767 button-solid «Annulla»: icona coerente con la label
- [ ] 1942978171 button-default: «perché qui un altro colore? se convince, applichiamolo ovunque»
- [ ] 1942978458 button-solid su fondo: non è BUILDING BLOCK, è una rappresentazione del tema
- [ ] 1942979663 .ripple: mostrarlo nel bottone
- [ ] 1942980507 Buttons: manca la rappresentazione del focus ring
- [ ] 1942981297 button-group behaviour: a xs i bottoni non si allargano in fill?
- [ ] 1942984718 link: controllare gli hug (vale per tutto il file)
- [ ] 1942989050 link-icon: il richiamo tratteggiato si confonde
- [ ] 1943008078 Outcome: «e allora fai vedere il body»
- [ ] 1943012421 Sliders: non spiegare ogni atom, esaurire nel componente (caso per caso)
- [ ] 1943017118 Footer: anatomie per ogni breakpoint in cui cambia la struttura; un accordion aperto e gli altri chiusi (criterio da estendere)
- [ ] 1942996081 banner-campaign: sovrapposizione
- [ ] 1942996790 .carousel-b: animazioni «in loco» come il ripple (vale per altri)
- [ ] 1943002157 Media: se ci sono scene in Motion, una nota (vale ovunque)
- [ ] 1943001161 / 1340 / 1496 .animation-objgroup: «bolle rettangolari??», «perché i rettangoli sono tondi??»
- [ ] 1943018681 Drilldown menu: dire che è WIP
- [ ] 1943019623 / 1943020230 / 1943020840 Offcanvas: più composizioni che building block/component, rivedere
- [ ] 1943029283 DEM: l'HTML reale è ridotto all'osso e fatto a tabelle
- [ ] 1943029938 Safari: tagliato
- [ ] 1942969468 home sm: «non dovrebbe essere ancorata in basso?»

## Secondo giro (07:07–07:24) e messaggi in chat
- [ ] 1943037468 card-trendy-stretch: la caratteristica è che NON cambia col breakpoint (due trendy affiancate non si orizzontalizzano)
- [ ] 1943038679 card-detailed-bg behaviour: un caso solo; mancano focus centrale e bottom
- [ ] 1943039060 (+1943051126) card-reactive: «perché a parte?» — il comportamento separato dall'anatomia (vale anche per altri)
- [ ] 1943039804 card-picture behaviour: esprimere meglio visivamente (vale anche per altri)
- [x] 1943042653 misure dentro i componenti → solo nella documentazione (tolti gli overlay dai campioni STRUCTURE di Layout)
- [ ] 1943043461 immagini coerenti: usare il set mamma/figlia degli asset
- [ ] 1943044932 card-service anatomy: parte titolata «Card»
- [ ] 1943046811 / 1943047175 / 1943047508 pillole di breakpoint quando si parla di bande; niente ripetizione sotto; modo ordinato, ovunque
- [x] 1943049028 legenda colore padding/gap/raggio (ogni anatomia)
- [x] 1943050031 notazione `xs 16 · sm 24`
- [ ] 1943053814 banner-campaign (e showcase): coincide con la sua content section, dirlo e rimandare
- [ ] 1943054464 / 1943054947 .carousel-track: maschera rotonda? rappresentarla
- [ ] 1943056785 elementi invisibili/strutturali: una nota
- [ ] 1943058186 figure: su poste.it non sono figure letterali — studiare
- [ ] 1943059651 schiarire anche le illustrazioni, come le foto (ovunque)
- [ ] 1943060523 toggle-group anatomy: sovrapposizione, affollamento
- [ ] 1943062666 Tag: davvero per feedback?
- [x] chat: variante a valori sì/no = [rombo · nome · interruttore]; booleano di visibilità = [occhio on/off · nome]
- [x] chat: glifo mode = icona «Apply variable mode» di Figma (tracciato esatto dalla page .backup)
