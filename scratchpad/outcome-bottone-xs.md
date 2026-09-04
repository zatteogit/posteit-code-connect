# `outcome`: la voce 2 dei residui descriveva un difetto che non c'è più — e uno vero accanto

**Chiusa il 04/09.** Ri-censita, la voce 2 di `RESIDUI.md` non descrive il file su due punti
su tre; il terzo è vero ma innocuo. Il difetto che invece c'era è **un altro**, ed è venuto
fuori misurando: a xs il bottone è largo **390** dove il kit lo tiene a **172,36 centrato**.

---

## 1. Che cosa diceva la voce, e che cosa dice la misura

| la voce (03/09) | la misura (04/09) |
|---|---|
| «`T:Description` è 390 × 144 **a x = −27** dentro una **variante da 336**» | la variante xs è **390** e il `Description` è **390 a x = 0** |
| «390 è giusto, a essere **stretta è la variante**» | le larghezze combaciano **alle quattro bande**: 390 · 356 · 478,22 · 589,33 contro 390 · 356 · 478,22 · 589,33 del kit |
| «l'altezza (48 contro 144) dice che è anche **contenuto diverso**» | vero, ma **solo sulla main**: le **4 istanze vive** hanno il testo del kit e l'altezza 48 |

Kit misurato su `form-esito-01` a 414 · 768 · 1024 · 1334 (`#content-outcome p`):
`390×48` · `356×72` · `478,22×48` · `589,33×48`. Le quattro istanze Figma: **le stesse
larghezze e le stesse altezze**, col testo «Ora puoi accedere con il tuo account di Poste e
operare online lorem ipsum dolor sit amet meavis.» — cioè il contenuto del kit, già autorato.

> **Il segnaposto latino sta sulla MAIN, e lì è legittimo.** `Description` porta «Quisque ut
> massa sapien…», che è ~3× il testo reale: le varianti risultano alte 144/144/96/96 dove le
> istanze rendono 48/72/48/48. Non è un difetto di resa — nessuna pagina lo mostra — ma va
> saputo, perché **chi legge la main parte da un'altezza che nessun consumatore avrà mai**.

---

## 2. Il difetto vero: il bottone a xs, e l'incoerenza fra varianti sorelle

Il kit dà al `.btn.btn-primary` del blocco outcome **172,36 × 52 costante alle quattro
bande**, centrato dal `.btn-container-center`:

| | kit `x` | Figma prima | Figma dopo |
|---|---:|---:|---:|
| xs | **120,81** | **12** (w 390) | **120,5** (w 173) |
| sm | 297,81 | 297,5 | 297,5 |
| md | 425,81 | 425 | 425 |
| lg | 580,81 | 580,5 | 580,5 |

**La causa non era la property**: `Full Width At Xs` era `false` su tutte e quattro, com'è
giusto (il kit non ha `btn-xs-expand` su quel bottone). Era il **sizing**: nella main
`outcome breakpoint=xs` i due `button-solid` erano `layoutSizingHorizontal: 'FILL'` mentre
nelle tre varianti sorelle sono `'HUG'`.

> **L'incoerenza fra varianti sorelle dentro un set ha nominato il difetto senza il kit — e
> il kit ha detto che ha ragione la maggioranza.** Tre `HUG` contro un `FILL`, e il kit dà
> 172,36 costante: la variante isolata era quella sbagliata. Il genitore `Button Group` è già
> `HORIZONTAL` + `CENTER`, quindi con `HUG` il bottone si centra da sé, come nelle sorelle —
> nessun numero da scrivere.

> ⚠ **Corretta la main, l'istanza NON ha seguito: portava un override.** Il campo diceva
> `FILL` sull'istanza e `HUG` sulla main, e questo è ciò che distingue un **override** da una
> geometria stantia (dove il campo è già giusto e solo la scatola è vecchia): nessun ricalcolo
> lo scioglie, va riscritto. È la regola *«verifica instance contro main, non main contro
> codice»*, e qui il consumatore è **uno solo** — quindi la firma «tutti sovrascrivono, la
> main è sbagliata» non poteva aiutare: a dirlo sono state le tre sorelle.

**Cancello**: parte 0 a **167 650,6424** prima e dopo, `form-esito-01 xs` **802** invariata,
zero stantie e zero sbordi. Un bottone che si stringe dentro un contenitore centrato non muove
nessuna altezza — la classe «difetto di sola larghezza», per la seconda volta in questo giro.

---

## 3. Quello che era già a posto, e vale scriverlo

- **Il secondo bottone dello slot è spento su tutte e quattro le bande**, e il kit ne ha
  davvero uno solo (`form-esito-01`, `.btn-container.btn-container-center` con un
  `<a class="btn btn-primary">Torna alla home</a>`). È il contenuto di default correttamente
  scartato dal consumatore — non la firma «default mai autorato» che si trova altrove.
- **Le etichette sono quelle del kit** su tutte e quattro: «Account creato con successo» e
  «Torna alla home».
- **Le larghezze del `Description`** combaciano alla cifra, comprese quelle frazionarie
  (478,22 e 589,33), cioè la catena delle colonne è quella giusta.
