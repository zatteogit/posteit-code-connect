# Renderer locale del kit (ground truth visiva)

Le pagine del kit sono `.shtml` con include SSI: per renderle serve
risolvere gli include. Flusso usato per la verifica degli header
(31/07, v. ELIMINAZIONI.md quinto atto):

1. `python3 tools/ssi_inline.py /pages/posteit/home.shtml __render_home.html`
   (scrive la pagina risolta dentro `kit_posteit_current/`, così i path
   assoluti `/assets-da/...` funzionano — file temporaneo, NON committarlo);
2. `cd kit_posteit_current && python3 -m http.server 8077 &`
3. screenshot con il Chromium di Playwright:
   `chrome --headless=new --no-sandbox --window-size=375,500 \
    --screenshot=out.png --virtual-time-budget=6000 \
    http://localhost:8077/__render_home.html`
   alle larghezze 375 / 768 / 992 / 1280 (soglie kit: 767/768, 991/992,
   1199/1200);
4. confronto con le sonde Figma (istanze con modo Responsive esplicito).

Le altezze si misurano al pixel dal PNG (v. sessione: fedbar 44,
navbar 52 xs / 64 sm+).

## Misure dal DOM (Playwright)

`measure_kit.js` e `detail_probe.js` sono gli script della verifica 31/07
(settimo atto di ELIMINAZIONI.md): misurano gli header del kit dal DOM
renderizzato — `getComputedStyle` + `getBoundingClientRect` sulle pagine di
produzione, screenshot d'elemento a scala 4x per i dettagli (anello del
bollino, badge campanella).

Prerequisiti: server del kit attivo su :8077 (v. sopra) con le pagine
inlinate (`__render_home.html`, `__render_myposte.html` da
`/pages/posteit-area/private/myposte/index.shtml`, `__render_scheda.html`);
`npm i playwright-core` in una dir di lavoro; Chromium in
`/opt/pw-browsers/chromium-1194/chrome-linux/chrome` (adattare il path).
Output: `kitmeas/measures.json`, `kitmeas/details.json` + PNG di riscontro.
Nota: gli script scrivono accanto a sé (`__dirname`) — eseguirli da una dir
di lavoro, non da dentro il repo, per non sporcare l'albero.
