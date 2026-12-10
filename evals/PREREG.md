# Pre-registered before the first run (2026-12-10)

Arms: **C** no plugin. **A** plugin at abbece5 (what Patrick runs). **B** candidate: judgment-only rule + evidence-gated completion pass + stale-state pruning.
Tasks: three real no-phux/phux fixes (`tasks.json`), base commit exported without history, hidden tests from the fix commit decide pass.
Runs: `claude -p` sonnet, 2 reps per cell, ceiling $4 and 1500 s per run.
Signals: hidden-test pass, cost, turns, output tokens, wall time, completion passes spent.

Prune rule (n=2 cannot show small effects; only a flipped pass/fail or a >=30% cost gap counts):
1. B replaces A iff pass(B) >= pass(A) and median cost(B) <= median cost(A).
2. A text or hook earns its place over C only if pass beats C, or cost is >=15% lower at equal pass. Otherwise it is deleted or made opt-in.
3. Ties go to the smaller text.
