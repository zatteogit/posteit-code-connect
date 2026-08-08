# Le ombre, censite per firma (08/08)

Nato da un rilievo dell'utente — *«ancora problemi sulle ombre: il pannello di destra
(accedi più velocemente) ha un'ombra più vistosa»*. La verifica sul pannello indicato dice
che **lì combacia**; il censimento fatto per cercarne la causa ha però trovato due
divergenze vere altrove. Le prove stanno in `gate-banner/` (`login-kit-lg.png`,
`login-figma-lg.png`, `confronto-ombre.png`).

## Il pannello indicato: `login`, tutte e quattro le bande — combacia

| banda | kit | Figma |
|---|---|---|
| xs | `box-shadow: none` | ombra trasparente (no-op dello stile responsive) ✅ |
| sm · md · lg | `rgba(0,0,0,.05) 2px 2px 8px 8px` | `DROP_SHADOW 2,2 b8 s8 #1A1C1E 5%` |

Render a scala 1 (1200×1285 su entrambi i lati, stessa dimensione, quindi confrontabili
pixel a pixel). Profili campionati su **tre spigoli e tre lati** del pannello QR: combaciano
**entro 1-2 livelli su 255**. Il sottoalbero di `login — lg` porta **esattamente 3 ombre**,
una per pannello, **nessuna sovrapposizione**.

> **L'ombra del kit è larga davvero, e questo è il fatto che disorienta.** `spread: 8`
> produce una fascia piena a **243** per ~10px *prima* che cominci la sfocatura
> (`255 × 0,95 = 242,25`). Zoomata è vistosa da entrambe le parti. Un'ombra che sembra
> troppo forte non è per forza sbagliata: qui il confronto col kit è l'unica cosa che
> decide, e dice che è giusta.

> **Errore di metodo mio, da non ripetere.** I primi campioni li ho presi a `y` **assoluta**
> sulle due immagini, e il pannello Figma stava qualche pixel più in basso: stavo
> confrontando righe diverse e ne ho tratto due conclusioni opposte in due minuti. I profili
> vanno presi **relativi allo spigolo del pannello**, trovato scandendo il colore del bordo.

## Il censimento di tutto il file, per firma

| n | portatore | firma |
|---:|---|---|
| **599** | stile `elevation/responsive` | `2,2 b8 s8 rgba(26,28,30,.05)` |
| **225** | stile `elevation/responsive` | `0,0 b0 s0 rgba(255,255,255,0)` — il no-op di xs |
| **199** | stile **`elevation/raised`** | `2,2 b8 s8 rgba(26,28,30,.05)` |
| 59 | **letterale** | `0,0 b8 s8 rgba(26,28,30,.05)` |
| 16 | **letterale** | `0,0 b0 s0 rgba(26,28,30,.05)` |
| 11 | **letterale** | `2,2 b8 s8 rgba(0,0,0,.05)` |
| 8 + 2 | **letterale** | `0,5 b15` e `0,3 b9` al 50% — `Modal › dialog` |
| 6 | **letterale** | `0,1 b6 rgba(0,0,0,.10)` |
| 5 | **letterale** | `0,0 b8 s8` trasparente |
| 1 | **letterale** | `0,6 b24 rgba(0,23,74,.12)` — `hero/intro` |

### Le due divergenze da chiudere

1. **`elevation/raised` è il gemello non responsive di `elevation/responsive`** — stessi
   identici valori, ma **una banda su quattro sbagliata**: dove è usato l'ombra c'è anche a
   **xs**, dove il kit dice `none`. **199 nodi**: 57 su Containment, 134 sulle pagine
   d'esempio, più Feedback e Section. *Due stili con gli stessi valori non sono ridondanti
   se uno dei due ha un asse che l'altro non ha.*
2. **Il colore è `#1A1C1E` al 5% dove il kit usa il nero puro al 5%.** Al 5% la differenza
   è impercettibile — ed è proprio per questo che va corretta nel **token** e non guardata:
   nessun cancello visivo la troverà mai, e resterà finché qualcuno non la misura.

### Da guardare, minore

Fra le ombre letterali ci sono due nodi che sembrano **avanzi di un esperimento**:
«B — ombra scritta a mano r8 s8 5%» e «C — r8 s8 5% con showShadowBehindNode false».
Vanno trovati e rimossi (la ricerca per nome su `Pagine di esempio` non li ha presi: stanno
altrove, probabilmente su Containment).

> **`showShadowBehindNode` è la differenza di modello fra CSS e Figma sulle ombre**, e il
> nome di quel nodo dice che qualcuno c'era già arrivato: in CSS un `box-shadow` esterno è
> **ritagliato via sotto il border-box**, in Figma il default è dipingerla anche dietro il
> livello. Su un pannello opaco non si vede; va tenuto presente dove la superficie non è
> opaca.

---

# La causa, trovata: `clipsContent` cambia l'ombra del nodo (08/08)

Il rilievo dell'utente era **giusto e io avevo misurato la cosa sbagliata**: il confronto da
fare non era Figma-contro-kit sul pannello destro, ma **i due pannelli fra loro**. Sul bordo
destro, nella stessa immagine Figma:

| | ombra piena | poi |
|---|---|---|
| pannello **sinistro** | **1 px** | sfuma subito a bianco |
| pannello **destro** | 5 px | rampa regolare |
| **kit**, entrambi | **5 px** | rampa regolare |

Non era il destro a essere troppo forte: era **il sinistro a essere spento**.

## Le due pillole sono identiche in tutto tranne una proprietà

Confrontate campo per campo: stesso stile (`elevation/responsive`), stessi valori risolti
(`2,2 b8 s8`, 5%), stessi `fills`, `strokes`, `strokeAlign`, `strokesIncludedInLayout`,
raggio, `opacity`, `blendMode`, e **lo stesso `showShadowBehindNode: false`**. L'unica
differenza: **`clipsContent`** — `false` a sinistra, `true` a destra.

**Esperimento controllato**: messo `clipsContent: true` sul pannello sinistro, il profilo è
diventato **identico al kit** (`243 243 243 243 243 244 244 245 246 247 248 250…`). Rimesso
`false`, torna spento. Una variabile sola cambiata, due volte, effetto riproducibile.

> **In Figma un frame che non ritaglia rende la propria ombra come se lo `spread` fosse 0.**
> Non è documentato in nessuna delle trappole che avevamo raccolte, e **non dipende da
> `showShadowBehindNode`**: provato a metterlo a `true` sullo stile, il render è risultato
> **identico al byte**. Ipotesi smentita dalla misura, non dal ragionamento.

## La tensione col kit, dichiarata

Il kit dà `.main-pills { overflow: visible }` (misurato su tutte le pillole di `login`),
quindi *in principio* il frame non dovrebbe ritagliare. Ma con `clipsContent: false` l'ombra
è sbagliata. **Vince la fedeltà di resa**, con la guardia che rende la scelta innocua:
si attiva il ritaglio **solo dove nessun discendente sborda davvero**, così ritagliare non
nasconde niente. Sul pannello sinistro i discendenti sbordanti sono **zero** — la ragione per
cui la sessione precedente aveva tolto il ritaglio (geometria stantia, figli a 556 in una
scatola da 530) **non esiste più**, perché quella geometria è stata riconciliata.

## Fatto su `login`

`main-pills (accesso)` e `main-pills mode-light (PosteID)` a **sm · md · lg** (a xs non c'è
ombra, e `main-pills (QR)` ritagliava già). Guardia attiva: nessun nodo saltato per
sbordamento.

**Scarto sulle fasce d'ombra contro il kit: 48.439 → 3.322, cioè −93%.**

## La classe, quantificata

Nodi con ombra **con spread** che **non ritagliano** — cioè che rendono l'ombra indebolita:

| page | ritagliano | **non ritagliano** |
|---|---:|---:|
| Pagine di esempio | 700 | **88** |
| Containment | 38 | **20** |
| Section | 14 | 0 |

Gli 88 delle pagine d'esempio sono in gran parte `.building-blocks/card/details-content`; i
20 di Containment sono `img-wrap`. Vanno chiusi con la stessa guardia, a lotti.

> **Un censimento sulle ombre fatto sui valori non trova questa classe.** Tutti e 108 i nodi
> hanno lo stile giusto e i valori giusti: la differenza è in una proprietà del **frame**,
> non dell'effetto. È lo stesso schema del `clipsContent` che tagliava le ombre altrui —
> ma qui il frame indebolisce **la propria**.

---

# La classe chiusa, e il colore che NON andava cambiato (08/08)

## Chiusa la classe `clipsContent`

Stessa guardia del pannello di `login`: si attiva il ritaglio **solo dove nessun discendente
sborda davvero**, così ritagliare non nasconde niente.

| page | non ritagliavano | **ora** | protetti dalla guardia |
|---|---:|---:|---|
| Pagine di esempio | 88 | **12** | `wrap` con un'`image` che sborda |
| Containment | 20 | **3** | idem |
| Section · Feedback | 0 | 0 | — |

**68 nodi corretti**, 15 lasciati stare con la ragione scritta. Il calo è più grande dei
nodi toccati a mano: correggere i **main** su Containment ha propagato alle istanze sulle
pagine, che è esattamente il tier giusto.

Su `login` la misura di chiusura: scarto contro il kit sulle fasce d'ombra **48.439 → 3.322,
cioè −93%**, e i profili dei due pannelli ora combaciano col kit lungo tutta la rampa.

## Il colore: nero puro, per decisione — con il residuo dichiarato

Richiesta: allineare il colore al kit, che dichiara `box-shadow: rgba(0,0,0,.05)`. Fatto,
misurato, e **rimesso in discussione perché la resa peggiorava di un livello**. Messa la
misura davanti all'utente, la decisione è stata **«conta il kit»**: il valore è ora
**nero puro**, e il residuo di 1 livello è un costo accettato e scritto.

| | banda piena resa |
|---|---|
| kit (dichiara nero al 5%) | **243** |
| Figma con `#1A1C1E` al 5% | **243** ✅ |
| Figma con **nero puro** al 5% | **242** ❌ |

L'aritmetica lo spiega: `255 × 0,95 = 242,25`, mentre `242,25 + 26 × 0,05 = 243,55 → 243`.
Col nero puro lo scarto sulle fasce d'ombra passa da **3.322 a 9.465**.

> **Il valore dichiarato e il valore reso possono divergere, e il token deve modellare quello
> RESO.** È la stessa regola già scritta per i rem («si modella il valore usato, non la
> conversione»), qui su un colore: i due rasterizzatori compongono il 5% in modo diverso, e
> il kit rende 243. `rgba(26,28,30,.05)` non era un errore di trascrizione del nero — era
> (per caso o per scelta) il valore che riproduce la resa.

Il ragionamento che mi aveva convinto a cambiarlo era buono e sbagliato: `color/transparent/dark/2`
**è** nero puro, quindi `dark/1` sembrava l'incoerenza fra fratelli. Lo è nei valori, non
nella resa. La ragione sta ora nella **descrizione del token**, così la prossima persona che
nota l'incoerenza non rifà il giro.

### La decisione, e il residuo che resta

**`color/transparent/dark/1` = `rgba(0,0,0,.05)`.** Il criterio è la **dichiarazione del
kit**, non il pixel del rasterizzatore. Conseguenza misurata e accettata: la banda piena
rende **242 in Figma contro 243 nel kit** — un livello su 255, su una fascia larga ~10px.
Lo scarto sulle fasce d'ombra di `login` è **9.465** invece di 3.322; entrambi contro i
**48.439** di partenza, cioè il grosso del difetto era il ritaglio, non il colore.

> **Il residuo è chiuso perché è nominato, non perché è piccolo.** La causa sta nella
> descrizione del token: `255 × 0,95 = 242,25`, e i due rasterizzatori arrotondano il 5% in
> modo diverso. Chi lo rimisurerà troverà 242 contro 243 con la ragione già scritta, e non
> riaprirà il giro.

> **Che la resa e la dichiarazione divergano non rende la scelta arbitraria: la rende una
> scelta.** Qui il valore «giusto al pixel» e quello «giusto per contratto» sono due valori
> diversi, e nessuna misura può decidere fra loro — è una questione di quale delle due cose
> il design system deve rappresentare. Il compito della misura era rendere visibile il
> costo, non prendere la decisione.
