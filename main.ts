// One Word Monday — make.fun entry (program/v1).
//
// The entry is a single word: "Deweekended".
// Monday is the day the weekend gets stripped off you — not tired, not
// coffee, not an alarm: the weekend itself, removed. The coinage parses in
// one beat (de- + weekend + -ed) and lands the exact Monday feeling with
// nothing around it to help.
//
// Writes exactly that word to entry.txt: 11 chars, no trailing newline
// (the gate is 1-16 chars; fewer bytes also wins the size tie-break).
// Deterministic: a constant string, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Deweekended";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly instead of shipping an invalid entry: the sealed scorer
// gives Valid 0 to anything outside 1-16 chars, whitespace-only, or
// more than one token, and an invalid entry is never judged.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 16 || !/^\S+$/.test(WORD)) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
