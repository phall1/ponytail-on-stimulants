#!/usr/bin/env node
// One JSON result line from a finished run directory.
const fs = require('fs');
const [run, task, arm, rep, agentRc, checkRc, secs, model] = process.argv.slice(2);
let result = {}; let toolCalls = 0; let passes = 0; let editCalls = 0;
for (const line of fs.readFileSync(`${run}/stream.jsonl`, 'utf8').split('\n')) {
  let e; try { e = JSON.parse(line); } catch (_) { continue; }
  if (e.type === 'result') result = e;
  if (e.type === 'assistant') for (const c of e.message.content || []) {
    if (c.type === 'tool_use') { toolCalls++; if (/^(Edit|Write|MultiEdit|NotebookEdit)$/.test(c.name)) editCalls++; }
  }
  if (e.type === 'user' && JSON.stringify(e).includes('COMPLETION PASS')) passes++;
}
const u = result.usage || {};
const read = (f) => { try { return fs.readFileSync(`${run}/${f}`, 'utf8').trim(); } catch (_) { return ''; } };
console.log(JSON.stringify({
  task, arm, rep: Number(rep), model, pass: checkRc === '0', agent_rc: Number(agentRc), wall_s: Number(secs),
  turns: result.num_turns || 0, cost_usd: result.total_cost_usd || 0, api_ms: result.duration_api_ms || 0,
  out_tokens: u.output_tokens || 0, cache_read: u.cache_read_input_tokens || 0, in_tokens: (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0),
  tool_calls: toolCalls, edit_calls: editCalls, completion_passes: passes, diffstat: read('diffstat.txt'), at: new Date().toISOString(),
}));
