# Schermata `myposte-index` — il giro (21/08)

Fascia **post login**, seconda schermata dopo `profilo`. Base di partenza **544.113,6788**
(200 frame, zero stantie, zero sbordi), Σ 5002 con delta −1147 / −921 / −1447 / −1487.

## 1. La scomposizione: un blocco spiega l'86 %

Dieci blocchi per banda, e l'aritmetica torna alla cifra (Σ dei delta di blocco = delta di
pagina su tutte e quattro le bande). Il quadro:

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| abstract | −16 | −24 | −30 | −8 |
| Operazioni veloci | −24 | −16 | −16 | −16 |
| Le tue attività | −45 | −35 | −19 | −43 |
| In evidenza | −13 | **+170** | −45 | −23 |
| Il tuo patrimonio | −56 | −56 | −64 | −64 |
| **Il mondo Poste** | **−1780** | **−1558** | **−1248** | **−1248** |
| Per i dipendenti | −56 | +60 | −40 | −40 |
| Potrebbe interessarti | **+823** | +456 | +53 | −7 |
| Aiutaci a migliorare | −40 | −58 | −58 | −58 |
| Profilo finanziario | +60 | +140 | +20 | +20 |

**«Il mondo Poste» da solo vale l'86 % del delta a lg**, e la causa era dichiarata: una nota
nel blocco diceva «⚠ 10 × `.dashboard-item > .panel.panel-cards.panel-cards-service...`:
nessuna famiglia Figma corrispondente. Non disegnati — la lacuna resta visibile invece di
essere coperta da una card plausibile ma sbagliata».

> **Una lacuna dichiarata è il contrario di un difetto nascosto.** Il blocco rendeva 110
> contro i 1358 del kit, e nessuno avrebbe potuto scambiarlo per un errore di valore: la
> nota diceva *cosa* mancava e *perché* non era stato coperto. È la regola del segnaposto
> applicata a un componente intero.

## 2. Costruita la famiglia `Card/service`

Misura sul DOM di tutte e dieci le card × quattro larghezze
(`scratchpad/kit-cards-service.json`, sonda `sonda-cards-service.mjs`). Fatti da non
ri-derivare:

- **`.panel-cards-service`** (`myp.css:19-58`, banda xs `:96-107`) compare **su una pagina
  sola** del kit, dieci volte;
- raggio **12** — fuori dalla scala del file (0·4·8·16·24·32);
- `panel-wrap` padding **16**, `min-height: 168` da sm (`auto` a xs);
- `panel-heading`: `h3.cards-text-heading` **20/30 peso 600** (16 a xs) + icona tonda
  **48** (32 a xs) col glifo a **28,8**;
- icona tonda: `#FFF47E` sulle gialle, `#F2F8FF` sulle bianche, **trasparente a xs**;
- `panel-footer`: padding 0, fondo trasparente, `.btn-link` alto 24 + il `margin-top: 8`
  che il `.btn` porta sempre → **32**;
- superficie: bordo **`#E2E2E6` senza ombra a xs**, **`#F3F3F3` con ombra `2 2 r8 s8` al
  5 % da sm** — cioè **esattamente la ricetta della superficie** già in uso nel file
  (`semantic/elevation/responsive/border-color` + stile `elevation/responsive`);
- box del corpo: `.box-rack.box-summary` **88** alto, padding 16, raggio **16**, `#FFF47E`,
  con `margin: 4px 0 8px`.

**Un asse solo, il tono** (`accent` | `default`): tutto il resto risponde al breakpoint
**per modo** — icona, min-height, corpo del titolo, spaziatura del corpo sono variabili di
`Responsive`. Nove token nuovi e uno stile (`component/card/service/*`).

> **L'unica cosa che avrebbe chiesto un asse è un ALLINEAMENTO, e non è legabile.** Il kit
> allinea il titolo in alto a xs (`align-items-top`) e al centro da sm. Ma a xs l'icona (32)
> domina la line box del titolo (30), quindi **l'altezza non cambia**: il costo è 1px di
> posizione del testo su una banda. Dichiarato nella descrizione invece di raddoppiare le
> varianti.

> **Il `min-height: 168` del CSS e i 294 resi sono due cose diverse, e solo la prima è del
> componente.** Le dieci card rendono 294 da sm perché `doEqualize` scrive il massimo del
> gruppo `.equalize-height` — e quel gruppo **attraversa più blocchi della pagina**, quindi
> 294 non è l'altezza naturale di nessuna delle dieci. Il componente porta 168 (per modo, 0
> a xs); il 294 sta sulle **istanze**, che è letteralmente dove il kit lo scrive.

> **`itemSpacing: 24` con celle a frazione dà le card del kit alla cifra.** `(1140−48)/3 =
> 364` a lg, `(940−48)/3 = 297,33` a md, `(720−24)/2 = 348` a sm, `390` a xs: sono i quattro
> numeri misurati. Il gutter Bootstrap si esprime come gap quando i bordi esterni non ce
> l'hanno, e qui non ce l'hanno.

> **`counterAxisSpacing` riproduce `.row-fix` senza numeri negativi.** Il kit dà alla card
> `margin-bottom` 16/24 e alla riga un `margin-bottom` **negativo identico**, che cancella
> il margine dell'ultima riga di celle. In un `WRAP` il gap fra le linee non compare dopo
> l'ultima: stesso risultato, nessun numero inventato. Riga a **1252** contro i 1276 del kit,
> che è esattamente il contributo effettivo (1276 − 24).

## 3. Il colore dei glifi — segnalazione dell'utente, confermata dal campionamento

Tutti e dieci i glifi rendevano **verde `#006D36`**. La causa è la trappola già scritta —
*uno swap si porta dietro gli override del nodo che sostituisce* — ma in una forma peggiore:
il glifo era stato **clonato da un'istanza esistente** (`dettaglio/010a-check-m`, una spunta
di successo, verde per il suo contesto) ed era finito **nella main**. Da lì lo swap lo ha
propagato a tutte e dieci.

> **Clonare un'icona per averne una remota semina il colore del contesto di partenza.** La
> geometria era giusta, la main era remota, la property funzionava, e ogni censimento sui
> legami passava: `overrides` sul glifo elencava `fillStyleId+fills`, e nient'altro lo
> diceva. Chiuso con `resetOverrides()` sulla foglia — main e dieci istanze — che riporta il
> **fill nativo della library**.

⚠ **Residuo dichiarato**: il nativo della library è **`#1A1A1A`**, il kit rende **`#000000`**
(l'SVG del kit non dichiara `fill`, quindi prende il nero di default; il `currentColor`
sarebbe `#1A1C1E`). Sono 26 livelli su un glifo di 28,8px. **Non si sovrascrive**: la
direttiva dice che le icone arrivano dalla library come istanze di main remoti, e forzare il
colore su ogni istanza è esattamente ciò che quella regola vieta.

## 4. Stato

**Blocco «Il mondo Poste» a lg: 1358, il contributo del kit alla cifra** (era 110).
`myposte-index — lg` da 2817,64 a **4065,64** (kit 4304,64): da −1487 a **−239**.

Da fare: replicare la riga sulle bande xs · sm · md, poi gli altri nove blocchi.
