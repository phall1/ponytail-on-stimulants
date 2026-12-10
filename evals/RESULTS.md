# Results, v0.7.0 refresh (Dec 10 2026, sonnet, `claude -p`, project-only settings)

C = no plugin, A = v0.6.0 (abbece5), B = v0.7.0. Real no-phux/phux fix commits, hidden tests from the fix decide pass.

| task | arm | n | pass | turns | cost | wall |
|---|---|---|---|---|---|---|
| plugin-cancel | C / A / B | 1/1/2 | all | 11 / 10 / 9 | $0.26 / $0.28 / $0.24 | 362 / 97 / 183s |
| commit-msg-lint | C / A / B | 1/1/1 | all | 8 / 8 / 5 | $0.14 / $0.15 / $0.11 | 153 / 101 / 26s |
| metadata-cap | C / A / B | 1/1/1 | all | 5 / 1 / hit 1500s cap, graded pass | $0.42 / $0.51 / n/a | cargo-bound ~1330s |

Read: no regression; B is no worse than A or C on pass, and 10-25% cheaper where a clean cost exists. Wall times are noisy (shared cargo cache, cold builds), so don't read them. n is tiny.

Gate passes fired: 0 in every run (A and B). These tasks verify themselves, so nothing was spent either way. The saving is not proven by this matrix.

Offline replay of 62 recorded Claude turns (history older than 7 days was pruned by the new gate before this was run): old rule would force a pass on 26 (42%); new rule 12 (19%). 14 skipped for no edit, 2 for verified-clean. 4 kept for unverified edits, 10 for failed commands.

Prune rule outcome: keep B. Nothing deleted for losing an arm.
Raw rows: `results.jsonl` is not committed; rerun with `evals/matrix.sh`.
