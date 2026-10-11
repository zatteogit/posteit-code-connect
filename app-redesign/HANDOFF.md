# HANDOFF — Redesign dell'app Poste Italiane (stato all'11/10/2026)

Progetto di Matteo Sgambato (design lead, COM · Digital Media). Contiene le proposte grafiche per l'app P,
presentate al **Direttore della comunicazione**, che ha un'impostazione tradizionalista e vuole un'identità
Poste classica e riconoscibile. Il lavoro è partito il 24/09 e si è svolto in una sola sessione lunga, fino
all'11/10. Questo file serve a riprendere **senza** la cronaca. Le cose fini stanno nei documenti indicati.

> ⚠ Ogni voce qui sotto è una **traccia di dove guardare**, non una fotografia garantita del file: su Figma
> lavorano anche il collega Gianluca e un agente GPT. Prima di scrivere, si rilegge lo stato.

## 1. Dove sta il lavoro

| cosa | dove |
|---|---|
| **File di lavoro** | Figma «UI - APP - Benchmark Store Preview», fileKey **`S0ylugrYCEhHT8Y7YB0bu0`** |
| Bibbia dei **contenuti** (label, operazioni, UX) | Zenit · Libreria · Esperienza App `vR4xbby27RhF5ODl8iq4Pg` (nodi 2112-2274; prelogin col Pwallet 2821-6061), più Zenit · Asset App (carte ufficiali) |
| Riferimento **vetro** | iOS and iPadOS 27 (Community) `Tdwp9L63d0b8RqUldfEfRh`, node 0-3329 |
| Libreria template | `gNunbtZVM5audsL4jVQpaO`, deprecata, sola lettura |
| Regole consolidate | `riferimenti/regole/` — **CANONE.md**, **SPEC_ZENIT.md**, **STRUTTURA.md**, **RICETTA_VETRO.md** |
| Video e Motion | `video/` (sorgente v26), `riferimenti/motion/` |
| Storia | `docs/raw_*.md` (sintesi della cronaca in 4 periodi), `storia/` (brief e ricerche dei giri 3 e 4) |

### Page del file (ultimo stato noto)
- **★ Versioni scelte · set completi** `2883:30` — **è il deliverable**. Sotto, le 11 versioni.
- **★ Versioni Android · Glass / Neural Expressive** `3301:28876` — le gemelle Android, numerate 04–11 come iOS.
- **A · Glass Poste**: proposte originali del team e A1–A8.
- **B · Minimal · Quick Win**.
- **C · Partner e cobranding** `2467:15401`: Disney, TIM, Nazionale, Big Hero 6, One Piece, Peanuts.
- **D · iPhone Duo e motion** `2467:15402`: studio Duo D4 `2379:24494`, kit Apple, aree di rispetto, D1–D7.
- **E · Appendice**: Punto linea campo, Forme fluide, Prima pagina, dosi di giallo, Stitch e Minions.
- **F · Asset** `2470:14`: 3D Poste, carte Postepay e BancoPosta, asset junior/teen da usare **solo come ispirazione**, pirati, Peanuts.
- **ANIMAZIONI** `2832:50458`: flussi Motion 1C e Glass, Aurora animata.
- **Archivio · proposte superate** `2341:335` e **Archivio · BACKUP asset** `1033:2`.
- **Team · WIP** `1258:2`: materiale del team, **da non modificare**. La Home in produzione è «03.03.01 Homepage» `1468:1704`.
- **G - Antonella**: page di Gianluca.
- **H · Esperimento · Restyling poste.it** `4055:30`: è un capitolo a parte, vedi `restyling-poste-it/`.

## 2. Le 11 versioni scelte (page `2883:30`)

| # | versione | sezione | target / note |
|---|---|---|---|
| 01 | Quick Win | 2884:10350 | solo chiara (la scura esiste, in page B) |
| 02 | Minimal chiara | 2884:42018 | concept **1C**; sostituzioni del 10/10: Prelogin 3680:24794, Home 3680:18211, alternativa con sfumatura 3680:18473 |
| 03 | Minimal scura | 2885:48246 | «Antonella» di Gianluca |
| 04 | Glass chiara | 2883:31 | **modello Standard**, copia della Base Glass |
| 05 | Glass scura | 2883:32 | copia della Base Glass; vetro riportato a quello originale del team |
| 06 | Aurora | 2883:36 | fondale vivo solo in Prelogin, tinta neutra |
| 07 | Notte | 2883:35 | **Premium** (target private: saldi oltre 100k, Patrimonio e consulente in evidenza) |
| 08 | Rosa | 2883:33 | tinta rosa del vetro da rendere più convincente (aperto) |
| 09 | Giallo | 2883:34 | giallo a tutta pagina nella prelogin |
| 10 | Nazionale | 2883:37 | Premium + cobranding FIGC; filo tricolore che separa testata e contenuto |
| 11 | Peanuts | 2883:38 | **Junior** (Postepay in evidenza, persona «Alex»); **non ancora portata sulla Base Glass** |

Ogni set comprende Prelogin, Home, Operazioni, Bacheca, Patrimonio, Carte, Duo chiuso, Duo aperto, più le tavole
Duo portrait / tenda / laptop dove previste. «**Prova · Base Glass perfetta**» `3640:11681` è il **modello**: le
Glass 04–10 derivano da lei, a cui si aggiunge solo lo **strato del tema**. Struttura dei livelli (identica ovunque):
`Fondale · Status bar · Header · Contenuto · Tab bar`, con nomi `NN · Versione · Schermata`
(`riferimenti/regole/STRUTTURA.md`).

## 3. Regole in vigore (consolidate — la cronologia sta in `docs/raw_decisioni_utente.md`)

**Brand e colore**
- Giallo **#EEDC00** pieno come fondo, blu sopra. **Mai giallo su blu** nelle proposte principali («diventa
  Ikea»). Mai giallo su giallo. Niente giallo «paglierino» o pallido, nemmeno nei fotogrammi intermedi.
  Gradiente ammesso solo saturo: `#FAE700 → #EEDC00 → #E4CF0C`. Il giallo è ammesso come **accento** su
  navy o antracite.
- Testo su giallo in inchiostro `#1A1C1E`. Icone `#003575` sulle proposte Poste non tematiche; CTA, link e
  loghi in `#0047BB`. Loghi **mai ricolorati**. Titoli blu `#03338F` (Glass del team e Quick Win).
- Frecce delle CTA: prendono il colore del testo che accompagnano; nere sulle card chiare.

**Contenuti** (dettaglio in `CANONE.md` e `SPEC_ZENIT.md`)
- **Zenit è la bibbia** del contenuto non grafico: niente UX inventata.
- **Coerenza assoluta fra le versioni**: stessi copy e stessi numeri. Le uniche differenze di contenuto sono
  Junior (Peanuts) e Premium (Notte, Nazionale). La persona Standard è «Francesca Romana».
- «**Patrimonio**», mai «Situazione finanziaria». «**Privacy**» per il controllo del saldo; importi nascosti
  con i pallini (`••••,•• €`, `•••• 1234`). Codice prenotazione **MA400** ovunque.
- Niente claim o copy editoriali inventati, niente numeri d'ordine, niente francobolli, niente piastre bianche
  dietro i 3D. Gli indirizzi vanno in **UPPERCASE** (direttiva del 09/10; verificare, perché poi sono stati
  riportati a iniziali maiuscole).
- Apple Bill al posto del consulente, che resta **spento** e non va cancellato. Pwallet come in Zenit: prelogin
  sempre con le operazioni. La tab si chiama «Mappe».
- Bacheca: ricerca e filtri **flottanti** in basso, pilloline di stato, banner Pay&Dream compatto dopo il quarto
  messaggio. Carte, Bacheca e Patrimonio sono pannelli **senza navbar**.
- Nei bottoni pieni l'icona va solo se serve, niente freccia generica. WCAG AA con il minimo intervento.

**Vetro** (`RICETTA_VETRO.md`)
- Solo ciò che è **realizzabile con i parametri esposti agli sviluppatori**: SwiftUI `.glassEffect` + `.tint`,
  e su Android il blur di Haze. Senza essere troppo rigidi sulle guideline, ma dando carattere.
- Una **leggera tinta** per tema. I materiali «plasticosi» sono stati bocciati: si resta su card in vetro
  leggere. Nelle proposte grafiche il glass va «leggermente esasperato» rispetto al flat; in coda resta da
  provare un vetro un po' meno evidente, alla Apple Music.
- La **luce gialla della pillola** illumina la card (bagliore, velo radiale, bordo che prende luce). Non è una
  macchia sotto.
- Tipografia, angoli, spaziature e icone della Base Glass stanno in `docs/raw_tecnica.md` (pezzo 4) e nella ricetta.

**Duo e animazioni**
- Duo secondo le linee guida Apple (`riferimenti/hig/`). Tavole portrait, tenda e laptop **senza scocca e
  senza angoli arrotondati**, rispettando le aree di rispetto.
- Animazioni «importanti ma senza esagerare», coerenti con le transizioni Liquid Glass e Material 3. Niente
  contenuti che scorrono sotto ora e batteria.
- Sull'iPhone c'è Face ID, non l'impronta.

**Processo**
- Verifica visiva dopo ogni giro, con rigore. Matteo **vuole domande** quando qualcosa è ambiguo.
- Le cose superate si **archiviano**, non si cancellano.
- I commenti Figma si leggono e si chiudono a ogni giro; a quelli dell'assistente si risponde come
  «Claude: fatto — …».
- Mai disegnare o imitare personaggi o loghi di terzi: si usano gli asset forniti senza modificarli. Le licenze
  (Disney, Pokémon, FIGC, Peanuts, One Piece) restano da chiarire.

## 4. Cosa resta aperto (in ordine di priorità suggerito)

1. **Card prenotazione** (`3725:304` nella Home app, più le card web): riorganizzare la gerarchia. Layout
   proposto in sei blocchi:
   1. testata con stato;
   2. tassello calendario e **15:30** grande;
   3. ufficio con indirizzo e «Indicazioni»;
   4. perforazione da biglietto;
   5. codice MA400 medio e «Mostra QR»;
   6. «Aggiungi al calendario» e «Dettagli».

   Stati prossimo, oggi e passato; versioni Glass chiara e scura; prima su un clone, poi screenshot.
2. **08 Rosa**: tinta del vetro più convincente (strato rosa al 10–16% e bordo rosa chiaro, due intensità).
3. **11 Peanuts** (iOS e Android): portarla sulla Base Glass una regola per volta, senza toccare i contenuti
   Under 18.
4. **Tavole Duo tenda e laptop** delle versioni 04–10: riallinearle alla Base Glass.
5. **Demo di navigazione**: una per ognuna delle 11 versioni, solo iOS, solo transizioni di sistema. Bassa
   priorità; oggi i posti sono marcati «DA COSTRUIRE».
6. **Motion 1C v7 e v8**: aggiornarle con Prelogin e Home del 10/10, scocche comprese, con l'orario nel nome.
7. **Multidevice v26**:
   - la musica non l'ha ascoltata nessuno;
   - nell'orologio 17:55 la lancetta delle ore è più lunga di quella dei minuti;
   - l'apertura usa l'export v7 precedente all'aggiornamento;
   - l'uscita del libro a 40 s è ancora veloce;
   - manca il pacchetto After Effects aggiornato.
8. Marcare in tavola cosa è **ANIMATO** e cosa è **STATICO**; didascalie in gruppi (chiesto il 29/09, mai chiuso).
9. Pulizia di ANIMAZIONI: le copie per l'export v25 e i 40 frame di Aurora vanno spostati o cancellati.

Domande rimaste senza risposta (elenco completo in `docs/raw_aperti.md`):
- indirizzi in UPPERCASE o no;
- conferma della scelta fra sostituzione e alternativa nella 02 Minimal;
- persona «Alex» per Peanuts;
- bordo giallo forte sulla Glass chiara;
- puntini di riordino rimasti in alcune sezioni;
- tab gialle della Bacheca scura;
- il +3,2% inventato in «Andamento del portafoglio»;
- tinte doppie da fondere in un colore solo per i dev.

## 5. Video e animazioni consegnati

- **Multidevice «45 milioni di esperienze»**:
  - ultima versione **v26**: 118,5 s, 1920×1200, 60 fps, più un master 2560;
  - scena HTML con CSS 3D renderizzata con Playwright 1.56.1, montaggio ffmpeg, musica sintetizzata in numpy;
  - il sorgente è in `video/v26` (codice; gli asset pesanti non sono nel repo, vedi `video/LEGGIMI.md`);
  - l'ultimo pacchetto After Effects è della v24.
- **Flusso 1C · Minimal chiara** (Figma Motion, in ANIMAZIONI):
  - v7 navigazione `3766:30`, v7 login in loop `3767:287`;
  - v8 «Accedi in alto»: navigazione `3812:30`, login in loop `3812:2592`;
  - scocche Android `3769:30` e `3769:3607`.
- **Flusso Glass chiara** in Motion, con scocca iPhone: ricetta di porting in `riferimenti/motion/porting_flusso_glass.md`.

## 6. Trappole operative

- **Connettore Figma**: dopo una disconnessione, la sessione aperta può non ricaricare i tool `use_figma` e
  `get_screenshot`. Spegnere e riaccendere il connettore, oppure aprire una sessione nuova. Verificare **prima** di promettere.
- `use_figma` è transazionale, ha un timeout di 60 s e restituisce al massimo 20 kB. **Dopo un timeout si
  rilegge lo stato, non si riesegue**: il timeout può aver già applicato tutto.
- Sullo stesso file lavorano anche **GPT** e i colleghi: ricontrollare prima di scrivere.
- Le scocche contengono **copie** delle schermate, non istanze: vanno aggiornate a mano.
- In auto-layout, nascondere un figlio sposta il layout: usare opacity 0.
- Figma Motion: le tracce si copiano togliendo gli id dei keyframe; i figli di un GROUP non si animano.
- Il token Figma REST **non va mai scritto nei file**: si passa con `FIGMA_TOKEN` solo nell'ambiente del comando.
  Il token incollato in chat il 30/09 va **revocato**.
- Su questo progetto niente Routine e niente check-in periodici.
