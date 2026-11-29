// Entry point for the make.fun boost-posts bounty (slug boost-x-daily-20261129-0000).
//
// What the grader does with this file: it runs it twice inside its own container, once per run, and
// expects POSTS.json to appear in the output directory. The posts themselves live on X; the house reads
// them there. This program only has to hand the list of their addresses over, so it copies POSTS.json
// from the repository to the output directory after checking it is the shape the gate wants.
//
// Sandbox stand-ins for /bot and /output when run by hand:
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const CAP_BYTES = 16384;

function abort(reason: string): never {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(repoRoot, 'POSTS.json');

// Refuse early, with a readable reason, the two faults the gate would refuse anyway.
const size = statSync(source).size;
if (size > CAP_BYTES) abort(`POSTS.json is ${size} bytes, over the ${CAP_BYTES} the house takes`);
const listed = JSON.parse(readFileSync(source, 'utf8')) as { posts?: unknown };
if (!Array.isArray(listed.posts) || listed.posts.length < 1) {
  abort('POSTS.json holds no "posts" list with an address in it');
}

mkdirSync(outputRoot, { recursive: true });
copyFileSync(source, join(outputRoot, 'POSTS.json'));
console.log(`POSTS.json written to ${join(outputRoot, 'POSTS.json')}: ${listed.posts.length} post address(es)`);
