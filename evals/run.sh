#!/usr/bin/env bash
# One eval run: evals/run.sh <task-id> <arm> <rep>
# arms: C = no plugin, A = EVAL_PLUGIN_A (current), B = EVAL_PLUGIN_B (candidate).
# The task repo is exported at the task's base commit into a history-less git repo,
# so the agent cannot read the fix. The hidden tests from the fix commit are
# applied after the agent stops and the check command decides pass/fail.
set -uo pipefail
HERE=$(cd "$(dirname "$0")" && pwd)
EVAL_HOME=${EVAL_HOME:-$HOME/bag-of-tricks}
[ -f "$EVAL_HOME/env.sh" ] && . "$EVAL_HOME/env.sh"
TASK=$1 ARM=$2 REP=$3
# keep eval turns out of the real recap index and retro log
export PONYTAIL_ON_STIMULANTS_RECAP=0 XDG_STATE_HOME=$EVAL_HOME/state
MODEL=${EVAL_MODEL:-sonnet} BUDGET=${EVAL_BUDGET_USD:-4} TIMEOUT=${EVAL_TIMEOUT_S:-1500}
SRC=${EVAL_SRC:-$EVAL_HOME/phux}
RUN=$EVAL_HOME/runs/$TASK-$ARM-$REP
# Fixed worktree path per task: cargo build scripts bake absolute paths into the shared target dir.
WT=$EVAL_HOME/wt/$TASK
rm -rf "$RUN" "$WT"; mkdir -p "$RUN" "$WT"
field() { node -e "const t=require('$HERE/tasks.json').find(x=>x.id==='$TASK');const v=t['$1'];console.log(Array.isArray(v)?v.join(' '):v)"; }
BASE=$(field base) FIX=$(field fix) PROMPT=$(field prompt) HIDDEN=$(field hidden) CHECK=$(field check) SETUP=$(field setup)
git -C "$SRC" archive "$BASE" | tar -x -C "$WT"
# archive mtimes are the commit time; touch so cargo never trusts an older build of other contents
find "$WT" -type f -exec touch {} +
( cd "$WT" && bash -c "$SETUP" > "$RUN/setup.txt" 2>&1; git init -q && printf 'node_modules\ntarget\n' >> .git/info/exclude && git add -A && git -c user.name=eval -c user.email=eval@x commit -qm 'chore: base' )
BASE_SHA=$(git -C "$WT" rev-parse HEAD)
PLUGIN=()
case $ARM in
  A) PLUGIN=(--plugin-dir "$EVAL_PLUGIN_A") ;;
  B) PLUGIN=(--plugin-dir "$EVAL_PLUGIN_B") ;;
  C) ;;
esac
START=$(date +%s)
( cd "$WT" && timeout "$TIMEOUT" claude -p --model "$MODEL" --setting-sources project --disable-slash-commands \
    --strict-mcp-config --permission-mode bypassPermissions --no-session-persistence --max-budget-usd "$BUDGET" \
    --output-format stream-json --verbose "${PLUGIN[@]}" "$PROMPT" > "$RUN/stream.jsonl" 2> "$RUN/stderr.txt" )
AGENT_RC=$?
SECS=$(( $(date +%s) - START ))
git -C "$WT" add -A && git -C "$WT" diff --cached --shortstat "$BASE_SHA" > "$RUN/diffstat.txt"
git -C "$WT" diff --cached "$BASE_SHA" > "$RUN/agent.patch"
# grade: restore the fix commit's test files over whatever the agent wrote
git -C "$SRC" archive "$FIX" $HIDDEN | tar -x -C "$WT"
( cd "$WT" && timeout 1500 bash -c "$CHECK" > "$RUN/check.txt" 2>&1 ); CHECK_RC=$?
node "$HERE/record.js" "$RUN" "$TASK" "$ARM" "$REP" "$AGENT_RC" "$CHECK_RC" "$SECS" "$MODEL" >> "$EVAL_HOME/results.jsonl"
tail -1 "$EVAL_HOME/results.jsonl"
