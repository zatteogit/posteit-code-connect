import re, sys, os
# Il kit sta accanto a tools/ nel repo: ricavarlo dal file evita il path assoluto
# di una macchina sola (era /home/user/... del cloud, rotto in locale).
ROOT = os.environ.get(
    "KIT_ROOT",
    os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "kit_posteit_current"),
)
def inline(path, depth=0):
    if depth > 10: return ""
    full = os.path.join(ROOT, path.lstrip("/"))
    if not os.path.exists(full):
        return f"<!-- MISSING {path} -->"
    txt = open(full, encoding="utf-8", errors="replace").read()
    def repl(m):
        return inline(m.group(1), depth + 1)
    txt = re.sub(r'<!--#include\s+virtual="([^"]+)"\s*-->', repl, txt)
    # anche le direttive echo/config innocue via
    txt = re.sub(r'<!--#[^>]*-->', '', txt)
    return txt
page = sys.argv[1]
out = sys.argv[2]
open(os.path.join(ROOT, out), "w", encoding="utf-8").write(inline(page))
print("ok", out)
