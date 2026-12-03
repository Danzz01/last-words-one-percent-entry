import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LAST_WORDS =
  'You had one job: the cord was right there. THREE FEET AWAY.';

// Gate: the entry must be 1-200 characters of UTF-8 text, not only whitespace.
if (LAST_WORDS.length < 1 || LAST_WORDS.length > 200 || !LAST_WORDS.trim()) {
  throw new Error(`entry outside the gate: ${LAST_WORDS.length} chars`);
}

// One line only: the last words must not contain a newline.
if (LAST_WORDS.includes('\n')) {
  throw new Error('entry must be a single line');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LAST_WORDS, 'utf8');
