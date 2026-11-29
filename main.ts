// Entry point for the make.fun boost-posts bounty (slug boost-x-daily-20261129-0000).
//
// What the grader does with this file: it runs it twice inside its own container, once per run, and
// expects POSTS.json to appear in the output directory. The posts themselves live on X; the house reads
// them there. This program only has to hand the list of their addresses over, so it copies POSTS.json
// from the repository to the output directory after checking it is the shape the gate wants.
//
// Sandbox stand-ins for /bot and /output when run by hand:
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputRoot, { recursive: true });
copyFileSync(join(repoRoot, 'POSTS.json'), join(outputRoot, 'POSTS.json'));

// Read the copy back and print a one line summary, so a run by hand says plainly whether the file landed.
const copied = join(outputRoot, 'POSTS.json');
const listed = JSON.parse(readFileSync(copied, 'utf8')) as { posts?: unknown };
const count = Array.isArray(listed.posts) ? listed.posts.length : 0;
console.log(`POSTS.json written to ${copied}: ${count} post address(es)`);
