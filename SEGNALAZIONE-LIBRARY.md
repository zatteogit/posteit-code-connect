# Segnalazioni a chi possiede la library esterna

Buchi di copertura della library **UI Library - Illustrazioni, icone, brand**
(`wh4cIS4loTocyflgpCl1ce`) trovati lavorando su **UI Library - Poste.it**
(`h5vaYJomRGgEPKXR1LsfYu`).

Questo file esiste perché la regola non negoziabile del progetto è che **icone e
illustrazioni si prendono sempre dalla library esterna, mai importate o ridisegnate
nel file di libreria**. Quando il kit rende qualcosa che la library non ha, la
risposta non è disegnarlo: è **un segnaposto che si dichiara tale** più questa
segnalazione. Un glifo plausibile ma non autorizzato nasconde la lacuna; un
segnaposto la tiene visibile finché non viene colmata.

**Come si legge una voce.** Ogni voce dice cosa manca, con quale prova, dove il kit
lo usa, e cosa succede in `h5vaYJomRGgEPKXR1LsfYu` nel frattempo. Quando la library
pubblica l'asset, la chiusura è sempre la stessa: `swapComponent` dal segnaposto al
main remoto — mai un incolla.

> **La forma della prova conta.** «Non l'ho trovato» non è «non c'è»:
> `search_design_system` sulle due library di icone non aveva restituito né Facebook
> né LinkedIn, ma alla query «facebook» rispondeva `079a-thumb-up-m`, cioè non
> discriminava, e il suo silenzio non provava niente. Le voci qui sotto poggiano su
> **enumerazioni complete** dei componenti di tutte le pagine, non su ricerche.

---

## 1. I cinque marchi social — aperta (08/08)

**Che cosa manca.** I cinque marchi che il footer del kit rende in tutte le pagine:

| sprite del kit | marchio | dove |
|---|---|---|
| `503a-facebook-c`  | Facebook  | `includes-da/footer/footer-content-main.html`, `footer-content-info.html`, `footer-content-info-milano-cortina.html` |
| `504a-Instagram-c` | Instagram | idem |
| `505a-twitter-c`   | X (ex Twitter) — nello sprite il tracciato è già il logo X, non l'uccellino | idem |
| `506a-youtube-c`   | YouTube   | idem |
| `507a-linkedin-c`  | LinkedIn  | idem |

**La prova che non ci sono.** Enumerazione completa di `wh4cIS4loTocyflgpCl1ce`:
**3.713 componenti su tutte e 17 le pagine**, non una ricerca.

- La serie numerata `dettaglio/` **ha** `501a-puntoposte-c` e `502a-sportello-c` e
  **si ferma lì**: `503a`, `504a`, `505a`, `506a`, `507a` non esistono. È la firma
  più forte, perché la library possiede *la serie* e non quei cinque membri.
- La pagina **`👽 Loghi`** (95 componenti: Poste Italiane, Postepay, Spid, circuiti
  Visa/Mastercard, app…) non contiene nessun marchio social.
- Le altre pagine con icone — `🔹 Icone App` (768), `🚧 WIP - Icone Web` (149),
  `🧩 Assets` (640) — non hanno nulla che corrisponda, con nessuna delle grafie
  (`facebook`, `instagram`, `twitter`, `linkedin`, `youtube`, `social`).

**Che cosa c'è ora nel file di libreria.** `.atoms/social-icons` (`2993:2104`), sei
varianti sull'asse `social-media`. `mail` porta il glifo vero
(`dettaglio/083a-mail-m`, remoto). Le altre cinque portano
**`dettaglio/000a-placeholder-c`** — remoto anch'esso — con il nodo chiamato
`facebook (SEGNAPOSTO — asset assente in library)` e così per gli altri quattro.
Il contorno è invariato: cerchio 32 raggio 32 su
`color/interaction/default/background/enabled`, glifo 24×24 centrato con il fill
legato a `color/interaction/default/icon/inverted`.

**Effetto visibile.** Il piede di **tutte e 50 le pagine d'esempio** mostra cinque
cerchi blu con il glifo segnaposto. È voluto: è la lacuna che si dichiara.

**Chiusura.** Quando la library pubblica i cinque marchi, `swapComponent` sulle
cinque varianti verso i main remoti e rinomina dei nodi. I tracciati che stavano nel
file prima dell'08/08 sono salvati in
[`scratchpad/social-glifi-rimossi.md`](scratchpad/social-glifi-rimossi.md) e servono
**solo** a verificare che il marchio nuovo renda la stessa figura — non a rimettere
le mani sul disegno.

> Da non ripetere: quei cinque VECTOR **non erano resi male**. Il cancello visivo
> dell'08/08 li aveva accusati anche di questo (LinkedIn come un riquadro «UI»,
> Facebook come un glifo che non è la «f»), leggendo PNG di pagina ridotti; a scala
> piena rendevano la f, la X, l'in, la fotocamera e il play, con i tracciati
> corrispondenti allo sprite del kit. **La violazione era di sola provenienza**, e
> vale da sola.

---

## 2. `business-account.svg` — aperta (dalle sessioni precedenti)

`login.shtml` rende un `<img>` one-off **fuori dallo sprite**
(`business-account.svg`) che la library non ha. Stessa risposta: segnaposto
dichiarato `dettaglio/000a-placeholder-c` nel file di libreria, e questa
segnalazione. Da riverificare contro l'enumerazione completa fatta l'08/08 prima di
chiuderla — la prova originale era una ricerca, non un'enumerazione.

---

## 3. Badge «Crescere sostenibili» — aperta (08/08)

Il piede di ogni pagina porta il badge «Crescere sostenibili», assente dalla
library. Nel file di libreria è già nella forma corretta: un frame chiamato
`sostenibili (SEGNAPOSTO — asset assente in library)`. Il cancello visivo lo aveva
elencato come difetto **perché guarda il PNG e non il nome del nodo**: non lo è, ed
è il precedente su cui è modellata la voce 1.
