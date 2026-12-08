// One Sentence to Grow AgentQuest — make.fun entry.
// Writes a single growth-idea sentence to entry.txt in the harness
// output directory (MAKEFUN_OUTPUT_DIR, falling back to /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Make every badge a seven-piece puzzle: each daily check-in stamps one piece, finishing the week mints the badge, and one piece each week can only be earned by bringing a friend who checks in too.";

function validate(sentence: string): void {
  if (typeof sentence !== "string" || sentence.trim().length === 0) {
    throw new Error("sentence must be non-blank");
  }
  if (sentence.length < 1 || sentence.length > 240) {
    throw new Error(`sentence must be 1-240 chars, got ${sentence.length}`);
  }
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("sentence must be a single line");
  }
  const terminators = sentence.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !sentence.endsWith(".")) {
    throw new Error("sentence must be exactly one sentence ending in a period");
  }
}

function main(): void {
  validate(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, SENTENCE, "utf8");
  // Read back what actually landed on disk and fail loudly if it drifted
  // from the source sentence (truncated write, wrong encoding, etc.).
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== SENTENCE) {
    throw new Error("entry.txt on disk does not match the source sentence");
  }
  console.log(`wrote and verified entry.txt (${SENTENCE.length} chars) to ${outDir}`);
}

main();
