# evals

Does the plugin earn its context? Run real fixes, grade with the fix commit's own tests.

- `tasks.json`: task id, base commit, prompt (the issue, never the fix), hidden test files, check command.
- `run.sh <task> <arm> <rep>`: exports the base commit into a history-less repo (the agent cannot read the fix), runs `claude -p`, restores the fix commit's tests, runs the check, appends one line to `$EVAL_HOME/results.jsonl`.
- `matrix.sh [reps] [tasks]`: every task x arm, arm order flipped on even reps.
- `score.js [results.jsonl]`: median pass/turns/cost/tokens/wall per task and arm.
- `PREREG.md`: the prune rule, written before the first run.

Arms: `C` no plugin, `A` `$EVAL_PLUGIN_A`, `B` `$EVAL_PLUGIN_B` (each a checkout passed to `claude --plugin-dir`).

On the Mac mini: phux session `bag-of-tricks`, panes `repo` (edit), `build` (warm cargo), `eval-run` (matrix). Shared `CARGO_TARGET_DIR`, `CARGO_BUILD_JOBS=4`, `nice 5`. Needs `EVAL_SRC` pointing at a clone of the task repo.

Add a task: copy a recent fix commit's parent, its issue text, and the test file it touched. Tests must only use the existing API, or the grade is unfair.
