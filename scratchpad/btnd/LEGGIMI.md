# Base di misura dei `.btn-default` del kit (04/09)

Prodotta per la voce 1 di `RESIDUI.md` (i tre padding orizzontali di `button-default`);
il diario è [`../famiglia-button-default-padding.md`](../famiglia-button-default-padding.md).

| file | che cos'è |
|---|---|
| `kit-xy.json` | uscita di `tools/gate/sonda_btn_default.mjs --pagine=…` sulle 15 pagine con un `.btn-default`, 4 larghezze — **con x e y**, che è ciò che rende possibile il join geometrico kit ⇄ Figma (sui frame di pagina le coordinate coincidono alla cifra). 383 righe. |
| `kit-target.json` | i soli bersagli, già classificati: `[pagina, banda, caso, padX, w, x, y, h]` con `caso ∈ solo · dopo · resp`. 248 righe. |
| `sonda_int.mjs` | sonda usa-e-getta sulla **composizione interna** dei bottoni di `conti`: è quella che ha mostrato che il contenuto Figma era 8px più largo, cioè il compensatore. |

⚠ La sonda vuole gli slug di `scratchpad/pagine.tsv` (`carte`, non `bpol/carte`;
`myposte-index`, non `index`), che non sono i nomi dei frame Figma. La mappa sta in
`kit-target.json` → `kit-literal` nel diario.

Serve ancora, e per questo resta: la **mappa delle famiglie** (voce 12-bis di `RESIDUI.md`)
si chiude col join geometrico su questi stessi dati.
