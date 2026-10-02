"""Costruisce la pagina autonoma del modulo (scratchpad/campi-boxati/modulo/) dal pacchetto consegna/nuova-ui-moduli,
risolvendo gli include con tools/ssi_inline.py e copiando le risorse vere del kit con percorsi relativi.
    python3 scratchpad/campi-boxati/costruisci-modulo.py
Stampa il numero di file e i mancanti. Le risorse copiate sono ignorate da git (solo index.html è tracciato)."""
import re, os, shutil, subprocess, sys
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
K = os.path.join(REPO, 'kit_posteit_current'); Q = os.path.join(REPO, 'consegna/nuova-ui-moduli'); D = os.path.join(REPO, 'scratchpad/campi-boxati/modulo')
SPIEGAZIONE = 'https://claude.ai/artifact/7VHaocywXYGGbSpNWtDmcD'
shutil.copy(Q + '/includes-da/object/pills-light-genericform-boxed.html', K + '/__genericform-boxed.html')
open(K + '/__form-boxed.shtml', 'w').write(open(Q + '/pages/posteit-area/form-generic/form-boxed.shtml').read()
    .replace('/includes-da/object/pills-light-genericform-boxed.html', '/__genericform-boxed.html'))
try:
    subprocess.run([sys.executable, REPO + '/tools/ssi_inline.py', '/__form-boxed.shtml', '__form-boxed.html'], cwd=REPO, check=True, stdout=subprocess.DEVNULL)
    h = open(K + '/__form-boxed.html', encoding='utf8').read()
finally:
    for f in ['__genericform-boxed.html', '__form-boxed.shtml', '__form-boxed.html']:
        try: os.remove(K + '/' + f)
        except FileNotFoundError: pass
head = re.search(r'<head>(.*?)</head>', h, re.S).group(1); body = re.search(r'<body[^>]*>(.*)</body>', h, re.S).group(1)
body = body.replace('<script src="/data/js/kit.js"></script>', '').replace('<!-- rimuovere dal template -->', '')
rel = lambda s: re.sub(r'(?<=["\'(\s,])/(assets-da|includes-da)/', r'\1/', s)
links = [rel(l) for l in re.findall(r'<link[^>]+stylesheet[^>]*>', head)]
body = rel(body).replace('<script src="assets-da/core/js/form-boxed.js"></script>', '<script src="assets-da/core/js/form-boxed.js" charset="utf-8"></script>')
# focus ring e hover nuovi: sempre attivi (li carica la pagina del pacchetto; il 02/10 tolto l'interruttore nuovi/precedenti)
fascia = ('<div class="fascia-prova" role="note"><span><strong>Nuova UI degli elementi di modulo</strong> · in prova, da validare '
          'dal gruppo di design</span><a href="' + SPIEGAZIONE + '" target="_blank" rel="noopener">Indicazioni per chi adegua il kit</a>'
          # interruttore del tema scuro (proposta): il nome resta fisso, lo stato lo dice aria-pressed (e il segno a destra)
          '<button type="button" id="tema-interruttore" class="tema-interruttore" aria-pressed="false">Tema scuro</button></div>')
stile = '''<style>
:root { color-scheme: light; --fascia-fondo: #1a1c1e; --fascia-testo: #ffffff; --fascia-link: #9fc0ff; }
body { background: #fdfdfd; }
.fascia-prova { background: var(--fascia-fondo); color: var(--fascia-testo); font: 400 0.875rem/1.25rem Inter, system-ui, sans-serif;
  padding: 0.625rem 1rem; display: flex; flex-wrap: wrap; gap: 0.25rem 1.5rem; justify-content: center; text-align: center; }
/* il guscio del kit sborda di 6px a xs (la .row dentro .content-navbar-wrap, difetto dell'header del kit, non del modulo)
   e il pannello laterale chiuso resta in pagina spostato a destra: nella demo si tagliano tutti e due */
header, .content { overflow-x: clip; }
.side-offcanvas.side-offcanvas-close { display: none !important; }
.fascia-prova strong { font-weight: 600; }
.fascia-prova a { color: var(--fascia-link); text-decoration: underline; }
.fascia-prova a:focus-visible { outline: 3px solid #E47701; outline-offset: 2px; }
/* interruttore del tema: un bottone a contorno nella fascia, col segno dello stato (cerchio vuoto / pieno) */
.tema-interruttore { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 2rem; padding: 0 0.75rem; border: 1px solid var(--fascia-testo);
  border-radius: 1rem; background: none; color: var(--fascia-testo); font: 600 0.875rem/1.25rem Inter, system-ui, sans-serif; cursor: pointer; }
.tema-interruttore::after { content: ""; width: 0.75rem; height: 0.75rem; border-radius: 50%; border: 2px solid currentColor; box-sizing: border-box; }
.tema-interruttore[aria-pressed=true]::after { background: currentColor; }
.tema-interruttore:focus-visible { outline: 3px solid #EEDC00; outline-offset: 2px; }
@media (hover: hover) { .tema-interruttore:hover { background: rgba(255, 255, 255, 0.12); } }
.fascia-prova { align-items: center; }
/* a pagina scura: il confronto col kit (solo artefatto) segue il tema; gli scatti restano quelli che sono */
html.tema-scuro { color-scheme: dark; }
html.tema-scuro .confronto-sez { background: #252628; border-color: #3d3f42; color: #ffffff; }
html.tema-scuro .confronto-sez > summary { color: #eedc00; }
html.tema-scuro .confronto-sez > summary:focus-visible { outline-color: #eedc00; }
html.tema-scuro .confronto-scatti figcaption, html.tema-scuro .confronto-nota { color: #c6c6c9; }
html.tema-scuro .confronto-scatti img { border-color: #3d3f42; }
.confronto-sez { margin: 0 0 2rem; border: 1px solid #c6c6c9; border-radius: 1rem; background: #fff; font: 400 1rem/1.5rem Inter, system-ui, sans-serif; color: #1a1c1e; }
.confronto-sez > summary { cursor: pointer; padding: 0.75rem 1rem; font-weight: 600; color: #0047bb; min-height: 3rem; display: flex; align-items: center; }
.confronto-sez > summary:focus-visible { outline: 3px solid #0047bb; outline-offset: 2px; border-radius: 1rem; }
.confronto-corpo { padding: 0 1rem 1rem; }
.confronto-corpo h3 { font-size: 1rem; line-height: 1.5rem; font-weight: 600; margin: 0 0 0.5rem; }
.confronto-corpo ul { margin: 0 0 1rem; padding-left: 1.25rem; }
.confronto-corpo li { margin-bottom: 0.25rem; }
.confronto-corpo .confronto-differenze { color: #0047bb; }   /* DIFFERENZE in blu, tema in grassetto */
.confronto-corpo a { color: #0047bb; text-decoration: underline; }
.confronto-corpo a:focus-visible { outline: 3px solid #0047bb; outline-offset: 2px; }
html.tema-scuro .confronto-corpo .confronto-differenze, html.tema-scuro .confronto-corpo a { color: #eedc00; }
html.tema-scuro .confronto-corpo a:focus-visible { outline-color: #eedc00; }
.confronto-scatti { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 1rem; align-items: start; }
.confronto-scatti figure { margin: 0; }
.confronto-scatti figcaption { font-size: 0.875rem; line-height: 1.25rem; font-weight: 600; color: #5d5e61; margin-bottom: 0.25rem; }
.confronto-scatti img { width: 100%; height: auto; border: 1px solid #e2e2e6; border-radius: 0.5rem; display: block; }
.confronto-nota { font-size: 0.875rem; line-height: 1.25rem; color: #5d5e61; margin: 0.5rem 0 0; }
</style>'''
demo = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'modulo-invio-demo.js')).read()
# Confronto con il KIT HTML in fondo a ogni sezione (scatti «nuova» di confronto-sezioni.mjs, scatti «kit» di
# confronto-kit-vero.mjs + compone-kit-vero.py dalle pagine vere del kit, testi di confronto-dati.py):
# immagini webp in data URI, quindi dentro il contenuto cifrato. Si aggiunge solo all'artefatto, mai al pacchetto.
import base64, io, json, importlib.util
from PIL import Image
QUI_ = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cd', os.path.join(QUI_, 'confronto-dati.py')); cd = importlib.util.module_from_spec(spec); spec.loader.exec_module(cd)
def webp(f):
    b = io.BytesIO(); Image.open(f).convert('RGB').save(b, 'WEBP', quality=72); return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
conf = []
for i, sz in enumerate(cd.SEZIONI):
    k = os.path.join(QUI_, 'scatti/confronto/kit-1024-%d.png' % i); n = os.path.join(QUI_, 'scatti/confronto/nuova-1024-%d.png' % i)
    conf.append({'titolo': sz['titolo'], 'kit': webp(k) if sz['kit'] and os.path.exists(k) else '', 'nuova': webp(n) if os.path.exists(n) else '', 'cambia': sz['cambia'],
                 'comune': sz.get('comune', []), 'consiglio': sz.get('consiglio', [])})
# gli scatti sono numerati con la posizione della sezione (confronto-sezioni.mjs, confronto-kit-vero.mjs): si controlla
# che la sezione i-esima del modulo abbia il titolo della voce i-esima, o gli scatti finirebbero sotto un'altra sezione
titoli = [re.sub(r'<[^>]+>', '', t).strip() for t in re.findall(r'<div class="main-pills[^"]*">\s*<div class="main-pills-wrap">.*?<h2[^>]*>(.*?)</h2>', body, re.S)]
fuori = [(i, sz['titolo'], titoli[i] if i < len(titoli) else None) for i, sz in enumerate(cd.SEZIONI) if i >= len(titoli) or titoli[i] != sz['titolo']]
if fuori: raise SystemExit('confronto: sezioni non allineate (indice, voce, titolo nel modulo): %r' % fuori)
demo += """
// Confronto con il KIT HTML: un blocco richiudibile in fondo a ogni sezione
(function () {
  var C = """ + json.dumps(conf) + """;
  // abbinamento per titolo della sezione, non per posizione (le .main-pills nascoste non contano)
  document.querySelectorAll('.main-pills').forEach(function (s) {
    var h = s.querySelector('h2'), t = h ? h.textContent.trim() : '';
    var c = C.filter(function (x) { return x.titolo === t; })[0]; if (!c || !s.offsetHeight) return;
    var d = document.createElement('details'); d.className = 'confronto-sez';
    var ul = function (l) { return '<ul>' + l.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>'; };
    // le voci dei controlli del 02/10: In comune / Differenze / Consiglio (con le fonti); le altre: Che cosa cambia
    var testo = c.comune.length || c.consiglio.length
      ? (c.comune.length ? '<h3>In comune</h3>' + ul(c.comune) : '') + '<h3 class="confronto-differenze">Differenze</h3>' + ul(c.cambia) + (c.consiglio.length ? '<h3>Consiglio</h3>' + ul(c.consiglio) : '')
      : '<h3>Che cosa cambia</h3>' + ul(c.cambia);
    d.innerHTML = '<summary>Confronto con il KIT HTML attuale</summary><div class="confronto-corpo">' + testo +
      '<div class="confronto-scatti">' + (c.kit ? '<figure><figcaption>KIT HTML attuale · i pezzi equivalenti, dalle pagine del kit</figcaption><img alt="I pezzi equivalenti presi dalle pagine del KIT HTML" src="' + c.kit + '"></figure>' : '') +
      (c.nuova ? '<figure><figcaption>Nuova UI</figcaption><img alt="La sezione con la nuova UI" src="' + c.nuova + '"></figure>' : '') + '</div>' +
      '<p class="confronto-nota">Scatti a 1024 px. Lo scatto del KIT HTML mette in fila i pezzi equivalenti presi dalle pagine del kit, ognuno con la sua didascalia; i pezzi che il kit non ha sono nell’elenco, non nello scatto.</p></div>';
    s.parentNode.insertBefore(d, s.nextSibling);
  });
})();
"""
os.makedirs(D, exist_ok=True)
open(D + '/index.html', 'w', encoding='utf8').write('\n'.join(['<title>Modulo di prova Poste.it</title>',
    '<meta name="description" content="Il modulo completo nella nuova UI degli elementi di modulo, con il CSS e il JavaScript del kit.">']
    + links + [stile, fascia + body + '<script>\n' + demo + '\n</script>']))
# prova.html: la stessa pagina con lo scheletro che la pubblicazione aggiunge (doctype, charset, viewport),
# per le prove locali; si rigenera qui, mai a mano (una copia ferma ha già falsato un audit)
open(D + '/prova.html', 'w', encoding='utf8').write('<!doctype html><html lang="it"><head><meta charset="utf-8">'
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"></head><body>\n'
    + open(D + '/index.html', encoding='utf8').read() + '\n</body></html>')
tutto = '\n'.join(links) + body
refs = set(re.findall(r'(?:src|href|xlink:href)="(assets-da/[^"#?]+)', tutto)) | set(re.findall(r"url\(['\"]?(assets-da/[^'\")?#]+)", tutto))
for s in re.findall(r'srcset="([^"]+)"', tutto): refs |= set(re.findall(r'(assets-da/\S+)', s))
# immagini che il JS compone a runtime (le carte della tendina): il grep sull'HTML non le vede
for c in set(re.findall(r'"carta": "([\w-]+)"', body)):
    refs |= {f'assets-da/app/generic/img/payments-{c}.png', f'assets-da/app/generic/img/payments-{c}@2x.png'}
mancanti, n = [], 0
def copia(r, sorgente):
    global n
    dst = D + '/' + r; os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy(sorgente, dst); n += 1
for r in sorted(refs):
    src = Q + '/' + r if os.path.exists(Q + '/' + r) else K + '/' + r
    if not os.path.isfile(src): mancanti.append(r); continue
    if r.endswith('.css'):
        t = open(src, encoding='utf8', errors='ignore').read(); depth = r.count('/')
        for u in set(re.findall(r"url\(['\"]?/(assets-da/[^'\")?#]+)", t)):
            if os.path.isfile(K + '/' + u): copia(u, K + '/' + u)
            else: mancanti.append(u + ' (da ' + r + ')')
        t = re.sub(r"url\((['\"]?)/(assets-da/)", lambda m: 'url(' + m.group(1) + '../' * depth + m.group(2), t)
        os.makedirs(os.path.dirname(D + '/' + r), exist_ok=True); open(D + '/' + r, 'w', encoding='utf8').write(t); n += 1
    else: copia(r, src)
print(n, 'file;', 'mancanti:', mancanti or 'nessuno')
