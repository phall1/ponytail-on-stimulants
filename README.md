# Ponytail on Stimulants

> **Ponytail stops over-engineering. On Stimulants stops under-executing.**

Same senior engineer. Now the ticket actually gets closed.

Seven rule lines, one evidence gate, zero ceremony. Soft fork of [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail). MIT.

**Unbounded persistence. Bounded scope.** Finish what the outcome requires. Persistence is not permission to refactor the neighborhood.

## Install

```sh
# Claude Code (two separate prompts)
/plugin marketplace add phall1/ponytail-on-stimulants
/plugin install ponytail-on-stimulants@ponytail-on-stimulants

# Codex, then /hooks: review and trust the hooks, start a new thread
codex plugin marketplace add phall1/ponytail-on-stimulants
codex plugin add ponytail-on-stimulants@ponytail-on-stimulants
node scripts/codex-hooks.js install   # only if /hooks lists none (plugin_hooks false)

# OpenCode
{ "plugins": ["ponytail-on-stimulants"] }

# Pi
pi install npm:ponytail-on-stimulants

# Cursor
git clone https://github.com/phall1/ponytail-on-stimulants && node ponytail-on-stimulants/scripts/cursor-hooks.js install
```

Remove: host's normal uninstall, then `node scripts/uninstall.js`. It touches only `ponytail-on-stimulants` files.

## What it is

1. **The rule** (`AGENTS.md`, copied to `skills/` and `.cursor/rules/` by `node scripts/check-rule-copies.js --write`). Seven lines of judgment no tool can decide: restate the goal, fix the cause, reuse before adding, finish the implied work, prove it, stay in scope, report tersely.
2. **The gate** (`completion-gate/`). On stop it reads what actually happened: edits, whether a check passed after the last edit, failed commands, `git diff --check`, new TODOs. A gap buys one named completion pass. No gap, no extra turn. `feral` still always buys a pass after an edit.
3. **The log.** One TSV line per settled turn in `~/.local/state/ponytail-on-stimulants/recaps.tsv`, plus the slow-turn retro ([docs/slow-turn-retro.md](docs/slow-turn-retro.md)). Local, no model call.

Modes: `/ponytail-on-stimulants focused|full-send|feral|off`. `full-send` is default.

| Mode | Passes after a gap |
|------|-------|
| `focused` | 0 |
| `full-send` | 1 |
| `feral` | up to 2, first one unconditional after an edit |

Config: `PONYTAIL_ON_STIMULANTS_DEFAULT_MODE`, then `~/.config/ponytail-on-stimulants/config.json`, then `full-send`. `PONYTAIL_ON_STIMULANTS_RECAP=0` mutes the log.

## Hooks model

- **Hook** only when an event must be observed or can block: SessionStart injects the rule, PreToolUse/PostToolUse record evidence, Stop decides.
- **Check** when a rule can be a command: `npm run check` fails if a rule copy drifts from `AGENTS.md`; the gate itself is a check, not a reminder.
- **Skill** only for what a human invokes on purpose. There is one.
- **Prose** only for judgment no tool decides. Everything else is deleted.

## Evals

`evals/` runs real no-phux/phux fixes through `claude -p` with no plugin, the old plugin and the current one, then grades hidden tests from the fix commit. See [evals/README.md](evals/README.md). Pre-registered prune rule: [evals/PREREG.md](evals/PREREG.md).

## Develop

```sh
npm run check && npm test
```

## Attribution

Derived from [Ponytail](https://github.com/DietrichGebert/ponytail) by Dietrich Gebert; upstream MIT license and copyright retained. Fork maintained by [phall1](https://github.com/phall1).
