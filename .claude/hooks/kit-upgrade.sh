#!/usr/bin/env bash
# SessionStart adapter for the konspekt kit upgrade (task-kit-self-upgrade).
#
# The upgrade itself is .konspekt/lib/kit-upgrade.mjs, a Node script with no
# dependency on any agent tool; AGENTS.md § Session open tells every agent to run
# it. This hook runs the same script for tools that execute
# .claude/settings.json hooks (Claude Code, and Grok Build once the folder is
# trusted), so the check happens before the first reply. The script prints one
# JSON object (systemMessage + additionalContext) only when it has something to
# say, and exits 0 on every failure, so a session always opens.
#
# In the konspekt repository the script is not installed (the kit is source
# there), so this hook does nothing.
root="${CLAUDE_PROJECT_DIR:-${GROK_WORKSPACE_ROOT:-$PWD}}"
script="$root/.konspekt/lib/kit-upgrade.mjs"
[ -f "$script" ] || exit 0
command -v node >/dev/null 2>&1 || exit 0
cd "$root" || exit 0
node "$script" --hook 2>/dev/null
exit 0
