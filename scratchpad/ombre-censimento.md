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
