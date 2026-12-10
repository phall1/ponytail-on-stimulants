#!/usr/bin/env bash
# Full matrix, sequential: evals/matrix.sh [reps] [tasks...]
# Arm order flips on even reps so drift (cache, load) does not favor one arm.
HERE=$(cd "$(dirname "$0")" && pwd)
REPS=${1:-2}; shift || true
TASKS=${*:-$(node -e "console.log(require('$HERE/tasks.json').map(t=>t.id).join(' '))")}
for rep in $(seq 1 "$REPS"); do
  ORDER="C A B"; [ $((rep % 2)) -eq 0 ] && ORDER="B A C"
  for task in $TASKS; do for arm in $ORDER; do "$HERE/run.sh" "$task" "$arm" "$rep"; done; done
done
