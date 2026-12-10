#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8').replace(/\r\n/g, '\n').trim();
const stripFrontmatter = (text) => text.replace(/^---\n[\s\S]*?\n---\n*/, '').trim();
const agents = read('AGENTS.md');
const canonical = agents.replace(/\n\n\(Yes, this file applies[\s\S]*?\)$/, '').trim();
const copies = [
  ['.cursor/rules/ponytail-on-stimulants.mdc', stripFrontmatter],
];

const write = process.argv.includes('--write');
const frontmatter = (text) => (text.match(/^---\n[\s\S]*?\n---\n*/) || [''])[0];
if (write) {
  for (const [relative] of copies) {
    const file = path.join(root, relative);
    fs.writeFileSync(file, frontmatter(fs.readFileSync(file, 'utf8')) + canonical + '\n');
  }
  const skillFile = path.join(root, 'skills/ponytail-on-stimulants/SKILL.md');
  const head = frontmatter(fs.readFileSync(skillFile, 'utf8'));
  fs.writeFileSync(skillFile, `${head}${canonical}\n`);
}

let failed = false;
for (const [relative, normalize] of copies) {
  if (normalize(read(relative)) !== canonical) {
    console.error(`${relative} drifted from AGENTS.md`);
    failed = true;
  }
}

const invariants = [
  'Minimal architecture. Maximal execution.',
  'mechanically implies',
  'Done means proven',
  'input validation',
  'data-loss',
  'security',
  'accessibility',
  'bounded scope',
];
const skill = read('skills/ponytail-on-stimulants/SKILL.md');
if (stripFrontmatter(skill) !== canonical) {
  console.error('skills/ponytail-on-stimulants/SKILL.md drifted from AGENTS.md');
  failed = true;
}
for (const phrase of invariants) {
  for (const [label, text] of [['skills/ponytail-on-stimulants/SKILL.md', skill], ['AGENTS.md', agents]]) {
    if (!text.toLowerCase().includes(phrase.toLowerCase())) {
      console.error(`${label} is missing rule invariant: "${phrase}"`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log(`Rule copies match AGENTS.md; ${invariants.length} completion invariants are present.`);
