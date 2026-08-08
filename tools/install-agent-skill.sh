#!/usr/bin/env bash
#
# Installa le skill di questo repo dove Claude Code, Codex e Antigravity le
# cercano a livello utente.
#
# Il repo resta l'UNICA sorgente: di default ogni destinazione è un symlink
# alla cartella versionata. Una copia divergerebbe al primo aggiornamento e
# nessuno se ne accorgerebbe; un link rotto invece si vede subito, ed è la
# direzione di errore recuperabile. Usa --copy solo dove i symlink non sono
# praticabili (Windows senza privilegi, filesystem sincronizzati).
#
#   ./tools/install-agent-skill.sh                 # installa ovunque (symlink)
#   ./tools/install-agent-skill.sh --copy          # copia invece di collegare
#   ./tools/install-agent-skill.sh --check         # verifica, non scrive nulla
#   ./tools/install-agent-skill.sh --uninstall     # rimuove le installazioni
#   ./tools/install-agent-skill.sh --only codex    # un solo agente
#
# Percorsi (verificati sulle doc di ciascun prodotto):
#   Claude Code   ~/.claude/skills/<skill>/                 (o $CLAUDE_HOME)
#   Codex         ~/.codex/skills/<skill>/                  (o $CODEX_HOME)
#   Antigravity   ~/.gemini/config/skills/<skill>/          (l'unico percorso
#                 globale letto da IDE, AGY e AGY CLI insieme)
#
# Lo scope di progetto non passa da qui ed è già nel repo:
#   Claude Code   .claude/skills/<skill>/      (la sorgente)
#   Antigravity   .agents/skills/<skill>       (symlink alla sorgente)
#   Codex non ha uno scope di progetto: per lui serve questa installazione.

set -euo pipefail

SKILLS=("figma-code-sync")

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC_ROOT="$REPO_ROOT/.claude/skills"

AGENTS=("claude" "codex" "antigravity")
DEST_claude="${CLAUDE_HOME:-$HOME/.claude}/skills"
DEST_codex="${CODEX_HOME:-$HOME/.codex}/skills"
DEST_antigravity="$HOME/.gemini/config/skills"

MODE="link"      # link | copy
ACTION="install" # install | check | uninstall
ONLY=""
FORCE=0

while [ $# -gt 0 ]; do
  case "$1" in
    --copy)      MODE="copy" ;;
    --link)      MODE="link" ;;
    --check)     ACTION="check" ;;
    --uninstall) ACTION="uninstall" ;;
    --force)     FORCE=1 ;;
    --only)      ONLY="${2:-}"; shift ;;
    -h|--help)   sed -n '2,32p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *)           echo "opzione sconosciuta: $1 (--help per l'uso)" >&2; exit 2 ;;
  esac
  shift
done

dest_for() { eval "printf '%s' \"\$DEST_$1\""; }

# Il nome dichiarato nel frontmatter, per riconoscere una nostra installazione
# precedente da una cartella omonima di qualcun altro.
skill_name_in() {
  [ -f "$1/SKILL.md" ] || return 1
  sed -n 's/^name: *//p' "$1/SKILL.md" | head -1
}

status=0

for agent in "${AGENTS[@]}"; do
  [ -n "$ONLY" ] && [ "$ONLY" != "$agent" ] && continue
  dest_root="$(dest_for "$agent")"

  for skill in "${SKILLS[@]}"; do
    src="$SRC_ROOT/$skill"
    dest="$dest_root/$skill"

    if [ ! -d "$src" ]; then
      echo "✗ $agent/$skill — sorgente assente: $src" >&2
      status=1
      continue
    fi

    case "$ACTION" in
      check)
        if [ -L "$dest" ]; then
          target="$(cd "$(dirname "$dest")" && cd "$(readlink "$dest")" 2>/dev/null && pwd || true)"
          if [ "$target" = "$src" ]; then
            echo "✓ $agent/$skill — symlink alla sorgente"
          else
            echo "✗ $agent/$skill — symlink che punta altrove: $(readlink "$dest")"
            status=1
          fi
        elif [ -d "$dest" ]; then
          if diff -rq "$src" "$dest" >/dev/null 2>&1; then
            echo "✓ $agent/$skill — copia allineata"
          else
            echo "✗ $agent/$skill — copia DIVERGENTE dalla sorgente (rilancia l'installazione)"
            status=1
          fi
        else
          echo "· $agent/$skill — non installata ($dest)"
          status=1
        fi
        ;;

      uninstall)
        if [ -L "$dest" ]; then
          rm "$dest"; echo "− $agent/$skill — symlink rimosso"
        elif [ -d "$dest" ]; then
          name="$(skill_name_in "$dest" || true)"
          if [ "$name" = "$skill" ] || [ "$FORCE" = "1" ]; then
            rm -rf "$dest"; echo "− $agent/$skill — copia rimossa"
          else
            echo "✗ $agent/$skill — $dest non è una nostra installazione (name: ${name:-assente}); usa --force" >&2
            status=1
          fi
        else
          echo "· $agent/$skill — già assente"
        fi
        ;;

      install)
        mkdir -p "$dest_root"
        if [ -e "$dest" ] || [ -L "$dest" ]; then
          if [ -L "$dest" ]; then
            rm "$dest"
          else
            name="$(skill_name_in "$dest" || true)"
            if [ "$name" = "$skill" ] || [ "$FORCE" = "1" ]; then
              rm -rf "$dest"
            else
              echo "✗ $agent/$skill — $dest esiste e non è una nostra installazione (name: ${name:-assente}); usa --force per sovrascrivere" >&2
              status=1
              continue
            fi
          fi
        fi
        if [ "$MODE" = "link" ]; then
          ln -s "$src" "$dest"
          echo "→ $agent/$skill — symlink $dest"
        else
          cp -R "$src" "$dest"
          echo "→ $agent/$skill — copia in $dest"
        fi
        ;;
    esac
  done
done

# L'epilogo vale solo se ogni destinazione è andata a posto: stamparlo dopo un
# rifiuto direbbe «fatto, riavvia» sopra un errore.
if [ "$ACTION" = "install" ] && [ "$status" = "0" ]; then
  echo
  echo "Riavvia la sessione di ciascun agente: le skill si rileggono all'avvio."
  echo "Verifica con: $0 --check"
fi

exit $status
