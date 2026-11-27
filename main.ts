import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'My smart fridge filed a wellness complaint about my oat-milk shortage; the building manager says I must stay home until the case is closed.';

// Gate: one non-blank line of at most 200 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`bad entry length: ${LINE.length}`);
}

// Grader supplies MAKEFUN_OUTPUT_DIR; /output is the fallback.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
// Single-line joke entry; the grader reads entry.txt only.
// Entry is one line; grader reads entry.txt only.
console.log(`wrote ${LINE.length} chars to ${join(out, 'entry.txt')}`);
