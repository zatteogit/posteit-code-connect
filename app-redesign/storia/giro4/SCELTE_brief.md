# Versioni scelte dall'utente · set completi (07/10)
Richiesta utente: «queste, più la versione rosa e iridescente appena fatte, sono le versioni scelte. Assicuriamoci che siano previste tutte le schermate fatte bene di queste versioni.»

## Le 8 versioni scelte e il set di 8 schermate per ciascuna
Set: 1 Prelogin giallona · 2 Home · 3 Operazioni · 4 Bacheca · 5 Patrimonio · 6 Carte Postepay · 7 Duo chiuso · 8 Duo aperto.
Pagina di raccolta: «★ Versioni scelte · set completi» (la crea l'agente di setup; inserita subito dopo «00 · Matrice delle proposte»). Una SECTION per versione, fila a y 0, gap 80, margini interni 80; nella sezione le 8 schermate in quest'ordine, affiancate (gap 80, y allineate in alto), con etichetta sopra ciascuna nello stile delle sezioni A (clona un'etichetta di A6 `2875:22666`).

| # | Sezione | Esistenti (si CLONANO nella pagina, l'originale resta) | Da costruire |
|---|---|---|---|
| S1 | Glass del team · chiara | Prelogin `2544:842`, Home `2132:9455`, Operazioni `2110:4367`, Bacheca chiara `2652:17256`, Duo chiuso `2382:39323`, Duo aperto `2479:42829` | Patrimonio, Carte Postepay |
| S2 | Glass scura · nome giallo | tutte da A7 `2875:38709`: `2875:42607`, `2875:38710`, `2875:42299`, `2875:42434`, `2875:41184`, `2875:41429`, `2875:43350`, `2875:47007` | — |
| S3 | Glass · Rosa iridescente | tutte da A6: `2875:40134`, `2875:42696`, `2875:39563`, `2875:39669`, `2875:39833`, `2875:40009`, `2875:43973`, `2875:44814` | — |
| S4 | Glass · Giallo iridescente | tutte da A8: `2875:41094`, `2875:42987`, `2875:38094`, `2875:38200`, `2875:39230`, `2875:39422`, `2875:41625`, `2875:41872` | — |
| S5 | Notte · premium | Prelogin `2544:1233`, Home `2451:15091`, Duo chiuso `2637:8501`, Duo aperto `2637:8865` | Operazioni, Bacheca, Patrimonio, Carte |
| S6 | Aurora | Prelogin `2568:1407`, Home `2451:15301`, Duo chiuso `2642:8572`, Duo aperto `2642:8934` | Operazioni, Bacheca, Patrimonio, Carte |
| S7 | Nazionale · Premium × Azzurri | Prelogin `2591:539`, Home `2403:26303`, Duo chiuso `2643:9176`, Duo aperto `2643:9587` | Operazioni, Bacheca, Patrimonio, Carte |
| S8 | Peanuts (Teen) | Prelogin `2613:856`, Home `2542:548` | Operazioni, Bacheca, Patrimonio, Carte, Duo chiuso, Duo aperto |

Per le schermate mancanti l'agente di setup lascia nella posizione giusta un frame segnaposto 402×874 grigio chiaro con il testo «DA COSTRUIRE · <schermata>», nominato «<versione> · <schermata> · DA COSTRUIRE»; il builder lo SOSTITUISCE (stessa x, y; l'altezza segue il contenuto).

## Come costruire le mancanti («fatte bene», come le altre)
Contenuti CLONATI, mai inventati:
- Operazioni: Glass Operazioni `2110:4367` (chiara) / `2652:17150` (scura): Cerca fra le operazioni, Vieni in Ufficio Postale, Ricarica, Invia denaro.
- Bacheca: Glass Bacheca chiara `2652:17256` / scura `2110:4505` (tessere messaggi).
- Patrimonio: Minimal `2119:4529`; Carte Postepay: Minimal `2119:4718` (asset carta invariati).
- Riferimento di qualità già eseguito: A7 `2875:38709` (scura) e A6 `2875:22666` / A8 `2875:37802` (chiare): guardali e fai uguale.
Stile della versione, preso dalla sua Home (fondale, vetro, tinte, colore icone del tema, saluto, tab bar con pillola «Selection kit Apple iOS 27» nel colore della versione): ogni schermata deve sembrare la stessa app della sua Home. Vetro nativo Apple (`../glass_nativo.md`, modo Light/Dark del kit). Tab bar con pillola sulla voce giusta (Operazioni su Operazioni; Bacheca senza tab bar come nel team).
Regole: `../regole.md` (regole di progetto; i riferimenti alla page «AI» sono superati). In breve: «Patrimonio» mai «Situazione finanziaria»; icone #003575 sui non-temi, colore del tema sui temi; CTA/link #0047BB (o del tema); mai giallo su blu, mai giallo su giallo; giallo pallido < 12%; AA; niente testi tagliati, niente tessere a metà sul bordo salvo peek dichiarato con frecce; status bar bianca sui fondi scuri; niente claim inventati; per Peanuts: asset solo dell'utente (F7 `2539:30`), invariati, nota «asset generati dall'utente · da sostituire con asset ufficiali in caso di licenza»; Nazionale: loghi ufficiali già nel file, invariati.
Duo (solo Peanuts): come D7 `2631:8291` (es. `2631:8292`/`2631:8561`): barra verticale Liquid Glass del kit, pillola dentro il vetro, fondali continui sulla piega, aperto = «Il mondo Poste» a sinistra + Home a destra.
Verifica: screenshot a scala 1 di ogni schermata costruita, guardato accanto alla Home della versione; giallo pallido; contrasti critici.
Vincoli: non modificare gli originali (si clonano), librerie, component set iPhone Duo/18 Pro, sezione spec Apple, matrice, showreel. Lavora SOLO nella tua sezione. Limite MCP: aspetta 2–5 min e RILEGGI lo stato prima di riprovare; lotti grandi. Niente REST col token; mai URL firmati; niente repo git; non rispondere ai commenti Figma.
Report: id dei frame costruiti, cosa hai preso da dove, misure, dubbi.

## AGGIORNAMENTO (07/10, utente): + Quick Win e Minimal chiaro; + animazione di navigazione in scocca per OGNI versione
| # | Sezione | Esistenti (si clonano) | Da costruire |
|---|---|---|---|
| S9 | Quick Win | Prelogin `2537:22852`, Home `2131:9928`, Duo chiuso `2479:36505`, Duo aperto `2479:39442` | Operazioni, Bacheca, Patrimonio, Carte (nello stile Quick Win: barra piatta del team, tessere con ombra, icone #003575; contenuti da Minimal `2104:4397`, `2104:4631`, `2119:4529`, `2119:4718`) |
| S10 | Minimal chiaro · **Android** | Prelogin `2541:3224`, Home `2132:8536`, Operazioni `2104:4397`, Bacheca `2104:4631`, Patrimonio `2119:4529`, Carte `2119:4718`, Duo chiuso `2284:14318`, Duo aperto `2479:42634` | — (ma nella demo le schermate vanno in un telefono Android: status bar Android, barra gesti Android) |

### 9° elemento di ogni sezione: «Demo · navigazione in scocca»
Per ogni versione una demo animata (timeline Figma con `applyManualKeyframeTrack`, come le demo di D3 `2469:23431`, es. `2153:9137` «Home Glass chiaro» e `2220:12501` «Tour completo»: guardale e usa lo stesso metodo) dentro la scocca:
- iPhone: istanza del component set «iPhone 18 Pro» `2265:25999` (non modificarlo), come nelle demo D3.
- **Minimal (S10): telefono Android generico** costruito con forme (corpo nero arrotondato raggio ~44, cornice sottile uniforme, fotocamera a foro centrata in alto, tasti laterali a destra). Nessun marchio, nessun logo, nessuna imitazione di un modello specifico. Status bar Android (ora a sinistra «9:41», a destra icone rete/wifi/batteria con percentuale), barra gesti Android in basso; le status bar iOS delle schermate vanno sostituite in questa demo.
- Percorso (circa 12–16 s, in loop): Prelogin → tocco «Accedi» → Home (scroll lento fino a metà) → tab Operazioni (la pillola scorre) → Bacheca (dalla campanella/icona Bacheca) → indietro → Patrimonio («Vedi dettaglio») → Carte Postepay → ritorno alla Home. Transizioni da app vera: push laterale 0,35 s ease-out per le pagine, dissolvenza+scala leggera per la prelogin→home, scroll con easing. Un indicatore di tocco discreto (cerchio bianco 40% che pulsa) dove l'utente tocca.
- Le schermate usate nella demo sono CLONI dei frame della sezione (non gli originali di altre page).
- Nome: «<versione> · Demo navigazione in scocca». Nella sezione, dopo il Duo aperto.

## AGGIORNAMENTO 2 (07/10): page creata + S11 Minimal sfumata + riferimento animazioni del team
Page `2883:30` «★ Versioni scelte · set completi». Sezioni e id dei frame (DC = segnaposto da sostituire, stessa x/y; se l'altezza supera quella del segnaposto ridimensiona la sezione: margini 80, e ricompatta la fila delle sezioni a y 0 gap 80 SOLO se la tua sezione cambia larghezza):
- S1 `2883:31` Glass team chiara: DC Patrimonio `2884:599`, DC Carte `2884:604`, DC demo `2884:43563`
- S2 `2883:32` Glass scura: DC demo `2884:43568`
- S3 `2883:33` Rosa iri: DC demo `2884:43573`
- S4 `2883:34` Giallo iri: DC demo `2884:43578`
- S5 `2883:35` Notte: DC Operazioni `2884:6520`, Bacheca `2884:6525`, Patrimonio `2884:6530`, Carte `2884:6535`, demo `2884:43583`
- S6 `2883:36` Aurora: DC `2884:7559`, `2884:7564`, `2884:7569`, `2884:7574`, demo `2884:43588`
- S7 `2883:37` Nazionale: DC `2884:8697`, `2884:8702`, `2884:8707`, `2884:8712`, demo `2884:43593`
- S8 `2883:38` Peanuts: DC `2884:9802`, `2884:9807`, `2884:9812`, `2884:9817`, Duo chiuso `2884:9822`, Duo aperto `2884:9827`, demo `2884:43598` (Prelogin clone `2884:9569`, Home clone `2884:9643`)
- S9 `2884:10350` Quick Win: DC `2884:10815`, `2884:10820`, `2884:10825`, `2884:10830`, demo `2884:11688`
- S10 `2884:42018` Minimal chiaro (Android): DC demo `2884:43440`
- **S11 (nuova) Minimal sfumata (Android)**: la crea il builder B4 in coda alla fila. Fonte: page «ANIMAZIONI» `2832:50458`, frame «ANIMA Minimal SF» `2832:50459` (Home con giallo che sfuma nel bianco, «Ciao, Antonella» grande, tessere con barretta gialla). Set completo da costruire nello stile sfumato, contenuti dalla Minimal chiara (S10).

**Riferimento per le demo in scocca**: la page «ANIMAZIONI» `2832:50458` contiene le animazioni del team: «ANIMA Minimal SF» `2832:50459`, «Minimal UN» `2832:50696`, «Minimal DARK» `2832:50935`, «GLASS Light» `2832:51183`, «Qw» `2832:51460` (653×1334, schermo dentro iPhone 17 Pro). Studiale (struttura, eventuali tracce keyframe/interazioni) prima di fare le demo: la nostra demo deve essere coerente con quel linguaggio. Per Minimal (S10, S11) la scocca è Android generica.
