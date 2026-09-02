# `censimento_assi.js` — variant contro variabile, misurato

Si incolla in `use_figma` premettendo `const PAGE_ID="…";`. Una chiamata per page
(non si cambia page dentro un ciclo). Read-only.

Per ogni COMPONENT_SET risponde alla domanda che decide il portatore:

> **tenendo fissi tutti gli altri assi, questo asse cambia la STRUTTURA?**

`ax` è `<n valori>:<gruppi invarianti>/<gruppi confrontabili>`:

- `4:4/4` → l'asse non cambia mai la struttura ⇒ **candidato variabile per modo**
  (solo se il valore è deciso dal *contesto*, cioè breakpoint o tema; se è deciso
  per istanza — `Size`, `State`, `Type` — la variant resta l'unico portatore);
- `4:0/2` → l'asse cambia la struttura ⇒ **variant giustificata**;
- `1:single` → **asse a valore unico**: non discrimina niente;
- `2:single` → due valori ma **nessun gruppo confrontabile**: matrice incompleta
  o assi non ortogonali.

`uh` = firme strutturali distinte fra tutte le varianti. `uh == 1` con `v > 1`
significa che nessuna variante differisce per struttura — segnale di coerenza,
non automaticamente di collasso.

## La trappola che ha invalidato la prima corsa

La firma includeva il **nome della radice**, che in una variante porta gli assi
(`Size=default, Type=primary, …`): ogni variante risultava unica **per
costruzione**, `uh == v` ovunque, e il censimento sembrava dire «nessun collasso
possibile». Si tiene la radice e se ne sostituisce il **nome** con `(ROOT)` —
scartarla del tutto è l'errore opposto, già pagato il 27/08 sugli stati vuoti.

Altre scelte dichiarate:

- **non si scende dentro le INSTANCE** (il loro contenuto è del main): dell'istanza
  si registra il nome del `mainComponent`, così uno swap conta come differenza;
- la firma include `layoutMode`, `layoutSizing*`, `layoutPositioning` e `visible`,
  perché una differenza di **sizing** non è bindabile a una variabile e quindi
  giustifica una variant quanto una differenza di alberatura;
- `figma.skipInvisibleInstanceChildren = false`: in questo runtime vale `true` di
  default, e un sottoalbero spento sparirebbe dal conteggio senza fallire.
