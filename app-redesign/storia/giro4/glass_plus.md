# Glass+ · glass leggermente esasperato per le proposte grafiche (30/09)

Direttiva utente: «il glass, soprattutto in proposte grafiche, va LEGGERMENTE esasperato per differenziarlo dalle proposte flat».
Leggermente: si deve leggere il vetro a colpo d'occhio, non diventare un effetto speciale. Il contenuto resta leggibile (AA 4.5:1 sul testo, 3:1 su icone).

## Il principio
Il vetro si vede solo se **c'è qualcosa dietro**. Una card bianca 90% su fondo grigio uniforme è flat, qualunque blur abbia.
Quindi ogni schermata ha: (1) un **fondale vivo** (colore, luce, immagine) che passa SOTTO le superfici; (2) superfici che lo lasciano intravedere; (3) un bordo luminoso che dà lo spessore.

## Fondale (chiaro)
- Base #F4F6FB o bianco; sopra 2–4 macchie di luce ELLIPSE con LAYER_BLUR 90–140, opacità 55–80%, in blu/azzurro/lilla/tinta del tema.
- ⚠ **Il giallo NON va sfumato su bianco**: produce paglierino (vietato). Il giallo #EEDC00 si usa pieno (banda di testata, CTA, chip) oppure la sfumatura ammessa #FAE700→#EEDC00→#E4CF0C. Nelle macchie di luce niente giallo.
- Con un'immagine ufficiale inserita dall'utente come fondale: clonata invariata, `scaleMode: FILL` (ritaglio di presentazione, pixel non toccati), eventuale velatura sopra (rettangolo tinta 20–45%) per il contrasto.

## Superficie glass (chiaro)
- fill #FFFFFF **opacità 45–58%** (non 85–100%)
- effetto BACKGROUND_BLUR **radius 32–40**
- bordo 1px INSIDE con **gradiente lineare**: bianco 90% in alto a sinistra → bianco 12% in basso a destra (il «filo di luce»)
- INNER_SHADOW 0,1 blur 0 bianco 70% (luce sul bordo superiore)
- ombra esterna doppia: 0 18 40 rgba(10,30,90,.12) + 0 2 6 rgba(0,0,0,.05)
- raggio 24–28 (card), 999 (pill/chip/tab bar)
- facoltativo: velo speculare nella metà alta, gradiente bianco 22%→0%

## Superficie glass (scuro)
- fill navy #0B1A3A **opacità 42–55%**, BACKGROUND_BLUR 36
- bordo gradiente bianco 38% → 6%; INNER_SHADOW bianco 18%
- ombra 0 18 40 rgba(0,0,0,.35)

## Dove si vede
- **Tab bar flottante** in glass sopra i contenuti che scorrono (deve avere contenuto sotto, anche solo l'ultima card tagliata).
- **Header/greeting** in glass sopra il fondale o l'immagine.
- Almeno una zona per schermata dove una macchia di luce o un'immagine passa **sotto** una card.
- Le quick action rotonde: dischi glass con icona blu **#003575** (blu icone dell'utente, non #0047BB).

## Regole di progetto sempre valide
Icone blu = **#003575**, mai #0047BB (CTA e link restano #0047BB). Giallo #EEDC00 pieno con blu sopra; mai giallo su blu; niente giallo pallido (verifica: R>225, G>210, 70<B<205, R−B>40 sotto il 12% dei pixel); titoli blu dove già blu; saluto 16/24 senza punto; niente timbri; niente piastre bianche dietro al 3D; niente numerazioni ordinali; niente claim editoriali inventati; «Patrimonio», mai «Situazione finanziaria».
Personaggi e marchi di terzi: **mai disegnati né imitati**. Si usano solo gli asset ufficiali che l'utente ha inserito, **clonati invariati** (ritaglio via FILL e maschera arrotondata ammessi, nessun ritocco, nessuno scontorno).

## Brand prima di tutto (direttiva utente, 30/09)
«Prendere la modernità del glass senza snaturare il brand»: niente palette alla Revolut (lilla, viola, rosa, pesca, gradienti arcobaleno). Il fondale vivo sotto il vetro è **fatto coi colori Poste**:
- **giallo #EEDC00 pieno** come campo di marca riconoscibile (testata, fascia, blocchi pieni) — il vetro ci passa sopra ai bordi, il giallo non si sfuma su bianco;
- **blu Poste** (#0047BB, #003575, navy Premium #0A1F44) e i loro chiari azzurri (#DDE8FA, #BFD4F6) per le macchie di luce;
- neutri caldi Poste (#F4F4F2) per la base.
Tinte di tema (Junior/teen) solo come accento locale, mai come fondale dominante. Il test: coprendo loghi e testi, la schermata deve ancora dire «Poste».


## Eccezione: proposte TEMATIZZATE (direttiva utente, 30/09)
Nei temi (Big Hero 6, Minions, Stitch, One Piece, Disney, Nintendo, Nazionale, temi di forma) il colore delle icone e degli altri dettagli **è caratterizzato dal tema**, come nelle versioni originali: si conserva (o si ripristina) quello dell'originale. #003575 vale per le proposte Poste non tematizzate.
