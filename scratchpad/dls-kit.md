# La classificazione del kit — «Design language system» (20/08)

Fonte: le quattro pagine `ui-elements-*` linkate dal box **Design language system** di
`index.shtml`. Ogni `<h2>` NOMINA un elemento e l'include sotto lo RENDE. Rigenerabile con
`python3 tools/gate/dls.py` (json con `--json`).

> **Il kit ha due vocabolari per lo stesso oggetto, e non coincidono sempre.** Il nome UMANO
> sta nella vetrina («Cards Picture (Stretch mode)»), quello di CODICE nella cascata
> (`.panel-cards-picture.mode-lg-stretch`). Finora le famiglie Figma portavano in descrizione
> solo il secondo. Servono tutti e due: il primo è il nome con cui un designer cerca la cosa,
> il secondo è ciò che si misura. **Dove divergono, la divergenza è il dato** — non si sceglie,
> si scrivono entrambi (direttiva utente, 20/08).

⚠ La vetrina **non è l'unico posto in cui il kit rende una cosa**: un elemento assente da qui
può essere vivo nelle pagine di esempio. La regola dell'ancora resta il criterio per il ritiro.

| # | nome DLS | include | classi dell'include |
|---|---|---|---|
| 1 | Cards default | `cards-default-00` | `panel`, `panel-cards`, `panel-cards-default`, `cards-wrap`, `panel-wrap`, `panel-heading` |
| 2 | Cards default icon | `cards-default-icon-01` | `panel`, `panel-cards`, `panel-cards-default`, `panel-cards-default-icon`, `cards-wrap`, `panel-wrap` |
| 3 | Cards default icon (Center mode) | `cards-default-icon-04` | `panel`, `panel-cards`, `panel-cards-default`, `panel-cards-default-icon`, `mode-center`, `cards-wrap` |
| 4 | Cards default icon (Right mode - Large mode) | `cards-default-icon-08` | `panel`, `panel-cards`, `panel-cards-default`, `panel-cards-default-icon`, `mode-right`, `mode-large` |
| 5 | Cards Picture | `cards-picture-01` | `panel`, `panel-cards`, `panel-cards-picture`, `cards-wrap`, `picture-wrap`, `panel-wrap` |
| 6 | Cards Picture (Stretch mode) | `cards-picture-stretch-01` | `panel`, `panel-cards`, `panel-cards-picture`, `mode-lg-stretch`, `mode-xs-stretch`, `cards-wrap` |
| 7 | Cards Picture (Center mode) | `cards-picture-center-01` | `panel`, `panel-cards`, `panel-cards-picture`, `mode-center`, `cards-wrap`, `picture-wrap` |
| 8 | Cards Reactive (default state) | `cards-reactive-02` | `panel`, `panel-cards`, `panel-cards-reactive`, `cards-wrap`, `panel-wrap-pre`, `picture-wrap` |
| 9 | Cards Reactive (Center mode) | `cards-reactive-04` | `panel`, `panel-cards`, `panel-cards-reactive`, `mode-center`, `cards-wrap`, `panel-wrap-pre` |
| 10 | Cards Reactive (Center mode, Icon mode) | `cards-reactive-03` | `panel`, `panel-cards`, `panel-cards-reactive`, `mode-center`, `mode-icon`, `cards-wrap` |
| 11 | Cards Reactive (Center mode, Icon mode) | `cards-reactive-07` | `panel`, `panel-cards`, `panel-cards-reactive`, `mode-center`, `mode-icon`, `cards-wrap` |
| 12 | Cards Reactive (Center mode, Icon mode, Basic) | `cards-reactive-basic-01` | `panel`, `panel-cards`, `panel-cards-basic`, `panel-cards-reactive`, `mode-icon`, `mode-center` |
| 13 | Cards Detailed | `cards-detailed-01` | `panel`, `panel-cards`, `panel-cards-detailed`, `cards-wrap`, `panel-wrap`, `panel-body` |
| 14 | Cards Detailed Recommended | `cards-detailed-recommended-01` | `panel`, `panel-cards`, `panel-cards-recommended`, `panel-cards-detailed`, `cards-wrap`, `panel-wrap` |
| 15 | Cards Detailed-BG | `cards-detailed-bg-02` | `panel`, `panel-cards`, `panel-cards-detailed-bg`, `mode-img-bottom`, `picture-wrap`, `cards-wrap` |
| 16 | Cards Detailed-BG (Stretch mode) | `cards-detailed-bg-stretched-01` | `panel`, `panel-cards`, `panel-cards-detailed-bg`, `mode-img-top`, `mode-stretch`, `picture-wrap` |
| 17 | Cards Detailed Levelrange | `cards-detailed-levelrange-01` | `panel`, `panel-cards`, `panel-cards-detailed`, `cards-wrap`, `panel-wrap`, `panel-body` |
| 18 | Cards Appuntamento up | `cards-default-appuntamento-up` | `panel`, `panel-cards`, `panel-cards-default`, `panel-cards-default-up`, `cards-wrap`, `panel-wrap` |
| 19 | Cards Appuntamento consulente | `cards-default-appuntamento-consulente` | `panel`, `panel-cards`, `panel-cards-default`, `panel-cards-default-up`, `cards-wrap`, `panel-wrap` |
| 20 | Cards News | `cards-default-news` | `panel`, `panel-cards`, `panel-cards-basic`, `panel-cards-default`, `panel-cards-default-news`, `cards-wrap` |
| 21 | Cards Trendy (singola) | `cards-trendy-01` | `panel`, `panel-cards`, `panel-cards-trendy`, `mode-dark`, `panel-cards-clear`, `cards-wrap` |
| 22 | Cards Trendy (Stretch mode) | `cards-trendy-03` | `panel`, `panel-cards`, `panel-cards-trendy`, `mode-stretch`, `mode-dark`, `panel-cards-clear` |
| 23 | Cards Bg (config-default) | `cards-bg-00` | `panel`, `panel-cards`, `panel-cards-bg`, `bg-config-default`, `cards-wrap`, `panel-wrap` |
| 24 | Cards Bg (Flush mode) | `cards-bg-02` | `panel`, `panel-cards`, `panel-cards-bg`, `mode-flush`, `bg-config-default`, `cards-wrap` |
| 25 | Cards Bg (Config-default - Stretch mode) | `cards-bg-01` | `panel`, `panel-cards`, `panel-cards-bg`, `mode-stretch`, `bg-config-default`, `cards-wrap` |
| 26 | Cards Bg (Config-01) | `cards-bg-04` | `panel`, `panel-cards`, `panel-cards-bg`, `mode-ctaset`, `bg-config-01`, `cards-pattern` |
| 27 | Cards Bg (Config-01 - Stretch mode) | `cards-bg-03` | `panel`, `panel-cards`, `panel-cards-bg`, `mode-stretch`, `mode-ctaset`, `bg-config-01` |
| 28 | Cards Comparison (Center mode) | `cards-comparison-01` | `panel`, `panel-cards`, `panel-cards-picture`, `panel-cards-comparison`, `mode-center`, `cards-wrap` |
| 29 | Cards Call | `cards-default-call-01` | `panel`, `panel-cards`, `panel-cards-default`, `panel-cards-default-call`, `cards-wrap`, `panel-wrap` |
| 30 | Cards Wizard | `cards-wizard-01` | `panel`, `panel-cards`, `panel-cards-wizard`, `panel-wrap`, `panel-heading`, `cards-text-heading` |
| 31 | Banner di campagna (Left , Carousel) | `pills-campaign-alfa-01` | `campaign-alfa`, `campaign-alfa-left`, `campaign-scroll`, `campaign-alfa-element`, `campaign-alfa-element-wrap`, `picture-wrap` |
| 32 | Banner di campagna (Right) | `pills-campaign-alfa-02` | `campaign-alfa`, `campaign-alfa-right`, `campaign-alfa-element`, `campaign-alfa-element-wrap`, `picture-wrap`, `img-responsive` |
| 33 | Pills Showcase - Vetrina (Left) | `pills-light-showcase-left` | `showcase-wrap`, `picture-wrap`, `picture-wrap-left`, `box-editable-area`, `fs-extrasmall`, `btn-container` |
| 34 | Pills Showcase - Vetrina (Right) | `pills-light-showcase-right` | `showcase-wrap`, `picture-wrap`, `picture-wrap-right`, `box-editable-area` |
| 37 | Oppure | `pills-light-wizard-05, pills-light-wizard-05, pills-light-wizard-04, pills-light-wizard-04, pills-light-genericform-wizard-01, pills-light-genericform-tile` | `media`, `media-wizard`, `media-body`, `media-wrap`, `media-right`, `media-wrap-small` |

**35 voci con include** su 37 titoli, 4 pagine.
