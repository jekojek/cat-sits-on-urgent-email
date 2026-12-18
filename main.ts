// Cat's Out-of-Office (make.fun, program/v1)
//
// Writes the single judged line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node standard library only, no network,
// no clock, no randomness: every run writes byte-identical output.
//
// Gate (sealed scorer): entry.txt is UTF-8 text of 1 to 200 characters,
// not only white space; the brief asks for the out-of-office email auto-reply a cat sets up while its owner is away on vacation.
// This program re-checks the gate on its own output before exiting.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Auto-reply: my human is on vacation, so I will sit on every urgent email until it stops feeling urgent.';

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');

// Self-gate: read back exactly what was written and enforce the rules.
const written = readFileSync(outPath, 'utf8');
const text = written.replace(/\n$/, '');
const chars = [...text].length;
if (chars < 1 || chars > 200) {
  console.error(`gate fail: entry.txt is ${chars} characters, must be 1..200`);
  process.exit(1);
}
if (text.includes('\n') || text.trim().length === 0) {
  console.error('gate fail: entry must be one non-empty line');
  process.exit(1);
}
if (/[\u0000-\u001f\u007f]/.test(text)) {
  console.error('gate fail: entry contains control characters');
  process.exit(1);
}
if (!text.endsWith('.') || /[.!?]\s/.test(text)) {
  console.error('gate fail: entry must be a single sentence');
  process.exit(1);
}
if (!(text.startsWith('Auto-reply:'))) {
  console.error('gate fail: line must read as an auto-reply');
  process.exit(1);
}
if (!(text.includes('vacation') && text.includes('urgent email'))) {
  console.error('gate fail: line must name the vacation and the email');
  process.exit(1);
}
if (text.includes('  ')) {
  console.error('gate fail: entry must not carry double spaces');
  process.exit(1);
}
if (text !== text.trim()) {
  console.error('gate fail: entry must not carry edge whitespace');
  process.exit(1);
}
console.log(`entry.txt written: ${chars}/200 characters`);
console.log(text);
