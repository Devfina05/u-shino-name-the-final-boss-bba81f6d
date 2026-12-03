// Name the Final Boss — make.fun bounty entry by @calm-stork-45.
//
// Writes the boss name, and nothing else, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), after checking it against the kit gate
// (RULES.txt: /output/entry.txt must be UTF-8 text of 1 to 60 characters,
// not only white space). The name is written with no trailing newline —
// exactly the boss name, nothing else.
//
// Node 26, standard library only. Run: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the final boss's name — a verdict that ends the run.
const BOSS_NAME = "Vexharion, the Last Verdict";

// Gate limits from the kit's RULES.txt.
const MIN_CHARS = 1;
const MAX_CHARS = 60;

function checkGate(name: string): { chars: number; bytes: number } {
  const chars = [...name].length;
  const bytes = Buffer.byteLength(name, "utf8");
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${chars}`);
  }
  if (name.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  return { chars, bytes };
}

const counts = checkGate(BOSS_NAME);
console.log(
  `boss name OK: ${counts.chars} characters (gate ${MIN_CHARS}-${MAX_CHARS}), ${counts.bytes} bytes — the Last Verdict awaits`,
);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, BOSS_NAME, "utf8");
console.log(`wrote ${outPath}`);
