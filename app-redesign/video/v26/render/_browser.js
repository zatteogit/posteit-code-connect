// Avvio di Chromium comune a tutti gli script di render.
// - modulo: 'playwright' (versione usata in origine: 1.56.1), in alternativa 'playwright-core',
//   oppure il percorso indicato in PLAYWRIGHT_MODULE.
// - browser: CHROMIUM_PATH (eseguibile) se impostata, altrimenti il Chromium headless di Playwright.
//   L'originale usava il default di Playwright 1.56.1 = chromium_headless_shell-1194.
function loadPW(){
  const tries=[process.env.PLAYWRIGHT_MODULE,'playwright','playwright-core'].filter(Boolean);
  for(const m of tries){ try{ return require(m); }catch(e){} }
  throw new Error('Playwright non trovato: esegui "npm install" nella radice del pacchetto o imposta PLAYWRIGHT_MODULE');
}
const { chromium } = loadPW();
function launch(){ return chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}); }
module.exports={ chromium, launch };
