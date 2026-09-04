# Verifica dopo il lavoro di un'altra AI (02/09)

Base in repo: **555 590,4052** (167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197).
File vivo alla riapertura: **557 408,4052 su 204 frame**. Il delta non era uno: erano **tre
cose diverse**, e due erano regressioni contro il kit.

| | che cosa | Σ contro il kit |
|---|---|---|
| 1 | **46 schermate su 50 accorciate a xs** di −58 (31, footer pubblico) o −48 (15, footer ridotto) | +2482 |
| 2 | **`home` +16 a sm · md · lg** | +48 |
| 3 | **secondo gruppo `menu`** (204 frame invece di 200) | — non è un difetto |

Σ|Δ| contro il kit, al netto di `menu` (che è tagliata di proposito): **14,81 → 2529,39**.
Dopo il giro: **tornata a 14,81**, cioè al valore di prima, con le quattro parti identiche
alla cifra al netto esatto del secondo `menu` (736 + 1194 + 1024 + 1334 = 4288).

## 1. Il footer a xs: `HUG` su una colonna che contiene uno strato ASSOLUTO

La partizione dei due gruppi è **perfetta e la fa il footer**: footer 483 → −58,
footer 217 → −48, footer 161 (`banner`, `login`) e 874 (`milano-cortina`) → **fermi**.

Misurato dal DOM a 414: il footer del kit è **541** (pubblico: 380 + 161) e **265**
(ridotto: 104 + 161). **Le main Figma sono giuste** — `area=pubblica, breakpoint=xs`
misura 541 e `privata…/xs` 265, il kit al pixel. A divergere erano le **istanze**.

> **`HUG` su un contenitore il cui contenuto è `layoutPositioning: 'ABSOLUTE'` non conta
> quel contenuto, e il numero che ne esce è plausibile.** In `col-md-2` la `social-bar` è
> **assoluta** (sulla main *e* sull'istanza): con `FIXED 90` la main riserva lo spazio, con
> `HUG` l'istanza conta solo il marchio (16) più il padding (16) e dichiara **32**. Il kit
> dà 74 + 16. Stessa forma sul footer ridotto: `main-content` 24 invece di 72.

> **La firma che distingue questa classe dalla geometria stantia è
> `absoluteRenderBounds`**: il nodo dichiarava `absoluteBoundingBox` **32** e rendeva
> **74,16**. Una scatola stantia si scioglie perturbando; questa no — la perturbazione
> dell'`itemSpacing` non ha mosso un pixel, e la rilettura in chiamata pulita ha confermato
> il 32. Non era un ricalcolo mancato: era `HUG` che stava calcolando la cosa giusta su una
> popolazione di figli sbagliata.

> **E il round-trip lo dimostra in due righe**: `layoutSizingVertical = 'FIXED'` → h **90**
> (Figma ripristina il valore della main), `= 'HUG'` → h **32**. Due numeri, due modelli.

**Fatto**: `col-md-2` · `col-md-10` · `main-content` riportati al `layoutSizingVertical`
della loro main, passata idempotente in tre giri (81 + 33 + 0 scritture, zero falliti).
Guardia: si salta dove il numero di figli diverge dalla main — che è come `banner` e
`login` dichiarano la loro prima riga rimossa, e infatti restano gli unici due footer con
delta ≠ 0.

> **Gli override su `col-md-10` erano INERTI** (`HUG` contro `FIXED`, stessa altezza 242) e
> sono stati corretti lo stesso: *un override che ripete la main non ha ragione di esistere,
> e finché esiste la classe può ricomparire* — è esattamente per quella via che i
> `col-md-2` sono arrivati a mordere.

## 2. `home`: due difetti dentro un blocco, e a xs si annullano

Le `y` di tutti e nove i blocchi di `home` combaciano col kit a ogni banda: il +16 era
tutto nell'ultimo, il carosello **Notizie**. Dentro, due difetti di segno opposto —
titolo **−8**, riga del carosello **+24** — che a **xs si annullano** e alle altre tre
bande danno +16. È la firma già scritta in questo repo, vista dentro un blocco solo.

Fatti del kit da non ri-derivare (`home`, `main > .content.slick-h-scroll:last-of-type`):
`.content-heading` ha `margin: 24/0/8/0` e a **lg è 42** (il `pop`, 28/42) contro 36 alle
altre; lo `.slick-slider` porta `margin-bottom: 32` **dentro** la sua `.row.row-space`
(riga = slider + 32); `.slick-dots` sta a **16 dal fondo di quella riga** a ogni banda, e
sborda sotto — il modello Figma (`ABSOLUTE`, vincolo `MAX`, `y = row.height − 16`) è quello
giusto e non è stato toccato. `content-wrap` = **605 · 565 · 659 · 587**, blocco = **645 ·
605 · 699 · 627** (margine 40 costante).

> **Il numero non si copia, si deriva.** Il `paddingTop` della riga carosello è
> `8 + row-space/margin-top`, cioè `8 + (16·16·24·24)` = **24 · 24 · 32 · 32**: gli 8 sono
> il `margin-bottom` del titolo, che nel kit sta in una `.row` diversa e quindi **si somma**
> invece di collassare. Il `paddingBottom` va a **0** da sm, perché il `margin-bottom: 32`
> dello slider è già dentro la pista. A xs (24 / 39) era **già corretto** e non è stato
> toccato.

> ⚠ **La prima scrittura ha centrato sm e mancato md e lg di −8**, perché avevo dedotto la
> rampa da due bande. Il rimedio non è stato aggiustare il numero perché il totale tornasse:
> è stato misurare il kit a 1024 e 1334 — e lì è saltato fuori che a lg il titolo è 42 e che
> la rampa è quella di `row-space/margin-top`, cioè un token che il file ha già.

Esito: **645 · 605 · 699 · 627**, il kit alla cifra su tutte e quattro.

## 3. Il secondo `menu` non è un duplicato

204 frame invece di 200, con quattro `menu · Menu (drilldown aperto) — <banda>` in più. Non
sono copie: sono **due stati distinti del drilldown**, e i due gruppi lo dichiarano —
`✅ menu · root / Il mondo Poste` e `✅ menu · detail / Operazioni — kit`. È materiale nuovo
e legittimo (il censimento degli stati nascosti del 26/08 aveva nominato il livello 2 come
non modellato).

⚠ **Ma i quattro frame nuovi portano lo stesso nome dei vecchi**, e il nome del frame è la
chiave del ciclo per schermata. Conseguenze, tutte bloccanti per la base:
`unisci_altezze.py` si rifiuta sui duplicati; `ATTESI = 200` in `dump_altezze.js` è ora
falso; e `classifica.py` vedrebbe due righe `menu` indistinguibili. Serve uno **slug
distinto** per la schermata nuova — decisione del ciclo, non di chi misura, quindi la base
in repo **non è stata rigenerata** e resta quella di prima.
