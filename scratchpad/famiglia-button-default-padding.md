# `button-default`: il kit ha TRE padding orizzontali, Figma ne applica UNO (03/09)

Trovato aprendo la voce di sistema che il cancello visivo di `scheda-default` aveva
lasciato in coda — «69 bottoni su 9 pagine col contenuto di default dello slot». Quella
voce era **falsa** (v. §1), e ri-misurandola è saltato fuori questo, che è un difetto
vero e più largo.

**Stato: MISURATO, non eseguito.** La correzione tocca 165 istanze su 13 pagine, quasi
tutte chiuse a Σ 0, ed è un giro di famiglia: qui c'è la misura, il perimetro e la
ragione per cui il carrier esiste già a metà.

---

## 1. La voce che l'ha aperto era falsa, e il predicato lo dichiarava

Il diario di `scheda-default` chiudeva con: *«69 bottoni su 9 pagine portano a lg il
contenuto di default dello slot mai autorato — la firma è `Label Text === "Button"` e
`Has Icon === true` insieme»*.

Ri-censito con `figma.skipInvisibleInstanceChildren = false`, i nodi con
`Label Text === 'Button'` sono **160 sulla sola parte 0** del taglio — ma
`absoluteRenderBounds` è `null` su **159 su 160**: sono i secondi bottoni dello slot
`Bottoni`, spenti **per contratto**, cioè il default che il consumatore ha correttamente
scartato. Filtrando su ciò che RENDE, la popolazione è **4 nodi su 3 pagine**:

| | banda | etichetta resa | etichetta del kit |
|---|---|---|---|
| `a03` | sm | «Button» | **«Acquista con operatore»** |
| `b01` | xs · sm | «Button» | **«Scopri di più»** |
| `b03` | sm | «Button» | **«Acquista con operatore»** |

Corretti in una passata (widths 84 → 197 · 122 · 122 · 197), **200 altezze identiche alla
cifra su tutte e quattro le parti**: le tre pagine sono chiuse a Σ 0 e restano tali,
perché a sm i due bottoni erano già inline in una colonna larga abbastanza e a xs erano
già impilati.

> **Un predicato che non filtra su ciò che RENDE conta il materiale morto insieme a quello
> vivo — e qui il rapporto è 40 a 1.** La regola è scritta nel diario da settimane; la voce
> che ne è nata l'ha ignorata, e il numero (69) era abbastanza plausibile da non far
> sospettare nulla. *Una voce di backlog con un numero dentro va ri-censita prima di
> eseguirla*: sesta volta, e stavolta il numero era gonfio di quaranta volte.

⚠ **La firma giusta per questa classe non è `Label Text === "Button"`**: è quella
congiunzione **più** `absoluteRenderBounds !== null`. Senza il secondo termine il
censimento descrive lo slot, non la pagina.

---

## 2. Il kit: tre padding, e a sceglierli non è solo la classe

Le regole, in `core.css`:

| selettore | riga | padding |
|---|---:|---|
| `.btn-xs.btn-default:not(.btn-cta)` | 9967 | `2px **0**` |
| `.btn + .btn-xs.btn-default:not(.btn-cta)` | 9974 | `2px **4px**` |
| `.btn-responsive.btn-default` (bande xs e sm) | 13494 · 13705 | `2px **8px**`, raggio 10 |
| `.btn-default` base (md·lg, e `.btn-responsive` da md) | — | `2px **24px**` |

La seconda è una regola sul **fratello adiacente**, e la trappola è già scritta qui
(05/08): *«un confronto fra due fratelli non isola niente in un kit che ha regole sui
fratelli»*. Un grep sul markup la approssima e basta — il fratello adiacente nel DOM non è
il tag precedente nel file. Quindi si misura il **reso**: `tools/gate/sonda_btn_default.mjs`,
50 pagine × 4 larghezze, **502 `.btn-default` resi**, base in
`scratchpad/btn-default-padding.json`.

Tolti i `.btn-link` (242, che sono `building-block-link` e hanno la loro ancora):

| caso | padX | h | resi | pagine |
|---|---:|---:|---:|---:|
| `.btn-xs.btn-default` **da solo** | **0** | 36 · 30 | **164** | 9 |
| `.btn-xs.btn-default` **dopo un `.btn`** | **4** | 36 · 30 | **64** | 6 |
| `.btn-responsive.btn-default` a **xs·sm** | **8** | 36 | **10** | 5 |
| `.btn-responsive.btn-default` da **md** | 24 | 52 | 10 | 5 |
| `.btn-default` base (form) | 24 | 52 | 12 | 3 |

---

## 3. Figma: il carrier esiste già, e si chiama `Margin`

`button-default` (`9175:60198`, page Action, 32 varianti) ha gli assi
`Size · Margin · State · Icon Position · Full Width At Xs`. Il padding orizzontale è la
**somma di due wrap annidati**, e leggerne uno solo dà un numero sbagliato:

| variante | catena | padX |
|---|---|---:|
| `Size=default, Margin=default` | wrap 16 + wrap 8 | **24** ✓ |
| `Size=xs, Margin=default` | wrap 0 + wrap 4 | **4** |
| `Size=xs, Margin=none` | wrap 0 + wrap 0 | **0** |

Cioè **due dei tre casi del kit hanno già la loro variante**, e la scelta è per istanza.
Manca solo il terzo: **`.btn-responsive` a xs·sm chiede 8, e nessuna variante lo porta.**

> **Prima di progettare un carrier, guarda se l'asse c'è già con un altro nome.** `Margin`
> non suona come un asse di padding, e per mezz'ora ho cercato dove aggiungere una taglia:
> il valore `none` esisteva, portava esattamente lo `0` del caso maggioritario, e a
> mancare non era il modello ma **chi lo usa**.

---

## 4. La ripartizione è INVERTITA, ed è il difetto vero

Istanze **rese** di `button-default` sulle 200 bande: **183** — 165 a `Size=xs` e 18 a
`Size=default`. Le 18 a `Size=default` combaciano col kit al centesimo (174 contro 173,97;
259 contro 258,94). Le 165 a `Size=xs`:

| | padX | Figma | kit |
|---|---:|---:|---:|
| `Margin=default` | 4 | **133** | 64 |
| `Margin=none` | 0 | **32** | 164 |

Per pagina e banda (kit `solo/dopo/responsive` contro Figma `none/default`):

| pagina | kit | Figma | verso |
|---|---|---|---|
| `home` | **17/0/0** | 0/10 | ogni bottone è **8 troppo largo** |
| `brand` | 11/2/0 | 0/9 | idem |
| `cerca-risultati` | 3/2/0 | 0/5 | tre su cinque |
| `serv-online-spedizioni` | — | 0/4 | da verificare |
| `bpol/conti` · `bpol/carte` | 3/2 · 2/1 | 4/0 · 2/0 | **verso opposto**: qualcuno è 8 troppo stretto |
| `gamma` | 0/5/1 | 0/5 | i cinque sono giusti, il sesto è il responsive |
| `landing` · `premium` | — | 0/4 `none` | etichetta `Button label`: contenuto, non padding |

> **Un padding sbagliato qui non muove nessuna altezza: cambia solo la LARGHEZZA, e si vede
> solo se il testo va a capo.** È la classe «difetto di sola larghezza», invisibile alle 200
> altezze e alle fasce, e quasi invisibile al diff a blocchi su un bottone corto. Per questo
> sopravvive su schermate chiuse a Σ 0 — e per questo va corretta con il join, non a occhio.

---

## 5. Che cosa serve per eseguirla

1. **Il join per nodo**, che il join per etichetta non chiude da solo: su
   `cerca-risultati` cinque bottoni hanno la stessa etichetta e il kit ne dà tre `solo` e
   due `dopo` — la disambiguazione è **posizionale** (l'i-esima occorrenza nell'ordine del
   documento), non testuale.
2. **La mappa delle famiglie**: i conteggi non tornano (kit 17 contro Figma 10 su `home`)
   perché una parte dei `.btn-xs.btn-default` del kit in Figma è modellata da
   `building-block-link` o da `button-text-*`. Su `index`, `menu` e `posteid` Figma ha
   **zero** `button-default` dove il kit ne ha 1-2.
3. **La decisione sul terzo caso** (`.btn-responsive`, padX 8, 10 nodi su 5 pagine — `gamma`,
   `menu`, `a03`, `b01`, `b03`, solo xs e sm). Un valore nuovo sull'asse `Margin` è la forma
   che costa meno; l'override del padding sull'istanza sarebbe il letterale nascosto che
   questo file scarta.

**Perimetro dell'esecuzione**: 13 pagine, di cui `home`, `brand`, `cerca-risultati`,
`gamma`, `conti`, `carte`, `landing`, `premium`, `a03`, `b01`, `b03`, `index`,
`serv-online-spedizioni` — **tutte chiuse**. La verifica è che le 200 altezze non si
muovano (un padding orizzontale non impagina) **e** che le larghezze rese combacino col kit
bottone per bottone.
