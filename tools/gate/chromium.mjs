// DOVE STA CHROMIUM — un posto solo, invece di quindici.
//
// PERCHÉ ESISTE. Ogni sonda di questo repo apriva Playwright cercando il binario
// sotto `/opt/pw-browsers`, che è il percorso del container in cui il progetto è
// nato. Su qualunque altra macchina l'intera catena di misura del kit muore
// **prima di misurare**, con un `ENOENT` su una cartella che non c'entra niente
// col difetto che stavi cercando. È successo due volte in due giorni, e la
// seconda su uno strumento che avevo già «reso portabile» — perché avevo
// corretto la copia, non la causa.
//
// La regola che il repo si è dato è che uno strumento che non si rialza da un
// clone pulito non è rieseguibile, e la rieseguibilità è l'unica cosa che un
// cancello vende. Quindici copie della stessa funzione sono quindici occasioni
// di rialzarsi a metà.
//
// USO:  import { trovaChromium } from './chromium.mjs'
//       const exec = trovaChromium()

import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// I posti in cui Playwright scarica, in ordine di specificità.
const RADICI = () =>
  [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    '/opt/pw-browsers',
    join(process.env.HOME || '', 'Library/Caches/ms-playwright'), // macOS
    join(process.env.HOME || '', '.cache/ms-playwright'), // Linux
    join(process.env.LOCALAPPDATA || '', 'ms-playwright'), // Windows
  ].filter((r) => r && existsSync(r))

// I nomi delle cartelle interne cambiano col sistema e col canale: `chrome-linux`
// contro `chrome-mac`, e la variante headless-shell ha un albero tutto suo.
const SOTTO = [
  ['chrome-linux', 'chrome'],
  ['chrome-linux', 'headless_shell'],
  ['chrome-mac', 'Chromium.app/Contents/MacOS/Chromium'],
  ['chrome-mac-arm64', 'Chromium.app/Contents/MacOS/Chromium'],
  ['chrome-win', 'chrome.exe'],
  ['chrome-headless-shell-mac-arm64', 'chrome-headless-shell'],
  ['chrome-headless-shell-mac-x64', 'chrome-headless-shell'],
  ['chrome-headless-shell-linux64', 'chrome-headless-shell'],
  ['chrome-headless-shell-win64', 'chrome-headless-shell.exe'],
]

export function trovaChromium() {
  const radici = RADICI()
  for (const radice of radici) {
    for (const d of readdirSync(radice)) {
      for (const [cartella, binario] of SOTTO) {
        const c = join(radice, d, cartella, binario)
        if (existsSync(c)) return c
      }
    }
  }
  // ⚠ Un «non trovato» senza l'elenco dei percorsi provati costa più tempo
  // dell'errore stesso: chi lo legge non sa se manca il browser o se lo si sta
  // cercando nel posto sbagliato.
  throw new Error(
    'Chromium di Playwright non trovato. Cercato sotto: ' +
      (radici.join(', ') || '(nessuna radice esistente)') +
      '. Installalo con `npx playwright install chromium`, oppure indica la cartella ' +
      'con PLAYWRIGHT_BROWSERS_PATH.',
  )
}
