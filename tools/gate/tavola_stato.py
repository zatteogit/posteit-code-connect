#!/usr/bin/env python3
"""Le quattro colonne della tavola `STATO — ciclo per schermata` (page «Pagine di esempio»).

PERCHE' ESISTE. `PIANO-SCHERMATE.md` dice che la tabella si rigenera e che a mano si
scrive **solo lo stato**; la tavola Figma invece era compilata a mano, ed era ferma di
due giri (mostrava Sigma 160, 414, 749... di schermate nel frattempo chiuse). Una tavola
vecchia non lo dice: si apre, ha tutte le righe, e chi guarda il file crede a quella —
`PIANO-SCHERMATE.md` stesso stabilisce che **in caso di divergenza ha ragione la tavola**.

USO
    python3 tools/gate/tavola_stato.py
e si incollano le quattro stringhe nei quattro TEXT del frame `righe` (le righe sono
separate da `§`, che diventa `\\n` lato Figma).

⚠ DUE TRAPPOLE, tutte e due pagate il 14/08.

1. **Contare i `\\n` non e' una verifica.** La prima scrittura aveva 50 righe per colonna
   e la tavola era comunque sballata: i delta lunghi ANDAVANO A CAPO dentro una colonna
   larga 220, quindi le righe *rese* non erano piu' 50 e dalla riga `cerca-spedizioni` in
   giu' nomi, delta e Sigma appartenevano a schermate diverse. Il conteggio dei `\\n` e'
   la quantita' che la scrittura conserva per costruzione: non poteva fallire. La colonna
   Delta va tenuta a `textAutoResize = 'WIDTH_AND_HEIGHT'` (niente wrap) e l'intestazione
   allineata alla stessa larghezza. **La verifica e' lo screenshot.**
2. **La sezione non cresce da sola.** Dopo la scrittura il margine inferiore va rimesso a
   80 (gate di igiene: `[minY, w-maxX, h-maxY, minX]` tutti uguali a 80).
"""
import subprocess
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]

# ── l'unica cosa che si scrive a mano: lo stato, che e' un giudizio, non una misura ──
CHIUSE = {
    'a01', 'approfondimento', 'b04', 'b05', 'cerca-risultati-luoghi',
    'form-02', 'form-esito-01', 'form-privacy', 'form-01', 'cerca-mappa',
    'glossario', 'documentale', 'login', 'vol-01', 'cerca', 'assistenza-home',
    'cerca-risultati', 'cerca-mappa-risultati', 'bacheca', 'cerca-spedizioni',
    'landing', 'premium', 'carte', 'conti', 'brand', 'scheda-default', 'home',
    'serv-online-pagamenti', 'serv-online-spedizioni', 'appuntamenti-home', 'profilo', 'bacheca-messaggio',
    'myposte-index', 'gamma', 'assistenza-chiamaci', 'assistenza-recupero-credenziali',
    'a02', 'a03', 'a04', 'a05', 'a06', 'b01', 'b02', 'b03', 'hub-scheda', 'hub-indice', 'posteid',
    'milano-cortina',
}
# La fotografia live del 25/08 ha invalidato anche il cancello NUMERICO di
# queste 17 pagine: il delta corrente va da Sigma16 a Sigma1536, quindi non
# possono restare nella banda «chiuse» in attesa del solo controllo visivo.
# Restano qui come elenco esplicito della riapertura; CHIUSE deve descrivere
# lo stato corrente che alimenta classifica e tavola, non la storia.
RIAPERTE_NUMERI = set()
# VUOTO dal 03/09: le tre riaperte dalla voce 9 sono state richiuse contro il kit.
# Non erano una regressione della scrittura ma un ALIBI che quella aveva tolto —
# togliendo il FRAME `container` sono caduti gli override dei consumatori, e fra
# quelli c'erano dei `primaryAxisSizingMode: FIXED`, cioe' container CONGELATI.
# Dove il congelamento reggeva un contenuto sbagliato, toglierlo fa dire alla
# pagina la verita', e la verita' era questa:
#
#   bacheca-messaggio  -48/-56/-64/-64, tutto in un blocco solo (`content-main`).
#     Lo SLOT `container` rendeva l'altezza del `.main-pills` invece che quella del
#     `.container`: mancavano il `pt-5` (32) del container e il `margin-bottom`
#     del `.main-pills` (16·24·32·32) — 48/56/64/64 esatti. Legati a
#     `utility/spacing/5` e `component/main-pills/margin-bottom`. Sigma 232 -> 0,05.
#
#   landing e premium  +24 / -23 / 0 / 0, tutto nel blocco 2 (le tre card reactive).
#     La `.row` era larga il CONTENUTO (390·720·940·1140) mentre nel kit e' larga il
#     BOX (414·744·964·1164, il margine negativo `margin: 0 -12`), e le celle
#     portavano il gutter nel proprio padding 12/12 con `minWidth 248` — che e' la
#     cella COL gutter. A sm tre celle da 248 non stanno in 720: wrap, la terza
#     collassava a 1px. A md e lg le celle sono FILL e l'altezza tornava per caso;
#     a xs il testo andava a capo di piu' in una card larga 366 invece di 390.
#     Portate alla convenzione del file (quella che `bacheca` usa gia' sullo stesso
#     `col-sm-4`): celle a larghezza di CONTENUTO, padding 0, gutter come
#     `itemSpacing` legato a `tech/grid/gutter-width`, e la soglia di wrap su
#     `tech/grid/wrap/min-width/sm-4` (creata: xs->content/col-6, sm+->content/col-4).
#     Le celle escono 390 / 224 / 297,33 / 364 — il contenuto del kit alla cifra — e
#     le altezze naturali seguono da se': riga 1166/482/466/442, celle 370/426/370 a
#     xs. Nessun numero di altezza scritto. Sigma 47 -> 0,05 su tutte e due.
#
# Le altre dieci pagine mosse dallo stesso giro (le concept) erano gia' state
# riparate contro il kit — mancava il `margin-bottom: 8` dell'h2.content-heading.
# `myposte-index` chiusa il 27/08: v. la nota in fondo al blocco
# `profilo` RICHIUSA il 26/08: Sigma 60 -> 0 (2653 · 2005 · 1735 · 1726, il kit al pixel).
# Una causa sola, tutta a xs: le cinque card di `content-main` erano 262 dove il kit da' 250,
# perche' la CTA era un `button/default/on-light Size=xs` (36) mentre il kit da'
# `.btn.btn-xs.btn-default.btn-link` (24), cioe' `link/default` — la lezione del ghost CTA,
# ripagata. 12 per card x 5 = 60. Lo swap sull'istanza EREDITATA dello slot funziona.
# Passo 0: il commento aperto sul nodo (1901184259, «colore icona sbagliato») puntava al Vector
# dentro `icon-wrap` di un `link/default`, legato a `🎨 Illu_Cross/Nero` invece che al blu del
# link; la main era corretta, erano override d'istanza. 16 vettori rilegati, zero altezze mosse.
# ⚠ Il cancello VISIVO e' stato eseguito (10,77 / 8,38 / 7,56 / 5,68 %) ma la tavola sul canvas
# NON e' stata riscritta in quel giro: limite di chiamate Figma MCP raggiunto a fine giro.
# `documentale` RICHIUSA il 26/08: Sigma 68,33 -> 0,68 (+0,17 identico alle quattro bande).
# Una causa sola: le quattro voci `box-rack` della lista fogli informativi avevano il
# `box-body` in HUG e il testo FIXED a 623 dentro un contenitore da 388 — il testo non
# andava a capo, e ogni voce era 16 piu' bassa. Con `FILL` le altezze escono da se' ai
# valori del kit (78/98/78/78 a xs, 98 a sm·md, 78 a lg), che sono anche le altezze
# NATURALI dell'equalizzazione: a xs `doEqualize` e' spenta e le quattro voci restano
# diverse. Cancello visivo ESEGUITO: 12,74 / 8,49 / 7,32 / 6,38 % -> 12,35 / 8,49 / 7,32
# / 6,38 %, e ha trovato la searchbar senza `col-xs-push-1 col-xs-10` (a xs la riga da 414
# vuole una colonna da 345 centrata, contenuto 321: reso come padding 34,5 per lato sullo
# slot, x 46,5 contro i 46,48 del kit).
# Il residuo +0,17 ha la causa misurata: il `li` della striscia tab e' 46,844 nel kit e 47
# in Figma — la scatola di un TEXT si arrotonda a intero (22,844 -> 23), il pavimento gia'
# dichiarato per la paginazione e per `glossario`.
# `cerca-mappa-risultati` RICHIUSA il 26/08: Sigma 79,94 -> 0 (1948 · 1470 · 1650 · 1670,
# il kit al pixel). Tutto il delta era il `paddingTop` del button-group nel footer delle 16
# card: 16 dove il kit da' 8 — `.panel-footer > .btn-container.clearfix` non porta nessuna
# utility `mt-*`, quindi l'unico contributo e' il `margin-top: 8` del `.btn`.
# Cancello visivo ESEGUITO alle quattro bande: 13,99 / 9,36 / 9,68 / 8,55 %
# -> 9,14 / 7,24 / 7,02 / 5,75 %, con le 200 altezze ferme a 555.644,8827 alla cifra
# durante tutto il giro. Chiuse anche le tre voci aperte del 16/08 (frecce slick, lato
# della spunta, gutter della barra filtri).
# `serv-online-spedizioni` richiusa il 26/08: Sigma 192 -> 0,02. Le 8 CTA per banda delle
# card di content-main erano `Size=default` (52) col contenuto di default dello slot, dove
# il kit da' due `.btn-xs` (36) con etichette proprie: +16/+32/+16/+16 per card. Cancello
# visivo ESEGUITO (13,94 / 8,12 / 7,83 / 6,33 %), e ha trovato la campagna SPECCHIATA —
# l'include e' `pills-campaign-alfa-02`, cioe' `campaign-alfa-right` (immagine a destra), e
# l'istanza era `position=left` su tutte e quattro le bande.
# `serv-online-pagamenti` richiusa il 26/08: Sigma 16,05 -> 0,05. Il `paddingTop` del
# `.btn-container` dell'advantage portava solo l'utility (24) e non gli 8 del `.btn`: -8 a
# md e lg, e tutto il resto della pagina scivolava con lui. Cancello visivo ESEGUITO
# (15,71 / 9,01 / 8,40 / 6,12 %), e ha nominato il nero puro dei paragrafi — classe di
# sistema richiusa su tutti i 200 frame (~310 TEXT legati a `color/text/default`, 16.574
# TEXT censiti a residuo zero, +16 di movimento totale cioe' solo questa schermata).
# `bacheca` richiusa il 26/08: Sigma 252,48 -> 0,48. L'hero portava un bottone che il kit
# non ha (52 + 32 di gap = gli 84 esatti che mancavano a sm, md e lg), gia' spento sui due
# fratelli e rimasto acceso solo lui. Cancello visivo ESEGUITO (12,09 / 7,64 / 7,62 /
# 5,90 %): paginazione riallineata a sinistra e icone della barra strumenti portate in coda
# — e quest'ultima ha scoperto che le due varianti `trailing` di `link/default` non
# referenziavano ne `Icon Type` ne `Focus Ring` (6 referenze cablate).
# `glossario` richiusa il 26/08: Sigma 320,62 -> 0,62 (+0,16 alle quattro bande, float)
# E cancello visivo ESEGUITO (13,87 / 8,92 / 8,81 / 8,44 %). Una referenza mancante: la
# property `has CTA` di `simple/default` non era cablata a nessun nodo, quindi le 16 istanze
# che la mettevano a `false` rendevano comunque il button-group — 60px per card. Corretto
# anche il `.row-space` del pannello attivo (le card stavano 24px troppo in alto a totale
# invariato) e sciolte due righe con l'altezza congelata, rimpiazzate dal `min-height` che
# `doEqualize` scrive davvero.
# `assistenza-chiamaci` richiusa il 26/08 (secondo giro): Sigma 0 alle quattro bande
# (3726 · 2935 · 3183 · 3199, il kit al pixel) E cancello visivo ESEGUITO — sei difetti
# corretti a checksum INVARIATO ALLA CIFRA (556.492,8827): la colonna dell'illustrazione
# FIXED che mascherava 8px di testo, un morsetto `minHeight` senza ragione scritta, un
# `fills` sovrascritto che spegneva un'illustrazione, il filetto modellato come fratello
# invece che come stroke del box col padding, lo split col-8/col-4 dove il kit da'
# col-9/col-3 a lg, e la `h2` di `main-pills` non centrata a xs. Torna fra le ✅ piene.
# `assistenza-home` richiusa il 26/08: Sigma 300,87 -> 1,57 (quattro blocchi su sei a
# delta 0, i due residui sono frazioni di line box) E cancello visivo ESEGUITO alle
# quattro bande — sei difetti di contenuto e allineamento corretti a checksum invariato.
# Per questo torna fra le ✅ piene e non fra le SENZA_GATE.
# Richiuse SUI NUMERI il 26/08 dopo la rigenerazione della base e la correzione
# della card picture (`.atom/media/picture/image` 185 -> 195): `scheda-default`
# Sigma 0,06, `landing` e `premium` Sigma 0, `brand` Sigma 0,06, `form-privacy`
# Sigma 0. Non tornano fra le ✅ piene: il cancello VISIVO non e' stato rieseguito
# in quel giro, e ereditare un gate non e' eseguirlo — vanno in SENZA_GATE.
# `cerca-risultati` richiusa il 26/08: Sigma 104 -> 0 (3839 · 2804 · 2970 · 2960, il kit al
# pixel) E cancello visivo ESEGUITO alle quattro bande — 15,60 / 12,06 / 8,97 / 9,02 % ->
# 14,40 / 9,08 / 6,57 / 6,02 %, con il checksum delle 200 altezze fermo a 555.640,8827
# durante TUTTO il giro visivo. Prima di chiudere sono stati letti i commenti Figma sul
# nodo (direttiva utente del 26/08): l'unico aperto — «img?», 21/08 — puntava alla cosa
# giusta, e sotto c'erano tre difetti veri. Lo scostamento della foto e' un `left` del kit
# (-10/-3/-6) che Figma risolveva con una centratura, giusta per caso solo sulla variante
# non-stretch: ora e' `component/card/detailed/picture-shift`, per modo. La card senza
# <picture> lascia nel kit i 200px vuoti A DESTRA (nuovo booleano `mostra-spazio` su
# `detailed/bg-stretch`, default false). E il testo era centrato nella riga invece che
# ancorato in alto. Il gate visivo ha poi trovato l'illustrazione del sondaggio scambiata
# (era `Risparmia tempo`, il kit da' `ico-cloud-online`, ora nella page Asset), la card
# «Elementum» con l'icona e la taglia sbagliate (`Icon size=large` esisteva gia'), due h2
# non centrate a xs e il media-wizard a lg disallineato di 6px.
# `gamma` richiusa il 26/08: Sigma 84 -> 0 (5072 · 3604 · 3813 · 3815, il kit al pixel) E
# cancello visivo ESEGUITO (13,94 / 11,29 / 8,88 / 8,38 %). Due cause sole. L'hero: il kit da'
# DUE `.btn-responsive` dentro due `span.block-xs` e Figma ne aveva uno solo, inline anche a xs,
# col `paddingTop` a 24 costante dove `mt-3 mt-md-4` chiede 24·24·32·32 — `gamma` era una delle
# tre pagine rimaste da montare sull'asse `layout=stacked` costruito il 14/08. E i pallini della
# scala di rischio: `.atom/level-range/value` vestiva `body/small` (14/20) dove il kit da' 16/24,
# col TEXT in `FILL` dentro una pillola che hugga (collassava a 1px) e le istanze che
# sovrascrivevano a 8/8 il padding per modo gia' corretto dal 06/08. Con le larghezze giuste i
# sette pallini vanno a capo da soli a sm: nessun numero di altezza scritto a mano.
# `myposte-index` richiusa il 27/08: Sigma 18 -> 0 (5411,64 · 4598,64 · 4280,64 ·
# 4304,64, il kit al pixel) E cancello visivo ESEGUITO alle quattro bande —
# 13,12 / 10,78 / 10,51 / 8,74 % -> 8,96 / 7,52 / 6,86 / 5,40 %, con TUTTA la meta'
# visiva del giro (testi, allineamenti, quattro fotografie) a ZERO pixel mossi.
# Passo 0: due commenti aperti sul nodo, tutti e due sulla banda sm.
# I numeri erano due cause sole, e nessuna delle due era di questa pagina:
#  - il `box-message/head-my-poste` di xs portava un pin `Responsive = md` — la classe
#    del 14/08 ha ancora superstiti DENTRO le istanze, dove il censimento di allora
#    non era sceso: la barra colorata usciva 66 invece di 50 e il padding 8 invece
#    di 12 (+6 a xs);
#  - la CTA delle card di «Il tuo patrimonio» era `button/default/on-light Size=xs`
#    (36) dove il markup dice `.btn.btn-xs.btn-default.btn-link`, cioe' `link/default`
#    (24): la lezione del ghost CTA, ripagata per la seconda volta in due giorni (-12 a md).
# Il cancello visivo ha poi trovato sei difetti di contenuto: le quattro fotografie
# delle card picture (cascata degli asset chiusa al TERZO gradino, create nella page
# `Asset` con l'@2x del kit), tre centrature a xs, e la regressione «Saldo»/«Linea»
# introdotta da una MIA nota del 21/08 che dichiarava un fatto del kit che il kit non
# dice (il markup ha `>Saldo\n totale</span>`).
# `a06` entra in CHIUSE il 28/08: era a Sigma 0 sui numeri (2335 · 1889 · 2025,1875 · 2080,
# il kit alla cifra) e mancava il cancello VISIVO, eseguito alle quattro bande (blocchi 8x8
# 14,40 / 8,39 / 9,03 / 8,83 % -> 13,11 / 8,32 / 8,92 / 8,75 %), con le 200 altezze identiche
# alla cifra dopo ognuno dei quattro interventi.
# (1) A xs l'`h1` non dipingeva: il frame `row` aveva `itemReverseZIndex: true`, quindi
# `col-picture` dipingeva per ultima e la sagoma bianca copriva il titolo. Era l'unica delle
# 14 varianti di `hero/intro` fuori riga rispetto al proprio concept; il kit mette la colonna
# di testo sopra (`core.css:12966`, z-index 3 contro il 2 della sagoma).
# (2) La sagoma di `mode-promo` ricalcolata dalla formula (l'ombra traslata MENO la figura,
# `core.css:13008-13032`): scatola 704x100 a (-100, 312) in coordinate di pagina, 11 colonne
# su 13 esatte contro il kit. Prima il fondo era piatto a 433 e l'arco 8px piu' basso.
# (3) Il prezzo su `color=accent` (`.price-detail.text-emphasis`), e il contenuto di md e lg
# che portava ancora i default della main.
# (4) `h2.content-heading.text-left.text-sm-center` LEFT a xs; il censimento delle 20
# occorrenze del kit su 13 pagine ha trovato UNA sola altra sbagliata, `a05`, corretta qui.
# Diario: `scratchpad/schermata-a06.md`.
CHIUSE -= RIAPERTE_NUMERI
# Il nuovo cancello VISIVO del 25/08 (kit invariato sopra, fotografia live Figma
# sotto, quattro bande) ha riaperto queste 22 pagine. Non sono residui ammessi:
# cambiano contenuti, CTA, asset semantici, tipografia o comportamento responsive.
# `cerca` richiusa il 26/08: cancello visivo ESEGUITO alle quattro bande
# (8,68 / 6,53 / 6,19 / 5,45 %), un solo difetto trovato — la h2 di `main-pills`
# centrata a xs — e ogni altra regione verificata come rasterizzazione.
# `home` richiusa il 26/08: cancello visivo eseguito e SUPERATO alle quattro bande
# (13,19 / 10,97 / 8,45 / 6,57 %), quattro difetti chiusi a checksum invariato — il
# clamp `.line-clamp` portato su `maxLines`, lo stiramento a 228 dell'immagine mosaic
# a xs, il `ms-2` del media object, e l'asset sbagliato dietro `cards-picture-01b`.
# A xs il 44 % dei blocchi accesi e' UNA fotografia (rasterizzazione, allineata a
# dx0/dy0): al netto di quella la schermata sta al 7,4 %.
# `milano-cortina` chiusa il 27/08: Sigma 52 -> 0 (1765 · 1167 · 1366 · 1366, il kit al
# pixel) e cancello visivo ESEGUITO alle quattro bande, 16,53/11,34/14,14/11,21 % ->
# 6,92/5,14/6,00/5,25 %. Il delta stava tutto nel footer — `Footer-MiCo`, che ha un
# consumatore solo — e valeva +26 a xs e sm con pezzi DIVERSI: l'intestazione di colonna
# vestiva `component/button/label/xs` (14/30) invece di `component/footer/column-heading`
# (14/20, che esisteva e non usava nessuno), la `social-bar` non azzerava il padding a sm
# (`p-sm-0`), e il gap col marchio era 14 dove il kit da' 16 a xs e 24 da sm. A md le tre
# colonne di link erano FIXED 468 con dentro 382/408/382: il numero giusto DICHIARATO, non
# derivato. E il badge Milano Cortina era un segnaposto grigio con un override `fills`
# sulle istanze di pagina, che ha fatto sembrare inefficace la correzione sul main.
# `cerca-spedizioni` richiusa il 27/08: Sigma era gia' 0 dal 16/08 — stava fra le ⬜
# perche' mancava il cancello VISIVO, ed e' quello che questo giro ha eseguito.
# Blocchi 8x8 13,30 / 10,90 / 8,79 / 7,00 % -> 9,61 / 8,91 / 6,84 / 5,25 %, col
# checksum delle 200 altezze FERMO A 555.600,8827 alla cifra dopo ognuno dei sette
# interventi. Passo 0: un solo commento aperto sul nodo («posizione freccia?», 21/08)
# e aveva ragione — la freccia di `.building-blocks/list/item family=arrow` era
# centrata verticalmente dove il kit la tiene in cima (`::before` assoluto a top 8,
# core.css:10884). Gli altri sei: la barra di avanzamento (il kit rende 20px COSTANTI,
# `min-width` di core.css:6552 su un elemento largo 0 — il `max-width: 85%` della
# pagina e' inerte), l'icona `+` di «Dettagli spedizione» al posto della freccia,
# `has-trailing-icon` acceso sui due campi del form, le cinque illustrazioni tracking
# portate dalla page `Asset` (terzo gradino della cascata: create li' con l'@2x del
# kit), il titolo delle card assistenza — property non cablata sulle varianti
# `CTA-on-title=true`, 19 istanze su 5 pagine che rendevano tutte «Card simple icon»,
# e lo stesso difetto faceva emettere al template Code Connect un'etichetta vuota —
# e la colonna immagine centrata in verticale dove il kit ha colonne che galleggiano.
# `posteid` RICHIUSA il 27/08, cancello visivo compreso: Sigma 6,11 -> 0,09.
# Lo scarto di +5,34 a sm era dichiarato INTENZIONALE («Figma rappresenta l'intento del
# markup»: le due card portate alla stessa altezza, perche' nel kit `doEqualize` scrive
# `min-height: 369` e poi il titolo Operatore rifluisce a 374,59 senza che nessuno
# ripareggi). La premessa era falsa: misurato a cache fredda, calda e calda-2, il kit
# rende **369 / 374,59** e il documento **1484,8594** in tutte e tre le corse, alla cifra
# — non dipende dal caricamento dei font, e non e' un fotogramma (dopo `doEqualize`
# nessuno tocca piu' quel valore). E il numero che Figma portava non era nemmeno quello
# dell'intento: l'equalizzazione RI-ESEGUITA a font pronti da' 375/375 -> 1491,27, non
# 1490,2. Le card sono tornate `HUG` col `min-height` che il kit scrive letteralmente
# (369 a sm/lg, 393 a md); a lg e' servito togliere il `FILL` verticale della `col-md-7`.
# Residuo nominato e chiuso: la fascia PosteID rendeva 64 contro i 64,27 del kit, perche'
# `posteID@2x.png` e' 342x96 e a 172 di larghezza rende **48,2807** — l'istanza remota
# stava alla sua scatola arrotondata 172x48. Cancello: 200/200, ogni parte del dump mossa
# SOLO del delta di `posteid`. Diario: `scratchpad/schermata-posteid.md`.
# `home` RICHIUSA il 28/08: Sigma 40,06 -> 0,06, e il +40 stava tutto in un blocco solo
# («content-main / In primo piano»). La voce del 27/08 diceva anche `paddingTop` 32 contro 24
# e un `paddingBottom` di troppo: MISURATI, quei due sono ESATTI — lo stacco intestazione/riga
# e' 8 (margin-bottom della h2) + 24 (margin-top della .row-space) = 32, e il 41 di coda e'
# -24 (.row-fix) +32 +32 +1. A divergere era la sola riga: 472 contro 432.
# Il meccanismo del kit e' `equalizeCycle('.equalize-mosaic-wrap', '.mosaic-wrap',
# mosaicPictureHeight)`: doEqualize pareggia i TRE pannelli a P = max dei naturali, poi
# mosaicPictureHeight scrive sulla picture della card grande `min-height = P + 26`. Da cui
# colonna 1 = 2P+52 e colonna 2 = 2(P+2)+48 = 2P+52: il 26 non e' un'altezza, e' il vincolo
# che rende uguali le due colonne. P vale 210 a md e 190 a lg (misurato dal DOM).
# Il difetto: a lg le due colonne erano tutte e due `FILL` e a guidare restava il **210
# congelato** nel wrap delle card affiancate, cioe' il valore di md — 212+24+212+24 = 472.
# La card grande, che aveva gia' dentro i valori giusti (picture 216, pannello 190), si
# adeguava a 448 per FILL. Corretto SENZA numeri, sui soli modi di sizing: colonna 1 HUG
# (guida), colonna 2 FILL, le due card affiancate FILL in verticale — cioe' l'equalizzazione.
# A md la stessa forma e' zero pixel (504/472/448/212/212 identici). Cancello: 200/200,
# `ok: true` sulle quattro parti, zero stantie e zero sbordi, e SOLO la parte 3 mossa, di
# -40 esatti. Cancello visivo sul blocco: transizioni identiche alla riga a x=400 e
# affiancamento a scala 1 senza differenze. Diario: `scratchpad/schermata-home.md`.
RIAPERTE_VISIVO = set()
# `cerca-risultati-luoghi` e `hub-scheda` escono dalle RIAPERTE_VISIVO il 02/09: erano le
# ultime due schermate col cancello visivo non eseguito, e ora lo e'.
#
# `cerca-risultati-luoghi`: blocchi 8x8 7,92 / 5,20 / 5,89 / 4,81 %, Sigma 0. Il cancello ha
# trovato DUE difetti che nessun numero poteva vedere. (1) Nel footer a xs il marchio e la
# barra social si SOVRAPPONGONO: `footer-social-bar` e' `layoutPositioning: ABSOLUTE` nella
# sola variante `area=pubblica, breakpoint=xs`, mentre le sorelle sm e md l'hanno nel flusso —
# incoerenza fra fratelli, e qui la minoranza aveva torto. Rimessa nel flusso tenendo FISSA
# l'altezza della colonna (90), cosi' la pagina non si muove: marchio a 0..16 e barra a
# 16..74, come il kit (wrap-logo y1614, ul.social-bar y1630). Lo scostamento della regione
# passa da 21,54 piatto a 7,58. (2) Il placeholder di `text-field-search` partiva a 36 dal
# bordo dove il kit da' 33 (bordo 1 + padding 32): il padding sinistro della radice valeva 4,
# cioe' lo scostamento che serve al BOTTONE, non al testo. Portato a 1 — che e' il bordo, che
# con `strokesIncludedInLayout: false` non occupa — su tutte e tre le varianti, altezza 60
# invariata. Era una voce aperta dal 28/08, e vale per 97 istanze.
#
# `hub-scheda`: blocchi 8x8 28,42 % a xs e 26,12 % a lg, e sono DICHIARATI. Le due regioni
# che dominano il conto sono l'embed YouTube (1195 blocchi a xs) e il `video` (991 a xs, 6673
# a lg): senza rete il kit non li disegna — il video prende il grigio di sistema del browser
# (51,51,51), l'embed resta bianco — mentre Figma da' il nero di un player. La geometria
# coincide al pixel (riquadro x 219..1114 sui due lati) e la ragione sta ora nella descrizione
# di `embed-video`. Il resto e' antialiasing (le regioni di testo minimizzano a dy=+-1) piu' il
# marchio «Crescere sostenibili», che e' censurato di proposito.
# `b05` esce dalle RIAPERTE_VISIVO il 29/08, ultima delle cinque Concept B: cancello visivo
# ESEGUITO alle quattro bande (blocchi 8x8 12,87 / 7,98 / 9,00 / 8,18 %), Sigma 0
# (2039 / 1697 / 1919,1875 / 1946), 200 altezze identiche alla cifra a 555.590,4052.
# E' l'unica `concept=b` con `mode-promo`, e su concept-b quella classe NON HA NESSUNA REGOLA
# CSS (le 11 occorrenze in core.css sono scopate a concept-a): la differenza di scatola viene
# solo dal rapporto d'aspetto dell'asset (content-abstract-promo-01 940x471 contro i 580x470
# del limitless). Costruito percio' il valore `concept=b-promo` (4 varianti clonate da `b`),
# non un asse nuovo.
# Il difetto che teneva aperta xs valeva 14px e ne conteneva due: l'istanza di
# `.building-blocks/abstract-advantage` montava `breakpoint=lg` invece di `xs` (bottone 52
# invece di 36) E aveva `nota=false` mentre il kit la nota la rende a tutte e quattro le bande.
# La variante `template=base, breakpoint=xs` era gia' esatta — nota p=4/0 e btnc p=24/16, cioe'
# 22 + 76 = 98, il kit alla cifra: non c'era niente da costruire, solo da montare.
# Corretto anche il centraggio della foto a xs: il kit centra l'<img> nel .picture-wrap
# ((390-764,16)/2 = -187,08) e la main la teneva a -208 su una colonna da 351, cioe' 1,42 fuori
# centro; col vincolo CENTER l'istanza rendeva -177 contro i -175,08 del kit.
# ⚠ Residuo dichiarato, a lg: il sottotitolo va a capo in un punto diverso. Stessa scatola
# (558), stesso font (24/36 Inter Regular, ls 0), stessa stringa, STESSA ALTEZZA (72, due righe
# in entrambi) — Chromium non spezza dentro `18cent/min/SMS.` e Figma spezza dopo la prima `/`.
# E' la classe gia' dichiarata su `vol-01`: a scatola identica il line-breaking non si riproduce.
# Diario: `scratchpad/schermata-b05.md`.
# `b03` esce dalle RIAPERTE_VISIVO il 29/08: cancello visivo ESEGUITO alle quattro bande
# (blocchi 8x8 12,66 / 7,98 / 9,20 / 7,55 %), Sigma 0 (2252 / 1784 / 1982,1875 / 2085).
# Chiusa senza correzioni proprie — i due difetti di famiglia li aveva chiusi il giro di `b01`
# e qui il gate li ha verificati sul TERZO consumatore. E' anche l'unica delle cinque con
# l'asse `colonne`: monta 6+6 a lg e 5+7 alle altre tre, cioe' il col-sm-5 col-lg-6 del kit.
# Censito di passaggio il `.picture-pattern` sulle cinque pagine b: b01/b02/menu portano
# bg-pattern-abstract-dark-02 (mode-dark + pattern-02), b03 il -03 (pattern-03 non ha una
# variante scura), b04 il -02, b05 ha il nodo SPENTO perche' nel kit e' commentato via.
# Diario: `scratchpad/schermata-b03.md`.
#
# `b04` esce dalle RIAPERTE_VISIVO il 29/08: cancello visivo ESEGUITO alle quattro bande
# (blocchi 8x8 15,21 / 9,32 / 11,31 / 10,60 %, tutte le regioni in testa a (0,0) con diff
# 6,5-8,1: hero fotografico), Sigma 0 (2135 / 1743 / 1919,1875 / 1960), 200 altezze identiche
# alla cifra. Il difetto: `b04 — md` montava `template=boxed, breakpoint=lg` mentre l'hero
# accanto montava md — l'incoerenza fra due istanze dello stesso frame, cioe' la classe del
# 14/08 vista su un asse VARIANTE. Censita sui 48 frame concept: sei casi, tutti a md e tutti
# sulle Concept B. ⚠ Il censimento ne accusava altri dodici che sono CORRETTI: il footer a lg
# monta breakpoint=md e il suo asse ha tre soli valori, quindi md copre md e lg — «confronta i
# tagli, non le etichette».
# Era inerte (il pin del modo sta sulla main, l'istanza risolve al modo del proprio contesto:
# Box.maxWidth legge 444,6 e non 541,8), ma correggerlo ha scoperto che su `elenco-np` le due
# varianti NON erano equivalenti: `lg` aveva la riga col-md-8 con la BOOLEAN `list-col-md-8`
# cablata e `md` no — una property cablata su UNA variante su venti, e `b02` rendeva giusto
# montando la variante sbagliata. Costruita la riga su `elenco-np, md` (col vuota 1px con la
# width legata a price-width, visible cablato, default false: `a02` non si muove).
# Diario: `scratchpad/schermata-b04.md`.
# `b02` esce dalle RIAPERTE_VISIVO il 29/08, il giro dopo `b01`: cancello visivo ESEGUITO alle
# quattro bande (blocchi 8x8 13,36 / 9,07 / 9,21 / 8,83 %), Sigma 0 (2209 / 1757 / 1979,1875 /
# 2034), 200 altezze a 555.590,4052. CHIUSA SENZA CORREZIONI, ed e' il risultato: i suoi due
# difetti li aveva gia' chiusi il giro di `b01`, perche' erano di FAMIGLIA (la partizione
# `xs | sm-md | lg` della <picture> sulle main sm e md di concept=b, e la mezzaluna a xs sulla
# variante xs). Il gate qui e' servito a verificarlo su un SECONDO consumatore, che e' la sola
# prova che una correzione di famiglia sia arrivata: mezzaluna identica al kit su 9 colonne
# su 9, e tutte le regioni in testa al diff minimizzano a (0,0) o (0,+1).
# ⚠ Guardia di forma: le immagini variano 2/3/3/3 ed e' ATTESO — la terza e' l'onda
# (`concept-b::after`), che il kit spegne a xs (core.css:12948). E' l'eccezione gia'
# dichiarata: <picture> scambia il file, un BACKGROUND il breakpoint lo accende e lo spegne.
# Diario: `scratchpad/schermata-b02.md`.
# `b01` esce dalle RIAPERTE_VISIVO il 29/08: cancello visivo ESEGUITO alle quattro bande
# (blocchi 8x8 13,93 / 14,28 / 16,28 / 8,49 % -> 13,41 / 8,14 / 8,87 / 8,49 %), Sigma 0
# (2261 / 1809 / 1979,1875 / 2034, il kit alla cifra), 200 altezze identiche alla cifra
# dopo entrambe le correzioni. Nessuno dei due difetti era di questa schermata:
# (1) La <picture> di Concept B cambia FILE col breakpoint e la partizione e' xs | sm-md | lg;
# Figma ne portava due (xs | sm-md-lg) e a sm e md dipingeva la fotografia di lg. I due
# `content-abstract-limitless{,-sm}-02` hanno la STESSA scatola 580x470 e sono immagini
# diverse: si distinguono solo campionando il reso. Corretto sulle MAIN sm e md di
# concept=b (il set ha varianti md e lg distinte) -> 24 frame su 24, zero pixel mossi.
# (2) La mezzaluna a xs: `concept-b` porta gli STESSI due pseudo di `concept-a.mode-promo`
# (core.css:13012-13039, condivisi; l'unica differenza e' bottom 0 contro 24). Figma aveva
# un'approssimazione 375x120 piatta. Ricostruita dalla FORMULA (il d ha 1410 vertici e non
# entra in use_figma): profilo identico al kit 13 colonne su 13 con |D| <= 1, e 9 su 9 su
# ciascuna delle altre quattro pagine b.
# ⚠ Resta aperta per il giro di `b05`: quella pagina non e' della famiglia limitless — il kit
# le da' content-abstract-promo-01 (940x471) e -promo-xs-01 (767x271), e la scatola della foto
# e' 938x470 contro i 580x470 di Figma. La scatola NON si scrive dall'istanza (resize e' il
# no-op silenzioso: err=nessuno, rilettura 580), quindi chiede un carrier sulla main.
# Diario: `scratchpad/schermata-b01.md`.
# `a05` esce dalle RIAPERTE_VISIVO il 28/08: cancello visivo ESEGUITO alle quattro bande
# (blocchi 8x8 12,39 / 8,59 / 9,57 / 8,13 % -> 11,62 / 7,67 / 9,05 / 7,64 %), Sigma 0, 200
# altezze identiche alla cifra dopo ognuna delle tre correzioni.
# (1) L'asse `valore-in-evidenza` del set boxed esisteva, rendeva il blu giusto, e aveva
# ZERO consumatori su 84 istanze: il kit lo vuole solo su a05 (`.text-emphasis` sui valori
# dei box), quindi 12 istanze su 84 sono passate a True.
# (2) Contenuto dei box e nota (il `<br>` come U+2028: con uno spazio la nota starebbe su una
# riga a lg dove il kit ne fa due).
# (3) La nota era 8px piu' in basso con l'altezza del blocco esatta — due errori che si
# compensano: `Box.paddingBottom` 8 + `nota-wrap.paddingTop` 16 dove il kit da' 8 + 8, e il
# `btn-container` con 8 in meno. Corretto sulla main (varianti sm/md/lg), altezze invariate.
# A xs era gia' giusto perche' lo stesso totale era portato da un nodo diverso.
# Diario: `scratchpad/schermata-a05.md`.
# `a04` entra in CHIUSE il 28/08: era a Sigma 0 sui numeri e mancava il cancello VISIVO,
# eseguito alle quattro bande (blocchi 8x8 12,13 / 8,80 / 8,64 / 8,59 % -> 11,58 / 8,03 /
# 8,64 / 8,43 %), 200 altezze identiche alla cifra dopo ognuna delle tre correzioni.
# (1) `h2.content-heading.text-left.text-sm-center` era CENTER a xs dove il kit da' LEFT
# (le tre bande da sm erano gia' giuste).
# (2) DIFETTO DI SISTEMA: 38 nodi `onda` su 80, su nove pagine, avevano la larghezza di
# un'altra banda (da 96 a 1602 su frame 768/1334). Il componente e' corretto — il rettangolo
# 3300x100 ha vincolo CENTER e si ricentra da se' — quindi il contenuto era centrato con
# precisione sul numero sbagliato, e la FASE dell'onda usciva diversa lungo tutta la parte
# che c'era. Il sintomo visibile («la foto dell'hero sborda sul blocco dopo») NON era
# l'ordine di disegno: l'onda semplicemente non arrivava fin li'.
# (3) DIFETTO DI SISTEMA: 132 segmenti UNDERLINE inline su 92 nodi avevano
# `textDecorationOffset: AUTO`, che disegna ~0,21em sotto la baseline contro gli ~0,07em di
# Chromium — il filo usciva 2px piu' in basso. Calibrato a `1 PIXELS` (misurato sul render,
# non derivato): stesso valore per le due sole taglie in gioco, 16/24 e 18/26.
# Diario: `scratchpad/schermata-a04.md`.
# `a03` esce dalle RIAPERTE_VISIVO il 28/08: cancello visivo ESEGUITO alle quattro bande
# (blocchi 8x8 12,05 / 8,50 / 9,07 / 8,06 %), Sigma 0, 200 altezze identiche alla cifra dopo
# ognuna delle due correzioni. Due difetti, tutti e due a ZERO pixel.
# (1) Lo slack del `min-height: 46` della riga tabella: nel kit `.advantage-detail-spec` e'
# `display: block`, quindi i 5px che avanzano cadono SOTTO il testo e il flex interno parte
# sempre a `riga.y + 8`; in Figma `counterAxisAlignItems: CENTER` li spartiva (2,5 + 2,5).
# Non si corregge l'allineamento — sulle altre due righe e' giusto, perche' li' a centrare e'
# il flex interno — ma il padding: tutto lo slack come `paddingBottom` sulla sola `type=1-row`.
# (2) Il filetto era legato a `color/interaction/default/border/neutral` (#1A1C1E, ruolo di
# bordo interattivo) dove l'ancora e' `border-xs-bottom` -> #C6C6C9 (core.css:2575). E i due
# consumatori vogliono due colori: `b03` e' `mode-light` (core.css:2599) e rende #1A1C1E,
# `a03` non ha classe di modo e rende #C6C6C9 — stesso markup riga per riga. Main sul caso
# base, override sulle 8 righe di b03 col gemello `-mode-light`. Non e' esprimibile con la
# collection `Theme`: gli stati del kit sono TRE e i modi sono DUE.
# Diario: `scratchpad/schermata-a03.md`.
# `a02` esce dalle RIAPERTE_VISIVO il 28/08: cancello visivo ESEGUITO alle quattro bande
# (blocchi 8x8 3,12 / 1,84 / 2,70 / 2,44 % — la schermata piu' pulita del ciclo). Era a
# Sigma 0 sui numeri. Tre difetti, tutti a ZERO pixel di altezza.
# (1) La prima voce di `.list-check` rendeva UNA riga dove il kit ne fa due: la stringa
# portava un a capo FORZATO (solo a lg) e il frame `Content` dentro `list/item` era
# `FIXED 24` con `clipsContent`, cioe' ritagliava un TEXT da 48. Il main e' corretto
# (`Content` HUG su tutte e 17 le varianti): a divergere era un override d'istanza su
# `primaryAxisSizingMode`, che su un auto-layout verticale E' l'altezza. E siccome l'item
# era `FIXED 56` — il valore giusto — nessuna misura di altezza poteva vederlo.
# (2) Il breadcrumb a md: il kit clampa la voce di mezzo a 60 e Figma rendeva il testo
# intero sovrapposto alla voce dopo. Il morsetto stava sulla RADICE dell'item invece che
# sullo SPAN (`label-clamp`), quindi l'item usciva 60 in tutto contro i 72,78 del kit.
# Spostato sulla main: tutte e 17 le istanze md si sono corrette da se'.
# (3) E la correzione della main ha reso visibile un valore latente sbagliato su SEDICI
# frame lg, che portavano `trim=clamp` dove `-md-trim-b` sta in una BANDA CHIUSA
# (992-1199, core.css:14029) e a lg non si applica. Portati a `trim=false`, etichette
# verificate contro md su 34 schermate: zero divergenze.
# Tolti anche i quattro nodi `__backup content-main · offerta errata`, spenti, che avevano
# gia' fatto rispondere il falso a un censimento (i due TEXT dentro non rendono).
# 200 altezze identiche alla cifra (555.590,4052) dopo ognuno dei quattro interventi.
# `a01` esce dalle RIAPERTE_VISIVO il 28/08: cancello visivo ESEGUITO alle quattro bande
# (blocchi 8x8 12,02 / 9,28 / 9,00 / 8,73 %, affiancamento a scala 1 su xs e lg). Era a
# Sigma 0 sui numeri. Due difetti di CONTENUTO, tutti e due a ZERO pixel di altezza.
# (1) L'etichetta della CTA dell'hero: «Acquista online» dove il kit dice «Spedisci
# online». Non e' libera — censite le 11 concept, `Spedisci online` sta su a01, a02, a06
# e b02, `Acquista online` sulle altre sette; corretta su a01, a02 e a06 (12 bande) e
# verificata su 44 frame su 44 col valore atteso per pagina.
# (2) I tre link inline di `pills-light-description-02.html` — «Poste Delivery Web»,
# «servizi Instant», «Cerca Spedizioni» — resi come testo corrente su NOVE pagine su
# undici. Scritti come intervalli (`setRangeFills` col paint ri-legato a
# `color/interaction/default/label/enabled` + `setRangeTextDecoration`), 3 tocchi per
# banda su 40 frame. ⚠ La SECONDA occorrenza di «Poste Delivery Web» non e' un link e il
# ciclo non la tocca (`indexOf` senza continuazione).
# Il modello non andava progettato: `a03`, `gamma` e `scheda-default` lo avevano gia' —
# e le ultime due consumano un include DIVERSO (`description-01`) con le stesse frasi,
# quindi il grep sul solo `-02` ne perdeva due, entrambe schermate chiuse.
# 200 altezze identiche alla cifra (555.590,4052), `ok: true`, zero stantie e zero sbordi.
# Residuo dichiarato: `a01` e' quasi tutta prosa, e nessuna delle sedici regioni in testa
# al diff e' contenuto — l'intestazione minimizza a (0,0) con diff 6,09, il corpo a dy=+1
# con la differenza che si dimezza. E' l'antialiasing sub-pixel del kit contro quello in
# scala di grigi di Figma.
# `carte` esce dalle RIAPERTE_VISIVO il 28/08: cancello visivo ESEGUITO alle quattro
# bande (blocchi 8x8 10,76 / 8,94 / 8,42 / 6,94 %, affiancamento a scala 1 su xs e lg).
# Tre difetti trovati e corretti, tutti e tre a ZERO pixel: le tre chip «Risultati per
# pagina» rendevano `C` perche' la property `Label` era ORFANA sulle quattro varianti
# `shape=round` (le quattro `shape=default` la referenziavano); i due bottoni Scarica
# portavano `019a-plus-m` — il default del set — dove il kit dichiara
# `017a-file-download-m`; e le otto icone di «Operazioni veloci» erano equivalenti di
# libreria dichiarate, sostituite con gli asset veri della page Asset.
# `conti` esce dalle RIAPERTE_VISIVO il 28/08, il giro dopo `carte`: cancello visivo
# ESEGUITO alle quattro bande (blocchi 8x8 14,46 / 10,53 / 9,50 / 7,56 % -> 14,45 /
# 10,44 / 9,49 / 7,50 %, affiancamento a scala 1 su xs, sm, md e lg). Aveva gia' i tre
# fix di `carte` — condivide i blocchi — ma *ereditare un gate non e' eseguirlo*, ed
# eseguirlo ha trovato due difetti che nessun numero vedeva: gli importi in accredito
# neri dove il kit da' `.text-success` #006d36 (creata `utility/text/success` e legati
# 16 nodi, su `conti` E su `carte`, che era stata dichiarata chiusa il giorno prima), e
# l'etichetta «Preventivo luce e gas» senza il `<br>` autorato del kit.
# 200 altezze identiche alla cifra (555.590,4052) dopo tutti e due.
# `form-01` esce dalle RIAPERTE_VISIVO il 28/08: cancello visivo ESEGUITO alle quattro
# bande (blocchi 8x8 15,87 / 12,05 / 8,56 / 6,95 % -> 12,37 / 9,25 / 6,13 / 5,42 %). Era
# a Sigma 0 sui numeri, e il gate ha trovato tre difetti che nessun numero vedeva:
# l'icona in coda sul campo in errore (il kit ce l'ha DENTRO la label), il campo Telefono
# a `content=none` dove il kit da' `label.control-label.stable` — cioe' la label SOPRA —,
# e i due padding del wrapper della lista consigli SCAMBIATI (16/8 invece di 8/16), che
# lasciavano il blocco 8px piu' in basso col totale esatto. L'ha nominato lo scostamento:
# `dy=+8` su tre regioni, col raggio della ricerca da allargare a 14 per vederlo.
# 200 altezze identiche alla cifra.
# `vol-01` esce dalle RIAPERTE_VISIVO il 28/08: cancello visivo ESEGUITO alle quattro
# bande (blocchi 8x8 12,50 / 8,85 / 7,13 / 5,71 % -> 12,37 / 8,74 / 6,93 / 5,58 %). Un
# difetto solo, e di colore: il disco promo del carrello era `#E2E2E6` (il grigio di
# Figma) dove il kit rende `#D8D8D8` — il PNG `cart-promo@2x` e' un disco pieno senza
# artwork, cioe' il segnaposto DEL KIT. Chiuso col terzo gradino della cascata: asset
# aggiunto alla page `Asset` e sei ellissi sostituite con l'istanza. ⚠ La sesta si
# chiamava `Ellipse 6` e il censimento per nome non la vedeva: l'ha trovata il confronto
# struttura-contro-struttura fra le sei varianti del set.
# 200 altezze identiche alla cifra (555.590,4052).
# `appuntamenti-home` esce dalle RIAPERTE_VISIVO il 28/08: cancello visivo ESEGUITO alle
# quattro bande (blocchi 8x8 11,94 / 8,01 / 8,95 / 6,80 % -> 11,56 / — / — / 6,37 %). Tre
# difetti, tutti e tre a ZERO pixel di altezza. (1) Le tre icone della card ufficio: glifo
# `#5D5E61` legato a `color/text/hint` — un token di TESTO su un VECTOR, come dichiara il
# suo stesso scope — dove il kit da' `#1A1C1E` (`.icon.icon-black svg`, core.css:7886), e
# passo 28 dove il kit da' 38,5. (2) L'avatar del consulente era l'equivalente di libreria
# `Badge-80x80/Info/Consulente BG=Default` (cerchio lilla) a 56x56: il kit rende
# `ico-consulente.png` a **51x51**, cerchio giallo. Chiuso col terzo gradino della cascata
# — asset aggiunto alla page `Asset`, richiesta alla library aperta (SEGNALAZIONE §10).
# (3) Il titolo «Hai bisogno di assistenza?» stava 8px piu' in basso: il blocco era
# modellato con la ricetta di `.content-multiwrap-PATTERN` (`first-padding-top` 16 +
# `heading margin-top` 24) su un multiwrap che il pattern non ce l'ha e ha invece
# `.content-bg` (padding-top 32 + margin-bottom 8). Somma identica, distribuzione sbagliata:
# stessa classe di `form-01`. Corretto anche su `landing` e `premium`, che hanno lo stesso
# blocco — 12 nodi, tutte e tre le pagine ferme alla cifra.
# Residui dichiarati: il badge «Crescere sostenibili», grigio DELIBERATO; l'antialiasing
# sub-pixel del kit contro quello in scala di grigi di Figma; e il -0,45 per riga di card
# icona, che e' l'arrotondamento intero di `doEqualize` (Sigma 1,81).
# `bacheca-messaggio` esce dalle RIAPERTE_VISIVO il 28/08: cancello visivo ESEGUITO alle
# quattro bande (blocchi 8x8 21,33 / 17,60 / 12,37 / 9,24 % -> 20,53 / 16,96 / 11,63 /
# 8,58 %). Era gia' a Sigma 0,05 sui numeri. Un difetto solo: il `.btn-container` del DEM
# era allineato a SINISTRA su tutte e quattro le bande dove il kit lo centra
# (`btn-container-center`, bacheca-messaggio.shtml:156) — e il nome del nodo dichiarava
# gia' quella classe. Bottone da 29/49/67/122 a 144/321/439/594, il kit al pixel, altezze
# invariate. Censimento su tutti i 200 frame: zero altri `btn-container-center` non
# centrati. I residui restano e sono spiegati: l'antialiasing sub-pixel del kit contro
# quello in scala di grigi di Figma (che sul blocco legale in CORSIVO vale molto, perche'
# e' tutto diagonali), il badge «Crescere sostenibili» grigio DELIBERATO, e l'avanzamento
# sub-pixel del breadcrumb.
# `assistenza-recupero-credenziali` esce dalle RIAPERTE_VISIVO il 29/08: cancello visivo
# ESEGUITO alle quattro bande (blocchi 8x8 18,53 / 14,05 / 10,94 / 9,94 % -> 9,11 / 7,96 /
# 7,09 / 6,54 %), Sigma 0, 200 altezze identiche alla cifra dopo ognuno dei sei interventi.
# ⚠ Il suo frame lg e' largo 1200 (come altri nove): il gate va eseguito contro lo scatto del
# kit a 1200, che la corsa di default di scatta_pagine.mjs non produce.
# (1) Due coppie di errori che si compensano — nella card `wrap.paddingTop` 16 invece di 24
# contro un bottone Size=default (52) invece di .btn-xs (36) col gruppo a paddingTop 8 invece
# di 16; nella pillola il contenitore dei testi con gap 16 / pb 0 invece di 8 / 8. In entrambi
# i casi il totale tornava e la distribuzione no.
# (2) Il contenuto di default dello SLOT: due bottoni mai autorati dove il kit ne ha uno
# («Prosegui», .btn-primary.btn-xs).
# (3) L'icona: il kit carica ico-generic-placeholder (il SUO segnaposto), Figma montava
# Badge-80x80/Prodotti Type=Luce. Cascata chiusa al secondo gradino (page Asset).
# (4) L'hero a sinistra a xs: `concept-app` batte il center di #content-abstract. Censiti i
# dieci consumatori di abstract/default-12col — due `concept-app` (questa e profilo, gia'
# corretta) e sette no: la main resta CENTER, correzione per istanza.
# (5) «Poste Business» come link inline (range blu + underline a 1 PIXELS).
# Diario: `scratchpad/schermata-assistenza-recupero-credenziali.md`.
CHIUSE -= RIAPERTE_VISIVO
# 🔄 vuol dire «ci si sta lavorando adesso», non «e' stata toccata»: una schermata
# aperta ma non attiva non va marcata, altrimenti il simbolo diventa muto. `b03`
# è chiusa dal 25/08; gli esempi storici qui non devono duplicare la classifica.
# Deve anche coincidere con la tavola sul canvas, che e' rigenerata
# con questo valore — PIANO-SCHERMATE dice che in caso di divergenza ha ragione la
# tavola, quindi il modo di non divergere e' non farle dire cose diverse.
IN_CORSO = {
    # `ui-elements-form` passa da ⬜ a 🔄 il 06/09: le DIECI pillole sono composte e
    # montate in `#main` nell'ordine del kit, e la schermata scende da Sigma 30270,53
    # a **51,84**. Non e' chiusa — restano il cancello VISIVO su tutta la pagina e due
    # residui nominati: `Message` a sm (-48,02, dichiarato da giri) e `Table` (+1,0 da
    # sm, +2,51 a xs). Ma «da fare» descriveva lo stato di prima che la composizione
    # cominciasse, ed e' proprio il genere di giudizio che marcisce da solo: il
    # marcatore e' l'unica cosa che questo file tiene a mano, quindi e' l'unica che
    # nessuno strumento rigenera al posto suo.
    'ui-elements-form',
    # (vuoto: `a03` chiusa il 28/08, v. la nota sopra)
    # (`profilo` chiusa il 26/08)
    # il giro aperto e' il CICLO PER SCHERMATA sulla fascia riaperta dalla fotografia
    # live del 25/08. Chiusa `assistenza-home` (Sigma 300,87 -> 1,57, cancello visivo
    # compreso); la correzione della card `simple/default` ha mosso verso il kit anche
    # `cerca-mappa-risultati` (239,94 -> 79,94), `profilo` (140 -> 60) e `glossario`
    # (416,62 -> 320,62), che sono le prossime.
}
# ⚠ chiuse SUI NUMERI ma con cancello visivo da rivalidare. La fotografia live
# del 25/08 e' stata riletta integralmente contro il kit invariato: nessuna delle
# sette chiuse residue e' ancora in attesa del cancello a quattro bande.
# `form-privacy` esce dalle SENZA_GATE il 27/08: cancello visivo ESEGUITO alle quattro
# bande. Sigma era e resta 0, e il gate ha trovato un difetto che nessun numero poteva
# vedere: a xs i tre bottoni del `.btn-container` rendono 390 (tutta la larghezza del
# contenuto) e Figma dava 202/110/247. L'ancora e' `.btn-xs-expand` (core.css:13477,
# dentro `@media (max-width: 767px)`): `width: 100%` + `text-align: center`. In Figma
# l'ISTANZA era gia' 390: a essere HUG era il `wrap` interno, cioe' il nodo che DIPINGE.
# Corretti nove bottoni su QUATTRO schermate (form-01 3, form-02 1, form-privacy 3,
# vol-01 2) — i consumatori veri, censiti sul reso: su `carte` e `conti` gli elementi con
# quella classe misurano 0x0. Le quattro somme di parte del dump sono rimaste identiche
# alla cifra. Diario: `scratchpad/schermata-form-privacy.md`.
# `brand` esce dalle SENZA_GATE il 27/08: cancello visivo ESEGUITO alle quattro bande, e
# il numero era tornato fuori posto (+249 a sm, +47,53 a lg) per un difetto LATENTE — le
# card di «Servizi online utili» erano `FIXED 232` (la larghezza della main) dove il kit
# le vuole a un terzo della riga, e la larghezza sbagliata le mandava a capo. Portate a
# `FILL`, escono 224 · 297,33 · 364 e le ALTEZZE vengono da se' (249 · 169 · 145). Il gate
# ha poi trovato quattro difetti che nessun numero vedeva: «Scopri la nostra offerta»
# centrata da sm (il kit la da' `start`, e il gemello «Catalogo prodotti» era gia' giusto),
# le card del carosello Notizie a 232 invece di 364 a lg, i titoli delle tre `simple/icon`
# al DEFAULT della property, e 17 icone che portavano un'equivalente di libreria dove
# l'asset vero ora esiste. Diario: `scratchpad/schermata-brand.md`.
# `landing` e `premium` escono dalle SENZA_GATE il 03/09: cancello visivo ESEGUITO alle
# quattro bande. landing 25,75 / 20,32 / 17,10 / 14,74 % -> 7,96 / 6,46 / 5,96 / 4,58 %,
# premium -> 7,91 / 6,46 / 6,05 / 5,04 %, con le QUATTRO PARTI del gate identiche alla
# cifra al baseline (556.345,4052) dopo ognuna delle sei correzioni. Nessuna muoveva un
# pixel: erano tutte distribuzioni sbagliate a totale giusto — i due margini del kit
# (h2 mb 8, .panel-group mb 20) ripiegati dentro la prima voce dell'accordion, gli 8 di
# `mt-2` sul btn-container delle card reactive spostati dal fondo alla testa, il
# margin -4/+4 di `ul.list-check`, il `btn-container-left` allineato a CENTER mentre il
# NOME del nodo dichiarava `-left`, la `h2` di `main-pills` non centrata a xs. Piu' due
# difetti di LARGHEZZA che nessuna delle tre misure poteva vedere: il `footer-accordion`
# FIXED 743 sulla MAIN (la larghezza della tela di autorazione a xs, che sull'istanza da
# 414 sbordava di 341px su 19 frame su 200) e sei `Heading 2` di `campaign-slide`
# congelati a 44, due dei quali tagliavano il titolo `pop` da 42.
# `scheda-default` esce dalle SENZA_GATE il 03/09: cancello visivo ESEGUITO alle quattro
# bande, ed era l'ultima delle tre. xs 10,47 % (invariato) / sm 8,47 -> 8,41 / md 8,32 ->
# 8,29 / lg 7,62 -> 7,32, con le QUATTRO PARTI del gate identiche riga per riga al baseline
# (556.345,4052) dopo ognuna delle sette correzioni — nessuna muoveva un pixel. Quattro
# erano distribuzioni sbagliate a totale giusto (il `button-group` di `card-reactive-icon`
# a 8/8 invece di 16/0; il gap di `card-bg-stretch` che contava due volte il margin-bottom
# dell'heading; il suo `Corpo` a gap 8 e footer 52 invece di 16 e 44), due erano contenuto di
# default mai autorato (le 30 CTA comparison con icona ed etichetta «Button», le 12
# illustrazioni `Badge-80x80` dove il kit carica il PROPRIO segnaposto) e una era il float
# del logo cdp non modellato a sm. Restano accesi il marchio del footer a xs (117 contro
# 124, voce di sistema aperta dal 21/08, vale su tutte e 50 le pagine) e la
# rasterizzazione: sulle regioni piu' accese i bordi d'inchiostro coincidono entro 1-3 px.
# Il ciclo per schermata non ha piu' nessuna schermata con il gate da rivalidare.
SENZA_GATE = set()
# schermate temporaneamente fuori dalla page: la riga resta (altrimenti salta la guardia
# di classifica.py sulle 50 chiavi) ma va detto, altrimenti il numero sembra vivo
ASSENTI = {}   # `menu` e' rientrata nella page il 20/08: nessuna schermata assente

# ⚠ Le fasce NON si ri-elencano qui. `classifica.py` le deriva da
# `scratchpad/censimento-form.json` (una schermata e' «con form» se ha controlli o un
# `<form>`), e finche' questo file ne teneva una copia scritta a mano le due liste
# divergevano in silenzio: il 19/08 `landing` e `premium` comparivano SOTTO
# l'intestazione «— CON FORM —» (che viene da classifica.py) senza il marcatore `▸`
# (che veniva dalla copia locale), cioe' la tavola contraddiceva se stessa in due
# colonne adiacenti. Una lista duplicata a mano e' un secondo censimento che nessuno
# rifa'. Si legge la stessa fonte.


def _fasce():
    """(form, post-login) dalla stessa fonte di classifica.py."""
    import json as _json
    p = RADICE / 'scratchpad' / 'censimento-form.json'
    if not p.exists():
        raise SystemExit('manca scratchpad/censimento-form.json: le fasce non sono derivabili')
    d = [x for x in _json.loads(p.read_text()) if 'errore' not in x]
    f = {x['nome'] for x in d
         if x['controlli'] or x['form'] or x['nome'].startswith('form-') or x['nome'] == 'login'}
    pl = {x['nome'] for x in d if x.get('postLogin')}
    return f, pl


FORM, POST_LOGIN = _fasce()


def colonne():
    # `--grappolo` E' OBBLIGATORIO (direttiva 20/08, sostituisce `--form`): l'ordine
    # e' per grappolo di condivisione, dal mozzo. L'appartenenza alle tre fasce resta
    # STAMPATA (▸ / ●) perche' e' un'informazione, ma non ordina piu'.
    # ⚠ Il flag va passato SEMPRE: il 14/08 la tavola era stata rigenerata senza
    # `--form`, cioe' ordinata per Sigma globale, e contraddiceva la propria legenda.
    # Uno strumento con la priorita' dentro, invocato senza l'opzione che la accende,
    # non da' un ordine sbagliato: ne da' uno diverso che sembra quello giusto.
    out = subprocess.run([sys.executable, str(RADICE / 'tools/gate/classifica.py'), '--grappolo'],
                         capture_output=True, text=True, check=True).stdout
    st, no, de, si = [], [], [], []
    fasce = 0
    tagliate = False
    dacostruire = False
    dacostruito = False
    for r in out.strip().split('\n')[1:]:
        if not r.strip():
            continue
        if r.lstrip().startswith('—'):                 # intestazione di banda
            fasce += 1
            tagliate = 'tagliate' in r
            dacostruire = 'da costruire' in r
            dacostruito = dacostruito or dacostruire
            st.append('')
            no.append(r.strip().upper())
            de.append('')
            si.append('')
            continue
        if dacostruire:
            # MISURATE NEL KIT E NON ANCORA IN FIGMA. Non sono tagliate: sono entrate
            # nel ciclo e aspettano i quattro frame. Senza questo ramo finivano nella
            # banda precedente e uscivano marcate «✂ tagliata al viewport» — un'etichetta
            # falsa che nessuna guardia poteva vedere, perche' la riga c'era ed era
            # plausibile.
            campi = r.split()
            nome = campi[0]
            st.append('⬜')
            no.append(('▸ ' if nome in FORM else ('● ' if nome in POST_LOGIN else '')) + nome)
            de.append('da costruire in Figma')
            si.append('—')
            continue
        if tagliate:
            # Le schermate TAGLIATE DI PROPOSITO non hanno un delta: il confronto col kit
            # misura il DOCUMENTO, e su un frame tagliato al viewport darebbe un numero
            # enorme che non e' un difetto. La riga resta — la tavola deve avere tutte e 50
            # le schermate — e porta ✂ con la ragione al posto dei numeri.
            campi = r.split()
            nome = campi[0]
            st.append('✂')
            no.append(('▸ ' if nome in FORM else ('● ' if nome in POST_LOGIN else '')) + nome)
            de.append('tagliata al viewport')
            si.append('—')
            continue
        # con `--grappolo` classifica.py antepone il marcatore di fascia al nome:
        # lo si toglie qui e lo si riscrive sotto, perche' la fonte del marcatore
        # deve restare UNA (il censimento), non due stringhe che possono divergere
        campi = r.replace('▸ ', '').replace('● ', '').split()
        # `classifica.py` stampa pagina · somma · delta · kit, tutti senza spazi interni
        if len(campi) != 4:
            raise SystemExit(f'riga non interpretabile ({len(campi)} campi): {r!r}')
        nome, sigma, delta, _kit = campi
        st.append('✅⚠' if nome in SENZA_GATE
                  else '✅' if nome in CHIUSE
                  else '🔄' if nome in IN_CORSO else '⬜')
        pre = '▸ ' if nome in FORM else ('● ' if nome in POST_LOGIN else '')
        suf = f'  ({ASSENTI[nome]})' if nome in ASSENTI else ''
        no.append(pre + nome + suf)
        de.append(delta.replace('/', ' / ').replace('.', ','))
        si.append(sigma.replace('.', ','))
    # Le bande sono TRE fisse (da fare / chiuse / tagliate) piu' una QUARTA che
    # compare solo quando il kit misura una schermata che Figma non ha ancora:
    # allora la guardia deve accettarla, ma non diventare permissiva — «3 o 4»
    # smetterebbe di accorgersi di una banda persa. Il numero atteso si DERIVA
    # da chi ha prodotto la banda in piu'.
    attese_fasce = 3 + (1 if dacostruito else 0)
    if fasce != attese_fasce:
        raise SystemExit(f'attese {attese_fasce} bande (da fare / chiuse / tagliate'
                         + (' / da costruire' if dacostruito else '') + f'), trovate {fasce}: '
                         '`--grappolo` non ha prodotto le intestazioni')
    if not (len(st) == len(no) == len(de) == len(si)):
        raise SystemExit('colonne di lunghezza diversa')
    return st, no, de, si


if __name__ == '__main__':
    st, no, de, si = colonne()
    piu_lungo = max(de, key=len)
    print(f'# {len(st)} righe · chiuse verificate {st.count("✅")} '
          f'· gate da rivalidare {st.count("✅⚠")} · in corso {st.count("🔄")} '
          f'· da fare {st.count("⬜")} · tagliate {st.count("✂")}')
    print(f'# delta piu\' lungo: {len(piu_lungo)} caratteri — «{piu_lungo}»')
    print('# ⚠ la colonna Delta NON deve andare a capo: verificare con uno screenshot,')
    print('#   e rimettere il margine inferiore della sezione a 80.')
    for nome, col in (('stato', st), ('nome', no), ('delta', de), ('sigma', si)):
        print(f'\n=== {nome}')
        print('§'.join(col))
