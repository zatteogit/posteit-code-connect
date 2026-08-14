# Il pin del modo che contraddice la propria pagina (14/08)

**57 pin `Responsive` tolti su 196 frame; 193 bande ferme, 3 mosse.** Trovato aprendo
`cerca-risultati`, dove le tre card del blocco 3 erano larghe **720 dentro un container da
1140** a lg.

## L'invariante

Non serve il kit. Un frame di pagina dichiara la propria banda con
`explicitVariableModes[Responsive]`; **qualunque discendente che ne dichiari una diversa
contraddice la pagina che lo contiene.** È la forma più forte di rilievo disponibile in questo
progetto — un'incoerenza interna, che non ha bisogno di nessun riferimento esterno per essere
un difetto.

Censimento su **196 frame su 196** (taglio interlacciato in 4 parti, `attesi` dentro il
risultato): **1213 pin concordi, 57 discordi.** Otto famiglie, non una:

| famiglia | n | dove |
|---|---|---|
| puntini di carosello `01`…`05` | 30 | `home` md+lg, `banner`·`landing`·`premium`·`milano-cortina` lg |
| `media-wizard` | 9 | `assistenza-recupero-credenziali`, `cerca-risultati`, `cerca-spedizioni`, `index`, `profilo`, `bacheca-messaggio` |
| `.pattern/card/wizard` | 3 | `scheda-default` lg |
| `panel-cards-detailed-bg-stretched` | 3 | `cerca-risultati` lg |
| `.building-blocks/abstract-advantage` | 5 | `b01`…`b05` md (pin a **lg**) |
| `box-advice box-messages…` | 4 | `form-01` md+lg, `vol-01` md+lg |
| `box-message/default/medium` | 2 | `bpol/conti` md+lg |
| `Footer` | 1 | `form-01` lg (pin a **md**) |

**53 su 57 puntano a `sm`**: la firma di istanze duplicate da una banda all'altra, col pin
che si porta dietro il modo di partenza.

## L'esito: 54 inerti, 3 vivi

| pagina | banda | prima | dopo | kit | |
|---|---|---|---|---|---|
| `b01` | md | 2003,1875 | **1979,1875** | 1979,1875 | **delta 0, esatto** |
| `b03` | md | 1984,1875 | 1978,1875 | 1982,1875 | +2 → **−4** |
| `cerca-risultati` | lg | 2861 | 2863 | 2960 | −99 → **−97** |

**Le 17 schermate chiuse non si sono mosse di un pixel** — `banner`, `vol-01`, `form-01`,
`b04`, `b05` avevano pin discordi e sono ferme. Il cancello del ciclo per schermata è passato.

> **Un pin discorde non è automaticamente un difetto che si vede: 54 su 57 erano inerti.**
> Nessuna variabile del sottoalbero cambiava valore fra le due bande, quindi il pin sbagliato
> rendeva la cosa giusta. È il motivo per cui questa classe è sopravvissuta a tutti i cancelli
> di geometria: **non si trova misurando, si trova interrogando la coerenza.** E il contrario
> di «inerte» non è «piccolo»: dei tre vivi, uno valeva 24px e uno 420px di larghezza.

> **Il pin sbagliato di `b03` mascherava un difetto vero.** A md la pagina era a **+2** e ora
> è a **−4**: il pin a `lg` compensava un ammanco di 6px che adesso è visibile. È la terza
> volta che questo progetto incontra la stessa forma — *una correzione giusta può allontanare
> il numero di pagina* — e la prova che era giusta è la gemella: `b01` è andata a **delta 0
> esatto** con la stessa identica correzione.

> **La ridondanza è ciò che ha reso possibile l'errore.** Su 1270 pin, 1213 ripetevano il modo
> che il frame già dichiara: inutili, e proprio per questo invisibili. Quando duplicare
> un'istanza da sm a lg porta con sé un pin, nessuno se ne accorge — il pin *doveva* esserci,
> è solo sbagliato. Tolti tutti e 57 invece di correggerli: un pin che ripete l'antenato non
> ha ragione di esistere, e finché esiste la classe può ricomparire.

## Trovato di passaggio: la base era stale su `a05`

Il dump fresco contro `scratchpad/ciclo-schermate/grezzo/figma.tsv` dà **tre righe diverse**:
`a05` a sm, md e lg, **+8 ciascuna**. Non è il giro dei pin — `a05` non ne aveva — è il lavoro
del 14/08 su `advantage-detail-spec/riga`, che tocca `template=boxed`, cioè il template di
`a05`. Il diario di `b04`/`b05` diceva «`a05` usa lo stesso `template=boxed` e **non si è
mossa**»: era vero quel giorno e ha smesso di esserlo il giorno dopo, senza che niente lo
dicesse. *La base non marcisce quando la si scrive: marcisce quando si scrive altrove.*

## Comandi

```
# censimento (4 parti, guardia su 196)          → vedi il codice nel diario di sessione
# baseline / dopo
scratchpad/pin-modo/dump-pre.tsv                # 196 righe, prima
scratchpad/pin-modo/dump-post.tsv               # 196 righe, dopo — il baseline è l'undo
python3 tools/gate/monta_altezze.py
python3 tools/gate/classifica.py --form
```
