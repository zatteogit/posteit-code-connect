// Prepara la riproduzione locale del bottone TG Poste e del banner cookie TrustArc.
//
// PERCHE' LA COPIA NEL KIT. `core.min.css` dichiara le facce Inter con URL
// ASSOLUTI dalla radice del sito (`/assets-da/core/fonts/inter/...`): servendo
// un'altra cartella come doc root il carattere NON si carica, il browser
// ripiega sul sans-serif di sistema e ogni misura esce diversa senza che nulla
// fallisca — il bottone da' 238,69 invece di 238,95 e il banner a xs 470
// invece di 518, cioe' due righe di testo in meno. Quindi il doc root DEVE
// essere `kit_posteit_current`, e la riproduzione ci viene copiata dentro
// sotto `__extra/` (gitignorata, come gli altri artefatti `__*`).
import { cpSync, rmSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const QUI = dirname(fileURLToPath(import.meta.url))
export const RADICE_KIT = join(QUI, '..', '..', 'kit_posteit_current')
export const BASE = 'http://127.0.0.1:8899'

export function preparaRiproduzione() {
  const dest = join(RADICE_KIT, '__extra')
  if (existsSync(dest)) rmSync(dest, { recursive: true })
  cpSync(join(QUI, 'riproduzione'), dest, { recursive: true })
  return dest
}

export function pulisciRiproduzione() {
  const dest = join(RADICE_KIT, '__extra')
  if (existsSync(dest)) rmSync(dest, { recursive: true })
}
