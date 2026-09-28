# Copy delle tavole — il brief (28/09 notte)

Rilievo dell'utente, dopo due giri: **«i copy sono ancora tremendi… impegnati»**. `STILE.md` resta valido; questo
brief lo rende operativo. Chi scrive deve poter leggere ogni frase ad alta voce a un collega senza imbarazzo.

## Chi legge e che cosa vuole
Un designer di Poste che sta componendo una pagina in Figma. Vuole sapere **quale pezzo scegliere, perché, e che cosa
tocca per configurarlo**. Non gli servono il CSS, la storia, né la ricostruzione del kit. Gli serve un collega che gli
dica le cose come stanno, con frasi vere.

## I sette difetti che hanno reso i testi illeggibili (e come si correggono)

| difetto | prima | dopo |
|---|---|---|
| **Telegrafico** — frasi senza verbo, appunti | «Titolo 28/42 semibold, cresce con il breakpoint. Si controlla con has-title.» | «Il titolo è in semibold, 28/42 a xs, e cresce fino a 48/56 a lg. Si spegne con la property `has-title`.» |
| **Numeri nudi** — misure senza unità né riferimento | «8 di stacco sotto.» · «alto 36» | «8 px sotto il titolo.» · «alto 36 px» |
| **Property buttate nella frase** — nomi che sembrano parole | «adjacent aggiunge il rientro quando segue un altro bottone» | «Il valore `adjacent` dell'asse Padding aggiunge un rientro a sinistra, per quando il bottone segue un altro bottone.» |
| **Pagine col nome tecnico** | «a03, b01, gamma, ui-elements-form» | «Concept A (Tabella), Concept B (Elenco), Gamma prodotto» — mai la vetrina `ui-elements-form`, che non è una pagina del sito |
| **Frasi a effetto** | «Non si compone da solo: è il fondo della card.» | «È il fondo della card trendy: si usa solo dentro di lei.» |
| **Soggetto sbagliato o sottinteso** | «Solo con type=recommended: il tag giallo accanto alla label.» | «Il tag giallo compare accanto alla label solo con `type=recommended`.» |
| **Gergo inventato** | «riquadro», «striscia», «fascia», «pastiglia», «impilati», «banda» | «box», il nome del componente, «sezione», «pill», «in colonna», «breakpoint» |

## Le forme fisse

- **Property, assi e valori** si scrivono fra apici inversi e con il loro tipo quando non è ovvio:
  «la property `has CTA`», «l'asse `Size`», «il valore `xs`», «lo slot `Items`». Sulla tavola gli apici
  spariscono e il nome esce in **semibold** (lo fanno `guida.js` e `anatomia_testi_scrivi.js`).
- **Misure**: sempre in px con lo spazio («16 px»), il tipo di misura esplicito («padding 16 px», «8 px fra le voci»,
  «raggio 8 px»). Tipografia: «Semibold 20/28» (peso, poi corpo/interlinea), una volta per parte.
- **Breakpoint**: `xs`, `sm`, `md`, `lg` — «a xs», «da md in su». Mai «telefono», «desktop», «banda».
- **Colori** per ruolo: «blu primario», «giallo Poste», «grigio del bordo». Mai esadecimali.
- **Accenti e punteggiatura veri**: è, perché, più; apostrofo ’; virgolette « ».

## Le parti di una guida

- **intro** (2–3 frasi): che cos'è la famiglia, che cosa la distingue dalle vicine, la scelta principale da fare.
  Esempio: «Tre famiglie di bottoni, per peso. `button-solid` porta l'azione principale di un blocco, `button-default`
  le azioni secondarie senza fondo, `button-icon` i comandi che un'icona spiega da sola. In ogni famiglia si sceglie
  `Type` e `Size`; lo `State` lo decide l'interazione, non chi compone.»
- **nome della configurazione** (2–4 parole, un sostantivo): «Primario», «Primario xs», «Full width a xs».
- **testo della configurazione** (1–2 frasi): quando si usa + che cosa cambia rispetto alla vicina.
  «Stesso peso del primario, ma alto 36 px invece di 52: è la misura per card, righe di tabella e intestazioni.»
- **bande** (1 frase per breakpoint, solo ciò che cambia): «A xs il bottone con `Full Width At Xs` occupa tutta la
  riga.» · «Come sm.» è ammesso.
- **uso** — *pagine*: titoli veri, al massimo 5 più «… N pagine»; *perché*: una frase sul motivo, non sulla forma.
- **da fare / da evitare**: la regola in una frase + la conseguenza concreta nella seconda.
  «Metti un solo primario per gruppo, con un secondario o un testuale per l'alternativa.» /
  «Due primari affiancati: nessuno dei due sembra l'azione principale e l'utente esita.»
- **buone pratiche**: una riga, imperativo o constatazione.

## Le parti di un'anatomia

- **desc** (1 frase): che cosa si vede e a quale breakpoint. «La card base, mostrata a sm.»
- **titolo della parte** (1–2 parole, sostantivo, italiano o termine del mestiere): Container, Titolo, Tag, Slot Items,
  Icona, Helper text. Le property non visibili: «Famiglia (proprietà)».
- **testo della parte** (1–2 frasi, ≤ 25 parole): che cos'è, la misura che conta, come si controlla.
  «Superficie bianca con bordo grigio e raggio 8 px; da sm ha un'ombra leggera. Padding 16 px a xs, 24 px da sm.»
  Le misure di padding, gap e raggio sono **disegnate** sulla tavola: nel testo si ripetono solo se aiutano a capire.

## Controllo prima di consegnare (su ogni testo)
1. Si legge ad alta voce? Ha un verbo?
2. Ogni numero ha l'unità e dice che cosa misura?
3. Ogni nome del sistema è fra apici e introdotto dal suo tipo?
4. Nessuna pagina è citata col suo slug?
5. Nessuna parola inventata, nessuna frase a effetto?
