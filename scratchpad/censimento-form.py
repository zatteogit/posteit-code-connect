import subprocess, re, os, json
ROOT = os.getcwd()
righe = [r.split('\t') for r in open('scratchpad/pagine.tsv').read().strip().split('\n')]
out = []
for nome, path in righe:
    slug = f'__form_{nome}.html'
    try:
        subprocess.run(['python3', 'tools/ssi_inline.py', path, slug], cwd=ROOT, check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        html = open(os.path.join('kit_posteit_current', slug), encoding='utf-8', errors='replace').read()
        # ⚠ `ssi_inline` RISOLVE gli include, quindi nel file prodotto il percorso
        # `includes-da/header/...` non c'e' piu': la direttiva va cercata nel
        # SORGENTE. Un censimento sul file risolto risponde «nessuna pagina e'
        # post login» senza fallire.
        sorgente = open('kit_posteit_current' + path, encoding='utf-8', errors='replace').read()
    except Exception as e:
        out.append({'nome': nome, 'errore': str(e)}); continue
    finally:
        pass
    # il piede e la testata hanno una form di ricerca su OGNI pagina: si contano
    # solo i controlli dentro <main>, che e' cio' che la schermata mostra come suo
    m = re.search(r'<main\b.*?</main>', html, re.S | re.I)
    corpo = m.group(0) if m else ''
    c = lambda pat: len(re.findall(pat, corpo, re.I))
    v = {
        'nome': nome,
        'form': c(r'<form\b'),
        'input': c(r'<input\b'),
        'select': c(r'<select\b'),
        'textarea': c(r'<textarea\b'),
        'formControl': c(r'class="[^"]*\bform-control\b'),
        'formCheck': c(r'class="[^"]*\bform-check\b'),
        'fieldset': c(r'<fieldset\b'),
        'btnSubmit': c(r'type="submit"'),
        # POST LOGIN: non e' il percorso del file ne' un elenco a memoria, e' la
        # TESTATA. Il kit ha include distinti per lo stato loggato
        # (`navbar-content-default-logged`, `header-content-fedbar-logged`), e
        # sono quelli a dire che la pagina e' un'attivita' dopo l'accesso.
        # Si cercano nel documento intero, non nel `main`: la testata sta fuori.
        'postLogin': 1 if re.search(r'includes-da/header/[a-z0-9_-]*-logged', sorgente, re.I) else 0,
    }
    v['controlli'] = v['input'] + v['select'] + v['textarea']
    out.append(v)
    try: os.remove(os.path.join('kit_posteit_current', slug))
    except OSError: pass
print(json.dumps(out, ensure_ascii=False, indent=1))
