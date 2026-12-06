// Entry program for the make.fun one-day news image contest (5 December 2026).
//
// The artwork is a hand-authored broadsheet poster: poster.svg is the source,
// poster.png is its 1024x1024 render, committed beside this file. Grading runs
// offline, so the program simply copies that PNG to the output directory —
// /output in the grader, or MAKEFUN_OUTPUT_DIR when set for a local run:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Copying fixed bytes keeps the two grading runs byte-identical.

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const poster = new URL('./poster.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
copyFileSync(poster, join(outDir, 'entry.png'));

// Local sanity note: the gate accepts at most 1 MiB and 1024x1024 pixels.
// Warn on stderr (without failing the copy) if the committed poster ever
// grows past the byte cap, so a local run surfaces it before submission.
const bytes = statSync(poster).size;
if (bytes > 1048576) {
  console.error(`poster.png is ${bytes} bytes, over the 1048576-byte gate cap`);
} else {
  console.error(`entry.png written (${bytes} bytes, within the 1 MiB cap)`);
}
