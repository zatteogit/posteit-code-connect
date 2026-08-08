# Installare questa skill

Il formato è lo standard aperto **Agent Skills** (`SKILL.md` con frontmatter
`name` + `description`), quindi la stessa cartella funziona senza modifiche su
Claude Code, Codex e Antigravity. Cambia solo dove ciascuno la cerca.

Dal repo che la contiene, in un colpo solo:

```bash
./tools/install-agent-skill.sh          # symlink in tutte e tre le posizioni
./tools/install-agent-skill.sh --check  # verifica cosa è installato e se è allineato
```

Lo script collega invece di copiare, così il repo resta l'unica sorgente: tre
copie divergerebbero al primo aggiornamento e nessuno se ne accorgerebbe, mentre
un link rotto si vede subito. Con `--copy` fa copie dove i symlink non sono
praticabili (Windows senza privilegi, cartelle sincronizzate); in quel caso
`--check` confronta i file e segnala la divergenza.

## Dove va, se la installi a mano

| Agente | Scope utente | Scope progetto |
|---|---|---|
| Claude Code | `~/.claude/skills/figma-code-sync/` | `.claude/skills/figma-code-sync/` |
| Codex | `~/.codex/skills/figma-code-sync/` (o `$CODEX_HOME/skills/`) | non supportato — serve lo scope utente |
| Antigravity | `~/.gemini/config/skills/figma-code-sync/` | `.agents/skills/figma-code-sync/` |

Per Antigravity esistono anche `~/.gemini/antigravity/skills/` (IDE) e
`~/.gemini/antigravity-cli/skills/` (CLI): `~/.gemini/config/skills/` è l'unico
letto da tutte e tre le varianti, ed è per questo che lo script usa quello.

Copiando la cartella altrove porta con sé tutto: i `references/` sono
riferiti per percorso relativo e gli `assets/` sono script autonomi.

**Dopo l'installazione riavvia la sessione dell'agente** — le skill si leggono
all'avvio, e una skill che non compare in `/skills` quasi sempre è solo questo.

## Cosa richiede per funzionare davvero

La skill guida il lavoro su un file Figma tramite il **server MCP di Figma**
(`use_figma`, `get_metadata`, `get_code_connect_map`). Senza quel server resta
leggibile come metodo, ma le procedure operative non sono eseguibili. Assume
inoltre la skill `figma-use` per la meccanica dell'API Plugin.
