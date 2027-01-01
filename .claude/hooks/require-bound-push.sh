#!/usr/bin/env bash
# PreToolUse hook: run the binding audit before a `git push` leaves the session
# (OPERATING.md § Binding commits to the graph, task-binding-prepush-gate).
#
# The changed-code log (.konspekt/instance/changes/changed.md) binds a commit by
# its SHA, and a commit cannot contain its own SHA, so every work commit is
# followed by a bind commit. CI runs the binding audit on every pull request and
# every push to main; a push made between the two commits fails it. This hook
# runs the same audit on the session's HEAD before the push and denies the push
# when the audit reports unbound work, so the work commit and its bind row
# leave together.
#
# It inspects Bash tool calls only, and only those whose command runs
# `git push` (with or without global options such as `-c key=value` or
# `-C <dir>` between `git` and `push`). Every other tool and command passes.
#
# The audit script is the one the repository carries: tools/binding-audit.mjs
# in the konspekt standard's repository, .konspekt/lib/binding-audit.mjs in an
# adopter (installed by the conformance component). With no audit script, no
# node, or an audit that cannot run (exit 2, e.g. a shallow clone without the
# baseline), the hook allows the push and says why on stderr: CI stays the
# backstop, and refusing every push on a setup gap is worse than the gap.
#
# Pure bash, no jq (matches require-binding.sh).
set -euo pipefail

project_dir="${CLAUDE_PROJECT_DIR:-.}"
input="$(cat)"

json_str_field() {
  local key="$1"
  printf '%s' "$input" \
    | grep -oE "\"$key\"[[:space:]]*:[[:space:]]*\"[^\"]*\"" \
    | head -n1 \
    | sed -E "s/.*:[[:space:]]*\"([^\"]*)\"/\1/"
}

tool_name="$(json_str_field tool_name || true)"
case "$tool_name" in
  Bash|bash|run_terminal_cmd|run_terminal_command|Shell|shell) ;;
  *) exit 0 ;;
esac

# Match `git [global options] push` anywhere in the payload. A false match (the
# words inside an echo, say) only runs the audit, which passes on clean history.
if ! printf '%s' "$input" | grep -qE '(^|[^[:alnum:]_./-])git([[:space:]]+-[-[:alpha:]][^[:space:]]*([[:space:]]+[^-[:space:]][^[:space:]]*)?)*[[:space:]]+push([^[:alnum:]_-]|$)'; then
  exit 0
fi

audit=""
for candidate in "$project_dir/tools/binding-audit.mjs" "$project_dir/.konspekt/lib/binding-audit.mjs"; do
  if [[ -f "$candidate" ]]; then audit="$candidate"; break; fi
done
if [[ -z "$audit" ]]; then
  printf 'require-bound-push: no binding-audit script in this repository; allowing the push.\n' >&2
  exit 0
fi
if ! command -v node >/dev/null 2>&1; then
  printf 'require-bound-push: node is not on PATH; allowing the push (CI runs the audit).\n' >&2
  exit 0
fi

json_escape() {
  local s="$1"
  s="${s//\\/\\\\}"
  s="${s//\"/\\\"}"
  s="${s//$'\r'/}"
  s="${s//$'\t'/\\t}"
  s="${s//$'\n'/\\n}"
  printf '%s' "$s"
}

set +e
report="$(cd "$project_dir" && node "$audit" 2>&1)"
status=$?
set -e

case "$status" in
  0) exit 0 ;;
  1)
    reason="Binding audit failed (OPERATING.md § Binding commits to the graph): this push "
    reason+="would leave work that is not bound to an entity, or bound before its entity "
    reason+="was accepted, and CI would fail it. Write the missing row(s) in "
    reason+=".konspekt/instance/changes/changed.md, commit them, and push the work commit "
    reason+="and its bind commit together. Audit output: $report"
    printf '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"%s"}}\n' \
      "$(json_escape "$reason")"
    exit 0
    ;;
  *)
    printf 'require-bound-push: the binding audit could not run (exit %s); allowing the push (CI runs the audit).\n%s\n' "$status" "$report" >&2
    exit 0
    ;;
esac
