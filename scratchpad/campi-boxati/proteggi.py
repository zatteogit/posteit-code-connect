"""Cifra la pagina del modulo per l'artefatto pubblicato: senza password il contenuto non si legge.

Uso:  PASSWORD=... python3 scratchpad/campi-boxati/proteggi.py
Legge modulo/index.html (la pagina in chiaro, generata da costruisci-modulo.py) e scrive modulo/index-protetto.html:
una pagina con la sola richiesta della password e il documento intero cifrato (AES-GCM 256, chiave da PBKDF2-SHA256,
310 000 iterazioni, sale casuale). Sbloccata, la pagina si sostituisce col documento originale (document.write), che
carica CSS e JS come sempre. Restano pubblici i file accessori (CSS, JS, icone): non contengono il modulo.
La password non sta in nessun file: si passa con la variabile d'ambiente.
"""
import os, base64, secrets, pathlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes

QUI = pathlib.Path(__file__).parent / 'modulo'
pw = os.environ['PASSWORD'].encode()
chiaro = (QUI / 'index.html').read_bytes()
sale, iv, it = secrets.token_bytes(16), secrets.token_bytes(12), 310000
chiave = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=sale, iterations=it).derive(pw)
cifrato = AESGCM(chiave).encrypt(iv, chiaro, None)
b = lambda x: base64.b64encode(x).decode()
pagina = f'''<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nuova UI moduli</title>
<style>
:root {{ --fondo:#fdfdfd; --testo:#1a1c1e; --grigio:#5d5e61; --blu:#0047bb; --bordo:#909194; --errore:#ba1b1b; }}
@media (prefers-color-scheme: dark) {{ :root:not([data-theme="light"]) {{ --fondo:#1a1c1e; --testo:#f3f3f3; --grigio:#c6c6c9; --blu:#9fc0ff; --bordo:#909194; --errore:#ffb4ab; }} }}
:root[data-theme="dark"] {{ --fondo:#1a1c1e; --testo:#f3f3f3; --grigio:#c6c6c9; --blu:#9fc0ff; --bordo:#909194; --errore:#ffb4ab; }}
* {{ box-sizing:border-box; }}
body {{ margin:0; min-height:100vh; display:grid; place-items:center; padding:16px; background:var(--fondo); color:var(--testo);
  font:16px/24px system-ui, -apple-system, "Segoe UI", sans-serif; }}
form {{ width:100%; max-width:22rem; display:grid; gap:12px; }}
h1 {{ font-size:1.25rem; line-height:1.75rem; margin:0; }}
p {{ margin:0; color:var(--grigio); font-size:.875rem; line-height:1.25rem; }}
label {{ font-weight:600; font-size:.875rem; }}
input {{ font:inherit; height:48px; padding:0 16px; border:1px solid var(--bordo); border-radius:16px; background:transparent; color:inherit; }}
input:focus-visible, button:focus-visible {{ outline:3px solid var(--blu); outline-offset:2px; }}
button {{ font:inherit; font-weight:600; height:48px; border:0; border-radius:24px; background:var(--blu); color:#fff; cursor:pointer; }}
@media (prefers-color-scheme: dark) {{ :root:not([data-theme="light"]) button {{ color:#1a1c1e; }} }}
#errore {{ color:var(--errore); min-height:1.25rem; }}
</style></head>
<body>
<form id="sblocca" autocomplete="off">
  <h1>Nuova UI degli elementi di modulo</h1>
  <p>Pagina di prova riservata al gruppo di design. Scrivi la password per aprirla.</p>
  <label for="pw">Password</label>
  <input id="pw" type="password" required autocomplete="current-password" aria-describedby="errore">
  <span id="errore" role="alert"></span>
  <button type="submit">Apri la pagina</button>
</form>
<script>
const D = {{ s: "{b(sale)}", iv: "{b(iv)}", it: {it}, c: "{b(cifrato)}" }};
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function apri(pw) {{
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  const k = await crypto.subtle.deriveKey({{ name: 'PBKDF2', salt: b64(D.s), iterations: D.it, hash: 'SHA-256' }}, base, {{ name: 'AES-GCM', length: 256 }}, false, ['decrypt']);
  return new TextDecoder().decode(await crypto.subtle.decrypt({{ name: 'AES-GCM', iv: b64(D.iv) }}, k, b64(D.c)));
}}
// La password si chiede una volta sola: chi l'ha scritta giusta la ritrova nel proprio browser (localStorage).
// In una finestra privata o con i dati del sito bloccati la richiede ogni volta.
const CHIAVE = 'nuova-ui-moduli:pw';
const leggi = () => {{ try {{ return localStorage.getItem(CHIAVE); }} catch (x) {{ return null; }} }};
const salva = v => {{ try {{ v ? localStorage.setItem(CHIAVE, v) : localStorage.removeItem(CHIAVE); }} catch (x) {{}} }};
const mostra = html => {{ document.open(); document.write(html); document.close(); }};
(async () => {{ const pw = leggi(); if (!pw) return;
  try {{ mostra(await apri(pw)); }} catch (x) {{ salva(null); }} }})();
document.getElementById('sblocca').addEventListener('submit', async e => {{
  e.preventDefault(); const err = document.getElementById('errore'); err.textContent = '';
  const pw = document.getElementById('pw').value;
  try {{ const html = await apri(pw); salva(pw); mostra(html); }}
  catch (x) {{ err.textContent = 'Password non corretta'; document.getElementById('pw').select(); }}
}});
</script>
</body></html>
'''
(QUI / 'index-protetto.html').write_text(pagina, encoding='utf-8')
print('scritto', QUI / 'index-protetto.html', len(pagina))
