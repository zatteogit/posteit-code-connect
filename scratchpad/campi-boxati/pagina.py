"""Pagina condivisibile dell'approfondimento per il kit: docs/campi-boxati-adeguamento-kit.md → pagina.html.

    python3 scratchpad/campi-boxati/pagina.py

Converte il markdown del documento (titoli, paragrafi, tabelle, elenchi, codice), aggiunge un esemplare dal vivo
del campo boxed (riposo, fuoco, compilato, errore, prefisso a tendina) e il foglio di studio intero da copiare.
"""
import html, os, re

QUI = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(QUI, '..', '..')
md = open(os.path.join(R, 'docs', 'campi-boxati-adeguamento-kit.md'), encoding='utf-8').read()
css_studio = open(os.path.join(QUI, 'boxed.css'), encoding='utf-8').read()


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    s = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', s)
    return s


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


righe = md.split('\n')
out, toc, i = [], [], 0
titolo = ''
while i < len(righe):
    l = righe[i]
    if l.startswith('```'):
        j = i + 1
        while not righe[j].startswith('```'):
            j += 1
        out.append('<div class="scroll"><pre><code>' + html.escape('\n'.join(righe[i + 1:j])) + '</code></pre></div>')
        i = j + 1
        continue
    if l.startswith('# '):
        titolo = l[2:].strip(); i += 1; continue
    if l.startswith('## '):
        t = l[3:].strip(); a = slug(t); toc.append((a, t))
        out.append(f'<h2 id="{a}">{inline(t)}</h2>'); i += 1; continue
    if l.startswith('### '):
        out.append(f'<h3>{inline(l[4:].strip())}</h3>'); i += 1; continue
    if l.strip() == '---':
        i += 1; continue
    if l.startswith('|'):
        tab = []
        while i < len(righe) and righe[i].startswith('|'):
            tab.append(righe[i]); i += 1
        celle = [[c.strip() for c in r.strip().strip('|').split(' | ')] for r in tab if not re.match(r'^\|[-:| ]+\|$', r)]
        h = ''.join(f'<th>{inline(c)}</th>' for c in celle[0])
        b = ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in celle[1:])
        out.append(f'<div class="scroll"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>')
        continue
    m = re.match(r'^(\d+)\. (.*)', l)
    if m or l.startswith('- '):
        tag = 'ol' if m else 'ul'; voci = []
        while i < len(righe) and (re.match(r'^\d+\. ', righe[i]) or righe[i].startswith('- ') or (righe[i].startswith('   ') and voci)):
            r = righe[i]
            if r.startswith('   ') and voci:
                voci[-1] += ' ' + r.strip()
            else:
                voci.append(re.sub(r'^(\d+\.|-) ', '', r))
            i += 1
        out.append(f'<{tag}>' + ''.join(f'<li>{inline(v)}</li>' for v in voci) + f'</{tag}>')
        continue
    if l.strip():
        par = [l.strip()]; i += 1
        while i < len(righe) and righe[i].strip() and not re.match(r'^(#|\||```|- |\d+\. |---)', righe[i]):
            par.append(righe[i].strip()); i += 1
        out.append('<p>' + inline(' '.join(par)) + '</p>')
        continue
    i += 1

corpo = '\n'.join(out)
indice = ''.join(f'<li><a href="#{a}">{inline(t)}</a></li>' for a, t in toc)

ESEMPLARE = '''
<section class="esemplare" aria-labelledby="esemplare-t">
  <h2 id="esemplare-t">Il campo, dal vivo</h2>
  <p>Gli stessi numeri del foglio di studio, ridotti all’essenziale: prova a fare clic o a usare il tasto Tab. L’etichetta sale in 200 ms, il bordo cambia in 150 ms; con «riduci movimento» attivo i cambi sono immediati.</p>
  <div class="campi">
    <div class="fg"><input class="fc" id="e1" placeholder=" "><label for="e1">Comune di nascita</label><small>Campo vuoto: l’etichetta sta al centro</small></div>
    <div class="fg"><input class="fc" id="e2" placeholder=" " value="12/05/2014"><label for="e2">Data di nascita</label><small>Formato gg/mm/aaaa</small></div>
    <div class="fg err"><input class="fc" id="e3" placeholder=" " value="BNCFNC14E52" aria-describedby="e3n"><label for="e3"><span class="ico" aria-hidden="true">!</span>Codice fiscale</label><small id="e3n">Il codice fiscale deve avere 16 caratteri</small></div>
    <div class="fg pre"><span class="pref">+39 <span aria-hidden="true">⌄</span></span><input class="fc" id="e4" placeholder=" " value="3771234567"><label for="e4">Telefono cellulare</label><small>Prefisso a tendina: etichetta sempre alzata</small></div>
  </div>
</section>'''

pagina = f'''<title>Campi boxed per il kit HTML</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@400;600&display=swap">
<style>
/* layout: colonna di lettura con indice laterale da 1100 px; tabelle e codice scorrono nel loro riquadro */
:root {{
  --bg: #fbfbfd; --fg: #1a1c1e; --muted: #5d5e61; --line: #dcdde3; --panel: #f1f2f6;
  --accent: #0047bb; --accent-soft: #e6edf9; --warn: #8a5300; --err: #ba1b1b; --box: #f5f5f7; --boxline: #909194;
  --font: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  --mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
}}
@media (prefers-color-scheme: dark) {{ :root:not([data-theme="light"]) {{
  --bg: #121417; --fg: #e8e9ec; --muted: #a4a6ab; --line: #2c2f35; --panel: #1b1e23;
  --accent: #8fb1ff; --accent-soft: #1b2741; --warn: #f0b35a; --err: #ff8a80; --box: #1f2228; --boxline: #8b8d93; color-scheme: dark }} }}
:root[data-theme="dark"] {{
  --bg: #121417; --fg: #e8e9ec; --muted: #a4a6ab; --line: #2c2f35; --panel: #1b1e23;
  --accent: #8fb1ff; --accent-soft: #1b2741; --warn: #f0b35a; --err: #ff8a80; --box: #1f2228; --boxline: #8b8d93; color-scheme: dark }}
* {{ box-sizing: border-box }}
body {{ background: var(--bg); color: var(--fg); font: 16px/1.6 var(--font); margin: 0 }}
.wrap {{ max-width: 1180px; margin: 0 auto; padding-inline: 20px; padding-block: 40px 96px; display: grid; gap: 48px }}
@media (min-width: 1100px) {{ .wrap {{ grid-template-columns: 220px minmax(0, 1fr) }} }}
nav {{ font-size: 14px }}
@media (min-width: 1100px) {{ nav {{ position: sticky; top: calc(env(safe-area-inset-top, 0px) + 24px); align-self: start }} }}
nav ol {{ list-style: none; padding: 0; margin: 12px 0 0; display: grid; gap: 6px }}
nav a {{ color: var(--muted); text-decoration: none }} nav a:hover, nav a:focus-visible {{ color: var(--accent) }}
.eyebrow {{ font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); font-weight: 600 }}
main {{ min-width: 0 }}
header h1 {{ font-size: clamp(30px, 4vw, 44px); line-height: 1.15; margin: 8px 0 16px; text-wrap: balance; letter-spacing: -.01em }}
.stato {{ display: inline-flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 600; color: var(--warn); background: var(--panel); border: 1px solid var(--line); padding: 4px 10px; border-radius: 999px }}
.stato::before {{ content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--warn) }}
h2 {{ font-size: 24px; line-height: 1.3; margin: 56px 0 12px; padding-top: 24px; border-top: 1px solid var(--line); text-wrap: balance }}
h3 {{ font-size: 17px; margin: 28px 0 8px }}
p, li {{ max-width: 70ch }}
code {{ font: 13.5px/1.5 var(--mono); background: var(--panel); padding: 1px 5px; border-radius: 4px }}
pre {{ margin: 0; padding: 16px; background: var(--panel); border: 1px solid var(--line); border-radius: 8px }}
pre code {{ background: none; padding: 0; font-size: 13px }}
.scroll {{ overflow-x: auto; margin: 16px 0 }}
table {{ border-collapse: collapse; width: 100%; font-size: 14px; min-width: 640px }}
th {{ text-align: left; font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); font-weight: 600; padding: 8px 12px 8px 0; border-bottom: 1px solid var(--fg) }}
td {{ padding: 10px 12px 10px 0; border-bottom: 1px solid var(--line); vertical-align: top; font-variant-numeric: tabular-nums }}
td:first-child {{ font-weight: 600 }}
a {{ color: var(--accent) }}
/* esemplare dal vivo */
.esemplare {{ background: var(--panel); border-radius: 12px; padding: 24px; margin-top: 32px }}
.esemplare h2 {{ border: 0; margin-top: 0; padding-top: 0 }}
.campi {{ display: grid; gap: 8px 24px; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); margin-top: 16px }}
.fg {{ position: relative; padding-bottom: 24px }}
.fc {{ width: 100%; height: 66px; border: 1px solid var(--boxline); border-radius: 16px; background: var(--box); color: var(--fg);
       font: 16px/24px var(--font); padding: 32px 16px 8px; transition: border-color .15s ease-in-out, box-shadow .15s ease-in-out; outline: none }}
.fg label {{ position: absolute; left: 17px; top: 21px; font: 16px/24px var(--font); color: var(--muted); transition: .2s ease-out; pointer-events: none;
            max-width: calc(100% - 34px); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: flex; gap: 8px; align-items: center }}
.fc:focus + label, .fc:not(:placeholder-shown) + label, .pre label {{ top: 9px; font-size: 14px; line-height: 20px }}
.fc:focus {{ border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent) }}
/* come il kit (utilita.js:690 focusFormMouse + core.css:1437): l'anello solo da tastiera. Per un campo di testo il
   browser considera :focus-visible anche il clic, quindi serve la classe .focus-mouse messa al mousedown */
.fc:focus-visible:not(.focus-mouse) {{ outline: 3px solid #e47701; outline-offset: 0 }}
.fg small {{ display: block; margin-top: 8px; font-size: 14px; line-height: 20px; color: var(--muted) }}
.err .fc {{ border-color: var(--err); box-shadow: inset 0 0 0 1px var(--err) }} .err label {{ color: var(--err) }}
.ico {{ display: inline-grid; place-items: center; width: 14px; height: 14px; border-radius: 50%; background: var(--err); color: var(--bg); font: 700 10px/1 var(--font) }}
.pre .pref {{ position: absolute; left: 17px; top: 33px; font: 16px/24px var(--font); padding-right: 10px; border-right: 1px solid var(--line) }}
.pre .fc {{ padding-left: 82px }}
@media (prefers-reduced-motion: reduce) {{ .fc, .fg label {{ transition: none }} }}
details {{ margin-top: 16px }} summary {{ cursor: pointer; font-weight: 600 }}
.copia {{ font: 600 14px var(--font); background: var(--accent); color: var(--bg); border: 0; border-radius: 999px; padding: 8px 16px; cursor: pointer; margin: 12px 0 }}
.copia:focus-visible {{ outline: 3px solid #e47701; outline-offset: 2px }}
#css-studio {{ max-height: 520px; overflow: auto }}
/* interruttore del tema: lo switch della nuova UI (pomello 18, binario 28 × 14) */
.testata {{ display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center }}
.tema {{ display: inline-flex; align-items: center; gap: 8px; font-size: 14px; cursor: pointer; user-select: none }}
.tema input {{ position: absolute; opacity: 0; width: 1px; height: 1px }}
.tema .leva {{ position: relative; width: 28px; height: 14px; border-radius: 999px; background: var(--line); transition: background .2s }}
.tema .leva::after {{ content: ""; position: absolute; left: 0; top: -2px; width: 18px; height: 18px; border-radius: 50%; box-sizing: border-box;
  background: var(--bg); border: 1px solid var(--accent); transition: left .2s }}
.tema input:checked + .leva {{ background: var(--accent-soft) }}
.tema input:checked + .leva::after {{ left: 10px; background: var(--accent) }}
.tema input:focus-visible + .leva {{ outline: 3px solid #e47701; outline-offset: 4px }}
@media (prefers-reduced-motion: reduce) {{ .tema .leva, .tema .leva::after {{ transition: none }} }}
/* il campo dal vivo resta chiaro: il kit non ha un tema scuro, e un campo scuro sarebbe una resa che non esiste */
.esemplare {{ --bg: #fbfbfd; --fg: #1a1c1e; --muted: #5d5e61; --line: #dcdde3; --panel: #f1f2f6; --accent: #0047bb; --accent-soft: #e6edf9; --err: #ba1b1b; --box: #f5f5f7; --boxline: #909194; color: var(--fg); color-scheme: light }}
</style>
<div class="wrap">
  <nav aria-label="Indice"><span class="eyebrow">Indice</span><ol><li><a href="#esemplare-t">Il campo, dal vivo</a></li>{indice}<li><a href="#foglio">Il foglio di studio</a></li></ol></nav>
  <main>
    <header>
      <span class="eyebrow">UI Library Poste.it · moduli</span>
      <h1>{inline(titolo)}</h1>
      <div class="testata">
        <span class="stato">In prova, da validare dal gruppo di design</span>
        <label class="tema"><input type="checkbox" id="tema-scuro" role="switch"><span class="leva" aria-hidden="true"></span>Tema scuro</label>
      </div>
    </header>
    {ESEMPLARE}
    {corpo}
    <h2 id="foglio">Il foglio di studio</h2>
    <p>Il file intero, così com’è nel repository (<code>scratchpad/campi-boxati/boxed.css</code>). Ogni regola dice in un commento quale difetto chiude.</p>
    <button class="copia" type="button" id="copia">Copia il foglio</button>
    <details><summary>Mostra il foglio ({len(css_studio.splitlines())} righe)</summary>
      <pre id="css-studio"><code>{html.escape(css_studio)}</code></pre>
    </details>
  </main>
</div>
<script>
// tema: la scelta della persona vince su quella del sistema, ed è ricordata (se il browser lo permette)
(function () {{
  const t = document.getElementById('tema-scuro'), r = document.documentElement
  let salvato = null; try {{ salvato = localStorage.getItem('tema') }} catch (e) {{}}
  const scuro = salvato ? salvato === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  t.checked = scuro; r.setAttribute('data-theme', scuro ? 'dark' : 'light')
  t.addEventListener('change', () => {{ const v = t.checked ? 'dark' : 'light'; r.setAttribute('data-theme', v); try {{ localStorage.setItem('tema', v) }} catch (e) {{}} }})
}})()
// stessa logica di focusFormMouse del kit (utilita.js:690)
let daMouse = false
document.addEventListener('mousedown', () => {{ daMouse = true }}, true)
document.addEventListener('keydown', () => {{ daMouse = false }}, true)
document.addEventListener('focusin', e => {{ if (daMouse) e.target.classList.add('focus-mouse') }})
document.addEventListener('focusout', e => {{ e.target.classList.remove('focus-mouse') }})
document.getElementById('copia').addEventListener('click', async (e) => {{
  const testo = document.querySelector('#css-studio code').textContent, b = e.currentTarget
  try {{ await navigator.clipboard.writeText(testo); b.textContent = 'Copiato' }}
  catch (err) {{ const d = document.querySelector('details'); d.open = true; const r = document.createRange(); r.selectNodeContents(document.querySelector('#css-studio code')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Testo selezionato: premi Ctrl+C' }}
}})
</script>
'''
open(os.path.join(QUI, 'pagina.html'), 'w', encoding='utf-8').write(pagina)
print('pagina.html', len(pagina), 'caratteri, sezioni', len(toc))
