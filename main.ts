// makefun-x-reposts-02 entry (Node 22, standard library only).
//
// The entry itself is the X posts: each one quotes or replies directly to a
// different @makefunai pool post, carries make.fun (or @makefunai) and the
// entrant's play code in its own words, and POSTS.json lists their addresses.
// All this program does is hand that list to the grader: it reads POSTS.json
// from the repository root, checks it is a JSON object holding a posts array,
// and writes the same list to /output/POSTS.json, byte-identical on every run.
// Nothing the program writes about the posts is scored; the house reads the
// posts themselves through FxTwitter and counts reposts, quotes and likes.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const data: unknown = JSON.parse(raw);

if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be a JSON object with a "posts" array');
  process.exit(1);
}

for (const post of (data as { posts: unknown[] }).posts) {
  if (typeof post !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\S+\/status\/\d+/.test(post)) {
    console.error(`POSTS.json "posts" must hold X post addresses, got: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), `${JSON.stringify(data, null, 2)}\n`, 'utf8');
