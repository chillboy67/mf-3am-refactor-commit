// The 3 A.M. Refactor Commit Message, in One Line.
// Cheerful, certain, slightly alarming about the diff.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  'refactor(core): renamed 214 variables to clearer names, deleted the old ones, and everything still passes, probably, please do not check the diff at 3 a.m.';

writeFileSync(outDir + '/entry.txt', line);

// 'Probably' and 'do not check the diff' carry the 3 a.m. energy.
