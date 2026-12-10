#!/usr/bin/env node
// Median per task x arm from results.jsonl: node evals/score.js [results.jsonl]
const fs = require('fs');
const rows = fs.readFileSync(process.argv[2] || 'results.jsonl', 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const med = (xs) => { const s = [...xs].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const groups = new Map();
for (const r of rows) { const k = `${r.task}|${r.arm}`; (groups.get(k) || groups.set(k, []).get(k)).push(r); }
const line = (k, g) => `${k.replace('|', '  ').padEnd(28)} n=${g.length} pass=${g.filter((r) => r.pass).length}/${g.length} turns=${med(g.map((r) => r.turns))} cost=$${med(g.map((r) => r.cost_usd)).toFixed(2)} out_tok=${med(g.map((r) => r.out_tokens))} wall=${med(g.map((r) => r.wall_s))}s passes=${med(g.map((r) => r.completion_passes))}`;
for (const [k, g] of [...groups].sort()) console.log(line(k, g));
console.log('--- by arm');
const arms = new Map();
for (const r of rows) (arms.get(r.arm) || arms.set(r.arm, []).get(r.arm)).push(r);
for (const [k, g] of [...arms].sort()) console.log(line(`ALL|${k}`, g));
