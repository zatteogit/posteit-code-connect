# Prelogin — ridisegno (07/10)
Utente: «il layout delle prelogin è troppo uguale fra le varie versioni, e ha degli allineamenti poco convincenti. Mantieni però il ruolo di "copertina gialla" e occhio che sulle dark va spenta».

## Problemi dell'attuale (tutte identiche)
Blocco giallo in alto con: logo centrato + 4 icone allineate a destra (due assi diversi), «Ciao / Nome / Non sei tu?» a sinistra a 12 px, «Accedi» a tutta larghezza; sotto «Senza accedere puoi» schiacciato a sinistra accanto a una griglia 2×2 (etichetta orfana su una colonna stretta), card Novità, «Non hai un account? Registrati». Stessa impaginazione su 11 versioni.

## Regole di impaginazione (valgono per tutte)
- Griglia 8 pt, margini laterali uguali a quelli della Home della versione (16 o 20). UN SOLO asse sinistro per tutti i blocchi di testo e le card (verifica: elenca le x dei bordi sinistri dei blocchi principali → al massimo 2 valori: margine e centro, se la composizione è centrata).
- Logo e utility sulla STESSA riga, centrati verticalmente fra loro; le utility (Mappa, Bacheca, Cerca, Assistenza) come nella Home della versione (capsula Liquid Glass con icone, o riga di icone con etichette se la versione le ha) — se il logo è a sinistra la capsula è a destra; se la composizione è centrata, centra tutto.
- Titoli di sezione SOPRA il loro contenuto, a tutta larghezza (mai un'etichetta in colonna accanto a una griglia).
- Spaziature ritmiche: 8/12/16/24/32/48; stessi gutter fra le tessere (12). Target ≥44. «Registrati» centrato con 24 sopra l'home indicator.
- Contenuti fissi, non inventati: logo Poste Italiane (o il lockup della versione già nel file: «poste premium», loghi Nazionale…), le 4 utility, «Ciao, <nome della versione>», «Non sei tu?», «Accedi», «Senza accedere puoi» + i 4 servizi (Tracciare una spedizione, Cercare un ufficio postale, Prenotare un appuntamento, Pagare un bollettino), la card Novità che la versione ha già, «Non hai un account? Registrati», eventuale «Messaggio pubblicitario con finalità promozionale». Loghi mai ricolorati: su fondo scuro usa una versione ufficiale in negativo SOLO se esiste già nel file/librerie, altrimenti metti il logo su una piccola piastra gialla o chiara.
- Regole `../regole.md`: CTA #0047BB (sulle dark vedi sotto), icone #003575 sui non-temi, mai giallo su blu Poste, mai giallo su giallo, giallo pallido < 12%, AA.

## La copertina gialla
Il ruolo resta: la prelogin è la «copertina» gialla dell'app (prima cosa che si vede, riconoscibilità Poste). Ma la FORMA cambia da versione a versione. **Sulle versioni scure la copertina è SPENTA**: niente blocco giallo acceso; la copertina diventa scura (il fondale della versione) e il giallo resta come luce residua/accento (alone caldo, nome giallo, dettagli, CTA gialla con testo #1A1C1E o #003575 — sul fondo scuro navy/antracite l'utente ha autorizzato il giallo come accento, vedi riferimenti team in «recuperare» `2871:9019`).

## Un archetipo diverso per ciascuna (non ripetere lo stesso)
| | versione | section / prelogin attuale | copertina | impaginazione |
|---|---|---|---|---|
| S1 | Glass del team chiara | `2883:31` / `2884:30` | gialla, come **card flottante** a raggio 32 con 12 di margine sul fondo #F2F2F4 | dentro la card: riga logo+capsula, saluto 2 righe (Ciao, regular / nome bold 28), Non sei tu?, Accedi; fuori: «Senza accedere puoi» + riga orizzontale di 4 tessere glass quadrate (carosello con peek dichiarato o 4 in fila se ci stanno), poi Novità |
| S2 | Glass scura · nome giallo | `2883:32` / `2884:1096` | **spenta**: antracite con alone giallo caldo dall'alto | **tipografica**: logo a sinistra, saluto enorme (34–40) su due righe con il NOME GIALLO, CTA gialla; servizi come lista di 4 righe vetro con icona gialla e chevron |
| S3 | Rosa iridescente | `2883:33` / `2884:2807` | **nastro**: il giallo è una grande banda diagonale morbida che attraversa il fondale iridescente rosa-lilla | contenuto su vetro chiaro; saluto e CTA dentro un pannello vetro; servizi 2×2 a tutta larghezza |
| S4 | Giallo iridescente | `2883:34` / `2884:4488` | **totale**: tutta la schermata è la copertina gialla iridescente | composizione **centrata** (logo, saluto, CTA centrati); servizi come 4 bottoni tondi di vetro in fila con etichetta sotto; Novità in vetro tinto. FALLO PER ULTIMO: un altro agente sta ritoccando il fondale di S4; rileggi lo stato e riusa il suo fondale. |
| S5 | Notte · premium | `2883:35` / `2884:6211` | **spenta**: navy con linee topografiche dorate | **premium centrata**: lockup «poste premium» centrato (già nel file), saluto centrato col nome giallo, CTA gialla a pillola; servizi 2×2 vetro navy con icone gialle |
| S6 | Aurora | `2883:36` / `2884:7252` | **spenta**: aurora a tutto schermo (riprendi il fondale della Home S6 se già aggiornato, altrimenti dal riferimento `2874:16133`; un altro agente sta aggiornando le schermate S6: rileggi prima di copiare) | **immersiva**: in alto solo logo+capsula, aurora libera al centro, in basso (zona pollice) saluto col nome giallo, Accedi giallo, servizi in un carosello orizzontale di chip vetro |
| S7 | Nazionale · Premium × Azzurri | `2883:37` / `2884:8287` | gialla con **fascia azzurra** (azzurro Nazionale) o tricolore sottile sul bordo inferiore; se la Home è scura → spenta | lockup Poste + Nazionale come nella Home; saluto + CTA; servizi 2×2; Novità |
| S9 | Quick Win | `2884:10350` / `2884:10351` | gialla **compatta** a bordi dritti (evoluzione dell'app attuale) | servizi come **lista** a 4 righe con icona, testo e chevron; Novità a card piatta con ombra |
| S10 | Minimal chiaro | `2884:42018` / `2884:42019` | **banda tipografica**: giallo pieno solo nel terzo superiore, con il saluto grande a sinistra appoggiato al bordo inferiore della banda | sotto, bianco: Accedi, servizi come 4 tessere minimal in riga a scorrimento o 2×2 a filo, molto aria |

(S8 Peanuts e S11 Minimal sfumata si fanno dopo, quando gli altri agenti hanno finito: non toccarle.)

## Come
Ricostruisci la prelogin di ogni versione al posto di quella attuale (stessa x, y; 402×874) — puoi partire dal clone attuale e reimpaginarlo, o ricostruire riusando i suoi nodi (icone, logo, card Novità). Auto-layout dove possibile. La versione precedente non serve conservarla qui (gli originali stanno nelle page A–F).
Verifica: screenshot a scala 1 di tutte e affiancale in un'unica immagine (contact sheet) per controllare che: siano chiaramente DIVERSE fra loro, ognuna coerente con la sua Home, allineamenti puliti (x dei bordi sinistri al massimo 2 valori), copertina gialla presente sulle chiare e spenta sulle scure, giallo pallido < 12%. Report: id, archetipo realizzato, misure di griglia, dubbi.
Vincoli: altri agenti lavorano sulla stessa page (schermate Home/sottopagine, demo animate): tocca SOLO i frame Prelogin elencati. Limite MCP: dopo errore/timeout aspetta 2–5 min e RILEGGI lo stato. Niente REST col token, mai URL firmati nel testo, niente git, non rispondere ai commenti.
