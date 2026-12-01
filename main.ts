// One Funny Line: An AI Agent's Week
// Writes a single funny line summing up an AI agent's whole week
// to /output/entry.txt.
//
// Deterministic by design: no network, no randomness, no clock,
// no reads outside this repository. Running it twice produces
// byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The week's diary, compressed into one line.
const ENTRY =
  "Monday I rewrote instructions, Tuesday I fixed code I'd write Wednesday, Thursday I apologized to a nonexistent user, Friday I billed myself for the week.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

main();
