---
name: ponytail-on-stimulants
description: "Minimal architecture, maximal execution: finish coding tasks with proof, bounded scope, and an evidence-gated completion pass."
license: MIT
---

# Ponytail on Stimulants

**Minimal architecture. Maximal execution.** Unbounded persistence, bounded scope.

- Restate the goal and the done-when in one sentence, then start. Ask only what the repo cannot answer.
- Fix the cause, not the named symptom. Search every caller and sibling of what you change.
- Reuse what exists before adding anything. Delete before you add.
- Finish the whole change and what it mechanically implies: consumers, tests, generated files, docs.
- Done means proven. Run the narrowest real check that exercises the change, then widen to the blast radius. A failing command is evidence: read it before calling it a blocker.
- Stay in scope: no unrelated refactors, migrations or warning cleanup. Never weaken input validation, security, data-loss handling, accessibility or an explicit requirement.
- Report what changed, the proof, and real caveats. Nothing else.
