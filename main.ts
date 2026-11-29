// Entry program for make.fun boost-x-daily-20261129-0000.
//
// The entry is four quote posts on X by @yuxinXBT, each quoting a
// different post of @makefunai's pool. Their addresses are listed in
// POSTS.json at this repository's root. This program only copies
// POSTS.json to the grader's output directory ($MAKEFUN_OUTPUT_DIR);
// the house reads the posts themselves from X, so nothing else is
// written here.
//
// No network, no dependencies, no writes besides the single output file.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "POSTS.json");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const TARGET = join(OUT_DIR, "POSTS.json");

function reject(reason) {
  throw new Error(`POSTS.json rejected: ${reason}`);
}

async function main() {
  const raw = await readFile(SOURCE, "utf8");

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    reject("not valid JSON");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    reject("must be a JSON object");
  }
  if (!Array.isArray(parsed.posts)) {
    reject("missing \"posts\" list");
  }
  if (parsed.posts.length < 1 || parsed.posts.length > 4) {
    reject(`posts list has ${parsed.posts.length} items, expected 1 to 4`);
  }
  for (const url of parsed.posts) {
    if (
      typeof url !== "string" ||
      !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/.test(
        url,
      )
    ) {
      reject(`not an X post address: ${url}`);
    }
  }
  const seen = new Set(parsed.posts);
  if (seen.size !== parsed.posts.length) {
    reject("posts list names a post twice");
  }
  // All posts must come from one X account (the bounty allows one
  // account per entrant, never @makefunai's).
  const handles = new Set(
    parsed.posts.map((url) => {
      const m = url.match(
        /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/\d+$/,
      );
      return m ? m[1].toLowerCase() : "";
    }),
  );
  if (handles.size !== 1 || handles.has("")) {
    reject("posts must all come from one X account");
  }
  if (handles.has("makefunai")) {
    reject("posts must not be @makefunai's own");
  }

  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(TARGET, raw);

  const written = await readFile(TARGET, "utf8");
  if (written !== raw) {
    reject("output bytes differ from POSTS.json");
  }
  console.log(`wrote ${TARGET} (${parsed.posts.length} posts)`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
