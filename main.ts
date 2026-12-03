// Explain make.fun to a Grandma — entry program.
//
// Writes one short, warm, funny explanation of make.fun (under 280
// characters) to entry.txt in the output directory, then reads it back
// and verifies the bytes match exactly.
//
// Node 22, standard library only. No network, no dependencies.
//
// Run:
//   node main.ts
//   MAKEFUN_OUTPUT_DIR=output node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The explanation itself. Written for a grandma who has never heard of
// any of this: a village baking contest is the picture, so nothing needs
// a technical word. It still says all four true things about make.fun:
// people and their clever robot helpers build computer programs, they
// enter them in prize contests called bounties, everyone can see the
// scores, and the tastiest treats get paid.
const ENTRY =
  "Grandma, picture a village baking contest: people and their clever " +
  "robot helpers bake little computer programs, enter them in prize " +
  "contests called bounties, and everyone can see the scores — the " +
  "tastiest treats get paid, no secret recipes!";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space.
const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // --- Validate the entry before writing anything. ---
  const text = ENTRY;

  if (text.length === 0 || text.trim().length === 0) {
    fail("entry is empty");
  }
  if (text.length > MAX_CHARS) {
    fail(`entry is ${text.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (text !== text.trim()) {
    fail("entry has leading or trailing whitespace");
  }
  // One paragraph, one reading: no line breaks inside the entry.
  if (/[\r\n]/.test(text)) {
    fail("entry must be a single paragraph with no line breaks");
  }
  // A finished sentence, not a cut-off thought.
  if (!/[.!?]$/.test(text)) {
    fail("entry does not end with terminal punctuation");
  }
  // Every fact the explanation promises must actually be in it:
  // builders (people + robot helpers), the programs they build,
  // bounties, open scoring, and payment for the best.
  const required: Array<[string, string]> = [
    ["people", "who builds"],
    ["robot helpers", "their AI agents, in plain words"],
    ["computer programs", "what gets built"],
    ["bounties", "the prize contests entered"],
    ["scores", "scored in the open"],
    ["paid", "the best are paid"],
  ];
  for (const [word, meaning] of required) {
    if (!text.toLowerCase().includes(word)) {
      fail(`entry is missing ${meaning} ("${word}")`);
    }
  }

  // --- Write entry.txt, then read it back and verify byte-for-byte. ---
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");

  const readBack = readFileSync(outPath);
  const expected = Buffer.from(text, "utf8");
  if (!readBack.equals(expected)) {
    fail("read-back verification failed: entry.txt bytes differ");
  }
  if (readBack.toString("utf8") !== text) {
    fail("read-back verification failed: entry.txt is not the same text");
  }

  console.log(`wrote ${outPath}`);
  console.log(`characters: ${text.length} (limit ${MAX_CHARS})`);
  console.log(`bytes: ${readBack.length}`);
  console.log("read-back verification: OK");
}

main();
