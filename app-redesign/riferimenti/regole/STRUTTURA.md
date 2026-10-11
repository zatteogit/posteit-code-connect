# Struttura dei livelli — uguale in tutte le versioni (decisione utente 08/10 sera)
> «Assicuriamoci che siano coerenti anche i livelli e la struttura, che altrimenti impazziamo.»
Decisioni: **albero canonico + auto-layout**, **livelli nascosti cancellati** (prima si salva l'elenco),
**nomi in italiano**, vale per telefono, **Duo** (chiuso/aperto/portrait) e poi per la **page Android**.
La resa visiva NON deve cambiare: render REST prima/dopo e confronto (differenza ammessa solo antialias).

## Regole generali
- Nessun livello con nome automatico (`Group 52`, `Rectangle 55`, `Frame 427318930`, `image 58`, `Vector`…) ai primi
  quattro livelli dell'albero; gruppi (GROUP) sostituiti da FRAME con auto-layout dove contengono layout.
- Nomi in italiano, senza note («da 2919:…», «costruita nello stile…») nei livelli interni: le note vivono solo nel nome
  del frame-schermata o nella didascalia della tavola. Componenti/istanze di libreria mantengono il loro nome.
- Livelli nascosti: **cancellati**. Prima di cancellare, scrivere l'elenco (id, nome, tipo) in
  `rollout/<set>/cancellati.json`. Eccezione: varianti di stato volute e dichiarate (nessuna al momento).
- Decorazioni di sfondo (fondali, campi colore, nastri, luci, pattern) tutte dentro **un** frame `Fondale`
  (posizionamento ABSOLUTE, bloccato), primo figlio della schermata.
- Elementi sovrapposti al contenuto (tab bar, barra flottante della Bacheca, home indicator) ABSOLUTE ancorati in fondo.

## Albero canonico della schermata (telefono)
```
<NN · Versione · Schermata>            FRAME 402, auto-layout VERTICALE, clip
├ Fondale                              ABSOLUTE, bloccato (tutte le decorazioni)
├ Status bar                           istanza/kit della versione (iOS o Android)
├ Header                               FRAME auto-layout orizzontale (logo/avatar · capsula azioni)
├ Contenuto                            FRAME auto-layout VERTICALE, padding laterale 16 (o della versione), gap della versione
│  └ un FRAME per modulo, coi nomi qui sotto
├ Tab bar                              ABSOLUTE in fondo (dove esiste)
└ Home indicator                       ABSOLUTE (dove esiste)
```
Ogni modulo: `<Nome modulo>` FRAME auto-layout verticale = `Titolo sezione` (testo, + eventuali `Azioni` a destra in una
riga orizzontale) + corpo (`Carosello`, `Griglia`, `Lista`, `Card · <nome>`).

### Nomi dei moduli per schermata
- **Prelogin riconosciuto**: Header · Saluto (`Ciao`, `Nome`, `Non sei tu?`) · `Accedi` · `Operazioni` · `Il tuo Pwallet`
  (`Il tuo cashback`, `A portata di mano`, `Carte di pagamento`, `Documenti personali`, `Carte fedeltà`).
- **Benvenuto**: Header · `Benvenuto` · `Accedi` · `Operazioni` · `Il tuo Pwallet`.
- **Home**: Header · `Saluto` · `Operazioni` · `Il tuo consulente` · `Le tue attività` · `Patrimonio` · `Il mondo Poste` ·
  `Potrebbe interessarti` (+ `Disclaimer`) · Tab bar.
- **Operazioni**: Header (`Titolo`, `Personalizza`) · `Ricerca` · una sezione per gruppo Zenit (`Le tue operazioni
  salvate`, `Ricarica`, `Vieni in Ufficio Postale`, `Invia denaro`, `Paga`, `Spedisci e traccia`, `Gestisci operazioni
  ricorrenti`) · Tab bar.
- **Bacheca**: Header (`Titolo`, `Seleziona`, azioni) · `Tab` · `Lista messaggi` (`Messaggio · <categoria> · <tipo>` ×17,
  `Banner · Pay&Dream` dopo il 4°) · `Barra flottante` (`Filtra`, `Ricerca`).
- **Patrimonio**: Header · `Totale` · `Grafico` · `Liquidità` · `Risparmio` · `Andamento del portafoglio` · Tab bar.
- **Carte Postepay**: Header · `Carta` · `Operazioni` · `Ultimi movimenti` · Tab bar.
- Card: `Card · <titolo breve>` (es. `Card · Prenotazione`, `Card · Il tuo consulente`, `Card · Pay&Dream`).
- Tessere/elementi ripetuti: `Tessera · <etichetta>` (Operazioni, Il mondo Poste, Carte fedeltà).

## Duo
Stesso albero, con due colonne dove serve: `Pannello sinistro` e `Pannello destro` (auto-layout verticale ciascuno),
`Rail` per la navigazione laterale; i moduli dentro hanno gli stessi nomi della Home.

## Verifica
- Prima/dopo via REST a scala 1, confronto pixel (tollerare ≤1 % di pixel diversi per antialias); se differisce, si
  corregge la struttura, non si accetta lo scarto.
- Censimento finale per set: nessun nome automatico ai primi 4 livelli, zero livelli nascosti, moduli coi nomi canonici.
