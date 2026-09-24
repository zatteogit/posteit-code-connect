# Overlay — descrizioni tecniche archiviate (19/09)

## modal — `2610:35267`

[kit] .modal.fade » .modal-dialog » .modal-content — markup includes-da/object/pills-light-genericform-modal.html righe 46-72.

ASSI, e perche' sono due e non uno (scissi il 14/08). `size` e `basic` cadono su ELEMENTI DIVERSI del markup e nel kit CONVIVONO:
  size=lg  -» `modal-lg` sulla .modal-dialog: larghezza 900 contro 600.
  basic    -» `modal-basic` sulla .modal esterna: toglie fondo e border-bottom all'header, porta i padding di header e body da 16 a 8, e non ha footer (core.css:9800-9808).
Prima erano i tre valori di un asse solo `form`, che li rendeva mutuamente esclusivi; ma `cerca-spedizioni.shtml` righe 1110-1111 — l'unica modale di PRODUZIONE del kit — le rende insieme. Le due varianti che portavano quella combinazione erano gia' disegnate giuste (dialogo 900) sotto il nome `form=basic`.

LA MATRICE E' SPARSA, ed e' voluto: `size=lg` esiste solo da md, perche' sotto 992 una `.modal-lg` e' larga quanto una normale (600) e due varianti identiche alle sorelle sarebbero copertura inventata. Per lo stesso motivo `basic` a md e lg esiste solo in coppia con `size=lg`: il kit non rende una modale basic a larghezza normale.

Non modellati: il focus trap, il ritorno del focus all'elemento che l'ha aperta, e la centratura verticale — che e' JS (utilita.js:161-177), un margin-top inline pari a max(0,(H-h)/2), non un valore fisso.

[colore del glifo di chiusura — 28/08] Il `button.close` del kit non porta NESSUNA classe di colore, e `.icon svg` (core.css:7806) dichiara solo height e width: il glifo cade quindi sul `fill` iniziale dell'user agent, cioe' #000000 — un valore che in tutto core.css compare una volta sola e non come inchiostro. In Figma e' modellato con color/interaction/default/icon/neutral (#1A1C1E), l'inchiostro che il kit usa ovunque abbia una classe: decisione dell'utente del 28/08, per non mettere in libreria un colore che nessuno ha scelto. Il nero puro resta archiviato come difetto del kit in CENSIMENTO.md, voce 27. Prima di questo giro i cinque vettori legavano `color/text/hint` (#5D5E61), che oltre al valore sbagliava l'AMBITO: quel token dichiara «Ambiti: TEXT_FILL» ed era legato a delle forme.

[larghezza del set e delle varianti — 03/09] Il set era counterAxisSizingMode FIXED a 764 (la scatola della sola variante xs, mai ricresciuta quando sono nate le altre) e RITAGLIAVA: otto varianti su dieci rendevano 748 di inchiostro, cioe' il dialogo sliced fino a 452px. Le dieci varianti erano FILL con minWidth pari al pavimento di banda e maxWidth nullo, quindi sedevano al pavimento e il set non poteva huggare — un contenitore in HUG i cui figli sono TUTTI FILL non ha niente che ne definisca la misura, ed e' la stessa circolarita' gia' pagata sulle righe WRAP. Portate a FIXED alla larghezza che gia' rendevano (732 · 768 · 992 · 1200) e set a HUG: esce 1232 = 1200 + 16 + 16. E' la convenzione dei quattro set sorella di Card (card-bg-default, card-bg-config-01, card-bg-stretch, card-default-call): varianti FIXED, set che hugga. La sezione Modals e' passata da 1320 a 1780 = 1232 + 24 (gap del corpo) + 380 (col) + 64 (blocco) + 80 (sezione), e la fila della page e' stata ricollocata al gutter 76 dichiarato dal file.
⚠ APERTA, e non decisa qui: la variante xs rende 732, che non e' ne' il pavimento (360) ne' il tetto (767) della sua banda — era la larghezza interna del vecchio set da 764, cioe' un accidente ora congelato. E maxWidth resta nullo su otto varianti su dieci, dove i set sorella lo mettono pari alla larghezza della variante. Quale viewport debba mostrare ogni variante e' una scelta di design, non una misura.

[10/09 · uso] Il titolo è la property «title» dell'istanza annidata .modal-header, esposta nel pannello della modal (isExposedInstance su tutte le 10 varianti). Body e Actions sono slot con contenuto di default (h3 + p; Close + Save changes) da rimuovere o sostituire. Le azioni sono allineate a destra come nel kit.
IL VELO E DIPINTO QUI, DI PROPOSITO (dichiarato il 18/09). Ogni variante porta sul proprio fondo il #000000 al 50% di .modal-backdrop.in (bootstrap.css:5901 e :5914), invece di istanziare l atomo .scrim type=modal, che esiste e ha la stessa ancora. E una duplicazione consapevole: la resa e identica e questa forma costa un nodo in meno, e la resa vince sul tier (direttiva 10/09). Un censimento che trova .scrim type=modal a zero consumatori NON deve cancellarlo ne ri-puntare queste dieci varianti senza decidere prima quale dei due portatori resta. RESIDUI §108-b.

---

## popover — `22645:162`

Pannello del popover, generato da Bootstrap a runtime: chi integra scrive l'INNESCO, non questo pannello.

@ancora sel=".popover|.popover-title|.popover-content|.arrow" css="core.css:9810-9836" pagina="/pages/ui-elements-form.shtml"

[16/09 · rifatto] Il modello precedente era un palloncino FISSO — un BOOLEAN_OPERATION 140×118 con dentro un TEXT che invece CRESCEVA: il fumetto era calibrato su una stringa sola e una più lunga ne usciva. La misura dal DOM (`tools/gate/sonda_popover.mjs`) dice che il kit ne rende TRE scatole: 144×102 (57 e 69 caratteri), 144×259 e 168,94×229 (115 caratteri, le due pillole «eliminabili al click»). Il nuovo modello le riproduce tutte e tre — 102, 182 e 229 — perché la radice HUGGA.

Misure, tutte dal DOM: radice fondo #5D5E61, bordo 1 rgba(0,0,0,.2), raggio 6, padding 1, ombra 0 5 10 rgba(0,0,0,.2), max-width 276. `popover-content` è largo 140 FISSI (core.css:9833) con padding 9/14 e testo 14/20; `popover-title` ha padding 8/14, testo 14/30 semibold e un filetto sotto 1 #EBEBEB, e la sua larghezza è NATURALE — è lui a portare il popover a 168,94 da sm in su. La freccia è 22×11 su top/bottom e 11×22 su left/right, in ABSOLUTE col vincolo dal lato del placement.

⚠ Il titolo è SPENTO di default: il kit lo rende su 2 pillole su 9.
⚠ Difetto del kit da segnalare: `.popover-content { width: 140px; /* test */ }` — un width fisso con un commento che dice «test», ed è quello che impedisce al popover di allargarsi fino ai 276 del max-width.

FRECCIA — ricetta misurata sul DOM del kit il 17/09, non ri-derivare. Nel kit la freccia sono DUE triangoli di BORDI: .arrow (border-width 11px 11px 0, colore rgba(0,0,0,.25), top:100px su un palloncino alto 102, cioe la base entra di 2px) e il suo ::after (border-width 10px 10px 0, colore #5D5E61, bottom:1px). Quindi si vedono un corpo grigio e un filo al 25% sui due lati obliqui, e il filo si vede perche sta sulla PAGINA, non sul palloncino. Qui e riprodotta con due VECTOR dal path esatto — arrow 22x10 al 25% di nero e arrow ::after 20x9 nel grigio del palloncino — e non con una POLYGON: una POLYGON a 3 punti NON riempie la sua scatola (iscrive il triangolo nell ellisse, quindi in 22x11 disegna una base di 19 alta 8,25). Le misure 22x10 e 20x9 sono 1px meno alte di quelle del CSS, e la ragione e il RASTER: un triangolo di bordi ha la riga di base piena e Chromium lo inchiostra in 9 righe, mentre un path da 20x10 ne fa 10. Confrontate le due candidate riga per riga contro il render del kit, la 20x9 sbaglia 2 righe su 9 e la 20x10 ne sbaglia 5: vince la resa, che e il criterio di questo file. L OMBRA sta sul frame «popover» (il corpo), non sulla variante: nel kit il box-shadow e del box e la freccia NON ha ombra. Se l effetto torna sulla variante, la freccia si prende un alone che il kit non ha.

## .modal-header — `11964:70`

Header della modale: fondo giallo (o trasparente in .modal-basic), titolo a piena larghezza, chiudi flottante a destra.

[kit] .modal-header — core.css:9770-9784 e 9800-9805 (kit) + bootstrap.css:5918-5928 (Bootstrap).
Misurato dal DOM il 05/08 su otto larghezze: **70,14 di altezza a TUTTE**, e non cambia di un pixel — per questo non ha un asse breakpoint (ne aveva due, identici fra loro, ritirati il 05/08). Cambia solo la larghezza, che discende dal dialog.
70,14 = 16 di padding + 37,1429 di titolo + 16 + **1 di border-bottom**. Quella riga da 1px #E5E5E5 è di **Bootstrap**, e il kit non la toglie: è grigio chiaro sotto un giallo saturo, ed è facilissimo dimenticarla.
Il titolo è 26 / 37,1429 / 700: la font-size è del kit, il line-height è **derivato** dal moltiplicatore 1.42857143 di Bootstrap, e nella scala tipografica del kit quel gradino non esiste.
**Non è un auto-layout a due colonne**: il close è un float:right e il titolo un BLOCCO a piena larghezza che gli scorre sotto — con un titolo lungo l'header cresce (misurato 70,14 → 181,56) e le righe dopo la prima arrivano fino al bordo destro.
Il close non è centrato sul titolo: il suo margin-top 8 (core.css:9782) è indipendente dal box di riga dell'h2, e lo scarto misurato è 1,56px. Il glifo è **#000000**, il fill iniziale dello sprite.

kind=basic è la forma resa dalla produzione (cerca-spedizioni.shtml): fondo **trasparente** — il bianco del riquadro passa — **niente border-bottom**, padding-bottom **8**, e il contenuto non è un .modal-title ma uno **span.kind.text-note** 16/24 #5D5E61 con margin-top 8, quindi l'altezza scende a 56. Il raggio 8 resta ed è inerte, perché il fondo è trasparente.
Il kit non ha hover su questo elemento; l'unico stato reso è il focus (outline 3px #E47701, che non occupa spazio).

[colore del glifo di chiusura — 28/08] Il `button.close` del kit non porta NESSUNA classe di colore, e `.icon svg` (core.css:7806) dichiara solo height e width: il glifo cade quindi sul `fill` iniziale dell'user agent, cioe' **#000000** — un valore che in tutto core.css compare una volta sola e non come inchiostro. In Figma e' modellato con **color/interaction/default/icon/neutral (#1A1C1E)**, l'inchiostro che il kit usa ovunque abbia una classe: decisione dell'utente del 28/08, per non mettere in libreria un colore che nessuno ha scelto. Il nero puro resta archiviato come difetto del kit in CENSIMENTO.md, voce 27. Prima di questo giro i cinque vettori legavano `color/text/hint` (#5D5E61), che oltre al valore sbagliava l'AMBITO: quel token dichiara «Ambiti: TEXT_FILL» ed era legato a delle forme.

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

[18/09 — il titolo ORA cresce davvero, e il bordo e uno stroke]
Questa descrizione dichiarava dal 05/08 che con un titolo lungo l header cresce, e il modello non lo faceva: il TEXT era textAutoResize NONE e FILL/FIXED, quindi restava a 37,14 qualunque stringa portasse, con l inchiostro fuori dalla scatola (15,18 px misurati sullo stress test). Una descrizione che dichiara il comportamento giusto non prova che il modello lo esegua.
Ora i due testi (Modal title su kind=default, kind su kind=basic) sono HEIGHT/HUG e l header hugga: 96 caratteri danno 3 righe, titolo 112 e header 145 contro 111,42 e 144,42 del kit renderizzato a lg e a xs.
IL DELTA DI 0,58 E DICHIARATO: Figma arrotonda a INTERO la scatola di un TEXT, quindi 3 x 37,1429 = 111,4287 diventa 112. A riposo il costo e 0,86 (38 contro 37,14).
IL BORDO NON STA PIU NEL PADDING. Era paddingBottom 17 = 16 + il border-bottom da 1px: il totale tornava a 70,14 e il filetto grigio non si vedeva. Ora e uno stroke bottom 1px E5E5E5, strokeAlign INSIDE con strokesIncludedInLayout, e il padding e 16/16 come il kit. Altezza invariata.
IL RITAGLIO E STATO TOLTO su tutte e due le varianti: nel kit .modal-header rende overflow visible (misurato sul DOM il 18/09). Con l hug e inerte, ma era l alibi che nascondeva il testo tagliato.

## .scrim — `16361:111170`

Il velo che copre la pagina sotto un livello sovrapposto. I due valori sono due elementi DIVERSI del kit, non due tinte a scelta.

type=offcanvas · ancora #overlay (core.css:12121-12131): background-color #1a1c1e + opacity 0.5, position fixed, 100vw x 100vh, z-index 1040. Lo crea il JS — overlayCreate() in utilita.js:420 appende al body un div con id e class overlay — e lo accende offcanvasToggle() (utilita.js:576), agganciato a .offcanvas-toggle da start-script.js:439. Codice vivo. 16 consumatori, tutti sulle bande dei drawer.

type=modal · ancora .modal-backdrop.in (bootstrap.css:5901 e :5914, incluso da includes-da/utilities/head-tag.html): background-color #000000 con opacity 0.5 nello stato .in.

ATTENZIONE, DUPLICAZIONE DICHIARATA (misurata il 18/09): type=modal ha ZERO consumatori, e non perche il velo manchi — le 10 varianti del set modal lo dipingono sul PROPRIO fondo, #000000 al 50%, verificato su tutte e dieci. Quindi la stessa decisione ha due portatori. La resa e corretta da entrambi i lati e vince sul tier (direttiva 10/09), percio la variante NON va cancellata: nel kit .modal-backdrop e un elemento suo, quindi l ancora c e. Chi volesse un portatore solo deve far usare questa variante a modal, non togliere questa variante. RESIDUI §108-b.

Il kit ha un TERZO velo, e non e questo: #content-menu (core.css:12135), rgba(0,0,0,0.5) per il drilldown del menu. E modellato come frame dipinto dentro le 8 bande di menu e menu-detail, col nome della classe del kit.
