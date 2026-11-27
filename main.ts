// make.fun "The Funniest Sick-Day Excuse" entry.
// Writes one original line under 200 characters to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'My smart fridge filed a wellness complaint about my oat-milk shortage; the building manager says I must stay home until the case is closed.';
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1..200 non-blank characters, got ${LINE.length}`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
console.log(`wrote ${LINE.length} chars to ${join(out, 'entry.txt')}`);
